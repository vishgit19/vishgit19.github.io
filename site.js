const openedForPrint = new Set();

window.addEventListener("beforeprint", () => {
  for (const section of document.querySelectorAll("details:not([open])")) {
    openedForPrint.add(section);
    section.open = true;
  }
});

window.addEventListener("afterprint", () => {
  for (const section of openedForPrint) section.open = false;
  openedForPrint.clear();
});
