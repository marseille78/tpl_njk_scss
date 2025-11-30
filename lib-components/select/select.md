# Select

## HTML

```njk
<!-- Дані -->

{% set dataSelect = {
  list: [
    {
      value: "0",
      label: "Заметки путешественника"
    },
    {
      value: "1",
      label: "Конспекты по учебе",
      selected: true
    },
    {
      value: "2",
      label: "Фотоальбом"
    },
    {
      value: "3",
      label: "Дневник спортсмена"
    }
  ]
} %}

<!-- ... -->

<!-- Підключення -->
{% import "components/select/select.njk" as select %}

<!-- ... -->

{{ select.main(dataSelect) }}
```

## JS

```js
// Підключення

/*************
 * Dropdown
 ************/
(function () {
  var dropdownList = document.querySelectorAll("[data-dropdown]");
  if (dropdownList.length > 0) {
    dropdownList.forEach(function (item) {
      return new Dropdown(item);
    });
  }
})();
```
