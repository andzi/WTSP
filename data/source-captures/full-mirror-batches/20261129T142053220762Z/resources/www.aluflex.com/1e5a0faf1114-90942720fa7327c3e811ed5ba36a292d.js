jQuery(document).ready(function($){const rfqBtn=document.querySelector(".rfq-btn");const dynaMakerIframe=document.getElementById('dynamaker-iframe');const configArtNo=document.querySelector(".config-artno");const configInfo=document.querySelector(".config-info");function addConfigurationToSite(data){if(data.isValid&&data.articles.length>0){const article=data.articles[0];document.querySelector(".config-alert").style.display="none";rfqBtn.removeAttribute("disabled");const sku=document.querySelector(".sku_wrapper .sku");sku.innerHTML=article.articleNumber;configArtNo.value=article.articleNumber;let attributeRows='';if(article.articleAttributes&&article.articleAttributes.length>0){article.articleAttributes.forEach(attr=>{attributeRows+=`
                    <tr>
                        <td>
                            <strong>${attr.description}:</strong>
                        </td>
                        <td>
                            ${attr.value} ${attr.unit}
                        </td>
                    </tr>`})}
configInfo.innerHTML=`
                <table style="float:left; clear:both;">
                    <tr>
                        <td>
                            <strong>Art. no:</strong>
                        </td>
                        <td class="">
                            ${article.articleNumber}
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <strong>Details</strong>
                        </td>
                        <td></td>
                    </tr>
                    ${attributeRows}
                </table>
            `}else{document.querySelector(".config-alert").style.display="block";rfqBtn.setAttribute("disabled","disabled");configInfo.innerHTML="";configArtNo.innerHTML=""}}
if(dynaMakerIframe){window.addEventListener('message',(event)=>{if(event.origin==='https://deployed.dynamaker.com'){var data=JSON.parse(event.data);addConfigurationToSite(data)}},!1)}})
;