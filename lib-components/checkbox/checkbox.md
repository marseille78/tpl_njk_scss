# Checkbox

## HTML

```njk
<!-- Дані -->

{% set dataCheckbox = [
  {
    name: 'category',
    value: '0',
    label: 'Заметки программиста',
    checked: true
  },
  {
    name: 'category',
    value: '1',
    label: 'Заметки путешественника',
    checked: false
  }

  <!-- ... -->

  <!-- Підключення -->
  {% import "components/checkbox/checkbox.njk" as checkbox %}

  <!-- ... -->

  {{ checkbox.main(dataCheckbox) }}
] %}
```
