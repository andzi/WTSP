#!/usr/bin/env python3
"""Audit every file in eWTSP-files for structural validity; never equate a suffix/header with a valid document."""
import argparse, csv, hashlib, io, json, zipfile
from pathlib import Path
from datetime import datetime, timezone

ROOT = Path("eWTSP-files")
OUT = Path("data/ewtsp-linked-doc-mirror/file-integrity-audit.json")
EXTS = {".pdf",".doc",".docx",".xls",".xlsx",".ppt",".pptx",".rtf",".odt",".ods",".odp",".txt",".zip"}

def check(path):
    ext=path.suffix.lower()
    data=path.read_bytes()
    result={"path":path.as_posix(),"extension":ext,"bytes":len(data),
            "sha256":hashlib.sha256(data).hexdigest(),"valid":False,"reason":""}
    if not data:
        result["reason"]="empty file"; return result
    if ext==".pdf":
        if not data.startswith(b"%PDF-"):
            result["reason"]="missing PDF header"; return result
        if b"%%EOF" not in data[-4096:]:
            result["reason"]="missing PDF EOF marker"; return result
        try:
            from pypdf import PdfReader
            reader=PdfReader(io.BytesIO(data),strict=True)
            if len(reader.pages)<1: raise ValueError("PDF has no pages")
            # Force each page dictionary to be parsed.
            for page in reader.pages: _=page.mediabox
            result.update(valid=True,reason="PDF parsed; pages="+str(len(reader.pages)))
        except Exception as e: result["reason"]="PDF parser: "+str(e)[:300]
        return result
    if ext in {".docx",".xlsx",".pptx",".odt",".ods",".odp",".zip"}:
        try:
            with zipfile.ZipFile(io.BytesIO(data)) as z:
                bad=z.testzip()
                if bad: raise ValueError("CRC failure: "+bad)
                names=set(z.namelist())
                required={".docx":{"[Content_Types].xml","word/document.xml"},
                          ".xlsx":{"[Content_Types].xml","xl/workbook.xml"},
                          ".pptx":{"[Content_Types].xml","ppt/presentation.xml"},
                          ".odt":{"mimetype","content.xml"},
                          ".ods":{"mimetype","content.xml"},
                          ".odp":{"mimetype","content.xml"}}.get(ext,set())
                missing=required-names
                if missing: raise ValueError("missing package entries: "+", ".join(sorted(missing)))
                if ext in {".odt",".ods",".odp"} and z.read("mimetype").decode("ascii","replace") not in {
                    "application/vnd.oasis.opendocument.text","application/vnd.oasis.opendocument.spreadsheet","application/vnd.oasis.opendocument.presentation"}:
                    raise ValueError("invalid ODF mimetype")
                result.update(valid=True,reason="ZIP structure and CRC verified")
        except Exception as e: result["reason"]="ZIP/package: "+str(e)[:300]
        return result
    if ext in {".doc",".xls",".ppt"}:
        if not data.startswith(bytes.fromhex("D0CF11E0A1B11AE1")):
            result["reason"]="missing OLE compound-file signature"; return result
        try:
            import olefile
            if not olefile.isOleFile(io.BytesIO(data)): raise ValueError("invalid OLE compound file")
            ole=olefile.OleFileIO(io.BytesIO(data))
            streams=ole.listdir(streams=True,storages=False)
            ole.close()
            if not streams: raise ValueError("OLE file has no streams")
            result.update(valid=True,reason="OLE compound file parsed; streams="+str(len(streams)))
        except Exception as e: result["reason"]="OLE parser: "+str(e)[:300]
        return result
    if ext==".rtf":
        stripped=data.lstrip()
        if not stripped.startswith(b"{\\rtf") or not stripped.rstrip().endswith(b"}"):
            result["reason"]="invalid RTF opening/closing structure"
        else: result.update(valid=True,reason="RTF envelope verified")
        return result
    if ext==".txt":
        try: data.decode("utf-8-sig")
        except UnicodeDecodeError:
            try: data.decode("cp1252")
            except UnicodeDecodeError as e:
                result["reason"]="not decodable as UTF-8 or Windows-1252"; return result
        if b"\x00" in data: result["reason"]="contains NUL bytes"
        else: result.update(valid=True,reason="text decodes; manual semantic review still required")
        return result
    result["reason"]="unsupported extension"
    return result

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--root",default=str(ROOT))
    ap.add_argument("--out",default=str(OUT))
    args=ap.parse_args()
    root=Path(args.root)
    files=sorted(p for p in root.rglob("*") if p.is_file() and p.suffix.lower() in EXTS)
    rows=[]
    for p in files:
        try: rows.append(check(p))
        except Exception as e: rows.append({"path":p.as_posix(),"extension":p.suffix.lower(),"bytes":p.stat().st_size,"valid":False,"reason":"audit exception: "+str(e)[:300]})
    counts={}
    for ext in sorted(EXTS):
        subset=[r for r in rows if r["extension"]==ext]
        if subset: counts[ext]={"files":len(subset),"valid":sum(r["valid"] for r in subset),"invalid":sum(not r["valid"] for r in subset)}
    report={"audited_utc":datetime.now(timezone.utc).isoformat(),"root":str(root),
            "files_examined":len(rows),"valid":sum(r["valid"] for r in rows),
            "invalid":sum(not r["valid"] for r in rows),"by_extension":counts,"files":rows}
    out=Path(args.out); out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({k:report[k] for k in ("audited_utc","files_examined","valid","invalid","by_extension")},indent=2))
    print("Detailed audit:",out)
    return 1 if report["invalid"] else 0
if __name__=="__main__": raise SystemExit(main())
