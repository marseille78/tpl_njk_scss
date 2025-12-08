class Countdown {
  constructor(el, timePoint) {
    this.el = el;
    this.timePoint = new Date(timePoint);
    this.elDays = this.el.querySelector("[data-countdown-days]");
    this.elHours = this.el.querySelector("[data-countdown-hours]");
    this.elMinutes = this.el.querySelector("[data-countdown-minutes]");
    this.elSeconds = this.el.querySelector("[data-countdown-seconds]");

    this.init();
  }

  init() {
    this.updateValue();
    setInterval(() => {
      this.updateValue();
    }, 1000);
  }
  updateValue() {
    const currentTime = new Date();
    const diff = this.timePoint - currentTime;
    this.elDays.innerHTML = this.formatValue(this.getDaysLeft(diff));
    this.elHours.innerHTML = this.formatValue(this.getHoursLeft(diff));
    this.elMinutes.innerHTML = this.formatValue(this.getMinutesLeft(diff));
    this.elSeconds.innerHTML = this.formatValue(this.getSecondsLeft(diff));
  }
  getDaysLeft(diff) {
    return Math.floor(diff / 1000 / 60 / 60 / 24);
  }
  getHoursLeft(diff) {
    return Math.floor(diff / 1000 / 60 / 60) % 24;
  }
  getMinutesLeft(diff) {
    return Math.floor(diff / 1000 / 60) % 60;
  }
  getSecondsLeft(diff) {
    return Math.floor(diff / 1000) % 60;
  }
  formatValue(value) {
    return value < 10 ? "0" + value : value;
  }
}
