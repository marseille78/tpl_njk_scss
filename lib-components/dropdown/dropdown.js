class Dropdown {
  constructor(el) {
    this.el = el;
    this.btnToggle = this.el.querySelector("[data-dropdown-toggle]");
    this.listOptions = this.el.querySelectorAll("li");
    this.field = this.el.querySelector("input");

    this.init();
  }
  init() {
    this.toggleView = this.toggleView.bind(this);
    this.changeValue = this.changeValue.bind(this);

    this.initiateValue();

    this.btnToggle.addEventListener("click", this.toggleView);
    this.listOptions.forEach((item) => {
      item.addEventListener("click", this.changeValue);
    });

    document.addEventListener("click", (e) => {
      if (e.target !== this.btnToggle) {
        this.hideList();
      }
    });

    document.addEventListener("keydown", ({ code }) => {
      if (code === "Escape" || code === "Tab") {
        this.hideList();
      }
    });
  }
  initiateValue() {
    this.listOptions.forEach((item) => {
      if (item.classList.contains("active")) {
        this.changeValue({ target: item });
      }
    });
  }
  toggleView() {
    this.el.classList.toggle("opened");
  }
  changeValue({ target }) {
    const text = target.innerText;
    const currentValue = target.dataset.value;
    this.btnToggle.innerHTML = text;
    this.field.value = currentValue;
    this.clearFocuses();
    target.classList.add("active");
    this.hideList();
  }
  clearFocuses() {
    this.listOptions.forEach((item) => item.classList.remove("active"));
  }
  hideList() {
    this.el.classList.remove("opened");
  }
}
