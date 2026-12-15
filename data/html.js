ECO.course('html', {
  name: 'HTML', icon: '🌐', run: 'web', full: true,
  desc: ['Build the structure of web pages.', 'Создавайте структуру веб-страниц.', 'Сохтори саҳифаҳои вебро созед.'],
  lessons: [
    {
      t: ['HTML Introduction', 'Введение в HTML', 'Муқаддима ба HTML'],
      b: [
        'HTML (HyperText Markup Language) is the standard language for creating web pages. It describes the **structure** of a page: headings, paragraphs, links, images and more.\n\nHTML uses **elements**. An element usually has a start tag, content and an end tag: `<p>Hello</p>`. The browser reads the tags and shows the content.',
        'HTML (язык гипертекстовой разметки) — это стандартный язык для создания веб-страниц. Он описывает **структуру** страницы: заголовки, абзацы, ссылки, изображения и многое другое.\n\nHTML состоит из **элементов**. Обычно у элемента есть открывающий тег, содержимое и закрывающий тег: `<p>Привет</p>`. Браузер читает теги и показывает содержимое.',
        'HTML (забони аломатгузории гипематн) забони стандартӣ барои сохтани саҳифаҳои веб аст. Он **сохтори** саҳифаро тасвир мекунад: сарлавҳаҳо, бандҳо, пайвандҳо, тасвирҳо ва ғайра.\n\nHTML аз **элементҳо** иборат аст. Одатан элемент теги кушоянда, мундариҷа ва теги пӯшанда дорад: `<p>Салом</p>`. Браузер тегҳоро хонда, мундариҷаро нишон медиҳад.'
      ],
      code: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, ECOCODE!</h1>\n  <p>This is my first web page.</p>\n</body>\n</html>',
      q: [['What does HTML describe?', 'Что описывает HTML?', 'HTML чиро тасвир мекунад?'],
        [['The colors of a page', 'Цвета страницы', 'Рангҳои саҳифа'], ['The structure of a page', 'Структуру страницы', 'Сохтори саҳифа'], ['The speed of a page', 'Скорость страницы', 'Суръати саҳифа']], 1],
      x: [['Complete the tag for a paragraph.', 'Допишите тег абзаца.', 'Теги бандро пурра кунед.'], '<___>This is a paragraph.</p>', ['p']]
    },
    {
      t: ['Document Structure', 'Структура документа', 'Сохтори ҳуҷҷат'],
      b: [
        'Every HTML page has the same basic structure:\n\n`<!DOCTYPE html>` tells the browser this is an HTML5 page. `<html>` is the root element. `<head>` holds information about the page, such as the `<title>`. `<body>` holds everything that is visible on the page.\n\nSave the file with the `.html` extension, for example `index.html`, and open it in a browser.',
        'У каждой HTML-страницы одинаковая базовая структура:\n\n`<!DOCTYPE html>` сообщает браузеру, что это страница HTML5. `<html>` — корневой элемент. `<head>` содержит сведения о странице, например `<title>`. `<body>` содержит всё, что видно на странице.\n\nСохраните файл с расширением `.html`, например `index.html`, и откройте его в браузере.',
        'Ҳар саҳифаи HTML сохтори асосии якхела дорад:\n\n`<!DOCTYPE html>` ба браузер мегӯяд, ки ин саҳифаи HTML5 аст. `<html>` элементи решагӣ аст. `<head>` маълумот дар бораи саҳифаро нигоҳ медорад, масалан `<title>`. `<body>` ҳамаи он чизеро дорад, ки дар саҳифа намоён аст.\n\nФайлро бо пасванди `.html` нигоҳ доред, масалан `index.html`, ва онро дар браузер кушоед.'
      ],
      code: '<!DOCTYPE html>\n<html>\n<head>\n  <title>School Page</title>\n</head>\n<body>\n  <h1>Lyceum Adolat</h1>\n  <p>Welcome to our school website.</p>\n</body>\n</html>',
      q: [['Where does visible content go?', 'Куда помещается видимое содержимое?', 'Мундариҷаи намоён куҷо ҷойгир мешавад?'],
        ['<head>', '<title>', '<body>'], 2],
      x: [['Which element holds the page title shown in the browser tab?', 'Какой элемент задаёт название страницы во вкладке браузера?', 'Кадом элемент номи саҳифаро дар варақаи браузер нишон медиҳад?'], '<___>School Page</title>', ['title']]
    },
    {
      t: ['Elements and Attributes', 'Элементы и атрибуты', 'Элементҳо ва атрибутҳо'],
      b: [
        'An **attribute** gives extra information about an element. Attributes are written inside the start tag as `name="value"`.\n\nFor example, `href` sets the address of a link, `src` sets the file of an image, and `style` adds CSS to one element. Some elements, like `<br>` and `<img>`, are **empty**: they have no end tag.',
        '**Атрибут** даёт элементу дополнительную информацию. Атрибуты пишутся внутри открывающего тега в виде `имя="значение"`.\n\nНапример, `href` задаёт адрес ссылки, `src` — файл изображения, а `style` добавляет CSS одному элементу. Некоторые элементы, например `<br>` и `<img>`, **пустые**: у них нет закрывающего тега.',
        '**Атрибут** ба элемент маълумоти иловагӣ медиҳад. Атрибутҳо дар дохили теги кушоянда ҳамчун `ном="қимат"` навишта мешаванд.\n\nМасалан, `href` суроғаи пайвандро, `src` файли тасвирро муайян мекунад, `style` бошад ба як элемент CSS илова мекунад. Баъзе элементҳо, ба монанди `<br>` ва `<img>`, **холӣ** мебошанд: онҳо теги пӯшанда надоранд.'
      ],
      code: '<p style="color:green;">This paragraph is green.</p>\n<p title="A tooltip">Move the mouse over me.</p>\n<p>Line one<br>Line two</p>',
      q: [['Where are attributes written?', 'Где пишутся атрибуты?', 'Атрибутҳо дар куҷо навишта мешаванд?'],
        [['Inside the start tag', 'Внутри открывающего тега', 'Дар дохили теги кушоянда'], ['Inside the end tag', 'Внутри закрывающего тега', 'Дар дохили теги пӯшанда'], ['After the element', 'После элемента', 'Баъд аз элемент']], 0],
      x: [['Add the attribute that shows a tooltip.', 'Добавьте атрибут, который показывает подсказку.', 'Атрибутеро илова кунед, ки маслиҳатро нишон медиҳад.'], '<p ___="Hello">Hover me</p>', ['title']]
    },
    {
      t: ['Headings and Paragraphs', 'Заголовки и абзацы', 'Сарлавҳаҳо ва бандҳо'],
      b: [
        'HTML has six headings, from `<h1>` (most important) to `<h6>` (least important). Use `<h1>` once for the main title of the page.\n\nText is written in paragraphs with `<p>`. The browser adds space before and after each paragraph. Extra spaces and new lines inside the code are ignored; use `<br>` for a line break and `<hr>` for a horizontal line.',
        'В HTML шесть уровней заголовков: от `<h1>` (самый важный) до `<h6>` (наименее важный). Используйте `<h1>` один раз — для главного заголовка страницы.\n\nТекст пишется в абзацах `<p>`. Браузер добавляет отступы до и после каждого абзаца. Лишние пробелы и переносы строк в коде игнорируются; для переноса используйте `<br>`, а для горизонтальной линии — `<hr>`.',
        'HTML шаш сатҳи сарлавҳа дорад: аз `<h1>` (муҳимтарин) то `<h6>` (камаҳамияттарин). `<h1>`-ро як маротиба барои сарлавҳаи асосии саҳифа истифода баред.\n\nМатн дар бандҳои `<p>` навишта мешавад. Браузер пеш ва баъд аз ҳар банд фосила илова мекунад. Фосилаҳо ва сатрҳои иловагӣ дар код ба назар гирифта намешаванд; барои сатри нав `<br>` ва барои хати уфуқӣ `<hr>`-ро истифода баред.'
      ],
      code: '<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<p>A paragraph of text.</p>\n<hr>\n<p>Another paragraph.</p>',
      q: [['Which heading is the most important?', 'Какой заголовок самый важный?', 'Кадом сарлавҳа муҳимтарин аст?'],
        ['<h6>', '<h1>', '<h3>'], 1],
      x: [['Create the smallest heading.', 'Создайте самый маленький заголовок.', 'Хурдтарин сарлавҳаро созед.'], '<___>Small title</h6>', ['h6']]
    },
    {
      t: ['Text Formatting', 'Форматирование текста', 'Форматкунии матн'],
      b: [
        'HTML has elements that give text a special meaning or look:\n\n`<b>` and `<strong>` make text bold (`<strong>` means important). `<i>` and `<em>` make text italic (`<em>` means emphasis). `<mark>` highlights text, `<small>` makes it smaller, `<sub>` and `<sup>` write subscript and superscript, for example H₂O and x².',
        'В HTML есть элементы, которые придают тексту особый смысл или вид:\n\n`<b>` и `<strong>` делают текст жирным (`<strong>` означает «важно»). `<i>` и `<em>` делают текст курсивом (`<em>` означает выделение). `<mark>` выделяет текст цветом, `<small>` уменьшает его, `<sub>` и `<sup>` пишут нижний и верхний индекс, например H₂O и x².',
        'HTML элементҳое дорад, ки ба матн маънои махсус ё намуди дигар медиҳанд:\n\n`<b>` ва `<strong>` матнро ғафс мекунанд (`<strong>` маънои «муҳим»-ро дорад). `<i>` ва `<em>` матнро моил мекунанд (`<em>` таъкидро нишон медиҳад). `<mark>` матнро бо ранг ҷудо мекунад, `<small>` онро хурд мекунад, `<sub>` ва `<sup>` индекси поён ва болоро менависанд, масалан H₂O ва x².'
      ],
      code: '<p><strong>Important:</strong> bring your notebook.</p>\n<p>This word is <em>emphasized</em>.</p>\n<p>Do not forget your <mark>homework</mark>.</p>\n<p>Water is H<sub>2</sub>O and 5<sup>2</sup> = 25.</p>',
      q: [['Which element marks text as important?', 'Какой элемент отмечает текст как важный?', 'Кадом элемент матнро ҳамчун муҳим қайд мекунад?'],
        ['<small>', '<strong>', '<sub>'], 1],
      x: [['Highlight the word "test".', 'Выделите цветом слово «test».', 'Калимаи «test»-ро бо ранг ҷудо кунед.'], 'Tomorrow we have a <___>test</mark>.', ['mark']]
    },
    {
      t: ['HTML Links', 'Ссылки в HTML', 'Пайвандҳо дар HTML'],
      b: [
        'Links are made with the `<a>` element. The `href` attribute holds the address the link goes to. The text between the tags is what the user clicks.\n\nTo open a link in a new tab, add `target="_blank"`. A link can also go to a part of the same page with `href="#id"`, or start an email with `href="mailto:name@example.com"`.',
        'Ссылки создаются элементом `<a>`. Атрибут `href` содержит адрес, куда ведёт ссылка. Текст между тегами — это то, на что нажимает пользователь.\n\nЧтобы открыть ссылку в новой вкладке, добавьте `target="_blank"`. Ссылка может вести на часть той же страницы (`href="#id"`) или открывать письмо (`href="mailto:name@example.com"`).',
        'Пайвандҳо бо элементи `<a>` сохта мешаванд. Атрибути `href` суроғаеро нигоҳ медорад, ки пайванд ба он мебарад. Матни байни тегҳо он чизест, ки корбар пахш мекунад.\n\nБарои кушодани пайванд дар варақаи нав `target="_blank"`-ро илова кунед. Пайванд метавонад ба қисми ҳамин саҳифа (`href="#id"`) барад ё мактуб кушояд (`href="mailto:name@example.com"`).'
      ],
      code: '<a href="https://www.wikipedia.org">Visit Wikipedia</a>\n<br><br>\n<a href="https://www.wikipedia.org" target="_blank">Open in a new tab</a>\n<br><br>\n<a href="mailto:teacher@example.com">Email the teacher</a>',
      q: [['Which attribute holds the link address?', 'Какой атрибут содержит адрес ссылки?', 'Кадом атрибут суроғаи пайвандро дорад?'],
        ['src', 'link', 'href'], 2],
      x: [['Make the link open in a new tab.', 'Сделайте так, чтобы ссылка открывалась в новой вкладке.', 'Пайвандро дар варақаи нав кушоед.'], '<a href="page.html" target="___">Open</a>', ['_blank']]
    },
    {
      t: ['HTML Images', 'Изображения в HTML', 'Тасвирҳо дар HTML'],
      b: [
        'Images are added with the empty element `<img>`. The `src` attribute is the path or address of the image file. The `alt` attribute is a short text that describes the image; it is shown if the image cannot load and is read by screen readers.\n\nUse `width` and `height` (or CSS) to set the size.',
        'Изображения добавляются пустым элементом `<img>`. Атрибут `src` — путь или адрес файла изображения. Атрибут `alt` — короткое описание картинки: он показывается, если картинка не загрузилась, и читается программами для незрячих.\n\nРазмер задаётся атрибутами `width` и `height` (или с помощью CSS).',
        'Тасвирҳо бо элементи холии `<img>` илова карда мешаванд. Атрибути `src` роҳ ё суроғаи файли тасвир аст. Атрибути `alt` тавсифи кӯтоҳи тасвир аст: агар тасвир бор нашавад, нишон дода мешавад ва барномаҳо барои нобиноён онро мехонанд.\n\nАндозаро бо `width` ва `height` (ё бо CSS) муайян кунед.'
      ],
      code: '<h2>Our planet</h2>\n<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/320px-The_Earth_seen_from_Apollo_17.jpg" alt="Planet Earth seen from space" width="240">\n<p>Change the width to 120 and run again.</p>',
      q: [['Why do we use the alt attribute?', 'Зачем нужен атрибут alt?', 'Атрибути alt барои чӣ лозим аст?'],
        [['To describe the image', 'Чтобы описать изображение', 'Барои тавсифи тасвир'], ['To make the image bigger', 'Чтобы увеличить изображение', 'Барои калон кардани тасвир'], ['To add a border', 'Чтобы добавить рамку', 'Барои илова кардани ҳошия']], 0],
      x: [['Set the image file.', 'Укажите файл изображения.', 'Файли тасвирро муайян кунед.'], '<img ___="cat.jpg" alt="A cat">', ['src']]
    },
    {
      t: ['HTML Lists', 'Списки в HTML', 'Рӯйхатҳо дар HTML'],
      b: [
        'HTML has two main kinds of lists. An **unordered list** `<ul>` shows items with bullets. An **ordered list** `<ol>` shows items with numbers. Each item goes inside `<li>`.\n\nLists can be nested: put a new `<ul>` or `<ol>` inside an `<li>`.',
        'В HTML есть два основных вида списков. **Маркированный список** `<ul>` показывает пункты с точками. **Нумерованный список** `<ol>` показывает пункты с номерами. Каждый пункт пишется внутри `<li>`.\n\nСписки можно вкладывать: поместите новый `<ul>` или `<ol>` внутрь `<li>`.',
        'HTML ду намуди асосии рӯйхат дорад. **Рӯйхати беномер** `<ul>` бандҳоро бо нуқтаҳо нишон медиҳад. **Рӯйхати рақамдор** `<ol>` бандҳоро бо рақамҳо нишон медиҳад. Ҳар банд дар дохили `<li>` навишта мешавад.\n\nРӯйхатҳоро дар дохили якдигар гузоштан мумкин аст: `<ul>` ё `<ol>`-и навро дар дохили `<li>` гузоред.'
      ],
      code: '<h3>School subjects</h3>\n<ul>\n  <li>Mathematics</li>\n  <li>ICT</li>\n  <li>English</li>\n</ul>\n<h3>Morning steps</h3>\n<ol>\n  <li>Wake up</li>\n  <li>Have breakfast</li>\n  <li>Go to school</li>\n</ol>',
      q: [['Which element creates a numbered list?', 'Какой элемент создаёт нумерованный список?', 'Кадом элемент рӯйхати рақамдор месозад?'],
        ['<ul>', '<li>', '<ol>'], 2],
      x: [['Add a list item.', 'Добавьте пункт списка.', 'Банди рӯйхатро илова кунед.'], '<ul>\n  <___>Apple</li>\n</ul>', ['li']]
    },
    {
      t: ['HTML Tables', 'Таблицы в HTML', 'Ҷадвалҳо дар HTML'],
      b: [
        'A table is made with `<table>`. Each row is a `<tr>` (table row). Header cells use `<th>` and are bold by default. Normal cells use `<td>` (table data).\n\nTables are good for data such as timetables and marks. Use CSS to add borders, because tables have no borders by default.',
        'Таблица создаётся элементом `<table>`. Каждая строка — это `<tr>`. Ячейки заголовка — `<th>`, по умолчанию они жирные. Обычные ячейки — `<td>`.\n\nТаблицы подходят для данных, например расписания и оценок. Рамки добавляйте через CSS, потому что по умолчанию у таблиц их нет.',
        'Ҷадвал бо элементи `<table>` сохта мешавад. Ҳар сатр `<tr>` аст. Катакҳои сарлавҳа `<th>` мебошанд ва бо нобаёнӣ ғафс навишта мешаванд. Катакҳои оддӣ `<td>` мебошанд.\n\nҶадвалҳо барои маълумот, масалан ҷадвали дарсҳо ва баҳоҳо, мувофиқанд. Ҳошияҳоро бо CSS илова кунед, зеро ҷадвалҳо бо нобаёнӣ ҳошия надоранд.'
      ],
      code: '<style>\n  table, th, td { border: 1px solid black; border-collapse: collapse; padding: 6px; }\n</style>\n<table>\n  <tr><th>Name</th><th>Mark</th></tr>\n  <tr><td>Ali</td><td>9</td></tr>\n  <tr><td>Madina</td><td>10</td></tr>\n</table>',
      q: [['Which element creates a table row?', 'Какой элемент создаёт строку таблицы?', 'Кадом элемент сатри ҷадвалро месозад?'],
        ['<tr>', '<td>', '<th>'], 0],
      x: [['Make a header cell.', 'Создайте ячейку заголовка.', 'Катаки сарлавҳаро созед.'], '<tr><___>Name</th></tr>', ['th']]
    },
    {
      t: ['HTML Forms', 'Формы в HTML', 'Формаҳо дар HTML'],
      b: [
        'Forms collect information from users. A form starts with `<form>`. Inside it, `<input>` creates fields. The `type` attribute decides the kind of field: `text`, `password`, `email`, `number`, `checkbox`, `radio` and more.\n\nUse `<label for="id">` to describe each field, and `<button>` to send the form.',
        'Формы собирают информацию от пользователей. Форма начинается с `<form>`. Внутри неё `<input>` создаёт поля. Атрибут `type` определяет вид поля: `text`, `password`, `email`, `number`, `checkbox`, `radio` и другие.\n\nДля подписи поля используйте `<label for="id">`, а для отправки формы — `<button>`.',
        'Формаҳо аз корбарон маълумот ҷамъ мекунанд. Форма бо `<form>` оғоз мешавад. Дар дохили он `<input>` майдонҳо месозад. Атрибути `type` навъи майдонро муайян мекунад: `text`, `password`, `email`, `number`, `checkbox`, `radio` ва ғайра.\n\nБарои номгузории майдон `<label for="id">` ва барои фиристодани форма `<button>`-ро истифода баред.'
      ],
      code: '<form>\n  <label for="name">Your name:</label><br>\n  <input type="text" id="name" placeholder="Ali"><br><br>\n  <label for="age">Age:</label><br>\n  <input type="number" id="age" min="5" max="18"><br><br>\n  <input type="checkbox" id="news"> <label for="news">Send me news</label><br><br>\n  <button type="submit">Send</button>\n</form>',
      q: [['Which attribute sets the kind of input field?', 'Какой атрибут задаёт вид поля ввода?', 'Кадом атрибут навъи майдони воридро муайян мекунад?'],
        ['name', 'type', 'kind'], 1],
      x: [['Make a password field.', 'Создайте поле для пароля.', 'Майдони паролро созед.'], '<input type="___">', ['password']]
    },
    {
      t: ['Semantic Elements', 'Семантические элементы', 'Элементҳои маъноӣ'],
      b: [
        'Semantic elements tell the browser and the reader what each part of the page means. `<header>` is the top of a page, `<nav>` holds navigation links, `<main>` holds the main content, `<section>` groups related content, `<article>` is a complete piece of content, and `<footer>` is the bottom of a page.\n\nSemantic HTML helps search engines and screen readers understand your page.',
        'Семантические элементы сообщают браузеру и читателю, что означает каждая часть страницы. `<header>` — верх страницы, `<nav>` — навигационные ссылки, `<main>` — основное содержимое, `<section>` группирует связанное содержимое, `<article>` — законченный материал, `<footer>` — низ страницы.\n\nСемантический HTML помогает поисковым системам и программам для незрячих понимать страницу.',
        'Элементҳои маъноӣ ба браузер ва хонанда мегӯянд, ки ҳар қисми саҳифа чӣ маъно дорад. `<header>` қисми болоии саҳифа, `<nav>` пайвандҳои навигатсионӣ, `<main>` мундариҷаи асосӣ, `<section>` мундариҷаи ба ҳам алоқамандро гурӯҳ мекунад, `<article>` маводи пурра ва `<footer>` қисми поёнии саҳифа аст.\n\nHTML-и маъноӣ ба системаҳои ҷустуҷӯ ва барномаҳо барои нобиноён барои фаҳмидани саҳифа кӯмак мекунад.'
      ],
      code: '<header><h1>My Blog</h1></header>\n<nav><a href="#">Home</a> | <a href="#">About</a></nav>\n<main>\n  <article>\n    <h2>My first post</h2>\n    <p>Today I learned semantic HTML.</p>\n  </article>\n</main>\n<footer><p>© 2026 My Blog</p></footer>',
      q: [['Which element holds navigation links?', 'Какой элемент содержит навигационные ссылки?', 'Кадом элемент пайвандҳои навигатсиониро дорад?'],
        ['<nav>', '<main>', '<footer>'], 0],
      x: [['Wrap the bottom of the page.', 'Оберните нижнюю часть страницы.', 'Қисми поёнии саҳифаро печонед.'], '<___><p>© 2026</p></footer>', ['footer']]
    },
    {
      t: ['Div, Span and Classes', 'Div, span и классы', 'Div, span ва синфҳо'],
      b: [
        '`<div>` is a **block** container: it starts on a new line and takes the full width. `<span>` is an **inline** container: it stays inside a line of text. Both have no meaning by themselves; we use them to group content for styling.\n\nThe `class` attribute gives elements a name, so CSS can style many elements at once. The `id` attribute gives one unique name to one element.',
        '`<div>` — **блочный** контейнер: он начинается с новой строки и занимает всю ширину. `<span>` — **строчный** контейнер: он остаётся внутри строки текста. Сами по себе они не несут смысла; их используют, чтобы сгруппировать содержимое для оформления.\n\nАтрибут `class` даёт элементам имя, чтобы CSS мог оформить сразу много элементов. Атрибут `id` даёт одному элементу уникальное имя.',
        '`<div>` контейнери **блокӣ** аст: он аз сатри нав оғоз шуда, тамоми паҳноро мегирад. `<span>` контейнери **сатрӣ** аст: он дар дохили сатри матн мемонад. Онҳо худ маъно надоранд; мо онҳоро барои гурӯҳбандии мундариҷа ҷиҳати ороиш истифода мебарем.\n\nАтрибути `class` ба элементҳо ном медиҳад, то CSS якбора бисёр элементҳоро оро диҳад. Атрибути `id` ба як элемент номи ягона медиҳад.'
      ],
      code: '<style>\n  .card { background: #e8f8ee; padding: 10px; margin: 6px; border-radius: 8px; }\n  .green { color: green; font-weight: bold; }\n</style>\n<div class="card">First card</div>\n<div class="card">Second card with a <span class="green">green word</span>.</div>',
      q: [['Which attribute can be used by many elements for the same style?', 'Какой атрибут могут использовать многие элементы для одинакового стиля?', 'Кадом атрибутро бисёр элементҳо барои як услуб истифода бурда метавонанд?'],
        ['id', 'class', 'href'], 1],
      x: [['Use an inline container.', 'Используйте строчный контейнер.', 'Контейнери сатриро истифода баред.'], 'I like <___ class="green">ICT</span>.', ['span']]
    }
  ]
});
