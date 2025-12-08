# Countdown

## HTML

```njk
<!-- Дані -->

{% set dataCountdown = {
  title: "до Нового Года осталось:"
} %}

<!-- ... -->

<!-- Підключення -->
{% import "components/countdown/countdown.njk" as countdown %}

<!-- ... -->

{{ countdown.main(dataCountdown) }}
```

## JS

```js
// Підключення

/*************
 * Countdown
 ************/
(function () {
  const timesPoint = [new Date(`January 01 2026 00:00:00`)];
  const blocksCountdown = document.querySelectorAll("[data-countdown]");
  console.log("blocksCountdown", blocksCountdown);

  if (blocksCountdown.length > 0) {
    blocksCountdown.forEach((item, idx) => {
      new Countdown(item, timesPoint[idx]);
    });
  }
})();
```
