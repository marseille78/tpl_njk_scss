# tpl_njk_scss

## Структура проекта

```
normalize.css - Підключається як стороння бібліотека в lib.min.css

dev/         // SCSS-змінні
|
|– base/
|   |– base.scss            // Базові стилі
|   |– fonts.scss           // Міксін з підключення шрифтів
|   |– head.njk             // njk-макрос тега <head>
|   |– helpers.scss         // Класи-хелпери
|   |– icons.scss           // Підключення PNG-іконок
|   |– vars.scss            // SCSS-змінні
|   |– sprite.scss          // Налаштування PNG-спрайта (генерується у випадку необхідності)
|
|– components/              // Директорія компонентів. Кожен лежить у власній директорії
|
|- fonts/                   // Директорія для підключаємих шрифтів (Кожен у власній директорії)
|
|- icons/                   // Директорія для PNG-іконок, з яких генерується PNG-спрайт
|
|- img/                     // Директорія для зображень
|
|– layout/                  // Структурні елементи сторінок
|
|– pages/                   // Njk-файли, що відповідають за рендерінг одноіменних HTML-сторінок (index.njk => index.html, ...)
|
|- svg/                     // Директорія для SVG-файлів, з яких роблять SVG-спрайт
|
|– main.js                  // Основний JS-файл, до якого підключаються JS-файли компонентів (за допомогою ООП)
|
|- main.scss                // Основний SCSS-файл, до якого підключаються всі необхідні SCSS-файли
```

## Результат що отримуємо

```
app/
|
|- index.html               // HTML-сторінки
|
|- js/
|   |
|   |- main.js              // JS-файл зі скриптами користувача
|   |- libs.min.js          // Мініфікований JS-файл зі скриптами підключених бібліотек (за необхідністю)
|
|- css/
|   |
|   |- main.css             // CSS-файл зі стилями користувача
|   |- libs.min.css         // мініфікований CSS-файл зі стилями підключених бібліотек (за необхідністю)
|
|- img/                     // Зображення
|
|- fonts/                   // Шрифти (за необхідністю)
```

## NJK

### Визначення корньового каталогу

```js
nunjucksRender({
  path: ["dev/"],
});
```

### Шаблони

```njk
<!-- template.njk -->
<!-- Приймаємо змінну bodyClass -->

<!DOCTYPE html>
<html lang="en">

<head>
  <title>{{ data.title }}</title>
  <meta charset="utf-8" />
  <meta content="{{ data.author }}" name="author" />
  <meta content="{{ data.description }}" name="description" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta content="IE=edge" http-equiv="X-UA-Compatible" />
  <link rel="stylesheet" href="css/libs.min.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>

<body class="page page--{{bodyClass}}">
  {% block content %}{% endblock %}

  {% if hasJsLib %}
  <script src="js/libs.min.js"></script>
  {% endif %}

  <script src="js/main.js"></script>
</body>
</html>
```

```njk
<!-- page.njk -->
<!-- Визначаємо для шаблона змінну bodyClass -->

{% extends "templates/tpl-base.njk" %}

{% set bodyClass = "home" %}

{% block content %}
  <div>Block's content</div>
{% endblock %}
```

### Макроси

```njk
<!-- Імпорт -->

{% import "partials/head.njk" as head %}

<!-- Виклик -->

{{ head.head(dataHead) }}
```

### JS

```njk
<script>
{% raw %}
  const x = 1 + 2;
  console.log(x);
{% endraw %}
</script>
```

### Атрібути

1. **Через `if` прямо всередині тега**

Працює найчастіше, найчитабельніший варіант:

```njk
<div class="card" {% if isActive %}data-active="true"{% endif %}>
  Контент
</div>
```

2. **Через тернарний оператор**

```njk
{{ "true" if bool }}
```

```njk
{{ "true" if bool else "false" }}
```
