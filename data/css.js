ECO.course('css', {
  name: 'CSS', icon: '🎨', run: 'web', full: true,
  desc: ['Style websites with colors, layouts and effects.', 'Оформляйте сайты: цвета, макеты и эффекты.', 'Сомонаҳоро бо ранг, тарҳ ва эффектҳо оро диҳед.'],
  lessons: [
    {
      t: ['CSS Introduction', 'Введение в CSS', 'Муқаддима ба CSS'],
      b: [
        'CSS (Cascading Style Sheets) describes how HTML elements look: colors, fonts, spacing and layout. HTML builds the structure, CSS makes it beautiful.\n\nWith one CSS file you can change the look of a whole website. This saves a lot of work.',
        'CSS (каскадные таблицы стилей) описывает, как выглядят HTML-элементы: цвета, шрифты, отступы и расположение. HTML создаёт структуру, а CSS делает её красивой.\n\nОдним CSS-файлом можно изменить вид всего сайта. Это экономит много труда.',
        'CSS (ҷадвалҳои услубии каскадӣ) тасвир мекунад, ки элементҳои HTML чӣ гуна намоён мешаванд: рангҳо, ҳарфҳо, фосилаҳо ва ҷойгиршавӣ. HTML сохторро месозад, CSS онро зебо мекунад.\n\nБо як файли CSS намуди тамоми сомонаро иваз кардан мумкин аст. Ин меҳнати зиёдро сарфа мекунад.'
      ],
      code: '<style>\n  body { background-color: #f0fff4; font-family: Arial, sans-serif; }\n  h1 { color: green; text-align: center; }\n  p { font-size: 20px; }\n</style>\n<h1>Hello CSS</h1>\n<p>CSS changes how this page looks.</p>',
      q: [['What does CSS control?', 'Чем управляет CSS?', 'CSS чиро идора мекунад?'],
        [['The look of the page', 'Внешним видом страницы', 'Намуди саҳифа'], ['The internet speed', 'Скоростью интернета', 'Суръати интернет'], ['The school database', 'Школьной базой данных', 'Пойгоҳи додаҳои мактаб']], 0],
      x: [['Make all h1 headings green.', 'Сделайте все заголовки h1 зелёными.', 'Ҳамаи сарлавҳаҳои h1-ро сабз кунед.'], 'h1 { ___: green; }', ['color']]
    },
    {
      t: ['CSS Syntax and Selectors', 'Синтаксис и селекторы', 'Синтаксис ва селекторҳо'],
      b: [
        'A CSS rule has a **selector** and a **declaration block**: `h1 { color: blue; }`. The selector chooses which elements to style. Each declaration is a `property: value;` pair.\n\nCommon selectors: an element name (`p`), a class with a dot (`.note`), an id with a hash (`#title`), and a group with commas (`h1, h2`).',
        'Правило CSS состоит из **селектора** и **блока объявлений**: `h1 { color: blue; }`. Селектор выбирает, какие элементы оформлять. Каждое объявление — пара `свойство: значение;`.\n\nЧастые селекторы: имя элемента (`p`), класс с точкой (`.note`), id с решёткой (`#title`) и группа через запятую (`h1, h2`).',
        'Қоидаи CSS аз **селектор** ва **блоки эълонҳо** иборат аст: `h1 { color: blue; }`. Селектор интихоб мекунад, ки кадом элементҳо оро дода шаванд. Ҳар эълон ҷуфти `хосият: қимат;` аст.\n\nСелекторҳои маъмул: номи элемент (`p`), синф бо нуқта (`.note`), id бо аломати # (`#title`) ва гурӯҳ бо вергул (`h1, h2`).'
      ],
      code: '<style>\n  p { color: #333; }\n  .note { background: yellow; }\n  #title { color: green; }\n  h2, h3 { font-family: Georgia, serif; }\n</style>\n<h1 id="title">Selectors</h1>\n<h2>Group selector</h2>\n<p>Normal paragraph.</p>\n<p class="note">Paragraph with the class "note".</p>',
      q: [['How do you select elements with class="box"?', 'Как выбрать элементы с class="box"?', 'Элементҳоро бо class="box" чӣ тавр интихоб мекунанд?'],
        ['#box', '.box', 'box'], 1],
      x: [['Select the element with id="menu".', 'Выберите элемент с id="menu".', 'Элементро бо id="menu" интихоб кунед.'], '___menu { color: red; }', ['#']]
    },
    {
      t: ['How to Add CSS', 'Как подключить CSS', 'Чӣ тавр CSS-ро илова кардан'],
      b: [
        'There are three ways to add CSS:\n\n**Inline** — with the `style` attribute on one element. **Internal** — inside a `<style>` element in the `<head>`. **External** — in a separate `.css` file, linked with `<link rel="stylesheet" href="style.css">`.\n\nExternal CSS is the best choice for real websites, because many pages can share one file.',
        'Есть три способа подключить CSS:\n\n**Встроенный** — атрибут `style` у одного элемента. **Внутренний** — внутри элемента `<style>` в `<head>`. **Внешний** — в отдельном файле `.css`, подключённом через `<link rel="stylesheet" href="style.css">`.\n\nДля настоящих сайтов лучше внешний CSS: один файл используют многие страницы.',
        'Се роҳи илова кардани CSS вуҷуд дорад:\n\n**Дохилисатрӣ** — атрибути `style` дар як элемент. **Дохилӣ** — дар дохили элементи `<style>` дар `<head>`. **Берунӣ** — дар файли алоҳидаи `.css`, ки бо `<link rel="stylesheet" href="style.css">` пайваст карда мешавад.\n\nБарои сомонаҳои воқеӣ CSS-и берунӣ беҳтар аст, зеро бисёр саҳифаҳо як файлро истифода мебаранд.'
      ],
      code: '<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    h1 { color: green; }\n  </style>\n</head>\n<body>\n  <h1>Internal CSS</h1>\n  <p style="color: white; background: black;">Inline CSS</p>\n</body>\n</html>',
      q: [['Which way is best for a big website?', 'Какой способ лучше для большого сайта?', 'Барои сомонаи калон кадом роҳ беҳтар аст?'],
        [['Inline CSS', 'Встроенный CSS', 'CSS-и дохилисатрӣ'], ['Internal CSS', 'Внутренний CSS', 'CSS-и дохилӣ'], ['External CSS', 'Внешний CSS', 'CSS-и берунӣ']], 2],
      x: [['Link an external style sheet.', 'Подключите внешний файл стилей.', 'Файли услубии беруниро пайваст кунед.'], '<link rel="___" href="style.css">', ['stylesheet']]
    },
    {
      t: ['CSS Colors', 'Цвета в CSS', 'Рангҳо дар CSS'],
      b: [
        'Colors can be written in several ways: by **name** (`red`, `green`), as **HEX** (`#00aa55`), as **RGB** (`rgb(0, 170, 85)`), or with transparency as **RGBA** (`rgba(0, 0, 0, 0.5)`).\n\n`color` sets the text color, `background-color` sets the background, and `border-color` sets the border color.',
        'Цвета записываются несколькими способами: **названием** (`red`, `green`), в **HEX** (`#00aa55`), в **RGB** (`rgb(0, 170, 85)`) или с прозрачностью в **RGBA** (`rgba(0, 0, 0, 0.5)`).\n\n`color` задаёт цвет текста, `background-color` — цвет фона, `border-color` — цвет рамки.',
        'Рангҳоро бо якчанд роҳ навиштан мумкин аст: бо **ном** (`red`, `green`), бо **HEX** (`#00aa55`), бо **RGB** (`rgb(0, 170, 85)`) ё бо шаффофият бо **RGBA** (`rgba(0, 0, 0, 0.5)`).\n\n`color` ранги матнро, `background-color` ранги заминаро ва `border-color` ранги ҳошияро муайян мекунад.'
      ],
      code: '<style>\n  .a { color: white; background-color: black; }\n  .b { color: #00aa55; }\n  .c { background-color: rgb(255, 220, 0); }\n  .d { background-color: rgba(0, 128, 0, 0.3); }\n  p { padding: 8px; }\n</style>\n<p class="a">Color name</p>\n<p class="b">HEX color</p>\n<p class="c">RGB color</p>\n<p class="d">RGBA with transparency</p>',
      q: [['Which property sets the background color?', 'Какое свойство задаёт цвет фона?', 'Кадом хосият ранги заминаро муайян мекунад?'],
        ['text-background', 'background-color', 'color'], 1],
      x: [['Write white as a HEX color.', 'Запишите белый цвет в HEX.', 'Ранги сафедро бо HEX нависед.'], 'body { background-color: ___; }', ['#ffffff', '#fff', '#FFFFFF', '#FFF']]
    },
    {
      t: ['CSS Backgrounds', 'Фоны в CSS', 'Заминаҳо дар CSS'],
      b: [
        'Background properties decorate elements. `background-color` fills with one color. `background-image: url("photo.jpg")` adds a picture. `background-repeat`, `background-size` and `background-position` control how the picture is shown.\n\nA **gradient** is a smooth change between colors: `background: linear-gradient(to right, black, green);`.',
        'Свойства фона украшают элементы. `background-color` заливает одним цветом. `background-image: url("photo.jpg")` добавляет картинку. `background-repeat`, `background-size` и `background-position` управляют тем, как она показывается.\n\n**Градиент** — плавный переход между цветами: `background: linear-gradient(to right, black, green);`.',
        'Хосиятҳои замина элементҳоро оро медиҳанд. `background-color` бо як ранг пур мекунад. `background-image: url("photo.jpg")` тасвир илова мекунад. `background-repeat`, `background-size` ва `background-position` нишон додани тасвирро идора мекунанд.\n\n**Градиент** гузариши ҳамвор байни рангҳо аст: `background: linear-gradient(to right, black, green);`.'
      ],
      code: '<style>\n  .box {\n    height: 120px;\n    color: white;\n    padding: 16px;\n    background: linear-gradient(to right, black, green);\n  }\n</style>\n<div class="box">Gradient background</div>',
      q: [['What is a gradient?', 'Что такое градиент?', 'Градиент чист?'],
        [['A smooth change between colors', 'Плавный переход между цветами', 'Гузариши ҳамвор байни рангҳо'], ['A thick border around a box', 'Толстая рамка вокруг блока', 'Ҳошияи ғафс дар атрофи қуттӣ'], ['A special font for headings', 'Особый шрифт для заголовков', 'Ҳарфи махсус барои сарлавҳаҳо']], 0],
      x: [['Stop the background picture from repeating.', 'Запретите повтор фоновой картинки.', 'Такрори тасвири заминаро манъ кунед.'], 'background-repeat: ___;', ['no-repeat']]
    },
    {
      t: ['Text and Fonts', 'Текст и шрифты', 'Матн ва ҳарфҳо'],
      b: [
        'Text properties: `text-align` (left, center, right), `text-decoration` (underline, none), `text-transform` (uppercase), `line-height` and `letter-spacing`.\n\nFont properties: `font-family` chooses the font, `font-size` sets the size (for example `18px`), `font-weight` makes text bold, and `font-style: italic` makes it italic. Always give a backup font, such as `Arial, sans-serif`.',
        'Свойства текста: `text-align` (left, center, right), `text-decoration` (underline, none), `text-transform` (uppercase), `line-height` и `letter-spacing`.\n\nСвойства шрифта: `font-family` выбирает шрифт, `font-size` задаёт размер (например, `18px`), `font-weight` делает текст жирным, `font-style: italic` — курсивным. Всегда указывайте запасной шрифт, например `Arial, sans-serif`.',
        'Хосиятҳои матн: `text-align` (left, center, right), `text-decoration` (underline, none), `text-transform` (uppercase), `line-height` ва `letter-spacing`.\n\nХосиятҳои ҳарф: `font-family` ҳарфро интихоб мекунад, `font-size` андозаро муайян мекунад (масалан `18px`), `font-weight` матнро ғафс ва `font-style: italic` моил мекунад. Ҳамеша ҳарфи эҳтиётӣ нишон диҳед, масалан `Arial, sans-serif`.'
      ],
      code: '<style>\n  h1 { font-family: Georgia, serif; text-align: center; text-transform: uppercase; }\n  p { font-size: 18px; line-height: 1.6; }\n  a { text-decoration: none; font-weight: bold; color: green; }\n</style>\n<h1>Text styles</h1>\n<p>This paragraph has a bigger font and more space between lines.</p>\n<a href="#">A link without underline</a>',
      q: [['Which property centers text?', 'Какое свойство выравнивает текст по центру?', 'Кадом хосият матнро дар марказ ҷойгир мекунад?'],
        ['text-align', 'font-style', 'text-transform'], 0],
      x: [['Make the text bold.', 'Сделайте текст жирным.', 'Матнро ғафс кунед.'], 'p { font-___: bold; }', ['weight']]
    },
    {
      t: ['The Box Model', 'Блочная модель', 'Модели қуттӣ'],
      b: [
        'Every element is a box made of four layers: **content** (text or image), **padding** (space inside the border), **border** (a line around the padding) and **margin** (space outside the border).\n\nAdd `box-sizing: border-box;` so that padding and border are included in the width you set. This makes sizes easier to control.',
        'Каждый элемент — это блок из четырёх слоёв: **содержимое** (текст или картинка), **padding** (внутренний отступ до рамки), **border** (рамка) и **margin** (внешний отступ за рамкой).\n\nДобавьте `box-sizing: border-box;`, чтобы padding и рамка входили в заданную ширину. Так размеры проще контролировать.',
        'Ҳар элемент қуттие аз чор қабат аст: **мундариҷа** (матн ё тасвир), **padding** (фосилаи дохилӣ то ҳошия), **border** (ҳошия) ва **margin** (фосилаи берун аз ҳошия).\n\n`box-sizing: border-box;`-ро илова кунед, то padding ва ҳошия дар паҳнои муайяншуда ҳисоб шаванд. Ин идораи андозаҳоро осон мекунад.'
      ],
      code: '<style>\n  .box {\n    width: 220px;\n    padding: 20px;\n    border: 5px solid green;\n    margin: 30px;\n    box-sizing: border-box;\n    background: #f0fff4;\n  }\n</style>\n<div class="box">Content inside the box</div>',
      q: [['Which layer is the space outside the border?', 'Какой слой — это отступ снаружи рамки?', 'Кадом қабат фосилаи берун аз ҳошия аст?'],
        ['padding', 'content', 'margin'], 2],
      x: [['Add space inside the border.', 'Добавьте отступ внутри рамки.', 'Дар дохили ҳошия фосила илова кунед.'], '.box { ___: 20px; }', ['padding']]
    },
    {
      t: ['Borders and Shadows', 'Рамки и тени', 'Ҳошияҳо ва сояҳо'],
      b: [
        'The `border` shorthand sets width, style and color in one line: `border: 2px solid black;`. Styles include `solid`, `dashed`, `dotted` and `double`.\n\n`border-radius` makes corners round; `border-radius: 50%` turns a square into a circle. `box-shadow` adds a shadow: `box-shadow: 0 4px 10px rgba(0,0,0,0.3);`.',
        'Краткое свойство `border` задаёт толщину, стиль и цвет в одной строке: `border: 2px solid black;`. Стили: `solid`, `dashed`, `dotted`, `double`.\n\n`border-radius` скругляет углы; `border-radius: 50%` превращает квадрат в круг. `box-shadow` добавляет тень: `box-shadow: 0 4px 10px rgba(0,0,0,0.3);`.',
        'Хосияти кӯтоҳи `border` ғафсӣ, услуб ва рангро дар як сатр муайян мекунад: `border: 2px solid black;`. Услубҳо: `solid`, `dashed`, `dotted`, `double`.\n\n`border-radius` кунҷҳоро мудаввар мекунад; `border-radius: 50%` мураббаъро ба доира табдил медиҳад. `box-shadow` соя илова мекунад: `box-shadow: 0 4px 10px rgba(0,0,0,0.3);`.'
      ],
      code: '<style>\n  div { width: 120px; height: 120px; margin: 12px; display: inline-block; }\n  .a { border: 3px dashed green; }\n  .b { border: 3px solid black; border-radius: 16px; }\n  .c { background: green; border-radius: 50%; box-shadow: 0 6px 14px rgba(0,0,0,0.4); }\n</style>\n<div class="a"></div><div class="b"></div><div class="c"></div>',
      q: [['Which value makes a square into a circle?', 'Какое значение превращает квадрат в круг?', 'Кадом қимат мураббаъро ба доира табдил медиҳад?'],
        ['border-radius: 50%', 'border: circle', 'border-style: round'], 0],
      x: [['Make a dotted border.', 'Сделайте пунктирную рамку из точек.', 'Ҳошияи нуқтадор созед.'], 'border: 2px ___ black;', ['dotted']]
    },
    {
      t: ['Width, Height and Display', 'Ширина, высота и display', 'Паҳно, баландӣ ва display'],
      b: [
        '`width` and `height` set the size of an element. Use `max-width` so that an element can shrink on small screens.\n\nThe `display` property decides how an element is shown. `block` starts on a new line and takes the full width. `inline` stays in the line and ignores width and height. `inline-block` stays in the line but accepts width and height. `none` hides the element.',
        '`width` и `height` задают размер элемента. Используйте `max-width`, чтобы элемент мог уменьшаться на маленьких экранах.\n\nСвойство `display` определяет, как показывается элемент. `block` начинается с новой строки и занимает всю ширину. `inline` остаётся в строке и игнорирует ширину и высоту. `inline-block` остаётся в строке, но принимает ширину и высоту. `none` скрывает элемент.',
        '`width` ва `height` андозаи элементро муайян мекунанд. `max-width`-ро истифода баред, то элемент дар экранҳои хурд хурд шуда тавонад.\n\nХосияти `display` нишон додани элементро муайян мекунад. `block` аз сатри нав оғоз шуда, тамоми паҳноро мегирад. `inline` дар сатр мемонад ва паҳно ва баландиро ба назар намегирад. `inline-block` дар сатр мемонад, вале паҳно ва баландиро қабул мекунад. `none` элементро пинҳон мекунад.'
      ],
      code: '<style>\n  .block { display: block; background: #d9f7e3; margin: 4px 0; }\n  .inline { display: inline-block; width: 90px; height: 50px; background: black; color: white; }\n  .hidden { display: none; }\n</style>\n<span class="block">I am now a block.</span>\n<div class="inline">One</div>\n<div class="inline">Two</div>\n<p class="hidden">You cannot see me.</p>',
      q: [['Which value hides an element?', 'Какое значение скрывает элемент?', 'Кадом қимат элементро пинҳон мекунад?'],
        ['display: block', 'display: hidden', 'display: none'], 2],
      x: [['Keep the element in the line but allow width.', 'Оставьте элемент в строке, но разрешите ширину.', 'Элементро дар сатр нигоҳ доред, вале паҳноро иҷозат диҳед.'], 'display: ___;', ['inline-block']]
    },
    {
      t: ['CSS Flexbox', 'Flexbox в CSS', 'Flexbox дар CSS'],
      b: [
        'Flexbox arranges items in a row or a column. Add `display: flex;` to the parent container.\n\n`flex-direction` chooses row or column. `justify-content` moves items along the main line (`center`, `space-between`). `align-items` aligns them on the other axis. `gap` adds space between items, and `flex-wrap: wrap` lets them go to a new line.',
        'Flexbox располагает элементы в строку или в столбец. Добавьте `display: flex;` родительскому контейнеру.\n\n`flex-direction` выбирает строку или столбец. `justify-content` двигает элементы по главной оси (`center`, `space-between`). `align-items` выравнивает их по другой оси. `gap` добавляет промежутки, а `flex-wrap: wrap` разрешает перенос на новую строку.',
        'Flexbox элементҳоро дар сатр ё сутун ҷойгир мекунад. Ба контейнери волидайн `display: flex;` илова кунед.\n\n`flex-direction` сатр ё сутунро интихоб мекунад. `justify-content` элементҳоро дар тири асосӣ ҳаракат медиҳад (`center`, `space-between`). `align-items` онҳоро дар тири дигар баробар мекунад. `gap` фосила илова мекунад ва `flex-wrap: wrap` ба сатри нав гузаштанро иҷозат медиҳад.'
      ],
      code: '<style>\n  .row {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 10px;\n    background: #111;\n    padding: 10px;\n  }\n  .row div { background: #22c55e; color: black; padding: 20px; flex: 1; text-align: center; }\n</style>\n<div class="row">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</div>',
      q: [['What do you add to the parent to use Flexbox?', 'Что добавить родителю, чтобы использовать Flexbox?', 'Барои истифодаи Flexbox ба волидайн чӣ илова мекунанд?'],
        ['display: flex', 'flex: parent', 'position: flex'], 0],
      x: [['Put the items in a column.', 'Расположите элементы в столбец.', 'Элементҳоро дар сутун ҷойгир кунед.'], 'flex-direction: ___;', ['column']]
    },
    {
      t: ['CSS Grid', 'CSS Grid', 'CSS Grid'],
      b: [
        'CSS Grid creates two-dimensional layouts with rows and columns. Add `display: grid;` to the container.\n\n`grid-template-columns: 1fr 1fr 1fr;` makes three equal columns (`fr` means a fraction of the free space). `repeat(3, 1fr)` is a shorter way to write the same. `gap` sets the space between cells.',
        'CSS Grid создаёт двумерные макеты из строк и столбцов. Добавьте `display: grid;` контейнеру.\n\n`grid-template-columns: 1fr 1fr 1fr;` создаёт три равных столбца (`fr` — доля свободного места). `repeat(3, 1fr)` — более короткая запись того же. `gap` задаёт расстояние между ячейками.',
        'CSS Grid тарҳҳои дученака аз сатрҳо ва сутунҳо месозад. Ба контейнер `display: grid;` илова кунед.\n\n`grid-template-columns: 1fr 1fr 1fr;` се сутуни баробар месозад (`fr` ҳиссаи ҷойи холӣ аст). `repeat(3, 1fr)` навишти кӯтоҳтари ҳамин аст. `gap` фосилаи байни катакҳоро муайян мекунад.'
      ],
      code: '<style>\n  .grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 8px;\n  }\n  .grid div { background: black; color: #22c55e; padding: 24px; text-align: center; }\n</style>\n<div class="grid">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>',
      q: [['What does 1fr mean?', 'Что означает 1fr?', '1fr чӣ маъно дорад?'],
        [['One pixel on the screen', 'Один пиксель на экране', 'Як пиксел дар экран'], ['One part of the free space', 'Одну долю свободного места', 'Як ҳиссаи ҷойи холӣ'], ['One full row of the grid', 'Одну целую строку сетки', 'Як сатри пурраи тӯр']], 1],
      x: [['Make the container a grid.', 'Сделайте контейнер сеткой.', 'Контейнерро ба тӯр табдил диҳед.'], '.grid { display: ___; }', ['grid']]
    },
    {
      t: ['Responsive Design', 'Адаптивный дизайн', 'Тарҳи мутобиқшаванда'],
      b: [
        'A responsive website looks good on phones, tablets and computers. First add the viewport tag to the `<head>`: `<meta name="viewport" content="width=device-width, initial-scale=1">`.\n\nThen use **media queries**: `@media (max-width: 600px) { ... }`. The rules inside only work when the screen is 600px wide or less. Resize the result window to test it.',
        'Адаптивный сайт хорошо выглядит на телефонах, планшетах и компьютерах. Сначала добавьте в `<head>` тег viewport: `<meta name="viewport" content="width=device-width, initial-scale=1">`.\n\nЗатем используйте **медиазапросы**: `@media (max-width: 600px) { ... }`. Правила внутри работают, только когда ширина экрана 600px или меньше. Измените ширину окна результата, чтобы проверить.',
        'Сомонаи мутобиқшаванда дар телефон, планшет ва компютер хуб намоён мешавад. Аввал ба `<head>` теги viewport илова кунед: `<meta name="viewport" content="width=device-width, initial-scale=1">`.\n\nБаъд **дархостҳои медиа**-ро истифода баред: `@media (max-width: 600px) { ... }`. Қоидаҳои дохили он танҳо вақте кор мекунанд, ки паҳнои экран 600px ё камтар бошад. Барои санҷиш андозаи равзанаи натиҷаро иваз кунед.'
      ],
      code: '<style>\n  body { background: white; font-family: Arial, sans-serif; }\n  .cards { display: flex; gap: 10px; }\n  .cards div { flex: 1; background: #22c55e; padding: 20px; }\n  @media (max-width: 600px) {\n    body { background: black; color: white; }\n    .cards { flex-direction: column; }\n  }\n</style>\n<h2>Make the window narrow</h2>\n<div class="cards"><div>A</div><div>B</div><div>C</div></div>',
      q: [['What is used to change styles for small screens?', 'Что используют, чтобы менять стили для маленьких экранов?', 'Барои иваз кардани услубҳо дар экранҳои хурд чиро истифода мебаранд?'],
        [['Media queries', 'Медиазапросы', 'Дархостҳои медиа'], ['HTML tables', 'HTML-таблицы', 'Ҷадвалҳои HTML'], ['CSS comments', 'CSS-комментарии', 'Шарҳҳои CSS']], 0],
      x: [['Complete the media query.', 'Допишите медиазапрос.', 'Дархости медиаро пурра кунед.'], '@___ (max-width: 600px) { body { font-size: 14px; } }', ['media']]
    }
  ]
});
