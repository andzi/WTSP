/* Created by Content Blocks */

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const main = document.getElementById("main");
  const header = document.getElementById("header");

//change header to white of hero has solid color


  // Remove margin-top for main if Hero is present
  if (main) {
    const mainFirstElement = main.firstElementChild;


    // Add inner shadow and make header white for photo hero

    const triggerWhiteHeaderClasses = ["bg-color-ul", "bg-color-red", "bg-color-black", "bg-color-bios","bg-color-chemia", "bg-color-eksoc","bg-color-filo", "bg-color-filhist", "bg-color-wfis", "bg-color-math","bg-color-geo","bg-color-wnow","bg-color-wpia","bg-color-wz","bg-color-unit-bul"];
        const matchesAny = triggerWhiteHeaderClasses.some(cls => mainFirstElement.classList.contains(cls));
    if (matchesAny) {
      header.classList.add("header--white");
    }

  }

});
