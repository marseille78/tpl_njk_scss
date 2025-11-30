# Dropdown

## HTML

```njk
<!-- Дані -->

{% set dataDropdown = {
  list: [
    {
      value: "travel",
      label: "Заметки путешественника"
    },
    {
      value: "lessons",
      label: "Конспекты по учебе",
      selected: true
    },
    {
      value: "photo",
      label: "Фотоальбом"
    },
    {
      value: "sports",
      label: "Дневник спортсмена"
    }
  ]
} %}

<!-- ... -->

<!-- Підключення -->
{% import "components/dropdown/dropdown.njk" as dropdown %}

<!-- ... -->

{{ dropdown.main(dataDropdown) }}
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
