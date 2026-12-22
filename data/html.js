ECO.course("html", {
 "name": "HTML",
 "icon": "🌐",
 "run": "web",
 "full": true,
 "desc": [
  "Build the structure of web pages – from your first tag to a full portfolio website.",
  "Создавайте структуру веб-страниц.",
  "Сохтори саҳифаҳои вебро созед."
 ],
 "lessons": [
  {
   "t": "HTML Introduction",
   "ch": "HTML Basics",
   "b": "**HTML** (HyperText Markup Language) is the standard language for creating web pages. Every website you visit – Google, YouTube, Wikipedia – is built with HTML.\n\nHTML describes the **structure** of a page. It tells the browser: \"this is a heading\", \"this is a paragraph\", \"this is a link\", \"this is an image\".\n\n## What is an HTML element?\nAn element is usually made of a **start tag**, some **content** and an **end tag**:\n\n```html\n<h1>My First Heading</h1>\n```\n\n- `<h1>` is the start tag\n- `My First Heading` is the content\n- `</h1>` is the end tag (it has a slash `/`)\n\n## HTML, CSS and JavaScript\n- **HTML** builds the structure (the walls of a house)\n- **CSS** adds the design (colors, fonts, layout)\n- **JavaScript** adds behaviour (clicks, animations, games)\n\n> Tip: click **Try it Yourself** under every example. Change the code, click **Run** and see what happens. This is the fastest way to learn!",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n\n</body>\n</html>",
   "ex": [
    [
     "A small page about you",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello! I am Zarina</h1>\n  <p>I am 12 years old.</p>\n  <p>I live in Dushanbe and I love computers.</p>\n</body>\n</html>"
    ],
    [
     "Several headings and paragraphs",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h1>My School</h1>\n  <p>Our school has 24 computers.</p>\n  <h2>Our subjects</h2>\n  <p>ICT, Mathematics, English and Physics.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Complete the end tag of the heading.",
    "<h1>Welcome to ECOCODE<___h1>",
    [
     "/"
    ]
   ],
   "xs": [
    [
     "Which tag makes a paragraph? Write the tag name.",
     "<___>This is a paragraph.</p>",
     [
      "p"
     ]
    ],
    [
     "What does HTML stand for? Write the last word.",
     "HyperText Markup ___",
     [
      "Language"
     ]
    ]
   ],
   "q": [
    "What does HTML describe on a web page?",
    [
     "The colors and fonts only",
     "The structure of the page",
     "The speed of the internet"
    ],
    1
   ]
  },
  {
   "t": "HTML Editors and Your First Page",
   "ch": "HTML Basics",
   "b": "You can write HTML in any **text editor**. You do not need special programs.\n\n## Popular editors\n- **Notepad** (Windows) or **TextEdit** (Mac) – very simple\n- **Visual Studio Code** – free, professional, with colors and auto-complete\n- **ECOCODE Code Lab** – write and run code right in your browser\n\n## Make your first page on a computer\n1. Open Notepad (or VS Code).\n2. Write the HTML code from the example below.\n3. Click **File → Save As** and name the file `index.html`.\n4. Choose encoding **UTF-8** (important for Russian and Tajik letters).\n5. Double-click the file – it opens in your browser!\n\n> The file name must end with `.html` (or `.htm`). The main page of a website is usually called `index.html`.\n\n## Look at the source of any page\nIn the browser press **Ctrl + U** to see the HTML of any website, or right-click and choose **Inspect** to see the elements.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>It works!</h1>\n  <p>I made this page myself.</p>\n</body>\n</html>",
   "ex": [
    [
     "A page in Tajik and Russian (UTF-8)",
     "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Салом</title>\n</head>\n<body>\n  <h1>Салом, дунё!</h1>\n  <p>Привет, мир!</p>\n</body>\n</html>"
    ],
    [
     "Your page with a title in the browser tab",
     "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Farrukh's Homepage</title>\n</head>\n<body>\n  <h1>Welcome to my homepage</h1>\n  <p>Look at the browser tab: the title is there.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Complete the file extension for an HTML page.",
    "index.___",
    [
     "html",
     "htm"
    ]
   ],
   "xs": [
    [
     "Which encoding should you use for Tajik and Russian letters?",
     "<meta charset=\"___\">",
     [
      "UTF-8",
      "utf-8",
      "utf8"
     ]
    ],
    [
     "Which keyboard shortcut shows the source code of a page? Write the letter.",
     "Ctrl + ___",
     [
      "U",
      "u"
     ]
    ]
   ],
   "q": [
    "What is the usual name of the main page of a website?",
    [
     "home.txt",
     "main.doc",
     "index.html"
    ],
    2
   ]
  },
  {
   "t": "HTML Document Structure",
   "ch": "HTML Basics",
   "b": "Every HTML page has the same basic structure. Learn it once and you will use it forever.\n\n```html\n<!DOCTYPE html>\n<html>\n  <head> ... information about the page ... </head>\n  <body> ... what people see ... </body>\n</html>\n```\n\n- `<!DOCTYPE html>` tells the browser: \"this is a modern HTML5 page\". It is always the first line.\n- `<html>` is the **root** element – it contains everything.\n- `<head>` contains information **about** the page: the title, the encoding, links to CSS files. It is not shown on the page.\n- `<title>` is the text in the browser tab and in Google results.\n- `<body>` contains **everything visible**: headings, text, images, links, buttons.\n\n## The lang attribute\nTell the browser and screen readers the language of your page:\n\n```html\n<html lang=\"en\">   <!-- English -->\n<html lang=\"ru\">   <!-- Russian -->\n<html lang=\"tg\">   <!-- Tajik -->\n```\n\n> Elements inside other elements are called **nested** elements. The `<body>` is nested inside `<html>`. Always close the inner element before the outer one.",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Document structure</title>\n</head>\n<body>\n  <h1>The body is visible</h1>\n  <p>The head is not visible, but the title is in the tab.</p>\n</body>\n</html>",
   "ex": [
    [
     "A Tajik page with lang=\"tg\"",
     "<!DOCTYPE html>\n<html lang=\"tg\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Мактаби ман</title>\n</head>\n<body>\n  <h1>Мактаби ман</h1>\n  <p>Ман дар синфи шашум мехонам.</p>\n</body>\n</html>"
    ],
    [
     "Correct nesting",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>This is <b>bold</b> text – b is closed before p.</p>\n  <p>Good: &lt;p&gt;&lt;b&gt;...&lt;/b&gt;&lt;/p&gt;</p>\n  <p>Wrong: &lt;p&gt;&lt;b&gt;...&lt;/p&gt;&lt;/b&gt;</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element contains everything that is visible on the page?",
    "<___>\n  <h1>Hello</h1>\n</body>",
    [
     "body"
    ]
   ],
   "xs": [
    [
     "Write the first line of every HTML5 page.",
     "<!___ html>",
     [
      "DOCTYPE",
      "doctype"
     ]
    ],
    [
     "Which element sets the text in the browser tab?",
     "<___>My Page</title>",
     [
      "title"
     ]
    ]
   ],
   "q": [
    "Where do you put the <title> element?",
    [
     "Inside the <head> element",
     "Inside the <p> element",
     "After the </html> tag"
    ],
    0
   ]
  },
  {
   "t": "HTML Elements",
   "ch": "HTML Basics",
   "b": "An **HTML element** is everything from the start tag to the end tag:\n\n```html\n<p>My paragraph</p>\n```\n\n## Nested elements\nElements can contain other elements. In fact, every page is a tree of nested elements:\n\n```html\n<body>\n  <h1>Title</h1>\n  <p>Text with <strong>important</strong> words.</p>\n</body>\n```\n\n## Empty (void) elements\nSome elements have **no content and no end tag**. They are called empty or void elements:\n\n- `<br>` – a line break\n- `<hr>` – a horizontal line\n- `<img>` – an image\n- `<input>` – an input field\n- `<meta>` – page information\n\n## Never skip the end tag\nBrowsers sometimes show a page even if you forget `</p>`, but the result can be wrong. **Always close your elements.**\n\n> HTML is **not case sensitive**: `<P>` and `<p>` work the same. But the standard is to use **lowercase** tags.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Elements</h1>\n  <p>This is a paragraph.<br>This is a new line in the same paragraph.</p>\n  <hr>\n  <p>The line above is made with the hr element.</p>\n</body>\n</html>",
   "ex": [
    [
     "A tree of nested elements",
     "<!DOCTYPE html>\n<html>\n<body>\n  <div>\n    <h2>Shopping list</h2>\n    <p>Buy <strong>bread</strong>, <em>milk</em> and apples.</p>\n  </div>\n</body>\n</html>"
    ],
    [
     "Empty elements br and hr",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Roses are red,<br>violets are blue,<br>HTML is easy<br>and so are you!</p>\n  <hr>\n  <p>End of the poem.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which empty element makes a line break?",
    "First line<___>Second line",
    [
     "br"
    ]
   ],
   "xs": [
    [
     "Which empty element draws a horizontal line?",
     "<p>Part 1</p>\n<___>\n<p>Part 2</p>",
     [
      "hr"
     ]
    ],
    [
     "Close the strong element correctly.",
     "<p>This is <strong>very important</___>.</p>",
     [
      "strong"
     ]
    ]
   ],
   "q": [
    "Which of these is an empty (void) element?",
    [
     "<p>",
     "<br>",
     "<h1>"
    ],
    1
   ]
  },
  {
   "t": "HTML Attributes",
   "ch": "HTML Basics",
   "b": "**Attributes** give extra information about an element. They are always written in the **start tag**, as `name=\"value\"`.\n\n```html\n<a href=\"https://www.google.com\">Go to Google</a>\n```\n\nHere `href` is the attribute name and `https://www.google.com` is the value.\n\n## Common attributes\n- `href` – the address of a link (`<a>`)\n- `src` – the file of an image (`<img>`)\n- `alt` – text if the image cannot be shown\n- `width` and `height` – size of an image\n- `style` – CSS styles for one element\n- `lang` – the language of the page\n- `title` – a tooltip that appears when you hover the mouse\n- `id` and `class` – names for CSS and JavaScript\n\n## Rules\n- Always use **lowercase** attribute names.\n- Always put values in **quotes**: `title=\"My tip\"`.\n- If the value has double quotes inside, use single quotes outside: `title='John \"Shotgun\" Nelson'`.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <a href=\"https://www.wikipedia.org\">Visit Wikipedia</a>\n  <p title=\"I am a tooltip!\">Hover your mouse over this paragraph.</p>\n  <img src=\"https://picsum.photos/id/1015/300/180\" alt=\"A river in the mountains\" width=\"300\" height=\"180\">\n</body>\n</html>",
   "ex": [
    [
     "The style attribute",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p style=\"color:green;\">This text is green.</p>\n  <p style=\"font-size:30px;\">This text is big.</p>\n  <p style=\"background-color:yellow;\">This text has a yellow background.</p>\n</body>\n</html>"
    ],
    [
     "The alt attribute when the image is missing",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>The file does not exist, so the browser shows the alt text:</p>\n  <img src=\"no-such-picture.jpg\" alt=\"Photo of our school building\" width=\"200\" height=\"120\">\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which attribute gives the address of a link?",
    "<a ___=\"https://ecocode.tj\">ECOCODE</a>",
    [
     "href"
    ]
   ],
   "xs": [
    [
     "Which attribute gives the file of an image?",
     "<img ___=\"cat.jpg\" alt=\"A cat\">",
     [
      "src"
     ]
    ],
    [
     "Which attribute shows a tooltip when you hover the mouse?",
     "<p ___=\"Hello!\">Hover me</p>",
     [
      "title"
     ]
    ]
   ],
   "q": [
    "Where are attributes written?",
    [
     "In the end tag",
     "After the end tag",
     "In the start tag"
    ],
    2
   ]
  },
  {
   "t": "HTML Headings",
   "ch": "HTML Basics",
   "b": "Headings are titles. HTML has six levels of headings, from `<h1>` (the most important) to `<h6>` (the least important).\n\n```html\n<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n...\n<h6>Heading 6</h6>\n```\n\n## Why headings are important\n- **Search engines** (like Google) use headings to understand your page.\n- **People** skim a page by reading the headings.\n- **Screen readers** (for blind users) jump from heading to heading.\n\n## Rules\n- Use only **one** `<h1>` per page – the main title.\n- Use `<h2>` for sections, `<h3>` for sub-sections, and so on.\n- Do not use headings just to make text **big** or **bold** – use CSS for that.\n\n> You can change the size of any heading with CSS: `<h1 style=\"font-size:60px;\">`.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Heading 1</h1>\n  <h2>Heading 2</h2>\n  <h3>Heading 3</h3>\n  <h4>Heading 4</h4>\n  <h5>Heading 5</h5>\n  <h6>Heading 6</h6>\n</body>\n</html>",
   "ex": [
    [
     "A well-structured article",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Tajikistan</h1>\n  <h2>Geography</h2>\n  <h3>Mountains</h3>\n  <p>More than 90% of the country is mountains.</p>\n  <h3>Rivers</h3>\n  <p>The biggest rivers are the Amu Darya and the Syr Darya.</p>\n  <h2>Culture</h2>\n  <p>Navruz is the most loved holiday.</p>\n</body>\n</html>"
    ],
    [
     "Changing the size of a heading",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h1 style=\"font-size:60px;\">Huge heading</h1>\n  <h2 style=\"font-size:16px;\">Small h2 heading</h2>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Write the tag for the most important heading.",
    "<___>My Website</h1>",
    [
     "h1"
    ]
   ],
   "xs": [
    [
     "Write the tag for the least important heading.",
     "<___>Small note</h6>",
     [
      "h6"
     ]
    ],
    [
     "How many h1 headings should a page usually have? Write a number.",
     "A page should have ___ h1 heading(s).",
     [
      "1",
      "one"
     ]
    ]
   ],
   "q": [
    "Which heading is the biggest by default?",
    [
     "<h1>",
     "<h6>",
     "<h3>"
    ],
    0
   ]
  },
  {
   "t": "HTML Paragraphs",
   "ch": "HTML Basics",
   "b": "The `<p>` element defines a **paragraph**. A paragraph always starts on a new line, and browsers add some space before and after it.\n\n## The browser ignores extra spaces and lines\nIf you write many spaces or new lines in your code, the browser shows **only one space**:\n\n```html\n<p>This    paragraph\n   has many    spaces.</p>\n```\n\n## Line breaks\nUse `<br>` for a new line **inside** a paragraph (for example in a poem or an address).\n\n## Horizontal rule\n`<hr>` draws a line to separate content (a change of topic).\n\n## Preformatted text\nThe `<pre>` element shows the text **exactly** as you write it – with all spaces and lines. It uses a monospace font. It is good for poems and code.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <p>This is a paragraph.</p>\n  <p>This is another paragraph.</p>\n  <p>This    paragraph\n     contains a lot of lines\n     but the browser ignores them.</p>\n</body>\n</html>",
   "ex": [
    [
     "An address with line breaks",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Lyceum \"Adolat\"<br>\n  Rudaki Avenue 10<br>\n  Dushanbe, Tajikistan</p>\n</body>\n</html>"
    ],
    [
     "The pre element keeps spaces",
     "<!DOCTYPE html>\n<html>\n<body>\n  <pre>\n    Name      Score\n    Ali       88\n    Madina    95\n  </pre>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element shows text exactly as written, with all spaces?",
    "<___>  A   B   C  </pre>",
    [
     "pre"
    ]
   ],
   "xs": [
    [
     "Complete the paragraph element.",
     "<___>Hello, world!</p>",
     [
      "p"
     ]
    ],
    [
     "Add a line break between the two lines.",
     "Line one<___>Line two",
     [
      "br"
     ]
    ]
   ],
   "q": [
    "What does the browser do with many spaces in a paragraph?",
    [
     "It shows all the spaces",
     "It shows only one space",
     "It shows an error"
    ],
    1
   ]
  },
  {
   "t": "HTML Text Formatting",
   "ch": "HTML Basics",
   "b": "HTML has special elements to give text a meaning or a look.\n\n## Formatting elements\n- `<b>` – **bold** text (just the look)\n- `<strong>` – **important** text (bold, and screen readers stress it)\n- `<i>` – *italic* text (a foreign word, a thought)\n- `<em>` – *emphasized* text (stressed)\n- `<mark>` – highlighted text\n- `<small>` – smaller text\n- `<del>` – deleted (crossed-out) text\n- `<ins>` – inserted (underlined) text\n- `<sub>` – subscript, like H₂O\n- `<sup>` – superscript, like x²\n\n> Use `<strong>` and `<em>` when the meaning is important. Use `<b>` and `<i>` only for the look.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <p><b>Bold</b> and <strong>strong</strong></p>\n  <p><i>Italic</i> and <em>emphasized</em></p>\n  <p>Do not forget to buy <mark>milk</mark> today.</p>\n  <p><small>This is small text.</small></p>\n</body>\n</html>",
   "ex": [
    [
     "Science formulas with sub and sup",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Water: H<sub>2</sub>O</p>\n  <p>Carbon dioxide: CO<sub>2</sub></p>\n  <p>Area of a square: a<sup>2</sup></p>\n  <p>Einstein: E = mc<sup>2</sup></p>\n</body>\n</html>"
    ],
    [
     "A price change with del and ins",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Price: <del>100 somoni</del> <ins>75 somoni</ins></p>\n  <p>My favorite color is <del>blue</del> <ins>green</ins>.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Write the element for important (strong) text.",
    "<___>Warning!</strong>",
    [
     "strong"
    ]
   ],
   "xs": [
    [
     "Write the element that makes x squared (superscript).",
     "x<___>2</sup>",
     [
      "sup"
     ]
    ],
    [
     "Write the element that highlights text.",
     "<___>highlighted</mark>",
     [
      "mark"
     ]
    ]
   ],
   "q": [
    "Which element is used for H2O, where 2 is lower?",
    [
     "<sup>",
     "<small>",
     "<sub>"
    ],
    2
   ]
  },
  {
   "t": "HTML Quotations and Citations",
   "ch": "HTML Basics",
   "b": "HTML has elements for quotes, abbreviations, addresses and the titles of works.\n\n- `<blockquote>` – a long quote from another source. The browser indents it. Use the `cite` attribute for the source address.\n- `<q>` – a short quote inside a sentence. The browser adds quotation marks.\n- `<abbr>` – an abbreviation, like `HTML` or `UN`. Use `title` for the full text.\n- `<address>` – contact information of the author or owner.\n- `<cite>` – the title of a creative work (a book, a song, a film).\n- `<bdo>` – changes the text direction (`dir=\"rtl\"` = right to left).\n\n> When you hover over an `<abbr>` with a `title`, the browser shows the full meaning.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <p>Here is a famous quote:</p>\n  <blockquote cite=\"https://en.wikipedia.org/wiki/Rudaki\">\n    Nothing in the world is better than knowledge.\n  </blockquote>\n  <p>The teacher said: <q>Practice every day.</q></p>\n</body>\n</html>",
   "ex": [
    [
     "Abbreviations with tooltips",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>The <abbr title=\"World Health Organization\">WHO</abbr> was founded in 1948.</p>\n  <p>We learn <abbr title=\"Information and Communication Technology\">ICT</abbr> at school.</p>\n</body>\n</html>"
    ],
    [
     "Address and cite",
     "<!DOCTYPE html>\n<html>\n<body>\n  <address>\n    Written by Firdavs.<br>\n    Visit us at: Lyceum \"Adolat\"<br>\n    Dushanbe, Tajikistan\n  </address>\n  <p><cite>Shahnameh</cite> was written by Ferdowsi.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element is for a short quote inside a sentence?",
    "He said: <___>Hello!</q>",
    [
     "q"
    ]
   ],
   "xs": [
    [
     "Which element is for an abbreviation?",
     "<___ title=\"United Nations\">UN</abbr>",
     [
      "abbr"
     ]
    ],
    [
     "Which element is for a long quote?",
     "<___>A long text from a book.</blockquote>",
     [
      "blockquote"
     ]
    ]
   ],
   "q": [
    "What does the browser add around the <q> element?",
    [
     "Quotation marks",
     "A red border",
     "A new heading"
    ],
    0
   ]
  },
  {
   "t": "HTML Comments",
   "ch": "HTML Basics",
   "b": "**Comments** are notes in your code. The browser does **not** show them on the page.\n\n```html\n<!-- This is a comment -->\n```\n\n## Why use comments?\n- To explain your code to other people (and to yourself next month).\n- To **hide** some code temporarily while you test the page.\n- To mark big parts of a page: `<!-- Header starts here -->`.\n\n## Multi-line comments\nA comment can be many lines long. Everything between `<!--` and `-->` is hidden.\n\n> Comments are hidden on the page, but anyone can see them with **Ctrl + U**. Never write passwords in comments!",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <!-- This is a comment. You cannot see it on the page. -->\n  <p>This is a paragraph.</p>\n  <!-- Remember to add more information here -->\n</body>\n</html>",
   "ex": [
    [
     "Hide some code while testing",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>This paragraph is visible.</p>\n  <!--\n  <p>This paragraph is hidden.</p>\n  <img src=\"photo.jpg\" alt=\"photo\">\n  -->\n  <p>This paragraph is also visible.</p>\n</body>\n</html>"
    ],
    [
     "Comments that mark parts of a page",
     "<!DOCTYPE html>\n<html>\n<body>\n  <!-- ===== HEADER ===== -->\n  <h1>My Blog</h1>\n  <!-- ===== MAIN TEXT ===== -->\n  <p>Today I learned HTML comments.</p>\n  <!-- ===== FOOTER ===== -->\n  <p><small>© 2026 My Blog</small></p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Complete the start of a comment.",
    "___ This is a note -->",
    [
     "<!--"
    ]
   ],
   "xs": [
    [
     "Complete the end of a comment.",
     "<!-- This is a note ___",
     [
      "-->"
     ]
    ],
    [
     "Can visitors see comments on the page? Write yes or no.",
     "Visitors see comments on the page: ___",
     [
      "no"
     ]
    ]
   ],
   "q": [
    "What happens to text inside <!-- and -->?",
    [
     "The browser shows it in red",
     "The browser does not show it",
     "The browser shows it as a heading"
    ],
    1
   ]
  },
  {
   "t": "HTML Colors",
   "ch": "HTML Basics",
   "b": "You can color text, backgrounds and borders. In HTML we use the `style` attribute with CSS properties:\n\n- `color` – the color of the text\n- `background-color` – the color of the background\n- `border` – a line around the element\n\n## Ways to write a color\n- **Name**: `red`, `green`, `forestgreen`, `purple`, `beige` (there are 140 names)\n- **HEX**: `#228b22` – red, green, blue in hexadecimal (00 to ff)\n- **RGB**: `rgb(34, 139, 34)` – red, green, blue from 0 to 255\n- **HSL**: `hsl(120, 61%, 34%)` – hue, saturation, lightness\n\nAll four colors in this list are the same forest green!\n\n> `#000000` is black and `#ffffff` is white. When all three numbers are equal, you get a gray color.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h1 style=\"background-color:forestgreen; color:beige;\">Forest green and beige</h1>\n  <p style=\"color:purple;\">Purple text</p>\n  <p style=\"border:3px solid purple;\">A paragraph with a purple border</p>\n</body>\n</html>",
   "ex": [
    [
     "The same color in four ways",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p style=\"background-color:forestgreen; color:white;\">name: forestgreen</p>\n  <p style=\"background-color:#228b22; color:white;\">hex: #228b22</p>\n  <p style=\"background-color:rgb(34,139,34); color:white;\">rgb(34, 139, 34)</p>\n  <p style=\"background-color:hsl(120,61%,34%); color:white;\">hsl(120, 61%, 34%)</p>\n</body>\n</html>"
    ],
    [
     "Mixing RGB colors",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p style=\"background-color:rgb(255,0,0);\">Only red</p>\n  <p style=\"background-color:rgb(0,255,0);\">Only green</p>\n  <p style=\"background-color:rgb(0,0,255); color:white;\">Only blue</p>\n  <p style=\"background-color:rgb(255,255,0);\">Red + green = yellow</p>\n  <p style=\"background-color:rgb(128,128,128); color:white;\">All equal = gray</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which CSS property sets the color of the text?",
    "<p style=\"___:red;\">Red text</p>",
    [
     "color"
    ]
   ],
   "xs": [
    [
     "Which property sets the background color?",
     "<p style=\"___:yellow;\">Yellow background</p>",
     [
      "background-color"
     ]
    ],
    [
     "Write the HEX code for white.",
     "<p style=\"color:#___;\">White text</p>",
     [
      "ffffff",
      "FFFFFF",
      "fff"
     ]
    ]
   ],
   "q": [
    "Which RGB value makes black?",
    [
     "rgb(255, 255, 255)",
     "rgb(255, 0, 0)",
     "rgb(0, 0, 0)"
    ],
    2
   ]
  },
  {
   "t": "HTML Styles and CSS",
   "ch": "HTML Basics",
   "b": "**CSS** (Cascading Style Sheets) describes how HTML looks. You can add CSS in three ways:\n\n1. **Inline** – with the `style` attribute on one element\n2. **Internal** – with a `<style>` element in the `<head>`\n3. **External** – in a separate `.css` file, linked with `<link>`\n\n## Internal CSS\n```html\n<style>\n  body { background-color: beige; }\n  h1   { color: forestgreen; }\n</style>\n```\n\n## External CSS\n```html\n<link rel=\"stylesheet\" href=\"styles.css\">\n```\n\nExternal CSS is the best way for real websites: one CSS file can style **all** your pages.\n\n## Useful properties\n- `font-family` – the font, e.g. `Arial`\n- `font-size` – the size, e.g. `20px`\n- `text-align` – `left`, `center`, `right`\n- `padding` – space inside the border\n- `margin` – space outside the border\n\n> You will learn CSS in detail in the **CSS course** on ECOCODE.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  body { background-color: beige; font-family: Arial, sans-serif; }\n  h1 { color: forestgreen; text-align: center; }\n  p { color: #333; font-size: 18px; }\n</style>\n</head>\n<body>\n  <h1>Internal CSS</h1>\n  <p>All paragraphs on this page get the same style.</p>\n  <p>This one too!</p>\n</body>\n</html>",
   "ex": [
    [
     "Inline CSS on single elements",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h1 style=\"color:purple; text-align:center;\">Centered purple heading</h1>\n  <p style=\"font-family:Georgia; font-size:22px;\">Georgia font, 22 pixels.</p>\n</body>\n</html>"
    ],
    [
     "Padding, margin and border",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  p {\n    border: 2px solid forestgreen;\n    padding: 20px;\n    margin: 30px;\n    background-color: beige;\n  }\n</style>\n</head>\n<body>\n  <p>Padding is inside the border. Margin is outside the border.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element holds internal CSS?",
    "<___>\n  h1 { color: red; }\n</style>",
    [
     "style"
    ]
   ],
   "xs": [
    [
     "Complete the link to an external CSS file.",
     "<link rel=\"___\" href=\"styles.css\">",
     [
      "stylesheet"
     ]
    ],
    [
     "Which property centers text?",
     "h1 { ___: center; }",
     [
      "text-align"
     ]
    ]
   ],
   "q": [
    "Which way of adding CSS is best for a big website?",
    [
     "An external .css file",
     "The style attribute everywhere",
     "No CSS at all"
    ],
    0
   ]
  },
  {
   "t": "HTML Links",
   "ch": "HTML Basics",
   "b": "Links let users move from page to page. They are made with the `<a>` (anchor) element and the `href` attribute:\n\n```html\n<a href=\"https://www.w3.org\">Visit W3C</a>\n```\n\n## The target attribute\n- `target=\"_self\"` – open in the same tab (default)\n- `target=\"_blank\"` – open in a **new** tab\n\n## Absolute and relative addresses\n- **Absolute**: a full web address – `https://www.google.com`\n- **Relative**: a file on the same website – `about.html`, `pages/contact.html`\n\n## Other kinds of links\n- Email: `<a href=\"mailto:teacher@school.tj\">Send email</a>`\n- Phone: `<a href=\"tel:+992900000000\">Call us</a>`\n- Image as a link: put an `<img>` inside `<a>`\n- Button as a link: use JavaScript `onclick` (you will learn later)\n\n> Write link text that explains where the link goes. \"Read the CSS course\" is better than \"click here\".",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Links</h1>\n  <p><a href=\"https://www.wikipedia.org\">Wikipedia</a> opens in the same tab.</p>\n  <p><a href=\"https://www.wikipedia.org\" target=\"_blank\">Wikipedia in a new tab</a></p>\n  <p><a href=\"mailto:info@ecocode.tj\">Send us an email</a></p>\n</body>\n</html>",
   "ex": [
    [
     "An image as a link",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Click the picture:</p>\n  <a href=\"https://www.wikipedia.org\" target=\"_blank\">\n    <img src=\"https://picsum.photos/id/1043/240/150\" alt=\"Open Wikipedia\" width=\"240\" height=\"150\">\n  </a>\n</body>\n</html>"
    ],
    [
     "Link colors with CSS",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  a:link    { color: forestgreen; }\n  a:visited { color: purple; }\n  a:hover   { color: red; text-decoration: none; }\n</style>\n</head>\n<body>\n  <p><a href=\"https://www.wikipedia.org\" target=\"_blank\">Hover over me!</a></p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element makes a link?",
    "<___ href=\"https://ecocode.tj\">ECOCODE</a>",
    [
     "a"
    ]
   ],
   "xs": [
    [
     "Make the link open in a new tab.",
     "<a href=\"https://ecocode.tj\" target=\"___\">ECOCODE</a>",
     [
      "_blank"
     ]
    ],
    [
     "Complete the email link.",
     "<a href=\"___:teacher@school.tj\">Email</a>",
     [
      "mailto"
     ]
    ]
   ],
   "q": [
    "Which address is a relative address?",
    [
     "https://www.google.com",
     "about.html",
     "http://example.com"
    ],
    1
   ]
  },
  {
   "t": "HTML Images",
   "ch": "HTML Basics",
   "b": "Images make pages beautiful and help explain things. Use the empty `<img>` element:\n\n```html\n<img src=\"cat.jpg\" alt=\"A grey cat sleeping\" width=\"400\" height=\"300\">\n```\n\n- `src` – the path or address of the image (required)\n- `alt` – a text description (required). It is shown if the image fails, and screen readers read it to blind users.\n- `width` and `height` – the size in pixels. Always set them, so the page does not \"jump\" while loading.\n\n## Image formats\n- **JPG** – photos\n- **PNG** – pictures with transparent background\n- **GIF** – small animations\n- **SVG** – drawings and logos that stay sharp at any size\n- **WebP** – modern format, small files\n\n## Images in folders and on other sites\n- Same folder: `src=\"cat.jpg\"`\n- In a folder: `src=\"images/cat.jpg\"`\n- Another website: `src=\"https://example.com/cat.jpg\"`\n\n> Big images make your page slow. Make photos smaller before you put them on a website.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Mountains</h2>\n  <img src=\"https://picsum.photos/id/1018/400/260\" alt=\"Mountains and a green valley\" width=\"400\" height=\"260\">\n</body>\n</html>",
   "ex": [
    [
     "Image with a style and a float",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>\n    <img src=\"https://picsum.photos/id/1025/160/160\" alt=\"A small dog\" width=\"160\" height=\"160\" style=\"float:right; margin-left:12px; border-radius:50%;\">\n    This text flows around the round picture on the right. The CSS property float moves the image to the right side, and the text goes around it. This is how magazines put pictures next to text.\n  </p>\n</body>\n</html>"
    ],
    [
     "A small photo gallery",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h2>My gallery</h2>\n  <img src=\"https://picsum.photos/id/10/150/100\" alt=\"Forest\" width=\"150\" height=\"100\">\n  <img src=\"https://picsum.photos/id/11/150/100\" alt=\"Field\" width=\"150\" height=\"100\">\n  <img src=\"https://picsum.photos/id/12/150/100\" alt=\"Beach\" width=\"150\" height=\"100\">\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which attribute describes the image in words?",
    "<img src=\"dog.jpg\" ___=\"A happy dog\">",
    [
     "alt"
    ]
   ],
   "xs": [
    [
     "Write the element for an image.",
     "<___ src=\"logo.png\" alt=\"Logo\">",
     [
      "img"
     ]
    ],
    [
     "Which format is best for logos that must stay sharp at any size?",
     "logo.___",
     [
      "svg",
      "SVG"
     ]
    ]
   ],
   "q": [
    "Why must you write the alt attribute?",
    [
     "It makes the image load two times faster on phones",
     "It changes all the colors of the image to gray",
     "Screen readers read it and it shows if the image fails"
    ],
    2
   ]
  },
  {
   "t": "Page Title and Favicon",
   "ch": "HTML Basics",
   "b": "## The page title\nThe `<title>` element is very important:\n- It is shown in the **browser tab**.\n- It is the name when someone saves the page as a **bookmark**.\n- It is the big blue line in **Google search results**.\n\nWrite a short, clear title, for example: `HTML Images – ECOCODE`.\n\n## The favicon\nA **favicon** is the small picture in the browser tab, next to the title. Add it in the `<head>`:\n\n```html\n<link rel=\"icon\" type=\"image/png\" href=\"favicon.png\">\n```\n\nYou can use `.ico`, `.png`, `.gif` or `.svg` files. A square image of 32×32 or 64×64 pixels is good.\n\n> You can even use an emoji as a favicon with an SVG trick – see the second example!",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n  <title>HTML Tutorial – ECOCODE</title>\n  <link rel=\"icon\" href=\"https://fsaidasrorzoda-commits.github.io/my-first-website/favicon.svg\">\n</head>\n<body>\n  <h1>Look at the browser tab</h1>\n  <p>(In the Try it window the tab is not visible, but on a real page it is.)</p>\n</body>\n</html>",
   "ex": [
    [
     "Emoji favicon with SVG",
     "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Garden</title>\n  <link rel=\"icon\" href=\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌳</text></svg>\">\n</head>\n<body>\n  <h1>🌳 My Garden</h1>\n  <p>Save this as a file and open it: the tab shows a tree.</p>\n</body>\n</html>"
    ],
    [
     "Good and bad titles",
     "<!DOCTYPE html>\n<html>\n<head>\n  <title>Contact Us – Lyceum Adolat, Dushanbe</title>\n</head>\n<body>\n  <p>Good title: \"Contact Us – Lyceum Adolat, Dushanbe\"</p>\n  <p>Bad title: \"Page 1\" or \"Untitled\"</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Complete the favicon link.",
    "<link rel=\"___\" href=\"favicon.png\">",
    [
     "icon"
    ]
   ],
   "xs": [
    [
     "Which element sets the text in the tab?",
     "<___>ECOCODE</title>",
     [
      "title"
     ]
    ],
    [
     "In which part of the page do you put the favicon link?",
     "<___>\n  <link rel=\"icon\" href=\"favicon.png\">\n</head>",
     [
      "head"
     ]
    ]
   ],
   "q": [
    "Where can people see the page title?",
    [
     "In the browser tab and in search results",
     "Only in the footer at the bottom of the page",
     "Only inside the CSS file of the website"
    ],
    0
   ]
  },
  {
   "t": "HTML Lists",
   "ch": "Lists and Tables",
   "b": "Lists group related items. HTML has two main kinds of lists.\n\n## Unordered list (bullets)\n```html\n<ul>\n  <li>Bread</li>\n  <li>Milk</li>\n</ul>\n```\n`<ul>` makes the list, and each item is a `<li>` (list item).\n\n## Ordered list (numbers)\n```html\n<ol>\n  <li>Open the editor</li>\n  <li>Write the code</li>\n</ol>\n```\n\n## Change the markers\n- For `<ol>`: `type=\"1\"` (numbers), `type=\"A\"` (A, B, C), `type=\"a\"`, `type=\"I\"` (Roman), `type=\"i\"`\n- `start=\"5\"` starts counting from 5\n- `reversed` counts down\n- For `<ul>` use CSS: `list-style-type: square;` (or `circle`, `disc`, `none`)\n\n> Use an ordered list when the order matters (steps of a recipe). Use an unordered list when it does not (a shopping list).",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Shopping list</h2>\n  <ul>\n    <li>Bread</li>\n    <li>Milk</li>\n    <li>Apples</li>\n  </ul>\n  <h2>How to make tea</h2>\n  <ol>\n    <li>Boil the water</li>\n    <li>Put the tea in the teapot</li>\n    <li>Pour the water and wait 5 minutes</li>\n  </ol>\n</body>\n</html>",
   "ex": [
    [
     "Different list markers",
     "<!DOCTYPE html>\n<html>\n<body>\n  <ol type=\"A\">\n    <li>Option A</li>\n    <li>Option B</li>\n  </ol>\n  <ol type=\"I\" start=\"4\">\n    <li>Chapter IV</li>\n    <li>Chapter V</li>\n  </ol>\n  <ul style=\"list-style-type:square;\">\n    <li>Square bullet</li>\n    <li>Another one</li>\n  </ul>\n</body>\n</html>"
    ],
    [
     "A countdown with reversed",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h3>Top 3 sports in our class</h3>\n  <ol reversed>\n    <li>Basketball</li>\n    <li>Volleyball</li>\n    <li>Football</li>\n  </ol>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element makes a bullet (unordered) list?",
    "<___>\n  <li>Item</li>\n</ul>",
    [
     "ul"
    ]
   ],
   "xs": [
    [
     "Which element is one item of a list?",
     "<ol>\n  <___>First step</li>\n</ol>",
     [
      "li"
     ]
    ],
    [
     "Start the ordered list from number 10.",
     "<ol ___=\"10\">",
     [
      "start"
     ]
    ]
   ],
   "q": [
    "Which list should you use for the steps of a recipe?",
    [
     "An unordered list <ul>",
     "An ordered list <ol>",
     "A description list <dl>"
    ],
    1
   ]
  },
  {
   "t": "Nested and Description Lists",
   "ch": "Lists and Tables",
   "b": "## Nested lists\nA list can be inside another list. Put the new `<ul>` or `<ol>` **inside** an `<li>`:\n\n```html\n<ul>\n  <li>Fruits\n    <ul>\n      <li>Apple</li>\n      <li>Grape</li>\n    </ul>\n  </li>\n</ul>\n```\n\n## Description lists\nA description list is a list of **terms** with their **descriptions** – like a dictionary.\n\n- `<dl>` – the description list\n- `<dt>` – a term (the word)\n- `<dd>` – the description of the term\n\n## Lists for menus\nMost website menus are actually lists! With CSS you can make a `<ul>` horizontal and remove the bullets. You will see this in the second example.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Food</h2>\n  <ul>\n    <li>Fruits\n      <ul>\n        <li>Apple</li>\n        <li>Grape</li>\n      </ul>\n    </li>\n    <li>Vegetables\n      <ul>\n        <li>Carrot</li>\n        <li>Onion</li>\n      </ul>\n    </li>\n  </ul>\n</body>\n</html>",
   "ex": [
    [
     "A small dictionary with dl, dt, dd",
     "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Computer words</h2>\n  <dl>\n    <dt>CPU</dt>\n    <dd>The \"brain\" of the computer that does calculations.</dd>\n    <dt>RAM</dt>\n    <dd>Fast memory that works only while the computer is on.</dd>\n    <dt>SSD</dt>\n    <dd>Storage that keeps files even when the computer is off.</dd>\n  </dl>\n</body>\n</html>"
    ],
    [
     "A menu made from a list",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  ul.menu { list-style-type: none; margin: 0; padding: 0; background: forestgreen; }\n  ul.menu li { display: inline-block; }\n  ul.menu a { display: block; color: beige; padding: 12px 18px; text-decoration: none; }\n  ul.menu a:hover { background: purple; }\n</style>\n</head>\n<body>\n  <ul class=\"menu\">\n    <li><a href=\"#\">Home</a></li>\n    <li><a href=\"#\">Lessons</a></li>\n    <li><a href=\"#\">Contact</a></li>\n  </ul>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element is a term in a description list?",
    "<dl>\n  <___>HTML</dt>\n  <dd>A markup language</dd>\n</dl>",
    [
     "dt"
    ]
   ],
   "xs": [
    [
     "Which element is the description of a term?",
     "<dt>CSS</dt>\n<___>Styles for web pages</dd>",
     [
      "dd"
     ]
    ],
    [
     "Which element starts a description list?",
     "<___>\n  <dt>RAM</dt>",
     [
      "dl"
     ]
    ]
   ],
   "q": [
    "Where do you put a nested list?",
    [
     "After the </html> tag",
     "Inside the <head> element",
     "Inside an <li> element"
    ],
    2
   ]
  },
  {
   "t": "HTML Tables",
   "ch": "Lists and Tables",
   "b": "Tables show data in **rows** and **columns**, like a timetable or a list of marks.\n\n- `<table>` – the table\n- `<tr>` – a table row\n- `<th>` – a header cell (bold and centered)\n- `<td>` – a normal data cell\n\n```html\n<table>\n  <tr> <th>Name</th> <th>Score</th> </tr>\n  <tr> <td>Ali</td>  <td>88</td>    </tr>\n</table>\n```\n\n## Borders\nBy default a table has no borders. Add them with CSS:\n\n```css\ntable, th, td { border: 1px solid black; border-collapse: collapse; }\n```\n\n`border-collapse: collapse` makes single lines instead of double lines.\n\n## Caption\n`<caption>` gives the table a title. It must be the first element inside `<table>`.\n\n> Use tables only for **data**. Do not use tables to build the layout of a page – use CSS for that.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  table, th, td { border: 1px solid #555; border-collapse: collapse; padding: 8px 12px; }\n  th { background-color: forestgreen; color: beige; }\n</style>\n</head>\n<body>\n  <table>\n    <caption>Class 6A – ICT marks</caption>\n    <tr><th>Name</th><th>City</th><th>Score</th></tr>\n    <tr><td>Ali</td><td>Dushanbe</td><td>88</td></tr>\n    <tr><td>Madina</td><td>Khujand</td><td>95</td></tr>\n    <tr><td>Farrukh</td><td>Kulob</td><td>72</td></tr>\n  </table>\n</body>\n</html>",
   "ex": [
    [
     "Zebra stripes and hover",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  table { border-collapse: collapse; width: 100%; }\n  th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }\n  tr:nth-child(even) { background-color: beige; }\n  tr:hover { background-color: #e9d5ff; }\n</style>\n</head>\n<body>\n  <table>\n    <tr><th>Day</th><th>Lesson</th></tr>\n    <tr><td>Monday</td><td>ICT</td></tr>\n    <tr><td>Tuesday</td><td>Math</td></tr>\n    <tr><td>Wednesday</td><td>English</td></tr>\n    <tr><td>Thursday</td><td>Physics</td></tr>\n  </table>\n</body>\n</html>"
    ],
    [
     "Header cells in the first column",
     "<!DOCTYPE html>\n<html>\n<head>\n<style> th, td { border: 1px solid #999; padding: 6px 10px; } table { border-collapse: collapse; } </style>\n</head>\n<body>\n  <table>\n    <tr><th>Country</th><td>Tajikistan</td></tr>\n    <tr><th>Capital</th><td>Dushanbe</td></tr>\n    <tr><th>Currency</th><td>Somoni</td></tr>\n  </table>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element makes a table row?",
    "<table>\n  <___><td>Ali</td><td>88</td></tr>\n</table>",
    [
     "tr"
    ]
   ],
   "xs": [
    [
     "Which element makes a header cell?",
     "<tr><___>Name</th></tr>",
     [
      "th"
     ]
    ],
    [
     "Which CSS value makes single lines instead of double borders?",
     "table { border-collapse: ___; }",
     [
      "collapse"
     ]
    ]
   ],
   "q": [
    "Which element is a normal data cell?",
    [
     "<td>",
     "<tr>",
     "<th>"
    ],
    0
   ]
  },
  {
   "t": "Table Spans, Groups and Styling",
   "ch": "Lists and Tables",
   "b": "## Cells that span many columns or rows\n- `colspan=\"2\"` – the cell is 2 columns wide\n- `rowspan=\"2\"` – the cell is 2 rows tall\n\n## Table sections\nBig tables are divided into three parts:\n- `<thead>` – the header rows\n- `<tbody>` – the main rows\n- `<tfoot>` – the footer rows (for example the total)\n\nThese parts help browsers, screen readers and CSS.\n\n## Column groups\n`<colgroup>` and `<col>` let you style whole columns:\n\n```html\n<colgroup>\n  <col span=\"1\" style=\"background-color:beige\">\n</colgroup>\n```\n\n## Size and alignment\nUse CSS `width`, `height`, `text-align` and `vertical-align` on cells.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  table, th, td { border: 1px solid #555; border-collapse: collapse; padding: 8px; }\n  th { background: forestgreen; color: beige; }\n</style>\n</head>\n<body>\n  <table>\n    <tr><th colspan=\"2\">Name</th><th>Age</th></tr>\n    <tr><td>Zarina</td><td>Karimova</td><td>12</td></tr>\n    <tr><td>Rustam</td><td>Nazarov</td><td>13</td></tr>\n  </table>\n</body>\n</html>",
   "ex": [
    [
     "rowspan in a timetable",
     "<!DOCTYPE html>\n<html>\n<head>\n<style> td, th { border: 1px solid #555; padding: 8px; } table { border-collapse: collapse; } </style>\n</head>\n<body>\n  <table>\n    <tr><th>Day</th><th>Time</th><th>Lesson</th></tr>\n    <tr><td rowspan=\"2\">Monday</td><td>08:00</td><td>ICT</td></tr>\n    <tr><td>09:00</td><td>Math</td></tr>\n    <tr><td rowspan=\"2\">Tuesday</td><td>08:00</td><td>English</td></tr>\n    <tr><td>09:00</td><td>Physics</td></tr>\n  </table>\n</body>\n</html>"
    ],
    [
     "thead, tbody and tfoot",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  table { border-collapse: collapse; }\n  td, th { border: 1px solid #999; padding: 6px 14px; }\n  thead { background: forestgreen; color: beige; }\n  tfoot { background: #e9d5ff; font-weight: bold; }\n</style>\n</head>\n<body>\n  <table>\n    <thead><tr><th>Item</th><th>Price</th></tr></thead>\n    <tbody>\n      <tr><td>Notebook</td><td>5</td></tr>\n      <tr><td>Pen</td><td>2</td></tr>\n    </tbody>\n    <tfoot><tr><td>Total</td><td>7</td></tr></tfoot>\n  </table>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Make the cell 3 columns wide.",
    "<td ___=\"3\">Total</td>",
    [
     "colspan"
    ]
   ],
   "xs": [
    [
     "Make the cell 2 rows tall.",
     "<td ___=\"2\">Monday</td>",
     [
      "rowspan"
     ]
    ],
    [
     "Which element holds the header rows of a table?",
     "<___>\n  <tr><th>Name</th></tr>\n</thead>",
     [
      "thead"
     ]
    ]
   ],
   "q": [
    "What does colspan=\"2\" do?",
    [
     "The cell becomes two rows tall",
     "The cell becomes two columns wide",
     "The table gets two borders"
    ],
    1
   ]
  },
  {
   "t": "Block and Inline Elements",
   "ch": "Page Structure",
   "b": "Every HTML element has a default **display** value. The two most common are **block** and **inline**.\n\n## Block elements\n- Always start on a **new line**\n- Take the **full width** available\n- Examples: `<div>`, `<p>`, `<h1>`–`<h6>`, `<ul>`, `<ol>`, `<table>`, `<form>`, `<section>`\n\n## Inline elements\n- Do **not** start on a new line\n- Take only as much width as they need\n- Examples: `<span>`, `<a>`, `<img>`, `<strong>`, `<em>`, `<b>`, `<code>`, `<input>`\n\n> An inline element should not contain a block element. For example, do not put a `<div>` inside a `<span>`.\n\nYou can change this with CSS: `display: block;`, `display: inline;` or `display: inline-block;`.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <div style=\"border:2px solid forestgreen;\">A div is a block element – it takes the full width.</div>\n  <p>A paragraph with <span style=\"border:2px solid purple;\">a span inside</span> – span is inline.</p>\n</body>\n</html>",
   "ex": [
    [
     "Many inline elements stay on one line",
     "<!DOCTYPE html>\n<html>\n<body>\n  <a href=\"#\">Link 1</a>\n  <a href=\"#\">Link 2</a>\n  <strong>Bold</strong>\n  <em>Italic</em>\n  <code>code</code>\n</body>\n</html>"
    ],
    [
     "Changing display with CSS",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .row span { display: block; background: beige; margin: 4px 0; }\n  .boxes div { display: inline-block; width: 80px; height: 50px; background: forestgreen; margin: 4px; }\n</style>\n</head>\n<body>\n  <div class=\"row\"><span>span 1 as block</span><span>span 2 as block</span></div>\n  <div class=\"boxes\"><div></div><div></div><div></div></div>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Is <div> a block or an inline element?",
    "A div is a ___ element.",
    [
     "block"
    ]
   ],
   "xs": [
    [
     "Is <span> a block or an inline element?",
     "A span is an ___ element.",
     [
      "inline"
     ]
    ],
    [
     "Which CSS property changes block to inline?",
     "span { ___: block; }",
     [
      "display"
     ]
    ]
   ],
   "q": [
    "Which element always starts on a new line?",
    [
     "<span>",
     "<a>",
     "<p>"
    ],
    2
   ]
  },
  {
   "t": "The div and span Elements",
   "ch": "Page Structure",
   "b": "`<div>` and `<span>` have **no meaning** by themselves. They are containers that we use to group content and style it with CSS.\n\n## div – a block container\nUse `<div>` to group big parts of a page: a card, a box, a column, a menu.\n\n## span – an inline container\nUse `<span>` to style **part** of a text inside a sentence.\n\n```html\n<p>My mother has <span style=\"color:blue\">blue</span> eyes.</p>\n```\n\n## Centering a div\nA very common task! Give the div a `width` and `margin: auto`:\n\n```css\ndiv { width: 300px; margin: auto; }\n```\n\n## Divs side by side\nModern websites use **flexbox** for this: `display: flex;` on the parent. You will learn it in the CSS course.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <div style=\"background-color:forestgreen; color:beige; padding:20px;\">\n    <h2>Dushanbe</h2>\n    <p>Dushanbe is the capital and the biggest city of Tajikistan.</p>\n  </div>\n</body>\n</html>",
   "ex": [
    [
     "Centered card",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .card { width: 280px; margin: 20px auto; padding: 20px; background: beige; border-radius: 12px; border-top: 6px solid purple; text-align: center; }\n</style>\n</head>\n<body>\n  <div class=\"card\">\n    <h3>Student of the month</h3>\n    <p>Madina – 95 points</p>\n  </div>\n</body>\n</html>"
    ],
    [
     "Three divs side by side with flex",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .row { display: flex; gap: 10px; }\n  .row div { flex: 1; padding: 20px; background: forestgreen; color: beige; text-align: center; }\n</style>\n</head>\n<body>\n  <div class=\"row\">\n    <div>HTML</div>\n    <div>CSS</div>\n    <div>JavaScript</div>\n  </div>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which inline container styles part of a sentence?",
    "<p>I like <___ style=\"color:red\">red</span> apples.</p>",
    [
     "span"
    ]
   ],
   "xs": [
    [
     "Which block container groups parts of a page?",
     "<___ class=\"card\">...</div>",
     [
      "div"
     ]
    ],
    [
     "Center the box with automatic margins.",
     ".box { width: 300px; margin: ___; }",
     [
      "auto",
      "0 auto"
     ]
    ]
   ],
   "q": [
    "What meaning does <div> have by itself?",
    [
     "No special meaning – it is just a container",
     "It always means a heading of the page",
     "It always means a link to another page"
    ],
    0
   ]
  },
  {
   "t": "The class Attribute",
   "ch": "Page Structure",
   "b": "The `class` attribute gives an element a **name** so you can style it with CSS (and find it with JavaScript). Many elements can have the **same** class.\n\n```html\n<p class=\"note\">Remember your homework!</p>\n```\n\nIn CSS, select a class with a **dot**:\n\n```css\n.note { background: beige; border-left: 5px solid purple; }\n```\n\n## Many classes on one element\nSeparate the names with spaces: `class=\"note big\"`. The element gets the styles of both classes.\n\n## Different elements, same class\nA `<p>` and a `<div>` can share a class – both get the same style.\n\n> Class names are case sensitive: `Note` and `note` are different. Use clear names like `card`, `menu`, `price`.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .city { background-color: forestgreen; color: beige; padding: 10px; margin: 6px 0; }\n</style>\n</head>\n<body>\n  <h2 class=\"city\">Dushanbe</h2>\n  <p>The capital of Tajikistan.</p>\n  <h2 class=\"city\">Khujand</h2>\n  <p>A very old city in the north.</p>\n</body>\n</html>",
   "ex": [
    [
     "Two classes on one element",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .box { padding: 12px; margin: 6px 0; border: 2px solid forestgreen; }\n  .purple { color: purple; }\n  .big { font-size: 26px; }\n</style>\n</head>\n<body>\n  <div class=\"box\">Normal box</div>\n  <div class=\"box purple\">Purple box</div>\n  <div class=\"box purple big\">Big purple box</div>\n</body>\n</html>"
    ],
    [
     "Changing a class with JavaScript",
     "<!DOCTYPE html>\n<html>\n<head>\n<style> .dark { background: #173d24; color: beige; } </style>\n</head>\n<body>\n  <p>Click the button to switch dark mode.</p>\n  <button onclick=\"document.body.classList.toggle('dark')\">Dark mode</button>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which character selects a class in CSS?",
    "___note { color: red; }",
    [
     "."
    ]
   ],
   "xs": [
    [
     "Give the paragraph the class \"warning\".",
     "<p ___=\"warning\">Be careful!</p>",
     [
      "class"
     ]
    ],
    [
     "Give the div two classes: box and big.",
     "<div class=\"box ___\">Text</div>",
     [
      "big"
     ]
    ]
   ],
   "q": [
    "Can many elements have the same class?",
    [
     "No, a class is only for one element",
     "Yes, many elements can share a class",
     "Only headings can have a class"
    ],
    1
   ]
  },
  {
   "t": "The id Attribute and Bookmarks",
   "ch": "Page Structure",
   "b": "The `id` attribute gives an element a **unique** name. Only **one** element on a page can have a certain id.\n\n```html\n<h1 id=\"top\">My Page</h1>\n```\n\nIn CSS, select an id with a **hash** `#`:\n\n```css\n#top { color: forestgreen; }\n```\n\n## Class or id?\n- **class** – for many elements (style groups)\n- **id** – for one unique element (a special section, a JavaScript target)\n\n## Bookmarks (jump links)\nLinks can jump to an element with an id on the same page:\n\n```html\n<a href=\"#chapter4\">Jump to Chapter 4</a>\n...\n<h2 id=\"chapter4\">Chapter 4</h2>\n```\n\nYou can also jump to a part of another page: `href=\"lessons.html#chapter4\"`.\n\n## id in JavaScript\n`document.getElementById(\"demo\")` finds the element with `id=\"demo\"`.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  #main-title { background: forestgreen; color: beige; padding: 14px; }\n</style>\n</head>\n<body>\n  <h1 id=\"main-title\">Only one element has this id</h1>\n  <p>Ids must be unique on the page.</p>\n</body>\n</html>",
   "ex": [
    [
     "Bookmark links on a long page",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p><a href=\"#c3\">Jump to Chapter 3</a></p>\n  <h2>Chapter 1</h2><p style=\"height:300px\">Text...</p>\n  <h2>Chapter 2</h2><p style=\"height:300px\">Text...</p>\n  <h2 id=\"c3\">Chapter 3</h2><p>You jumped here!</p>\n  <p><a href=\"#\">Back to top</a></p>\n</body>\n</html>"
    ],
    [
     "JavaScript changes an element by id",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p id=\"demo\">Hello!</p>\n  <button onclick=\"document.getElementById('demo').innerHTML = 'Салом!'\">Translate to Tajik</button>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which character selects an id in CSS?",
    "___header { color: green; }",
    [
     "#"
    ]
   ],
   "xs": [
    [
     "Complete the bookmark link to the element with id=\"contact\".",
     "<a href=\"___contact\">Contact</a>",
     [
      "#"
     ]
    ],
    [
     "Which JavaScript method finds an element by its id?",
     "document.___(\"demo\")",
     [
      "getElementById"
     ]
    ]
   ],
   "q": [
    "How many elements on a page can have the same id?",
    [
     "Any number",
     "Exactly two",
     "Only one"
    ],
    2
   ]
  },
  {
   "t": "HTML Iframes",
   "ch": "Page Structure",
   "b": "An **iframe** (inline frame) shows **another web page inside your page**. You often see iframes for YouTube videos and Google Maps.\n\n```html\n<iframe src=\"https://example.com\" width=\"400\" height=\"300\" title=\"Example site\"></iframe>\n```\n\n- `src` – the address of the page to show\n- `width`, `height` – the size\n- `title` – describes the iframe for screen readers (always add it)\n- CSS `border: none;` removes the border\n\n## Iframe as a target for links\nGive the iframe a `name` and use it as the `target` of a link. The link opens inside the iframe.\n\n> Some websites (like Google.com) do not allow being shown in an iframe. YouTube and Maps give you a special \"Embed\" code.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>A page inside a page</h2>\n  <iframe src=\"https://www.openstreetmap.org/export/embed.html?bbox=68.70%2C38.52%2C68.85%2C38.60&layer=mapnik\" width=\"420\" height=\"280\" style=\"border:2px solid forestgreen;\" title=\"Map of Dushanbe\"></iframe>\n</body>\n</html>",
   "ex": [
    [
     "An iframe with HTML written inside (srcdoc)",
     "<!DOCTYPE html>\n<html>\n<body>\n  <iframe width=\"300\" height=\"120\" title=\"Small demo\" srcdoc=\"<h3 style='color:purple'>I live inside an iframe!</h3>\"></iframe>\n</body>\n</html>"
    ],
    [
     "Links that open inside an iframe",
     "<!DOCTYPE html>\n<html>\n<body>\n  <iframe name=\"viewer\" width=\"320\" height=\"140\" title=\"Viewer\" srcdoc=\"<p>Click a link above.</p>\"></iframe>\n  <p>\n    <a href=\"data:text/html,<h2>Page One</h2>\" target=\"viewer\">Page 1</a> |\n    <a href=\"data:text/html,<h2>Page Two</h2>\" target=\"viewer\">Page 2</a>\n  </p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element shows another page inside your page?",
    "<___ src=\"https://example.com\"></iframe>",
    [
     "iframe"
    ]
   ],
   "xs": [
    [
     "Which attribute describes the iframe for screen readers?",
     "<iframe src=\"map.html\" ___=\"Map of the city\"></iframe>",
     [
      "title"
     ]
    ],
    [
     "Remove the border of the iframe with CSS.",
     "<iframe src=\"a.html\" style=\"border:___;\"></iframe>",
     [
      "none",
      "0"
     ]
    ]
   ],
   "q": [
    "Which websites give special embed code for iframes?",
    [
     "YouTube and Google Maps",
     "Every website in the world",
     "No websites"
    ],
    0
   ]
  },
  {
   "t": "JavaScript in HTML",
   "ch": "Page Structure",
   "b": "**JavaScript** makes pages interactive. You add it with the `<script>` element.\n\n```html\n<script>\n  document.getElementById(\"demo\").innerHTML = \"Hello JavaScript!\";\n</script>\n```\n\n## What JavaScript can do\n- Change text and HTML\n- Change styles (colors, sizes)\n- React to clicks, keys and the mouse\n- Check forms before sending\n- Make games and animations\n\n## Where to put scripts\n- At the end of the `<body>` – the page loads first, then the script runs\n- In a separate file: `<script src=\"app.js\"></script>`\n\n## The noscript element\n`<noscript>` shows text to users whose browser has JavaScript turned off.\n\n> You will learn JavaScript in detail in the **JavaScript course**.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>My first JavaScript</h2>\n  <p id=\"demo\">Click the button to see the time.</p>\n  <button type=\"button\" onclick=\"document.getElementById('demo').innerHTML = Date()\">Show date and time</button>\n</body>\n</html>",
   "ex": [
    [
     "Change a style with JavaScript",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p id=\"txt\">I can change color!</p>\n  <button onclick=\"document.getElementById('txt').style.color = 'purple'\">Purple</button>\n  <button onclick=\"document.getElementById('txt').style.color = 'forestgreen'\">Green</button>\n  <button onclick=\"document.getElementById('txt').style.fontSize = '32px'\">Big</button>\n</body>\n</html>"
    ],
    [
     "A click counter",
     "<!DOCTYPE html>\n<html>\n<body>\n  <button onclick=\"count++; document.getElementById('n').textContent = count\">Click me</button>\n  <p>Clicks: <span id=\"n\">0</span></p>\n  <script>\n    let count = 0;\n    console.log(\"Counter is ready\");\n  </script>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element holds JavaScript code?",
    "<___>\n  alert(\"Hi\");\n</script>",
    [
     "script"
    ]
   ],
   "xs": [
    [
     "Link an external JavaScript file.",
     "<script ___=\"app.js\"></script>",
     [
      "src"
     ]
    ],
    [
     "Which element shows text when JavaScript is off?",
     "<___>Please turn on JavaScript.</noscript>",
     [
      "noscript"
     ]
    ]
   ],
   "q": [
    "Where is a good place for the <script> element?",
    [
     "Inside the <title> element",
     "At the end of the <body>",
     "After the </html> tag"
    ],
    1
   ]
  },
  {
   "t": "HTML File Paths",
   "ch": "Page Structure",
   "b": "A **file path** tells the browser where a file is: an image, a CSS file, a script or another page.\n\n## Kinds of paths\n- `picture.jpg` – in the **same folder** as the current page\n- `images/picture.jpg` – in the `images` folder inside the current folder\n- `../picture.jpg` – one folder **up** (the parent folder)\n- `/images/picture.jpg` – starting from the **root** of the website\n\n## Absolute and relative paths\n- **Absolute**: the full address, e.g. `https://example.com/images/logo.png`\n- **Relative**: a path from the current page, e.g. `images/logo.png`\n\n> Use relative paths for files on your own website. Then the site works on your computer, on a USB stick and on the internet.\n\n## A typical website folder\n```\nmy-website/\n  index.html\n  about.html\n  css/style.css\n  js/app.js\n  images/logo.png\n```",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Absolute path (from the internet)</h2>\n  <img src=\"https://picsum.photos/id/1036/300/180\" alt=\"Winter forest\" width=\"300\" height=\"180\">\n  <h2>Relative path (from our site)</h2>\n  <img src=\"https://fsaidasrorzoda-commits.github.io/my-first-website/favicon.svg\" alt=\"ECOCODE logo\" width=\"80\" height=\"80\">\n</body>\n</html>",
   "ex": [
    [
     "Paths in a real page (read the code)",
     "<!DOCTYPE html>\n<html>\n<head>\n  <link rel=\"stylesheet\" href=\"css/style.css\">\n  <script src=\"js/app.js\" defer></script>\n</head>\n<body>\n  <img src=\"images/logo.png\" alt=\"Logo\">\n  <a href=\"pages/about.html\">About</a>\n  <a href=\"../index.html\">Back to parent folder</a>\n  <p>These files do not exist here – this example shows how paths are written.</p>\n</body>\n</html>"
    ],
    [
     "Paths in links to other pages",
     "<!DOCTYPE html>\n<html>\n<body>\n  <nav>\n    <a href=\"index.html\">Home</a> |\n    <a href=\"lessons/html.html\">HTML lessons</a> |\n    <a href=\"/contact.html\">Contact (from root)</a>\n  </nav>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Write the path to logo.png inside the images folder.",
    "<img src=\"___/logo.png\" alt=\"Logo\">",
    [
     "images"
    ]
   ],
   "xs": [
    [
     "Which symbol goes one folder up?",
     "<a href=\"___/index.html\">Up</a>",
     [
      ".."
     ]
    ],
    [
     "Is \"https://example.com/a.png\" absolute or relative?",
     "This path is ___.",
     [
      "absolute"
     ]
    ]
   ],
   "q": [
    "What does the path \"picture.jpg\" mean?",
    [
     "The file is stored on another website",
     "The file is one folder above the page",
     "The file is in the same folder as the page"
    ],
    2
   ]
  },
  {
   "t": "The head Element and Meta Tags",
   "ch": "Page Structure",
   "b": "The `<head>` holds information **about** the page (metadata). It can contain:\n\n- `<title>` – the page title\n- `<meta>` – information like encoding, description and author\n- `<link>` – links to CSS files and favicons\n- `<style>` – internal CSS\n- `<script>` – JavaScript\n- `<base>` – the base address for all relative links\n\n## Important meta tags\n```html\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"description\" content=\"Free HTML lessons for beginners\">\n<meta name=\"keywords\" content=\"HTML, CSS, lessons\">\n<meta name=\"author\" content=\"Firdavs\">\n```\n\n- `charset` – the letters encoding (UTF-8 supports all languages)\n- `viewport` – makes the page look good on phones (very important!)\n- `description` – the short text that Google shows under your title\n\n> A page can refresh itself: `<meta http-equiv=\"refresh\" content=\"30\">` reloads every 30 seconds.",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Free HTML and CSS lessons\">\n  <meta name=\"author\" content=\"ECOCODE\">\n  <title>Meta tags</title>\n  <style> body { background: beige; } </style>\n</head>\n<body>\n  <h1>The head is invisible</h1>\n  <p>But it tells the browser and Google a lot about this page.</p>\n</body>\n</html>",
   "ex": [
    [
     "Without and with the viewport (open on a phone)",
     "<!DOCTYPE html>\n<html>\n<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <style> p { font-size: 18px; } </style>\n</head>\n<body>\n  <p>With the viewport meta tag, this text is easy to read on a phone. Without it, phones show a tiny zoomed-out page.</p>\n</body>\n</html>"
    ],
    [
     "The base element",
     "<!DOCTYPE html>\n<html>\n<head>\n  <base href=\"https://www.wikipedia.org/\" target=\"_blank\">\n</head>\n<body>\n  <p><a href=\"wiki/Tajikistan\">This relative link goes to Wikipedia</a> because of the base element.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which meta attribute sets the encoding?",
    "<meta ___=\"UTF-8\">",
    [
     "charset"
    ]
   ],
   "xs": [
    [
     "Complete the meta tag for phones.",
     "<meta name=\"___\" content=\"width=device-width, initial-scale=1.0\">",
     [
      "viewport"
     ]
    ],
    [
     "Which meta name gives the text that Google shows?",
     "<meta name=\"___\" content=\"Free lessons\">",
     [
      "description"
     ]
    ]
   ],
   "q": [
    "Which meta tag makes a page look good on phones?",
    [
     "The viewport meta tag",
     "The author meta tag",
     "The keywords meta tag"
    ],
    0
   ]
  },
  {
   "t": "Semantic Elements",
   "ch": "Page Structure",
   "b": "A **semantic** element tells both the browser and the developer what its content **means**.\n\n- Non-semantic: `<div>`, `<span>` – say nothing about the content\n- Semantic: `<form>`, `<table>`, `<article>` – clearly describe the content\n\n## HTML5 semantic elements\n- `<header>` – the top of a page or a section (logo, title)\n- `<nav>` – a block of navigation links\n- `<main>` – the main content (only one per page)\n- `<section>` – a part of a document with a topic\n- `<article>` – independent content (a blog post, a news story)\n- `<aside>` – content on the side (a sidebar)\n- `<footer>` – the bottom (copyright, contacts)\n- `<figure>` and `<figcaption>` – an image with a caption\n- `<time>` – a date or time\n\n## Why use them?\n- Google understands your page better (**SEO**)\n- Screen readers can jump to `<nav>` or `<main>` (**accessibility**)\n- Your code is easier to read",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  header, nav, main, footer { padding: 10px; margin: 4px 0; }\n  header { background: forestgreen; color: beige; }\n  nav { background: #d6c79f; }\n  footer { background: #173d24; color: beige; }\n</style>\n</head>\n<body>\n  <header><h1>My School Blog</h1></header>\n  <nav><a href=\"#\">Home</a> | <a href=\"#\">News</a></nav>\n  <main>\n    <article>\n      <h2>Our new computer class</h2>\n      <p>We got 24 new computers this year!</p>\n    </article>\n  </main>\n  <footer>© 2026 School Blog</footer>\n</body>\n</html>",
   "ex": [
    [
     "figure and figcaption",
     "<!DOCTYPE html>\n<html>\n<body>\n  <figure>\n    <img src=\"https://picsum.photos/id/1039/300/180\" alt=\"A waterfall in the forest\" width=\"300\" height=\"180\">\n    <figcaption>Fig. 1 – A waterfall in the forest.</figcaption>\n  </figure>\n</body>\n</html>"
    ],
    [
     "Articles with time",
     "<!DOCTYPE html>\n<html>\n<body>\n  <article>\n    <h3>Navruz concert</h3>\n    <p>Published <time datetime=\"2026-03-21\">March 21, 2026</time></p>\n    <p>Our students sang and danced.</p>\n  </article>\n  <aside style=\"border-left:4px solid purple; padding-left:10px;\">\n    <p>Did you know? Navruz means \"new day\".</p>\n  </aside>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element holds navigation links?",
    "<___>\n  <a href=\"/\">Home</a>\n</nav>",
    [
     "nav"
    ]
   ],
   "xs": [
    [
     "Which element holds the main content of the page?",
     "<___>\n  <h1>Welcome</h1>\n</main>",
     [
      "main"
     ]
    ],
    [
     "Which element is for a blog post or news story?",
     "<___>\n  <h2>News</h2>\n</article>",
     [
      "article"
     ]
    ]
   ],
   "q": [
    "Which of these is a semantic element?",
    [
     "<div>",
     "<footer>",
     "<span>"
    ],
    1
   ]
  },
  {
   "t": "HTML Layout",
   "ch": "Page Structure",
   "b": "Most websites have a similar layout: a **header** on top, a **menu**, the **content**, maybe a **sidebar**, and a **footer** at the bottom.\n\n```\n+-------------------------+\n|         header          |\n+-------------------------+\n|           nav           |\n+--------+----------------+\n| aside  |     main       |\n+--------+----------------+\n|         footer          |\n+-------------------------+\n```\n\n## Ways to make columns\n- **CSS Flexbox** – best for rows or columns of items\n- **CSS Grid** – best for a whole page layout in 2 dimensions\n- **Float** – old method, not recommended now\n- **Frameworks** like Bootstrap – ready-made layouts\n\nThe HTML stays simple and semantic. **CSS does the layout.**",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  body { margin: 0; font-family: Arial, sans-serif; }\n  header { background: forestgreen; color: beige; padding: 16px; text-align: center; }\n  .wrap { display: flex; }\n  nav { width: 30%; background: #f3e9d2; padding: 16px; }\n  article { flex: 1; padding: 16px; }\n  footer { background: #173d24; color: beige; padding: 10px; text-align: center; }\n</style>\n</head>\n<body>\n  <header><h2>Cities</h2></header>\n  <div class=\"wrap\">\n    <nav><ul><li>Dushanbe</li><li>Khujand</li><li>Kulob</li></ul></nav>\n    <article><h1>Dushanbe</h1><p>The capital of Tajikistan.</p></article>\n  </div>\n  <footer>Footer</footer>\n</body>\n</html>",
   "ex": [
    [
     "The same layout with CSS Grid",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  body { margin: 0; display: grid; grid-template-columns: 200px 1fr; grid-template-areas: \"head head\" \"side main\" \"foot foot\"; min-height: 100vh; }\n  header { grid-area: head; background: forestgreen; color: beige; padding: 14px; }\n  aside { grid-area: side; background: #f3e9d2; padding: 14px; }\n  main { grid-area: main; padding: 14px; }\n  footer { grid-area: foot; background: #8f00ff; color: white; padding: 10px; }\n</style>\n</head>\n<body>\n  <header>Header</header>\n  <aside>Sidebar</aside>\n  <main>Main content</main>\n  <footer>Footer</footer>\n</body>\n</html>"
    ],
    [
     "Cards in a responsive grid",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; }\n  .cards div { background: beige; border-top: 5px solid forestgreen; padding: 14px; }\n</style>\n</head>\n<body>\n  <div class=\"cards\">\n    <div>HTML</div><div>CSS</div><div>JavaScript</div><div>Python</div><div>SQL</div>\n  </div>\n  <p>Make the window narrow – the cards move to new rows.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which CSS value makes a flexbox container?",
    ".wrap { display: ___; }",
    [
     "flex"
    ]
   ],
   "xs": [
    [
     "Which CSS value makes a grid container?",
     ".page { display: ___; }",
     [
      "grid"
     ]
    ],
    [
     "Which semantic element is at the bottom of the page?",
     "<___>© 2026</footer>",
     [
      "footer"
     ]
    ]
   ],
   "q": [
    "What is the modern way to make page columns?",
    [
     "HTML tables",
     "Many <br> elements",
     "CSS Flexbox and Grid"
    ],
    2
   ]
  },
  {
   "t": "Responsive Web Design",
   "ch": "Page Structure",
   "b": "**Responsive** design makes a page look good on all devices: phones, tablets and computers.\n\n## 1. The viewport meta tag\nAlways put this in the `<head>`:\n```html\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n```\n\n## 2. Responsive images\n```css\nimg { max-width: 100%; height: auto; }\n```\nThe image becomes smaller on small screens but never bigger than its real size.\n\n## 3. Responsive text\n`font-size: 4vw;` – the size depends on the screen width (vw = 1% of the viewport width).\n\n## 4. Media queries\nDifferent CSS for different screen sizes:\n```css\n@media (max-width: 600px) {\n  .column { width: 100%; }\n}\n```\n\n> Most people visit websites on their **phones**. Always test your page in a narrow window!",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<style>\n  .col { float: left; width: 33.33%; padding: 10px; box-sizing: border-box; background: beige; border: 1px solid #ccc; }\n  @media (max-width: 600px) { .col { width: 100%; } }\n</style>\n</head>\n<body>\n  <h2>Resize the result window</h2>\n  <div class=\"col\">Column 1</div>\n  <div class=\"col\">Column 2</div>\n  <div class=\"col\">Column 3</div>\n</body>\n</html>",
   "ex": [
    [
     "A responsive image",
     "<!DOCTYPE html>\n<html>\n<head>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<style> img { max-width: 100%; height: auto; } </style>\n</head>\n<body>\n  <img src=\"https://picsum.photos/id/1015/900/400\" alt=\"River between mountains\" width=\"900\" height=\"400\">\n  <p>The picture fits any screen.</p>\n</body>\n</html>"
    ],
    [
     "Show a different background on phones",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  body { background: forestgreen; color: beige; }\n  @media (max-width: 500px) { body { background: #8f00ff; } }\n</style>\n</head>\n<body>\n  <h2>Make the window narrower than 500px</h2>\n  <p>The background turns purple.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Make images never wider than their container.",
    "img { max-width: ___; height: auto; }",
    [
     "100%"
    ]
   ],
   "xs": [
    [
     "Complete the media query keyword.",
     "@___ (max-width: 600px) { ... }",
     [
      "media"
     ]
    ],
    [
     "Which unit means 1% of the viewport width?",
     "h1 { font-size: 5___; }",
     [
      "vw"
     ]
    ]
   ],
   "q": [
    "What does a media query do?",
    [
     "Applies CSS only for certain screen sizes",
     "Plays a video in the middle of the page",
     "Sends the page to a printer in the class"
    ],
    0
   ]
  },
  {
   "t": "HTML Entities and Symbols",
   "ch": "Page Structure",
   "b": "Some characters are **reserved** in HTML. For example, if you write `<p>` as text, the browser thinks it is a tag! Use **entities** instead.\n\n## Common entities\n- `&lt;` → < (less than)\n- `&gt;` → > (greater than)\n- `&amp;` → & (ampersand)\n- `&quot;` → \" (quote)\n- `&nbsp;` → a non-breaking space (the line does not break here)\n- `&copy;` → ©\n- `&reg;` → ®\n- `&euro;` → €\n\n## Numbers instead of names\nEvery character also has a number: `&#169;` is ©, `&#8364;` is €.\n\n## Math and arrows\n`&times;` ×, `&divide;` ÷, `&ne;` ≠, `&le;` ≤, `&rarr;` →, `&larr;` ←, `&hearts;` ♥\n\n> `&nbsp;` is useful for things that must stay together, like \"10&nbsp;km\" or \"§&nbsp;10\".",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <p>To make a paragraph, write &lt;p&gt; and &lt;/p&gt;.</p>\n  <p>Tom &amp; Jerry</p>\n  <p>&copy; 2026 ECOCODE. All rights reserved.</p>\n</body>\n</html>",
   "ex": [
    [
     "Math symbols",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>5 &times; 4 = 20</p>\n  <p>20 &divide; 4 = 5</p>\n  <p>3 &ne; 4 and 3 &le; 4</p>\n  <p>&pi; &asymp; 3.14</p>\n  <p>Next &rarr;</p>\n</body>\n</html>"
    ],
    [
     "Non-breaking spaces",
     "<!DOCTYPE html>\n<html>\n<body style=\"width:120px; border:1px solid #999;\">\n  <p>The distance is 120 km to Khujand.</p>\n  <p>The distance is 120&nbsp;km to Khujand.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Write the entity for the < sign.",
    "&___;",
    [
     "lt"
    ]
   ],
   "xs": [
    [
     "Write the entity for the © sign.",
     "&___;",
     [
      "copy"
     ]
    ],
    [
     "Write the entity for the & sign.",
     "&___;",
     [
      "amp"
     ]
    ]
   ],
   "q": [
    "Why do we write &lt; instead of < in text?",
    [
     "Because < is not allowed on the keyboard",
     "Because the browser would think < starts a tag",
     "Because &lt; is shorter to type"
    ],
    1
   ]
  },
  {
   "t": "Emojis and Character Sets",
   "ch": "Page Structure",
   "b": "## Emojis\nEmojis are characters, just like letters. You can type them directly or use their number:\n\n```html\n<p>&#128512;</p>   <!-- 😀 -->\n<p>&#127795;</p>   <!-- 🌳 -->\n```\n\n## Character sets (charset)\nComputers store letters as numbers. A **character set** is the table that connects letters and numbers.\n\n- **ASCII** – the first set, only English letters (128 characters)\n- **Windows-1251** – an old set for Cyrillic letters\n- **UTF-8** – contains almost **all** characters of the world: Latin, Cyrillic, Tajik letters (ӣ ӯ ҳ қ ҷ ғ), Chinese, Arabic and emojis\n\nAlways use UTF-8:\n\n```html\n<meta charset=\"UTF-8\">\n```\n\n> If you see strange symbols like `Ð¡Ð°Ð»Ð¾Ð¼` instead of `Салом`, the charset is wrong. Add `<meta charset=\"UTF-8\">` and save the file as UTF-8.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n</head>\n<body>\n  <h1>Emojis 😀 🌳 💜</h1>\n  <p style=\"font-size:48px;\">&#128512; &#127795; &#128156;</p>\n  <p>Tajik letters: ӣ ӯ ҳ қ ҷ ғ</p>\n</body>\n</html>",
   "ex": [
    [
     "Big emoji icons as a menu",
     "<!DOCTYPE html>\n<html>\n<head><meta charset=\"UTF-8\"></head>\n<body style=\"font-size:22px;\">\n  <p>🏠 Home</p>\n  <p>📚 Lessons</p>\n  <p>✏️ Exercises</p>\n  <p>🎓 Certificate</p>\n</body>\n</html>"
    ],
    [
     "Characters by number",
     "<!DOCTYPE html>\n<html>\n<head><meta charset=\"UTF-8\"></head>\n<body>\n  <p>A = &#65;, B = &#66;, C = &#67;</p>\n  <p>Ҷ = &#1206;, ӯ = &#1263;</p>\n  <p>Heart: &#9829; Star: &#9733;</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which character set supports almost all languages?",
    "<meta charset=\"___\">",
    [
     "UTF-8",
     "utf-8"
    ]
   ],
   "xs": [
    [
     "Which old character set has only English letters?",
     "The ___ set has only 128 characters.",
     [
      "ASCII",
      "ascii"
     ]
    ],
    [
     "Complete the numeric code that starts a character number.",
     "&___65; is the letter A",
     [
      "#"
     ]
    ]
   ],
   "q": [
    "What should you check if you see strange symbols instead of Cyrillic letters?",
    [
     "The image should be bigger",
     "The page needs more <br>",
     "The charset should be UTF-8"
    ],
    2
   ]
  },
  {
   "t": "HTML Forms",
   "ch": "HTML Forms",
   "b": "Forms collect information from users: login, search, registration, tests, orders.\n\n```html\n<form action=\"/send\" method=\"post\">\n  ...input elements...\n</form>\n```\n\n## The input element\n`<input>` is the most important form element. Its `type` decides what it looks like:\n\n- `type=\"text\"` – one line of text\n- `type=\"password\"` – hidden text\n- `type=\"radio\"` – choose **one** option\n- `type=\"checkbox\"` – choose **zero or more** options\n- `type=\"submit\"` – a button that sends the form\n\n## The label element\n`<label>` is the text for an input. Connect them with `for` and `id`:\n\n```html\n<label for=\"fname\">First name:</label>\n<input type=\"text\" id=\"fname\" name=\"fname\">\n```\n\nClicking the label puts the cursor in the input. It also helps screen readers.\n\n## The name attribute\nEvery input that is sent must have a `name`. Without a name, its value is **not sent**.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Registration</h2>\n  <form>\n    <label for=\"fname\">First name:</label><br>\n    <input type=\"text\" id=\"fname\" name=\"fname\" value=\"Ali\"><br>\n    <label for=\"lname\">Last name:</label><br>\n    <input type=\"text\" id=\"lname\" name=\"lname\"><br><br>\n    <input type=\"submit\" value=\"Send\">\n  </form>\n</body>\n</html>",
   "ex": [
    [
     "Radio buttons – choose one",
     "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <p>Your favorite language:</p>\n    <input type=\"radio\" id=\"html\" name=\"lang\" value=\"HTML\">\n    <label for=\"html\">HTML</label><br>\n    <input type=\"radio\" id=\"css\" name=\"lang\" value=\"CSS\">\n    <label for=\"css\">CSS</label><br>\n    <input type=\"radio\" id=\"py\" name=\"lang\" value=\"Python\">\n    <label for=\"py\">Python</label>\n  </form>\n</body>\n</html>"
    ],
    [
     "Checkboxes – choose many",
     "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <p>Which devices do you have?</p>\n    <input type=\"checkbox\" id=\"d1\" name=\"device\" value=\"phone\"><label for=\"d1\"> Phone</label><br>\n    <input type=\"checkbox\" id=\"d2\" name=\"device\" value=\"laptop\"><label for=\"d2\"> Laptop</label><br>\n    <input type=\"checkbox\" id=\"d3\" name=\"device\" value=\"tablet\"><label for=\"d3\"> Tablet</label>\n  </form>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element makes a form?",
    "<___ action=\"/send\">\n</form>",
    [
     "form"
    ]
   ],
   "xs": [
    [
     "Which input type lets you choose only one option?",
     "<input type=\"___\" name=\"size\" value=\"M\">",
     [
      "radio"
     ]
    ],
    [
     "Which attribute of label connects it to the input id?",
     "<label ___=\"email\">Email</label>\n<input id=\"email\">",
     [
      "for"
     ]
    ]
   ],
   "q": [
    "What happens to an input without a name attribute?",
    [
     "Its value is not sent with the form",
     "The whole page stops loading at once",
     "It turns into a hidden password field"
    ],
    0
   ]
  },
  {
   "t": "Form Attributes and Sending Data",
   "ch": "HTML Forms",
   "b": "## The action attribute\n`action` is the address (a server page) that receives the form data:\n```html\n<form action=\"/register.php\">\n```\n\n## The method attribute\n- `method=\"get\"` – the data is added to the address: `search?q=html`. Good for search. Never use it for passwords!\n- `method=\"post\"` – the data is sent hidden inside the request. Use it for passwords and personal data.\n\n## Other form attributes\n- `target=\"_blank\"` – show the answer in a new tab\n- `autocomplete=\"off\"` – the browser does not suggest old values\n- `novalidate` – do not check the form before sending\n\n## Try it: a real search form\nThe first example sends a search to Wikipedia with `method=\"get\"`. Look at the address it opens: your word is inside it.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>Search Wikipedia</h2>\n  <form action=\"https://en.wikipedia.org/w/index.php\" method=\"get\" target=\"_blank\">\n    <input type=\"text\" name=\"search\" placeholder=\"Type a word...\" value=\"Tajikistan\">\n    <input type=\"submit\" value=\"Search\">\n  </form>\n</body>\n</html>",
   "ex": [
    [
     "A login form with POST (read the code)",
     "<!DOCTYPE html>\n<html>\n<body>\n  <form action=\"/login\" method=\"post\" autocomplete=\"off\">\n    <label for=\"u\">Username</label><br>\n    <input type=\"text\" id=\"u\" name=\"username\"><br>\n    <label for=\"p\">Password</label><br>\n    <input type=\"password\" id=\"p\" name=\"password\"><br><br>\n    <button type=\"submit\">Log in</button>\n  </form>\n  <p><small>There is no real server here – this example only shows the form.</small></p>\n</body>\n</html>"
    ],
    [
     "Read form data with JavaScript",
     "<!DOCTYPE html>\n<html>\n<body>\n  <form id=\"f\">\n    <input name=\"city\" value=\"Dushanbe\">\n    <input name=\"year\" value=\"2026\">\n    <button>Show data</button>\n  </form>\n  <pre id=\"out\"></pre>\n  <script>\n    document.getElementById('f').onsubmit = function (e) {\n      e.preventDefault();\n      const data = Object.fromEntries(new FormData(this));\n      document.getElementById('out').textContent = JSON.stringify(data, null, 2);\n    };\n  </script>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which attribute gives the address that receives the form?",
    "<form ___=\"/save\">",
    [
     "action"
    ]
   ],
   "xs": [
    [
     "Which method should you use for passwords?",
     "<form method=\"___\">",
     [
      "post",
      "POST"
     ]
    ],
    [
     "Which method adds the data to the address?",
     "<form action=\"/search\" method=\"___\">",
     [
      "get",
      "GET"
     ]
    ]
   ],
   "q": [
    "Why should you not use method=\"get\" for a password?",
    [
     "The password would become much longer",
     "The password would be visible in the address",
     "The form would be deleted from the page"
    ],
    1
   ]
  },
  {
   "t": "HTML Input Types",
   "ch": "HTML Forms",
   "b": "HTML5 has many input types. On phones they also show the right keyboard!\n\n- `email` – checks for an @ sign; phones show the @ key\n- `number` – only numbers; use `min`, `max`, `step`\n- `tel` – a phone number keyboard\n- `url` – a web address\n- `date`, `time`, `datetime-local`, `month`, `week` – pickers\n- `color` – a color picker\n- `range` – a slider\n- `file` – choose a file to upload\n- `search` – a search field\n- `checkbox`, `radio`, `password`, `hidden`\n- `submit`, `reset`, `button` – buttons\n\n> A `hidden` input is not shown, but its value is sent. It is used for things like an id of a product.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <p><label>Email: <input type=\"email\" name=\"email\"></label></p>\n    <p><label>Age: <input type=\"number\" name=\"age\" min=\"6\" max=\"18\"></label></p>\n    <p><label>Birthday: <input type=\"date\" name=\"bday\"></label></p>\n    <p><label>Favorite color: <input type=\"color\" name=\"color\" value=\"#228b22\"></label></p>\n    <p><label>Volume: <input type=\"range\" name=\"vol\" min=\"0\" max=\"10\"></label></p>\n    <input type=\"submit\">\n  </form>\n</body>\n</html>",
   "ex": [
    [
     "A live slider value",
     "<!DOCTYPE html>\n<html>\n<body>\n  <label for=\"r\">Your mark (1–10):</label>\n  <input type=\"range\" id=\"r\" min=\"1\" max=\"10\" value=\"7\" oninput=\"document.getElementById('v').textContent = this.value\">\n  <b id=\"v\">7</b>\n</body>\n</html>"
    ],
    [
     "Color picker changes the page",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Pick a background color:</p>\n  <input type=\"color\" value=\"#f5f5dc\" oninput=\"document.body.style.backgroundColor = this.value\">\n  <p>File upload: <input type=\"file\" accept=\"image/*\"></p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which input type shows a color picker?",
    "<input type=\"___\">",
    [
     "color"
    ]
   ],
   "xs": [
    [
     "Which input type is a slider?",
     "<input type=\"___\" min=\"0\" max=\"100\">",
     [
      "range"
     ]
    ],
    [
     "Which input type checks for an @ sign?",
     "<input type=\"___\" name=\"mail\">",
     [
      "email"
     ]
    ]
   ],
   "q": [
    "Which input type shows a date picker?",
    [
     "time-picker",
     "calendar",
     "date"
    ],
    2
   ]
  },
  {
   "t": "Input Attributes and Validation",
   "ch": "HTML Forms",
   "b": "The browser can **check** (validate) a form before it is sent. Use these attributes:\n\n- `required` – the field must not be empty\n- `minlength` / `maxlength` – the shortest and longest text\n- `min` / `max` – the smallest and biggest number or date\n- `step` – allowed steps for numbers (e.g. `step=\"5\"`)\n- `pattern` – a rule written as a regular expression, e.g. `pattern=\"[0-9]{9}\"` (exactly 9 digits)\n\n## Helpful attributes\n- `placeholder` – grey hint text inside the field\n- `value` – a starting value\n- `readonly` – the user cannot change it, but it is sent\n- `disabled` – the field is grey and **not** sent\n- `autofocus` – the cursor starts in this field\n- `multiple` – choose more than one file or email\n\n> The browser check is only for convenience. A real website must **also** check the data on the server.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <p><label>Name (required): <input name=\"name\" required placeholder=\"Your name\"></label></p>\n    <p><label>Username (4–12 letters): <input name=\"user\" minlength=\"4\" maxlength=\"12\" required></label></p>\n    <p><label>Phone (9 digits): <input name=\"phone\" pattern=\"[0-9]{9}\" placeholder=\"900123456\"></label></p>\n    <input type=\"submit\" value=\"Check and send\">\n  </form>\n</body>\n</html>",
   "ex": [
    [
     "Numbers with min, max and step",
     "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <label>Choose a number of students (5 to 30, step 5):\n      <input type=\"number\" name=\"n\" min=\"5\" max=\"30\" step=\"5\" value=\"10\">\n    </label>\n    <input type=\"submit\">\n  </form>\n</body>\n</html>"
    ],
    [
     "readonly and disabled",
     "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <p>Country: <input name=\"country\" value=\"Tajikistan\" readonly> (readonly – sent)</p>\n    <p>Code: <input name=\"code\" value=\"992\" disabled> (disabled – not sent)</p>\n    <p>City: <input name=\"city\" autofocus placeholder=\"The cursor starts here\"></p>\n  </form>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Make the field obligatory.",
    "<input name=\"email\" ___>",
    [
     "required"
    ]
   ],
   "xs": [
    [
     "Which attribute shows grey hint text?",
     "<input name=\"city\" ___=\"Dushanbe\">",
     [
      "placeholder"
     ]
    ],
    [
     "Which attribute gives a rule as a regular expression?",
     "<input ___=\"[0-9]{4}\">",
     [
      "pattern"
     ]
    ]
   ],
   "q": [
    "What is the difference between readonly and disabled?",
    [
     "A readonly value is sent, a disabled value is not",
     "A disabled value is sent, a readonly value is not",
     "There is no difference at all"
    ],
    0
   ]
  },
  {
   "t": "Select, Textarea and Buttons",
   "ch": "HTML Forms",
   "b": "## select – a drop-down list\n```html\n<select name=\"city\">\n  <option value=\"dyu\">Dushanbe</option>\n  <option value=\"khu\" selected>Khujand</option>\n</select>\n```\n- `selected` – the option chosen at the start\n- `multiple` – choose many options (hold Ctrl)\n- `<optgroup label=\"...\">` – group the options\n\n## textarea – many lines of text\n```html\n<textarea name=\"message\" rows=\"4\" cols=\"40\">Hello</textarea>\n```\n\n## button\n```html\n<button type=\"submit\">Send</button>\n<button type=\"reset\">Clear</button>\n<button type=\"button\" onclick=\"...\">Do something</button>\n```\nAlways write the `type`. A button inside a form is `submit` by default!\n\n## datalist – suggestions\n`<datalist>` gives a list of suggestions for an `<input>` with `list=\"...\"`, but the user can still type anything.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <p><label for=\"city\">City:</label>\n    <select id=\"city\" name=\"city\">\n      <option value=\"dushanbe\">Dushanbe</option>\n      <option value=\"khujand\" selected>Khujand</option>\n      <option value=\"kulob\">Kulob</option>\n    </select></p>\n    <p><label for=\"msg\">Message:</label><br>\n    <textarea id=\"msg\" name=\"msg\" rows=\"4\" cols=\"35\">Write your message here.</textarea></p>\n    <button type=\"submit\">Send</button>\n    <button type=\"reset\">Clear</button>\n  </form>\n</body>\n</html>",
   "ex": [
    [
     "Grouped options",
     "<!DOCTYPE html>\n<html>\n<body>\n  <select name=\"lesson\">\n    <optgroup label=\"Web\">\n      <option>HTML</option>\n      <option>CSS</option>\n    </optgroup>\n    <optgroup label=\"Programming\">\n      <option>Python</option>\n      <option>C++</option>\n    </optgroup>\n  </select>\n</body>\n</html>"
    ],
    [
     "Suggestions with datalist",
     "<!DOCTYPE html>\n<html>\n<body>\n  <label for=\"b\">Choose a browser:</label>\n  <input list=\"browsers\" id=\"b\" name=\"browser\">\n  <datalist id=\"browsers\">\n    <option value=\"Chrome\">\n    <option value=\"Firefox\">\n    <option value=\"Edge\">\n    <option value=\"Safari\">\n  </datalist>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element makes a drop-down list?",
    "<___ name=\"size\">\n  <option>S</option>\n</select>",
    [
     "select"
    ]
   ],
   "xs": [
    [
     "Which element is for many lines of text?",
     "<___ rows=\"5\"></textarea>",
     [
      "textarea"
     ]
    ],
    [
     "Which attribute chooses an option at the start?",
     "<option value=\"m\" ___>Medium</option>",
     [
      "selected"
     ]
    ]
   ],
   "q": [
    "What is the default type of a <button> inside a form?",
    [
     "reset",
     "submit",
     "button"
    ],
    1
   ]
  },
  {
   "t": "Fieldset, Legend and Output",
   "ch": "HTML Forms",
   "b": "## fieldset and legend\nBig forms are easier to read in groups. `<fieldset>` draws a box around related fields, and `<legend>` is the title of the box.\n\n```html\n<fieldset>\n  <legend>Personal information</legend>\n  ...\n</fieldset>\n```\n\n## output\n`<output>` shows the result of a calculation in a form.\n\n## A complete form – good practice\n- Group fields with `<fieldset>`\n- Give every input a `<label>`\n- Use the right `type` (email, tel, number)\n- Mark required fields\n- Use one clear **submit** button\n\n> Good forms are short. Ask only for the information you really need.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <fieldset>\n      <legend>Student information</legend>\n      <label for=\"n\">Name:</label>\n      <input id=\"n\" name=\"name\" required><br><br>\n      <label for=\"g\">Class:</label>\n      <input id=\"g\" name=\"grade\" type=\"number\" min=\"1\" max=\"11\">\n    </fieldset>\n    <br>\n    <button type=\"submit\">Register</button>\n  </form>\n</body>\n</html>",
   "ex": [
    [
     "A calculator with output",
     "<!DOCTYPE html>\n<html>\n<body>\n  <form oninput=\"result.value = Number(a.value) + Number(b.value)\">\n    <input type=\"number\" id=\"a\" value=\"20\"> +\n    <input type=\"number\" id=\"b\" value=\"22\"> =\n    <output name=\"result\" for=\"a b\">42</output>\n  </form>\n</body>\n</html>"
    ],
    [
     "A styled contact form",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  form { max-width: 360px; background: beige; padding: 18px; border-radius: 10px; font-family: Arial; }\n  input, textarea { width: 100%; padding: 8px; margin: 4px 0 12px; box-sizing: border-box; border: 1px solid #b8a77d; border-radius: 6px; }\n  button { background: forestgreen; color: beige; border: 0; padding: 10px 18px; border-radius: 6px; }\n  button:hover { background: #8f00ff; color: white; }\n</style>\n</head>\n<body>\n  <form>\n    <label for=\"e\">Email</label>\n    <input type=\"email\" id=\"e\" required>\n    <label for=\"m\">Message</label>\n    <textarea id=\"m\" rows=\"4\"></textarea>\n    <button type=\"submit\">Send</button>\n  </form>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element draws a box around a group of fields?",
    "<___>\n  <legend>Address</legend>\n</fieldset>",
    [
     "fieldset"
    ]
   ],
   "xs": [
    [
     "Which element is the title of a fieldset?",
     "<fieldset>\n  <___>Contact</legend>",
     [
      "legend"
     ]
    ],
    [
     "Which element shows the result of a calculation?",
     "<___ name=\"sum\">0</output>",
     [
      "output"
     ]
    ]
   ],
   "q": [
    "What is <legend> used for?",
    [
     "It is a long quote from another book",
     "It is a list of options for a select",
     "It is the title of a <fieldset>"
    ],
    2
   ]
  },
  {
   "t": "HTML Video",
   "ch": "Media and Graphics",
   "b": "The `<video>` element plays videos on a page without any plugins.\n\n```html\n<video width=\"400\" controls>\n  <source src=\"movie.mp4\" type=\"video/mp4\">\n  <source src=\"movie.webm\" type=\"video/webm\">\n  Your browser does not support the video tag.\n</video>\n```\n\n- `controls` – shows play, pause and volume buttons\n- `<source>` – the video file; the browser uses the first format it supports\n- The text inside is shown only by very old browsers\n\n## More attributes\n- `autoplay` – starts automatically (browsers allow this only with `muted`)\n- `muted` – no sound\n- `loop` – plays again and again\n- `poster=\"image.jpg\"` – a picture before the video starts\n\n## YouTube videos\nFor YouTube, use an `<iframe>` with the address `https://www.youtube.com/embed/VIDEO_ID`. YouTube gives this code under **Share → Embed**.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <video width=\"360\" controls poster=\"https://picsum.photos/id/1011/360/200\">\n    <source src=\"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4\" type=\"video/mp4\">\n    Your browser does not support the video tag.\n  </video>\n</body>\n</html>",
   "ex": [
    [
     "Autoplay, muted and loop",
     "<!DOCTYPE html>\n<html>\n<body>\n  <video width=\"320\" autoplay muted loop>\n    <source src=\"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4\" type=\"video/mp4\">\n  </video>\n  <p>This video plays by itself, without sound, again and again.</p>\n</body>\n</html>"
    ],
    [
     "Control a video with JavaScript",
     "<!DOCTYPE html>\n<html>\n<body>\n  <video id=\"v\" width=\"320\">\n    <source src=\"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4\" type=\"video/mp4\">\n  </video><br>\n  <button onclick=\"document.getElementById('v').play()\">Play</button>\n  <button onclick=\"document.getElementById('v').pause()\">Pause</button>\n  <button onclick=\"document.getElementById('v').playbackRate = 2\">2× speed</button>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which attribute shows the play and pause buttons?",
    "<video src=\"a.mp4\" ___></video>",
    [
     "controls"
    ]
   ],
   "xs": [
    [
     "Which element gives a video file with its type?",
     "<video controls>\n  <___ src=\"a.mp4\" type=\"video/mp4\">\n</video>",
     [
      "source"
     ]
    ],
    [
     "Which attribute shows a picture before the video starts?",
     "<video ___=\"cover.jpg\" controls></video>",
     [
      "poster"
     ]
    ]
   ],
   "q": [
    "Which attribute must go with autoplay in most browsers?",
    [
     "muted",
     "poster",
     "width"
    ],
    0
   ]
  },
  {
   "t": "HTML Audio",
   "ch": "Media and Graphics",
   "b": "The `<audio>` element plays sound: music, podcasts, pronunciation of words.\n\n```html\n<audio controls>\n  <source src=\"song.mp3\" type=\"audio/mpeg\">\n  <source src=\"song.ogg\" type=\"audio/ogg\">\n  Your browser does not support the audio element.\n</audio>\n```\n\nThe attributes are like video: `controls`, `autoplay`, `muted`, `loop`.\n\n## Audio formats\n- **MP3** – `audio/mpeg` – works everywhere\n- **OGG** – `audio/ogg`\n- **WAV** – `audio/wav` – big files, high quality\n\n## Audio with JavaScript\nYou can also play sounds from code, for example in games:\n\n```js\nnew Audio(\"click.mp3\").play();\n```",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <p>Listen:</p>\n  <audio controls>\n    <source src=\"https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3\" type=\"audio/mpeg\">\n    Your browser does not support the audio element.\n  </audio>\n</body>\n</html>",
   "ex": [
    [
     "A sound button for a game",
     "<!DOCTYPE html>\n<html>\n<body>\n  <button onclick=\"new Audio('https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3').play()\">🦖 Roar!</button>\n</body>\n</html>"
    ],
    [
     "Make a beep with the Web Audio API",
     "<!DOCTYPE html>\n<html>\n<body>\n  <button onclick=\"beep(440)\">A (440 Hz)</button>\n  <button onclick=\"beep(660)\">E (660 Hz)</button>\n  <script>\n    function beep(freq) {\n      const ctx = new AudioContext();\n      const osc = ctx.createOscillator();\n      osc.frequency.value = freq;\n      osc.connect(ctx.destination);\n      osc.start();\n      osc.stop(ctx.currentTime + 0.3);\n    }\n  </script>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element plays sound?",
    "<___ controls src=\"song.mp3\"></audio>",
    [
     "audio"
    ]
   ],
   "xs": [
    [
     "Write the MIME type of an MP3 file.",
     "<source src=\"a.mp3\" type=\"audio/___\">",
     [
      "mpeg"
     ]
    ],
    [
     "Which attribute repeats the sound forever?",
     "<audio src=\"rain.mp3\" autoplay muted ___></audio>",
     [
      "loop"
     ]
    ]
   ],
   "q": [
    "Which audio format works in all browsers?",
    [
     "WAV only on Mac",
     "MP3",
     "DOCX"
    ],
    1
   ]
  },
  {
   "t": "Responsive Images: picture and srcset",
   "ch": "Media and Graphics",
   "b": "Phones do not need giant pictures. HTML can choose the **best image** for each screen.\n\n## srcset and sizes\n```html\n<img src=\"small.jpg\"\n     srcset=\"small.jpg 400w, big.jpg 1200w\"\n     sizes=\"(max-width: 600px) 400px, 1200px\"\n     alt=\"Mountains\">\n```\nThe browser chooses the smallest file that still looks sharp.\n\n## The picture element\n`<picture>` lets you show **different images** for different screens or formats:\n\n```html\n<picture>\n  <source media=\"(min-width: 650px)\" srcset=\"wide.jpg\">\n  <source media=\"(min-width: 465px)\" srcset=\"medium.jpg\">\n  <img src=\"small.jpg\" alt=\"City\">\n</picture>\n```\nThe `<img>` at the end is required – it is the fallback.\n\n## Lazy loading\n`loading=\"lazy\"` loads an image only when the user scrolls near it. Pages open faster!",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <p>Resize the result window and click Run again:</p>\n  <picture>\n    <source media=\"(min-width: 650px)\" srcset=\"https://picsum.photos/id/1018/600/300\">\n    <source media=\"(min-width: 400px)\" srcset=\"https://picsum.photos/id/1025/400/300\">\n    <img src=\"https://picsum.photos/id/1039/250/250\" alt=\"A picture that changes with the screen\" style=\"max-width:100%;\">\n  </picture>\n</body>\n</html>",
   "ex": [
    [
     "Lazy loading many images",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Scroll down – the images load only when needed.</p>\n  <div style=\"height:900px; background:beige;\">Long content...</div>\n  <img src=\"https://picsum.photos/id/1043/300/200\" alt=\"Lake\" loading=\"lazy\" width=\"300\" height=\"200\">\n  <img src=\"https://picsum.photos/id/1044/300/200\" alt=\"Hills\" loading=\"lazy\" width=\"300\" height=\"200\">\n</body>\n</html>"
    ],
    [
     "srcset with density (for sharp screens)",
     "<!DOCTYPE html>\n<html>\n<body>\n  <img src=\"https://picsum.photos/id/1020/200/150\"\n       srcset=\"https://picsum.photos/id/1020/200/150 1x, https://picsum.photos/id/1020/400/300 2x\"\n       alt=\"A bear\" width=\"200\" height=\"150\">\n  <p>Phones with sharp screens get the 2× image.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element shows different images for different screens?",
    "<___>\n  <source media=\"(min-width: 600px)\" srcset=\"big.jpg\">\n  <img src=\"small.jpg\" alt=\"x\">\n</picture>",
    [
     "picture"
    ]
   ],
   "xs": [
    [
     "Which attribute loads an image only when it is needed?",
     "<img src=\"a.jpg\" alt=\"a\" ___=\"lazy\">",
     [
      "loading"
     ]
    ],
    [
     "Which img attribute lists several image files?",
     "<img src=\"s.jpg\" ___=\"s.jpg 400w, b.jpg 1200w\" alt=\"x\">",
     [
      "srcset"
     ]
    ]
   ],
   "q": [
    "Which element must be the last inside <picture>?",
    [
     "A <video> element",
     "A <source> element",
     "An <img> element"
    ],
    2
   ]
  },
  {
   "t": "HTML SVG Graphics",
   "ch": "Media and Graphics",
   "b": "**SVG** (Scalable Vector Graphics) draws shapes with code. SVG pictures stay **sharp at any size** – perfect for logos and icons.\n\n```html\n<svg width=\"100\" height=\"100\">\n  <circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"forestgreen\" />\n</svg>\n```\n\n## Basic shapes\n- `<rect x y width height>` – a rectangle (`rx` makes round corners)\n- `<circle cx cy r>` – a circle (center and radius)\n- `<ellipse cx cy rx ry>` – an oval\n- `<line x1 y1 x2 y2>` – a line\n- `<polygon points=\"...\">` – a shape with many corners\n- `<text x y>` – text\n\n## Style attributes\n- `fill` – the inside color\n- `stroke` – the border color\n- `stroke-width` – the border width\n\n> The point (0, 0) is the **top-left** corner. x grows to the right, y grows **down**.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <svg width=\"300\" height=\"160\">\n    <rect x=\"10\" y=\"10\" width=\"120\" height=\"80\" rx=\"12\" fill=\"forestgreen\" />\n    <circle cx=\"200\" cy=\"60\" r=\"45\" fill=\"beige\" stroke=\"#8f00ff\" stroke-width=\"6\" />\n    <text x=\"20\" y=\"140\" font-size=\"22\" fill=\"#8f00ff\">I love SVG!</text>\n  </svg>\n</body>\n</html>",
   "ex": [
    [
     "The flag of Tajikistan (simplified)",
     "<!DOCTYPE html>\n<html>\n<body>\n  <svg width=\"300\" height=\"150\" viewBox=\"0 0 300 150\">\n    <rect width=\"300\" height=\"43\" fill=\"#cc0000\" />\n    <rect y=\"43\" width=\"300\" height=\"64\" fill=\"#ffffff\" />\n    <rect y=\"107\" width=\"300\" height=\"43\" fill=\"#006600\" />\n    <circle cx=\"150\" cy=\"75\" r=\"16\" fill=\"#f8c300\" />\n    <text x=\"150\" y=\"80\" font-size=\"12\" text-anchor=\"middle\">👑</text>\n  </svg>\n</body>\n</html>"
    ],
    [
     "A star with polygon and a line",
     "<!DOCTYPE html>\n<html>\n<body>\n  <svg width=\"220\" height=\"220\">\n    <polygon points=\"100,10 40,198 190,78 10,78 160,198\" fill=\"#8f00ff\" stroke=\"forestgreen\" stroke-width=\"4\" />\n    <line x1=\"0\" y1=\"215\" x2=\"220\" y2=\"215\" stroke=\"black\" stroke-width=\"3\" />\n  </svg>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which SVG element draws a circle?",
    "<___ cx=\"50\" cy=\"50\" r=\"30\" fill=\"red\" />",
    [
     "circle"
    ]
   ],
   "xs": [
    [
     "Which attribute is the inside color of a shape?",
     "<rect width=\"80\" height=\"40\" ___=\"green\" />",
     [
      "fill"
     ]
    ],
    [
     "Which attribute is the border color of a shape?",
     "<circle cx=\"40\" cy=\"40\" r=\"30\" ___=\"black\" />",
     [
      "stroke"
     ]
    ]
   ],
   "q": [
    "Why are SVG images good for logos?",
    [
     "They stay sharp at any size",
     "They are always photos",
     "They play sound"
    ],
    0
   ]
  },
  {
   "t": "HTML Canvas Graphics",
   "ch": "Media and Graphics",
   "b": "The `<canvas>` element is an empty drawing area. You draw on it with **JavaScript**. Canvas is used for games, charts and animations.\n\n```html\n<canvas id=\"c\" width=\"300\" height=\"150\"></canvas>\n<script>\n  const ctx = document.getElementById(\"c\").getContext(\"2d\");\n  ctx.fillStyle = \"forestgreen\";\n  ctx.fillRect(20, 20, 150, 80);\n</script>\n```\n\n## Drawing methods\n- `fillRect(x, y, w, h)` – a filled rectangle\n- `strokeRect(x, y, w, h)` – a rectangle border\n- `beginPath()`, `moveTo()`, `lineTo()`, `stroke()` – lines\n- `arc(x, y, r, start, end)` – circles\n- `fillText(\"Hi\", x, y)` – text\n- `clearRect()` – erase\n\n## SVG or Canvas?\n- **SVG** – shapes are elements; good for icons, logos, maps\n- **Canvas** – pixels; good for games and many fast-moving objects",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <canvas id=\"c\" width=\"320\" height=\"160\" style=\"border:1px solid #999;\"></canvas>\n  <script>\n    const ctx = document.getElementById(\"c\").getContext(\"2d\");\n    ctx.fillStyle = \"forestgreen\";\n    ctx.fillRect(20, 20, 140, 80);\n    ctx.beginPath();\n    ctx.arc(230, 70, 45, 0, 2 * Math.PI);\n    ctx.fillStyle = \"#8f00ff\";\n    ctx.fill();\n    ctx.font = \"20px Arial\";\n    ctx.fillStyle = \"black\";\n    ctx.fillText(\"Canvas!\", 20, 140);\n  </script>\n</body>\n</html>",
   "ex": [
    [
     "A gradient",
     "<!DOCTYPE html>\n<html>\n<body>\n  <canvas id=\"g\" width=\"300\" height=\"100\"></canvas>\n  <script>\n    const ctx = document.getElementById(\"g\").getContext(\"2d\");\n    const grad = ctx.createLinearGradient(0, 0, 300, 0);\n    grad.addColorStop(0, \"forestgreen\");\n    grad.addColorStop(0.5, \"beige\");\n    grad.addColorStop(1, \"#8f00ff\");\n    ctx.fillStyle = grad;\n    ctx.fillRect(0, 0, 300, 100);\n  </script>\n</body>\n</html>"
    ],
    [
     "A bouncing ball animation",
     "<!DOCTYPE html>\n<html>\n<body>\n  <canvas id=\"b\" width=\"320\" height=\"180\" style=\"background:beige;\"></canvas>\n  <script>\n    const ctx = document.getElementById(\"b\").getContext(\"2d\");\n    let x = 40, y = 40, dx = 3, dy = 2;\n    function draw() {\n      ctx.clearRect(0, 0, 320, 180);\n      ctx.beginPath();\n      ctx.arc(x, y, 18, 0, Math.PI * 2);\n      ctx.fillStyle = \"#8f00ff\";\n      ctx.fill();\n      if (x + dx > 302 || x + dx < 18) dx = -dx;\n      if (y + dy > 162 || y + dy < 18) dy = -dy;\n      x += dx; y += dy;\n      requestAnimationFrame(draw);\n    }\n    draw();\n  </script>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element is an empty drawing area for JavaScript?",
    "<___ id=\"c\" width=\"200\" height=\"100\"></canvas>",
    [
     "canvas"
    ]
   ],
   "xs": [
    [
     "Get the 2D drawing context.",
     "const ctx = canvas.getContext(\"___\");",
     [
      "2d"
     ]
    ],
    [
     "Which method draws a filled rectangle?",
     "ctx.___(10, 10, 100, 50);",
     [
      "fillRect"
     ]
    ]
   ],
   "q": [
    "What do you need to draw on a <canvas>?",
    [
     "Only CSS",
     "JavaScript",
     "The <title> element"
    ],
    1
   ]
  },
  {
   "t": "Details, Summary and Dialog",
   "ch": "Advanced HTML",
   "b": "HTML can make interactive widgets **without JavaScript**.\n\n## details and summary – open and close\n```html\n<details>\n  <summary>What is HTML?</summary>\n  <p>A language for building web pages.</p>\n</details>\n```\nClick the summary to show or hide the content. Add `open` to show it at the start. This is perfect for **FAQ** pages.\n\n## dialog – a popup window\n```html\n<dialog id=\"box\">\n  <p>Hello!</p>\n  <form method=\"dialog\"><button>Close</button></form>\n</dialog>\n```\nOpen it with JavaScript: `box.showModal()`. A `<form method=\"dialog\">` closes it.\n\n## progress and meter\n- `<progress value=\"70\" max=\"100\">` – how much of a task is done\n- `<meter value=\"0.6\">` – a measurement in a known range (like a battery level)",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <h2>FAQ</h2>\n  <details>\n    <summary>Is ECOCODE free?</summary>\n    <p>Yes! All lessons are free.</p>\n  </details>\n  <details open>\n    <summary>Do I need to install anything?</summary>\n    <p>No. You can run code right in your browser.</p>\n  </details>\n</body>\n</html>",
   "ex": [
    [
     "A modal dialog",
     "<!DOCTYPE html>\n<html>\n<body>\n  <button onclick=\"document.getElementById('d').showModal()\">Open dialog</button>\n  <dialog id=\"d\" style=\"border:3px solid #8f00ff; border-radius:12px;\">\n    <h3>Well done! 🎉</h3>\n    <p>You finished the lesson.</p>\n    <form method=\"dialog\"><button>Close</button></form>\n  </dialog>\n</body>\n</html>"
    ],
    [
     "progress and meter",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p>Course progress: <progress value=\"35\" max=\"50\"></progress> 35 / 50</p>\n  <p>Battery: <meter value=\"0.25\" low=\"0.3\" high=\"0.8\" optimum=\"1\">25%</meter></p>\n  <p>Disk: <meter value=\"0.7\">70%</meter></p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element is the visible title of a details box?",
    "<details>\n  <___>Click me</summary>\n  <p>Hidden text</p>\n</details>",
    [
     "summary"
    ]
   ],
   "xs": [
    [
     "Which method opens a dialog as a modal popup?",
     "document.getElementById(\"d\").___();",
     [
      "showModal"
     ]
    ],
    [
     "Which element shows how much of a task is done?",
     "<___ value=\"40\" max=\"100\"></progress>",
     [
      "progress"
     ]
    ]
   ],
   "q": [
    "Which attribute shows a <details> box open at the start?",
    [
     "show",
     "visible",
     "open"
    ],
    2
   ]
  },
  {
   "t": "Web Storage",
   "ch": "Advanced HTML",
   "b": "Web pages can save data **in the browser**, so it is still there after reloading. ECOCODE saves your progress this way!\n\n## localStorage\nData stays forever (until the user clears it):\n```js\nlocalStorage.setItem(\"name\", \"Madina\");\nlocalStorage.getItem(\"name\");    // \"Madina\"\nlocalStorage.removeItem(\"name\");\n```\n\n## sessionStorage\nThe same methods, but the data is deleted when the tab is closed.\n\n## Storing lists and objects\nStorage keeps only **text**. Use JSON to save arrays and objects:\n```js\nlocalStorage.setItem(\"marks\", JSON.stringify([9, 10, 8]));\nconst marks = JSON.parse(localStorage.getItem(\"marks\"));\n```\n\n> Never store passwords in localStorage. Every script on the page can read it.",
   "code": "<!DOCTYPE html>\n<html>\n<body>\n  <p>Your name: <input id=\"n\"> <button onclick=\"save()\">Save</button></p>\n  <p id=\"hello\"></p>\n  <script>\n    function show() {\n      const name = localStorage.getItem(\"ecoName\");\n      document.getElementById(\"hello\").textContent = name ? \"Welcome back, \" + name + \"!\" : \"Hello, new user!\";\n    }\n    function save() {\n      localStorage.setItem(\"ecoName\", document.getElementById(\"n\").value);\n      show();\n    }\n    show();\n  </script>\n  <p><small>Save a name, then click Run again – the page remembers you.</small></p>\n</body>\n</html>",
   "ex": [
    [
     "A visit counter",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p id=\"out\"></p>\n  <script>\n    let visits = Number(localStorage.getItem(\"visits\") || 0) + 1;\n    localStorage.setItem(\"visits\", visits);\n    document.getElementById(\"out\").textContent = \"You opened this example \" + visits + \" time(s).\";\n  </script>\n</body>\n</html>"
    ],
    [
     "A to-do list saved with JSON",
     "<!DOCTYPE html>\n<html>\n<body>\n  <input id=\"t\" placeholder=\"New task\"> <button onclick=\"add()\">Add</button>\n  <button onclick=\"localStorage.removeItem('todos'); draw()\">Clear</button>\n  <ul id=\"list\"></ul>\n  <script>\n    function load() { return JSON.parse(localStorage.getItem(\"todos\") || \"[]\"); }\n    function draw() {\n      document.getElementById(\"list\").innerHTML = load().map(x => \"<li>\" + x + \"</li>\").join(\"\");\n    }\n    function add() {\n      const todos = load();\n      todos.push(document.getElementById(\"t\").value);\n      localStorage.setItem(\"todos\", JSON.stringify(todos));\n      draw();\n    }\n    draw();\n  </script>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which method saves a value in localStorage?",
    "localStorage.___(\"color\", \"green\");",
    [
     "setItem"
    ]
   ],
   "xs": [
    [
     "Which method reads a value from localStorage?",
     "localStorage.___(\"color\");",
     [
      "getItem"
     ]
    ],
    [
     "Which storage is deleted when the tab is closed?",
     "___.setItem(\"x\", 1);",
     [
      "sessionStorage"
     ]
    ]
   ],
   "q": [
    "How do you save an array in localStorage?",
    [
     "Convert it with JSON.stringify first",
     "Save it directly, it works without changes",
     "Put it inside an <img> element"
    ],
    0
   ]
  },
  {
   "t": "Drag and Drop",
   "ch": "Advanced HTML",
   "b": "In HTML, any element can be **dragged** and **dropped**.\n\n## Steps\n1. Make the element draggable: `draggable=\"true\"`\n2. When dragging starts, save its id: `ondragstart` → `event.dataTransfer.setData(\"text\", event.target.id)`\n3. Allow dropping on the target: `ondragover` → `event.preventDefault()`\n4. When dropped, move the element: `ondrop` → read the id and `appendChild`\n\n```html\n<div ondrop=\"drop(event)\" ondragover=\"event.preventDefault()\"></div>\n<img id=\"pic\" draggable=\"true\" ondragstart=\"drag(event)\">\n```\n\n> Drag and drop works with a mouse. On phones, use touch events or a library.",
   "code": "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .box { width: 160px; height: 90px; border: 3px dashed forestgreen; margin: 8px; display: inline-block; vertical-align: top; }\n  #item { width: 120px; padding: 10px; background: #8f00ff; color: white; cursor: grab; }\n</style>\n</head>\n<body>\n  <div class=\"box\" ondrop=\"drop(event)\" ondragover=\"event.preventDefault()\">\n    <div id=\"item\" draggable=\"true\" ondragstart=\"drag(event)\">Drag me!</div>\n  </div>\n  <div class=\"box\" ondrop=\"drop(event)\" ondragover=\"event.preventDefault()\"></div>\n  <script>\n    function drag(e) { e.dataTransfer.setData(\"text\", e.target.id); }\n    function drop(e) {\n      e.preventDefault();\n      e.currentTarget.appendChild(document.getElementById(e.dataTransfer.getData(\"text\")));\n    }\n  </script>\n</body>\n</html>",
   "ex": [
    [
     "Sort the words (a small game)",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .zone { min-height: 50px; border: 2px dashed #8f00ff; padding: 6px; margin: 8px 0; }\n  span { display: inline-block; background: forestgreen; color: beige; padding: 6px 10px; margin: 4px; border-radius: 6px; cursor: grab; }\n</style>\n</head>\n<body>\n  <p>Drag the HTML tags into the box:</p>\n  <div class=\"zone\" ondrop=\"drop(event)\" ondragover=\"event.preventDefault()\">\n    <span id=\"w1\" draggable=\"true\" ondragstart=\"drag(event)\">&lt;p&gt;</span>\n    <span id=\"w2\" draggable=\"true\" ondragstart=\"drag(event)\">print()</span>\n    <span id=\"w3\" draggable=\"true\" ondragstart=\"drag(event)\">&lt;div&gt;</span>\n  </div>\n  <div class=\"zone\" ondrop=\"drop(event)\" ondragover=\"event.preventDefault()\"><b>HTML tags:</b> </div>\n  <script>\n    function drag(e) { e.dataTransfer.setData(\"text\", e.target.id); }\n    function drop(e) { e.preventDefault(); e.currentTarget.appendChild(document.getElementById(e.dataTransfer.getData(\"text\"))); }\n  </script>\n</body>\n</html>"
    ],
    [
     "Drop a file to read its name",
     "<!DOCTYPE html>\n<html>\n<body>\n  <div id=\"z\" style=\"border:3px dashed forestgreen; padding:30px; text-align:center;\"\n       ondragover=\"event.preventDefault()\"\n       ondrop=\"event.preventDefault(); this.textContent = 'You dropped: ' + event.dataTransfer.files[0].name\">\n    Drop a file from your computer here\n  </div>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which attribute makes an element draggable?",
    "<div ___=\"true\">Drag me</div>",
    [
     "draggable"
    ]
   ],
   "xs": [
    [
     "Which method must you call in ondragover to allow dropping?",
     "event.___();",
     [
      "preventDefault"
     ]
    ],
    [
     "Which event happens when the element is dropped?",
     "<div ___=\"drop(event)\"></div>",
     [
      "ondrop"
     ]
    ]
   ],
   "q": [
    "Where do you save the id of the dragged element?",
    [
     "In the <title> element",
     "In event.dataTransfer",
     "In a CSS file"
    ],
    1
   ]
  },
  {
   "t": "Web Accessibility",
   "ch": "Advanced HTML",
   "b": "**Accessibility** (a11y) means that **everyone** can use your website: people who are blind, cannot use a mouse, have weak eyesight or are color blind.\n\n## The most important rules\n- Use **semantic** elements: `<header>`, `<nav>`, `<main>`, `<button>`, `<footer>`\n- Every image needs a meaningful `alt` (decorative images: `alt=\"\"`)\n- Every input needs a `<label>`\n- Use headings in the right order: h1 → h2 → h3\n- Write link text with meaning: \"Download the CSS course\" not \"click here\"\n- Set the language: `<html lang=\"en\">`\n- Use enough **contrast** between text and background\n- Everything must work with the **keyboard** (Tab, Enter, Space)\n\n## ARIA attributes\nARIA adds extra information for screen readers:\n- `aria-label=\"Close\"` – a name for an icon button\n- `aria-hidden=\"true\"` – hide decoration from screen readers\n- `role=\"alert\"` – read this message immediately\n\n> First rule of ARIA: if a normal HTML element can do it (like `<button>`), use it instead of ARIA.",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <header><h1>Accessible page</h1></header>\n  <nav aria-label=\"Main menu\"><a href=\"#\">Home</a> | <a href=\"#\">Lessons</a></nav>\n  <main>\n    <img src=\"https://picsum.photos/id/1062/200/140\" alt=\"A dog wrapped in a blanket\" width=\"200\" height=\"140\">\n    <p><label for=\"q\">Search lessons</label> <input id=\"q\" type=\"search\"></p>\n    <button type=\"button\" aria-label=\"Close menu\">✖</button>\n  </main>\n</body>\n</html>",
   "ex": [
    [
     "Good and bad contrast",
     "<!DOCTYPE html>\n<html>\n<body>\n  <p style=\"background:beige; color:#e8dcc0; padding:10px;\">Bad: light text on a light background is hard to read.</p>\n  <p style=\"background:beige; color:#173d24; padding:10px;\">Good: dark green text on beige is easy to read.</p>\n  <p style=\"background:forestgreen; color:white; padding:10px;\">Good: white on forest green.</p>\n</body>\n</html>"
    ],
    [
     "A live message for screen readers",
     "<!DOCTYPE html>\n<html>\n<body>\n  <button onclick=\"document.getElementById('msg').textContent = 'Your answer was saved.'\">Save answer</button>\n  <p id=\"msg\" role=\"status\" aria-live=\"polite\"></p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which attribute gives a name to an icon-only button?",
    "<button ___=\"Close\">✖</button>",
    [
     "aria-label"
    ]
   ],
   "xs": [
    [
     "Hide a decorative icon from screen readers.",
     "<span aria-hidden=\"___\">★</span>",
     [
      "true"
     ]
    ],
    [
     "Which attribute tells the language of the page?",
     "<html ___=\"tg\">",
     [
      "lang"
     ]
    ]
   ],
   "q": [
    "Which link text is the most accessible?",
    [
     "Click here to go",
     "More information",
     "Read the CSS course"
    ],
    2
   ]
  },
  {
   "t": "SEO: Search Engine Optimization",
   "ch": "Advanced HTML",
   "b": "**SEO** helps people find your website on Google and other search engines. Good HTML is the base of good SEO.\n\n## HTML for SEO\n- A clear, unique `<title>` on every page (50–60 characters)\n- A `<meta name=\"description\">` (about 150 characters) – shown under the title in results\n- One `<h1>` with the main topic, then `<h2>`, `<h3>`\n- Semantic elements and meaningful link text\n- `alt` text for images\n- Fast pages: small images, `loading=\"lazy\"`\n- The `viewport` meta tag (Google prefers mobile-friendly sites)\n\n## Social media previews\nOpen Graph tags decide how your page looks when it is shared in Telegram, Facebook or WhatsApp:\n\n```html\n<meta property=\"og:title\" content=\"ECOCODE – Learn coding\">\n<meta property=\"og:image\" content=\"https://example.com/preview.png\">\n```\n\n## Good URLs\n`/lessons/html-images` is better than `/page?id=123`.",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>HTML Images Tutorial – ECOCODE</title>\n  <meta name=\"description\" content=\"Learn how to add images to web pages with the img element, alt text and responsive images. Free lesson with examples.\">\n  <meta property=\"og:title\" content=\"HTML Images Tutorial – ECOCODE\">\n  <meta property=\"og:description\" content=\"Free lesson with examples and exercises.\">\n</head>\n<body>\n  <h1>HTML Images</h1>\n  <p>This page has good SEO in its head.</p>\n</body>\n</html>",
   "ex": [
    [
     "How the page looks in Google (a mock-up)",
     "<!DOCTYPE html>\n<html>\n<body style=\"font-family:Arial; max-width:520px;\">\n  <div style=\"color:#555; font-size:13px;\">ecocode.tj › lessons › html-images</div>\n  <div style=\"color:#1a0dab; font-size:20px;\">HTML Images Tutorial – ECOCODE</div>\n  <div style=\"color:#4d5156; font-size:14px;\">Learn how to add images to web pages with the img element, alt text and responsive images. Free lesson with examples.</div>\n</body>\n</html>"
    ],
    [
     "Structured data for a course",
     "<!DOCTYPE html>\n<html>\n<head>\n  <script type=\"application/ld+json\">\n  {\n    \"@context\": \"https://schema.org\",\n    \"@type\": \"Course\",\n    \"name\": \"HTML Tutorial\",\n    \"description\": \"A free HTML course from beginner to advanced.\",\n    \"provider\": { \"@type\": \"Organization\", \"name\": \"ECOCODE\" }\n  }\n  </script>\n</head>\n<body>\n  <h1>HTML Tutorial</h1>\n  <p>Search engines read the hidden JSON above to understand that this page is a course.</p>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which meta name gives the text under the title in Google?",
    "<meta name=\"___\" content=\"Free lessons\">",
    [
     "description"
    ]
   ],
   "xs": [
    [
     "Which Open Graph property sets the preview image?",
     "<meta property=\"og:___\" content=\"preview.png\">",
     [
      "image"
     ]
    ],
    [
     "How many h1 headings should a page have? Write a number.",
     "Use ___ h1 per page.",
     [
      "1",
      "one"
     ]
    ]
   ],
   "q": [
    "Which URL is better for SEO?",
    [
     "/lessons/html-images",
     "/page?id=123&x=7",
     "/p/a/b/c/d/e"
    ],
    0
   ]
  },
  {
   "t": "HTML Style Guide and Best Practices",
   "ch": "Advanced HTML",
   "b": "Clean code is easier to read, fix and share. Professional developers follow these rules.\n\n## Write clean HTML\n- Always start with `<!DOCTYPE html>`\n- Use **lowercase** element and attribute names\n- Always **close** elements\n- Always **quote** attribute values\n- Always add `alt`, `width` and `height` to images\n- **Indent** nested elements with 2 spaces\n- Do not use spaces around `=`: `class=\"box\"` not `class = \"box\"`\n- Keep lines short; avoid very long lines\n\n## Organize your project\n- `index.html` for the home page\n- CSS in a separate file, JavaScript in a separate file\n- Folders for `images`, `css`, `js`\n- Lowercase file names without spaces: `about-us.html`\n\n## Check your code\nUse the free **W3C validator** (validator.w3.org) to find mistakes in your HTML.\n\n> Comments help, but clean code with good names needs fewer comments.",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Clean code</title>\n</head>\n<body>\n  <main>\n    <h1>Clean HTML</h1>\n    <ul>\n      <li>lowercase tags</li>\n      <li>closed elements</li>\n      <li>quoted attributes</li>\n    </ul>\n    <img src=\"https://picsum.photos/id/1080/200/120\" alt=\"Strawberries\" width=\"200\" height=\"120\">\n  </main>\n</body>\n</html>",
   "ex": [
    [
     "Bad code – find the mistakes",
     "<!DOCTYPE html>\n<HTML>\n<BODY>\n  <P CLASS = box>A paragraph without an end tag\n  <img src=photo.jpg>\n  <ul><li>One<li>Two</ul>\n</BODY>\n</HTML>"
    ],
    [
     "The same code, cleaned",
     "<!DOCTYPE html>\n<html lang=\"en\">\n<body>\n  <p class=\"box\">A paragraph with an end tag.</p>\n  <img src=\"https://picsum.photos/id/1080/120/80\" alt=\"Strawberries\" width=\"120\" height=\"80\">\n  <ul>\n    <li>One</li>\n    <li>Two</li>\n  </ul>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which case should element names use?",
    "Use ___case tags like <p> and <div>.",
    [
     "lower"
    ]
   ],
   "xs": [
    [
     "Which free tool checks HTML for mistakes? Write the organization.",
     "The ___ validator",
     [
      "W3C",
      "w3c"
     ]
    ],
    [
     "Write a good file name for an \"About us\" page.",
     "___.html",
     [
      "about-us",
      "about_us",
      "about",
      "aboutus"
     ]
    ]
   ],
   "q": [
    "How should attribute values be written?",
    [
     "Always in capital letters",
     "Always inside quotes",
     "Always without quotes"
    ],
    1
   ]
  },
  {
   "t": "Final Project: Your Portfolio Website",
   "ch": "Advanced HTML",
   "b": "Congratulations – you know HTML! Now let's build a **real one-page website**: your personal portfolio.\n\n## What it contains\n1. A `<header>` with your name and a `<nav>` menu\n2. An **About** section with a photo (`<img>`) and text\n3. A **Skills** section with a list\n4. A **Projects** section with cards\n5. A **Contact** form\n6. A `<footer>`\n\n## Your tasks\n- Open the example in **Try it Yourself**\n- Change the name, the text and the colors to your own\n- Add one more project card\n- Add a link to your favorite website\n- Save the code as `index.html` on your computer and open it\n\n## Publish it for free\nYou can put your website online with **GitHub Pages** – exactly like ECOCODE is published. Create a GitHub account, make a repository, upload `index.html` and turn on Pages in Settings.\n\n> After this project, take the **HTML course test**. Score 70% or more and get your certificate!",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Zarina – Portfolio</title>\n<style>\n  * { box-sizing: border-box; }\n  body { margin: 0; font-family: Arial, sans-serif; background: #fbf6ea; color: #1c2a20; }\n  header { background: #173d24; color: beige; padding: 20px 6%; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; }\n  header a { color: beige; margin-left: 16px; text-decoration: none; }\n  header a:hover { color: #d4a6ff; }\n  section { padding: 30px 6%; }\n  .about { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; }\n  .about img { border-radius: 50%; border: 5px solid #8f00ff; }\n  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 14px; }\n  .card { background: white; padding: 16px; border-top: 5px solid forestgreen; border-radius: 8px; }\n  form { max-width: 380px; }\n  input, textarea { width: 100%; padding: 8px; margin: 4px 0 10px; }\n  button { background: #8f00ff; color: white; border: 0; padding: 10px 18px; border-radius: 6px; }\n  footer { background: #173d24; color: beige; text-align: center; padding: 14px; }\n</style>\n</head>\n<body>\n  <header>\n    <h1>Zarina Karimova</h1>\n    <nav><a href=\"#about\">About</a><a href=\"#projects\">Projects</a><a href=\"#contact\">Contact</a></nav>\n  </header>\n  <main>\n    <section id=\"about\" class=\"about\">\n      <img src=\"https://picsum.photos/id/1027/140/140\" alt=\"Portrait of Zarina\" width=\"140\" height=\"140\">\n      <div>\n        <h2>About me</h2>\n        <p>I am a student from Dushanbe. I love web design and I am learning to code on ECOCODE.</p>\n      </div>\n    </section>\n    <section>\n      <h2>Skills</h2>\n      <ul><li>HTML</li><li>CSS</li><li>A little JavaScript</li></ul>\n    </section>\n    <section id=\"projects\">\n      <h2>Projects</h2>\n      <div class=\"cards\">\n        <div class=\"card\"><h3>School blog</h3><p>A blog about our school life.</p></div>\n        <div class=\"card\"><h3>Recipe page</h3><p>My grandmother's plov recipe.</p></div>\n        <div class=\"card\"><h3>Quiz game</h3><p>A quiz about Tajikistan.</p></div>\n      </div>\n    </section>\n    <section id=\"contact\">\n      <h2>Contact me</h2>\n      <form>\n        <label for=\"em\">Email</label><input type=\"email\" id=\"em\" required>\n        <label for=\"ms\">Message</label><textarea id=\"ms\" rows=\"3\"></textarea>\n        <button type=\"submit\">Send</button>\n      </form>\n    </section>\n  </main>\n  <footer>&copy; 2026 Zarina Karimova</footer>\n</body>\n</html>",
   "ex": [
    [
     "A project card you can copy",
     "<div class=\"card\">\n  <h3>My new project</h3>\n  <p>Write what you built and what you learned.</p>\n  <a href=\"https://example.com\" target=\"_blank\">See it online</a>\n</div>"
    ],
    [
     "A simple landing page header with a button",
     "<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .hero { background: linear-gradient(135deg, forestgreen, #173d24); color: beige; text-align: center; padding: 60px 20px; font-family: Arial; }\n  .hero a { display: inline-block; margin-top: 14px; background: #8f00ff; color: white; padding: 12px 24px; border-radius: 30px; text-decoration: none; }\n</style>\n</head>\n<body>\n  <div class=\"hero\">\n    <h1>Hi, I'm a young web developer</h1>\n    <p>I build websites with HTML and CSS.</p>\n    <a href=\"#projects\">See my projects</a>\n  </div>\n</body>\n</html>"
    ]
   ],
   "x": [
    "Which element holds the menu of the portfolio?",
    "<___>\n  <a href=\"#about\">About</a>\n</nav>",
    [
     "nav"
    ]
   ],
   "xs": [
    [
     "Make a link that jumps to the section with id=\"contact\".",
     "<a href=\"___\">Contact</a>",
     [
      "#contact"
     ]
    ],
    [
     "Which free GitHub service publishes your website?",
     "GitHub ___",
     [
      "Pages",
      "pages"
     ]
    ]
   ],
   "q": [
    "What should you do after the final project?",
    [
     "Delete all your HTML files from the computer",
     "Stop learning and never open ECOCODE again",
     "Take the HTML course test and get a certificate"
    ],
    2
   ]
  }
 ]
});
