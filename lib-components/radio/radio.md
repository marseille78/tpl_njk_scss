# Radio

## HTML

```njk
<!-- Дані -->

{% set dataRadio = [
  {
    name: 'category',
    value: 0,
    label: 'Заметки программиста',
    checked: true
  },
  {
    name: 'category',
    value: 1,
    label: 'Заметки путешественника',
    checked: false
  }
] %}

<!-- ... -->

<!-- Підключення -->
{% import "components/radio/radio.njk" as radio %}

<!-- ... -->

{{ radio.radio(dataRadio) }}
```
