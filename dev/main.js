document.addEventListener("DOMContentLoaded", function () {
  /*************************
   * Resize Browser Window
   ************************/

  window.addEventListener("resize", () => {
    document.querySelectorAll(".opened").forEach((el) => {
      el.classList.remove("opened");
    });
  });

  // /*************
  //  * Dropdown
  //  ************/
  // (function () {
  //   const dropdownList = document.querySelectorAll("[data-dropdown]");

  //   if (dropdownList.length > 0) {
  //     dropdownList.forEach((item) => new Dropdown(item));
  //   }
  // })();
});
