ECO.course("css", {
 "name": "CSS",
 "icon": "🎨",
 "run": "web",
 "full": true,
 "desc": [
  "Style websites with colors, layouts and animations – from the basics to Flexbox, Grid and responsive design.",
  "Оформляйте сайты: цвета, макеты и эффекты.",
  "Сомонаҳоро бо ранг, тарҳ ва эффектҳо оро диҳед."
 ],
 "lessons": [
  {
   "t": "CSS Introduction",
   "ch": "CSS Basics",
   "b": "**CSS** (Cascading Style Sheets) is the language that makes web pages beautiful. HTML builds the structure; CSS decides how it **looks**: colors, fonts, spacing, layout and animations.\n\n## Why CSS is great\n- One CSS file can style **hundreds of pages** at once\n- Change the look of the whole site by changing one file\n- The same HTML can look completely different with different CSS\n- CSS makes pages work on phones, tablets and computers\n\n## A first example\n```css\nbody { background-color: beige; }\nh1   { color: forestgreen; text-align: center; }\np    { font-family: Verdana; font-size: 20px; }\n```\n\n> \"Cascading\" means that styles come from many places (the browser, your files, the element itself) and they flow down like a waterfall. When two rules fight, the more specific or the later one wins. You will learn the rules in the **Specificity** lesson.",
   "code": "<style>\n  body { background-color: beige; font-family: Arial, sans-serif; }\n  h1 { color: forestgreen; text-align: center; }\n  p { font-size: 20px; color: #333; }\n</style>\n<h1>My First CSS Example</h1>\n<p>This is a paragraph styled with CSS.</p>",
   "ex": [
    [
     "The same HTML, a different style",
     "<style>\n  body { background: #173d24; color: beige; font-family: Georgia, serif; }\n  h1 { color: #d4a6ff; letter-spacing: 3px; text-transform: uppercase; }\n  p { border-left: 5px solid #8f00ff; padding-left: 12px; }\n</style>\n<h1>My First CSS Example</h1>\n<p>This is a paragraph styled with CSS.</p>"
    ],
    [
     "CSS can even animate",
     "<style>\n  h1 { color: forestgreen; animation: grow 1.5s infinite alternate; display: inline-block; }\n  @keyframes grow { to { transform: scale(1.3); color: #8f00ff; } }\n</style>\n<h1>CSS is fun!</h1>"
    ]
   ],
   "x": [
    "What does the C in CSS stand for?",
    "___ Style Sheets",
    [
     "Cascading",
     "cascading"
    ]
   ],
   "xs": [
    [
     "Which property sets the text color?",
     "h1 { ___: forestgreen; }",
     [
      "color"
     ]
    ],
    [
     "Which property sets the background color?",
     "body { ___: beige; }",
     [
      "background-color",
      "background"
     ]
    ]
   ],
   "q": [
    "What is CSS used for?",
    [
     "To store data in a database",
     "To decide how web pages look",
     "To build the structure of a page"
    ],
    1
   ]
  },
  {
   "t": "CSS Syntax",
   "ch": "CSS Basics",
   "b": "A CSS **rule** has a **selector** and a **declaration block**:\n\n```css\nh1 { color: blue; font-size: 32px; }\n```\n\n- `h1` is the **selector** – it points to the HTML elements you want to style\n- `{ ... }` is the **declaration block**\n- `color: blue;` is one **declaration**: a **property** and a **value**, separated by a colon\n- Each declaration ends with a **semicolon** `;`\n\n## Many declarations\nWrite each declaration on its own line – it is easier to read:\n\n```css\np {\n  color: purple;\n  text-align: center;\n  line-height: 1.6;\n}\n```\n\n## Common mistakes\n- Forgetting the semicolon `;` – the next line stops working\n- Using `=` instead of `:`\n- Forgetting the closing `}`\n- Spelling mistakes: `colour` does not work, it must be `color`",
   "code": "<style>\n  p {\n    color: purple;\n    text-align: center;\n    font-size: 22px;\n  }\n</style>\n<p>Hello World!</p>\n<p>These paragraphs are styled with CSS.</p>",
   "ex": [
    [
     "One rule for many elements (grouping)",
     "<style>\n  h1, h2, p {\n    color: forestgreen;\n    text-align: center;\n  }\n</style>\n<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<p>A paragraph.</p>"
    ],
    [
     "Find the mistake (the second rule is broken)",
     "<style>\n  h1 { color: forestgreen; }\n  p { color = red; font-size: 24px; }\n</style>\n<h1>This works</h1>\n<p>This text is not red because \"=\" is wrong. Change it to \":\".</p>"
    ]
   ],
   "x": [
    "Which character separates a property and its value?",
    "p { color___ red; }",
    [
     ":"
    ]
   ],
   "xs": [
    [
     "Which character ends each declaration?",
     "p { color: red___ }",
     [
      ";"
     ]
    ],
    [
     "Which character separates selectors in a group?",
     "h1___ h2 { color: green; }",
     [
      ","
     ]
    ]
   ],
   "q": [
    "In \"p { color: red; }\", what is \"p\"?",
    [
     "The value",
     "The property",
     "The selector"
    ],
    2
   ]
  },
  {
   "t": "CSS Selectors",
   "ch": "CSS Basics",
   "b": "**Selectors** choose which HTML elements get the style.\n\n## The basic selectors\n- **Element** selector: `p { }` – all `<p>` elements\n- **Class** selector: `.note { }` – all elements with `class=\"note\"`\n- **Id** selector: `#header { }` – the one element with `id=\"header\"`\n- **Universal** selector: `* { }` – every element on the page\n- **Group**: `h1, h2, p { }` – several selectors at once\n\n## Element + class\n`p.note { }` – only `<p>` elements that have the class `note`.\n\n## Many classes\nAn element can have many classes: `class=\"card big\"`. Both `.card` and `.big` styles apply.\n\n> Use **classes** for most styling. Use **ids** only for one special element.",
   "code": "<style>\n  p { color: #333; }\n  .green { color: forestgreen; }\n  #special { color: #8f00ff; font-weight: bold; }\n</style>\n<p>A normal paragraph.</p>\n<p class=\"green\">A paragraph with the class \"green\".</p>\n<p id=\"special\">The paragraph with the id \"special\".</p>",
   "ex": [
    [
     "Element with a class",
     "<style>\n  .center { text-align: center; }\n  p.center { color: forestgreen; }\n</style>\n<h2 class=\"center\">This heading is centered</h2>\n<p class=\"center\">This paragraph is centered and green.</p>"
    ],
    [
     "The universal selector",
     "<style>\n  * { margin: 0; padding: 4px; font-family: Arial; color: #173d24; }\n</style>\n<h2>Every element</h2>\n<p>gets the same style</p>\n<span>with the * selector</span>"
    ]
   ],
   "x": [
    "Which character selects a class?",
    "___box { padding: 10px; }",
    [
     "."
    ]
   ],
   "xs": [
    [
     "Which character selects an id?",
     "___top { color: red; }",
     [
      "#"
     ]
    ],
    [
     "Which selector chooses every element?",
     "___ { box-sizing: border-box; }",
     [
      "*"
     ]
    ]
   ],
   "q": [
    "Which selector styles only <p> elements with class \"note\"?",
    [
     "p.note",
     "p #note",
     "note.p"
    ],
    0
   ]
  },
  {
   "t": "How to Add CSS",
   "ch": "CSS Basics",
   "b": "There are three ways to add CSS to a page.\n\n## 1. External CSS (best)\nA separate file, for example `style.css`, linked in the `<head>`:\n```html\n<link rel=\"stylesheet\" href=\"style.css\">\n```\nOne file styles the whole website.\n\n## 2. Internal CSS\nA `<style>` element in the `<head>`. Good for one page:\n```html\n<style> p { color: green; } </style>\n```\n\n## 3. Inline CSS\nThe `style` attribute on one element:\n```html\n<p style=\"color: green;\">Hi</p>\n```\nUse it rarely – it mixes design with content and is hard to change.\n\n## Which one wins?\nIf the same property is set in many places, the order is:\n1. Inline style (strongest)\n2. Internal and external styles (the one that comes **later** wins)\n3. Browser default (weakest)",
   "code": "<style>\n  h1 { color: forestgreen; }\n  p { color: #555; }\n</style>\n<h1>Internal CSS</h1>\n<p>This paragraph uses the internal style.</p>\n<p style=\"color: #8f00ff;\">This paragraph uses an inline style – it wins.</p>",
   "ex": [
    [
     "The later rule wins",
     "<style>\n  h2 { color: red; }\n  h2 { color: forestgreen; }\n</style>\n<h2>I am green, because the second rule comes later.</h2>"
    ],
    [
     "An external file (read the code)",
     "<!-- In a real project: -->\n<!-- <link rel=\"stylesheet\" href=\"css/style.css\"> -->\n<style>\n  /* Imagine this is inside style.css */\n  body { background: beige; font-family: Arial; }\n</style>\n<p>One CSS file can style every page of your website.</p>"
    ]
   ],
   "x": [
    "Complete the link to an external CSS file.",
    "<link rel=\"stylesheet\" ___=\"style.css\">",
    [
     "href"
    ]
   ],
   "xs": [
    [
     "Which HTML element holds internal CSS?",
     "<___> h1 { color: red; } </style>",
     [
      "style"
     ]
    ],
    [
     "Which attribute adds inline CSS?",
     "<p ___=\"color: blue;\">Text</p>",
     [
      "style"
     ]
    ]
   ],
   "q": [
    "Which way of adding CSS is the strongest?",
    [
     "External CSS in a .css file",
     "Inline CSS (the style attribute)",
     "The browser's default styles"
    ],
    1
   ]
  },
  {
   "t": "CSS Comments",
   "ch": "CSS Basics",
   "b": "Comments explain your code. The browser ignores them.\n\n```css\n/* This is a comment */\np { color: red; } /* a comment after a rule */\n\n/* A comment\n   on many lines */\n```\n\n## Use comments to\n- Explain difficult parts of your CSS\n- Divide a big file into sections: `/* ===== HEADER ===== */`\n- Turn off a rule while testing\n\n> HTML comments `<!-- -->` do **not** work inside CSS. In CSS always use `/* */`.",
   "code": "<style>\n  /* Colors of the page */\n  body { background: beige; }\n  /* p { color: red; }  <- this rule is turned off */\n  p { color: forestgreen; } /* green text */\n</style>\n<p>The comments are invisible.</p>",
   "ex": [
    [
     "A CSS file divided into sections",
     "<style>\n  /* ========== BASE ========== */\n  body { font-family: Arial; margin: 20px; }\n  /* ========== HEADER ========== */\n  h1 { color: #173d24; }\n  /* ========== BUTTONS ========== */\n  button { background: #8f00ff; color: white; border: 0; padding: 8px 14px; }\n</style>\n<h1>Organized CSS</h1>\n<button>Click</button>"
    ],
    [
     "Test by turning a rule off",
     "<style>\n  h2 { color: forestgreen; }\n  /* h2 { text-decoration: underline; } */\n</style>\n<h2>Remove the /* and */ to see the underline</h2>"
    ]
   ],
   "x": [
    "Complete the start of a CSS comment.",
    "___ This is a comment */",
    [
     "/*"
    ]
   ],
   "xs": [
    [
     "Complete the end of a CSS comment.",
     "/* This is a comment ___",
     [
      "*/"
     ]
    ],
    [
     "Does the browser show CSS comments? Write yes or no.",
     "The browser shows comments: ___",
     [
      "no"
     ]
    ]
   ],
   "q": [
    "Which is a correct CSS comment?",
    [
     "<!-- note -->",
     "// note //",
     "/* note */"
    ],
    2
   ]
  },
  {
   "t": "CSS Colors",
   "ch": "CSS Basics",
   "b": "CSS can use colors in several ways:\n\n- **Names**: `forestgreen`, `beige`, `purple`, `tomato` (140 names)\n- **HEX**: `#228b22` – red, green, blue in hexadecimal (`00`–`ff`)\n- **Short HEX**: `#f00` is the same as `#ff0000`\n- **RGB**: `rgb(34, 139, 34)` – each number from 0 to 255\n- **RGBA**: `rgba(34, 139, 34, 0.5)` – the 4th number is **transparency** (0 = invisible, 1 = solid)\n- **HSL**: `hsl(120, 61%, 34%)` – hue (0–360 on the color wheel), saturation, lightness\n\n## Where to use colors\n- `color` – text\n- `background-color` – background\n- `border-color` – border\n\n> HSL is easy for making shades: keep the hue, change the lightness. `hsl(120,60%,20%)` is dark green, `hsl(120,60%,80%)` is light green.",
   "code": "<style>\n  .a { background: forestgreen; color: white; }\n  .b { background: #f5f5dc; }\n  .c { background: rgb(143, 0, 255); color: white; }\n  .d { background: rgba(143, 0, 255, 0.3); }\n  div { padding: 10px; margin: 4px 0; }\n</style>\n<div class=\"a\">name: forestgreen</div>\n<div class=\"b\">hex: #f5f5dc (beige)</div>\n<div class=\"c\">rgb(143, 0, 255)</div>\n<div class=\"d\">rgba with 30% opacity</div>",
   "ex": [
    [
     "Shades with HSL",
     "<style>\n  div { padding: 10px; color: white; }\n</style>\n<div style=\"background: hsl(140, 50%, 15%)\">lightness 15%</div>\n<div style=\"background: hsl(140, 50%, 30%)\">lightness 30%</div>\n<div style=\"background: hsl(140, 50%, 45%)\">lightness 45%</div>\n<div style=\"background: hsl(140, 50%, 60%)\">lightness 60%</div>\n<div style=\"background: hsl(140, 50%, 75%); color: black\">lightness 75%</div>"
    ],
    [
     "Transparency over a picture",
     "<style>\n  .box { background: url(https://picsum.photos/id/1018/500/200); height: 200px; display: flex; align-items: end; }\n  .text { background: rgba(23, 61, 36, 0.7); color: beige; padding: 12px; width: 100%; }\n</style>\n<div class=\"box\"><div class=\"text\">Text on a half-transparent green bar</div></div>"
    ]
   ],
   "x": [
    "Which color function has a transparency value?",
    "background: ___(0, 128, 0, 0.5);",
    [
     "rgba"
    ]
   ],
   "xs": [
    [
     "Write the short HEX for white.",
     "color: #___;",
     [
      "fff",
      "FFF"
     ]
    ],
    [
     "Which color model uses hue, saturation and lightness?",
     "color: ___(120, 50%, 40%);",
     [
      "hsl"
     ]
    ]
   ],
   "q": [
    "What does the 4th number in rgba() mean?",
    [
     "How transparent the color is",
     "How big the text becomes",
     "How thick the border is"
    ],
    0
   ]
  },
  {
   "t": "CSS Backgrounds",
   "ch": "CSS Basics",
   "b": "The `background` properties decorate elements.\n\n- `background-color` – a color\n- `background-image: url(\"photo.jpg\")` – a picture\n- `background-repeat` – `repeat`, `no-repeat`, `repeat-x`, `repeat-y`\n- `background-position` – `center`, `top right`, `20px 40px`\n- `background-size` – `cover` (fill the box), `contain` (show all), `100px`\n- `background-attachment: fixed` – the image stays still when you scroll\n\n## The shorthand\nYou can write it all in one line:\n```css\nbackground: #f5f5dc url(\"tree.png\") no-repeat right top;\n```\n\n## Many backgrounds\nSeparate them with commas. The first one is on top:\n```css\nbackground: url(star.png) no-repeat center, beige;\n```",
   "code": "<style>\n  .hero {\n    background-image: url(\"https://picsum.photos/id/1015/800/400\");\n    background-size: cover;\n    background-position: center;\n    height: 220px;\n    color: white;\n    padding: 20px;\n    font-size: 28px;\n    text-shadow: 0 2px 6px black;\n  }\n</style>\n<div class=\"hero\">A hero banner with a background image</div>",
   "ex": [
    [
     "no-repeat and position",
     "<style>\n  div {\n    height: 160px;\n    background: beige url(\"https://fsaidasrorzoda-commits.github.io/my-first-website/favicon.svg\") no-repeat right top;\n    background-size: 80px;\n    padding: 12px;\n  }\n</style>\n<div>The logo is at the top right and does not repeat.</div>"
    ],
    [
     "A pattern with repeat",
     "<style>\n  div {\n    height: 200px;\n    background-color: beige;\n    background-image: radial-gradient(#8f00ff 2px, transparent 3px);\n    background-size: 20px 20px;\n  }\n</style>\n<div></div>"
    ]
   ],
   "x": [
    "Which value makes the image fill the whole box?",
    "background-size: ___;",
    [
     "cover"
    ]
   ],
   "xs": [
    [
     "Which value stops the image from repeating?",
     "background-repeat: ___;",
     [
      "no-repeat"
     ]
    ],
    [
     "Which function gives the address of an image?",
     "background-image: ___(\"photo.jpg\");",
     [
      "url"
     ]
    ]
   ],
   "q": [
    "What does background-attachment: fixed do?",
    [
     "The image is repeated many times",
     "The image stays still when you scroll",
     "The image is deleted after loading"
    ],
    1
   ]
  },
  {
   "t": "CSS Borders",
   "ch": "CSS Basics",
   "b": "Every element can have a **border** around it.\n\n```css\nborder: 3px solid forestgreen;\n```\nThis shorthand sets the **width**, **style** and **color**.\n\n## Border styles\n`solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`\n\n## Single sides\n- `border-top`, `border-right`, `border-bottom`, `border-left`\n- Example: `border-bottom: 2px dashed purple;`\n\n## Rounded corners\n`border-radius: 10px;` rounds the corners. `border-radius: 50%;` on a square makes a **circle**.\n\n## Separate properties\n`border-width`, `border-style`, `border-color` – each can have 1 to 4 values (top, right, bottom, left).",
   "code": "<style>\n  p { padding: 10px; }\n  .a { border: 3px solid forestgreen; }\n  .b { border: 3px dashed #8f00ff; }\n  .c { border: 3px dotted #555; }\n  .d { border: 6px double forestgreen; }\n  .e { border-left: 8px solid #8f00ff; background: beige; }\n</style>\n<p class=\"a\">solid</p>\n<p class=\"b\">dashed</p>\n<p class=\"c\">dotted</p>\n<p class=\"d\">double</p>\n<p class=\"e\">only the left border</p>",
   "ex": [
    [
     "Rounded corners and a circle",
     "<style>\n  .card { border: 2px solid forestgreen; border-radius: 16px; padding: 16px; width: 200px; }\n  .circle { width: 100px; height: 100px; background: #8f00ff; border-radius: 50%; margin-top: 10px; }\n</style>\n<div class=\"card\">Rounded card</div>\n<div class=\"circle\"></div>"
    ],
    [
     "Different colors on each side",
     "<style>\n  div { width: 120px; height: 60px; border-width: 10px; border-style: solid; border-color: forestgreen #8f00ff beige black; }\n</style>\n<div></div>"
    ]
   ],
   "x": [
    "Which property rounds the corners?",
    ".box { ___: 12px; }",
    [
     "border-radius"
    ]
   ],
   "xs": [
    [
     "Which border style makes a line of dashes?",
     "border: 2px ___ red;",
     [
      "dashed"
     ]
    ],
    [
     "Which radius turns a square into a circle?",
     "border-radius: ___;",
     [
      "50%"
     ]
    ]
   ],
   "q": [
    "In \"border: 2px solid red\", what is \"solid\"?",
    [
     "The border color",
     "The border width",
     "The border style"
    ],
    2
   ]
  },
  {
   "t": "CSS Margins",
   "ch": "CSS Basics",
   "b": "**Margin** is the space **outside** an element's border. It pushes other elements away.\n\n```css\nmargin-top: 20px;\nmargin-right: 10px;\nmargin-bottom: 20px;\nmargin-left: 10px;\n```\n\n## Shorthand\n- `margin: 20px;` – all four sides\n- `margin: 20px 10px;` – top and bottom 20px, left and right 10px\n- `margin: 10px 20px 30px 40px;` – top, right, bottom, left (like a **clock**)\n\n## Center a block\n```css\n.box { width: 300px; margin: 0 auto; }\n```\n`auto` shares the free space equally on the left and right.\n\n## Margin collapse\nWhen two vertical margins meet, they do not add up: the **bigger one wins**. A 30px bottom margin and a 20px top margin give only 30px of space.",
   "code": "<style>\n  .box { background: beige; border: 2px solid forestgreen; }\n  .m { margin: 30px 60px; background: #e9d5ff; }\n</style>\n<div class=\"box\">\n  <p class=\"m\">This paragraph has a margin of 30px top/bottom and 60px left/right.</p>\n</div>",
   "ex": [
    [
     "Center a box with margin: auto",
     "<style>\n  .center { width: 250px; margin: 20px auto; padding: 16px; background: forestgreen; color: beige; text-align: center; }\n</style>\n<div class=\"center\">I am centered!</div>"
    ],
    [
     "Margin collapse",
     "<style>\n  .a { margin-bottom: 40px; background: beige; }\n  .b { margin-top: 20px; background: #e9d5ff; }\n</style>\n<p class=\"a\">Bottom margin 40px</p>\n<p class=\"b\">Top margin 20px – the space between is 40px, not 60px.</p>"
    ]
   ],
   "x": [
    "Which value centers a block horizontally?",
    ".box { width: 200px; margin: 0 ___; }",
    [
     "auto"
    ]
   ],
   "xs": [
    [
     "Which property sets the space above an element?",
     "p { ___: 20px; }",
     [
      "margin-top"
     ]
    ],
    [
     "In \"margin: 10px 20px 30px 40px\", which side gets 40px? Write the side.",
     "40px goes to the ___ side.",
     [
      "left"
     ]
    ]
   ],
   "q": [
    "Where is the margin of an element?",
    [
     "Outside the border",
     "Inside the border",
     "Inside the text"
    ],
    0
   ]
  },
  {
   "t": "CSS Padding",
   "ch": "CSS Basics",
   "b": "**Padding** is the space **inside** an element, between the content and the border.\n\n```css\npadding: 20px;              /* all sides */\npadding: 10px 20px;         /* top/bottom, left/right */\npadding: 5px 10px 15px 20px; /* top, right, bottom, left */\npadding-left: 30px;\n```\n\n## Padding or margin?\n- **Padding** – space inside, it gets the **background color** of the element\n- **Margin** – space outside, it is always **transparent**\n\n## Padding and width\nBy default, padding is **added** to the width. A box with `width: 200px` and `padding: 20px` is really 240px wide! The fix is in the **Box Model** lesson: `box-sizing: border-box`.",
   "code": "<style>\n  div { background: beige; border: 2px solid forestgreen; margin-bottom: 10px; }\n  .p0 { padding: 0; }\n  .p20 { padding: 20px; }\n  .p40 { padding: 40px 80px; }\n</style>\n<div class=\"p0\">padding: 0</div>\n<div class=\"p20\">padding: 20px</div>\n<div class=\"p40\">padding: 40px 80px</div>",
   "ex": [
    [
     "A nice button with padding",
     "<style>\n  .btn { background: #8f00ff; color: white; padding: 12px 28px; border-radius: 30px; text-decoration: none; display: inline-block; }\n</style>\n<a class=\"btn\" href=\"#\">Start learning</a>"
    ],
    [
     "Padding makes the box bigger",
     "<style>\n  div { width: 200px; background: beige; margin: 8px 0; }\n  .p { padding: 20px; background: #e9d5ff; }\n</style>\n<div>width: 200px</div>\n<div class=\"p\">width: 200px + padding 20px (240px)</div>"
    ]
   ],
   "x": [
    "Which property sets space inside the border?",
    ".card { ___: 16px; }",
    [
     "padding"
    ]
   ],
   "xs": [
    [
     "Set only the left padding.",
     "p { ___: 30px; }",
     [
      "padding-left"
     ]
    ],
    [
     "Does padding get the background color? Write yes or no.",
     "Padding shows the background color: ___",
     [
      "yes"
     ]
    ]
   ],
   "q": [
    "What is the difference between padding and margin?",
    [
     "Padding is outside the border, margin is inside",
     "Padding is inside the border, margin is outside",
     "They are exactly the same thing"
    ],
    1
   ]
  },
  {
   "t": "Height, Width and max-width",
   "ch": "CSS Basics",
   "b": "- `width` and `height` set the size of an element\n- Values can be `px`, `%`, `em`, `vw`, `vh` or `auto` (the default)\n\n## max-width – better for phones\n```css\n.page { max-width: 800px; margin: auto; }\n```\nOn a big screen the page is 800px wide; on a small phone it becomes narrower. With `width: 800px` the phone would need to scroll sideways!\n\n## Other limits\n- `min-width`, `min-height` – never smaller than this\n- `max-height` – never taller than this\n\n## Percent\n`width: 50%` means half of the **parent** element.\n\n> `height: 100vh` means the full height of the screen – good for a full-screen first section.",
   "code": "<style>\n  .a { width: 300px; height: 80px; background: forestgreen; color: beige; }\n  .b { width: 50%; background: #e9d5ff; margin-top: 8px; }\n  .c { max-width: 500px; background: beige; margin-top: 8px; }\n</style>\n<div class=\"a\">300px × 80px</div>\n<div class=\"b\">50% of the parent</div>\n<div class=\"c\">max-width: 500px – resize the window!</div>",
   "ex": [
    [
     "min-height for cards",
     "<style>\n  .card { display: inline-block; width: 140px; min-height: 120px; vertical-align: top; background: beige; margin: 4px; padding: 8px; }\n</style>\n<div class=\"card\">Short</div>\n<div class=\"card\">This card has much more text, but all cards are at least 120px high.</div>"
    ],
    [
     "A full-screen section",
     "<style>\n  body { margin: 0; }\n  .full { height: 100vh; background: linear-gradient(forestgreen, #173d24); color: beige; display: flex; align-items: center; justify-content: center; font-size: 30px; }\n</style>\n<div class=\"full\">100vh – the whole screen</div>"
    ]
   ],
   "x": [
    "Which property limits the width but lets it shrink on phones?",
    ".page { ___: 900px; }",
    [
     "max-width"
    ]
   ],
   "xs": [
    [
     "Which unit is 1% of the screen height?",
     ".hero { height: 100___; }",
     [
      "vh"
     ]
    ],
    [
     "Write the default value of width.",
     "width: ___;",
     [
      "auto"
     ]
    ]
   ],
   "q": [
    "What does width: 50% mean?",
    [
     "Half of the whole internet page height",
     "Fifty pixels exactly",
     "Half of the width of the parent element"
    ],
    2
   ]
  },
  {
   "t": "The CSS Box Model",
   "ch": "CSS Basics",
   "b": "Every element is a **box** made of four layers:\n\n```\n+-------------- margin --------------+\n|  +----------- border -----------+  |\n|  |  +-------- padding -------+  |  |\n|  |  |        content         |  |  |\n|  |  +------------------------+  |  |\n|  +------------------------------+  |\n+------------------------------------+\n```\n\n- **Content** – the text or image\n- **Padding** – clear space around the content\n- **Border** – the line around the padding\n- **Margin** – clear space outside the border\n\n## The total width\nNormally: width + left/right padding + left/right border.\n`width: 200px; padding: 20px; border: 5px` → 250px wide!\n\n## box-sizing: border-box\nThis makes `width` include the padding and border – much easier:\n```css\n* { box-sizing: border-box; }\n```\nMost professional websites start with this line.\n\n> Press **F12** in your browser and select an element – the browser shows its box model with colors.",
   "code": "<style>\n  div { width: 200px; padding: 20px; border: 5px solid forestgreen; margin: 20px; background: beige; }\n</style>\n<div>Total width: 200 + 40 + 10 = 250px</div>",
   "ex": [
    [
     "content-box vs border-box",
     "<style>\n  div { width: 250px; padding: 20px; border: 5px solid #8f00ff; margin: 8px 0; background: beige; }\n  .bb { box-sizing: border-box; }\n</style>\n<div>content-box: 300px wide</div>\n<div class=\"bb\">border-box: exactly 250px wide</div>"
    ],
    [
     "Two columns that fit perfectly",
     "<style>\n  * { box-sizing: border-box; }\n  .col { float: left; width: 50%; padding: 16px; border: 3px solid forestgreen; }\n</style>\n<div class=\"col\">Left column</div>\n<div class=\"col\">Right column</div>"
    ]
   ],
   "x": [
    "Which property makes width include padding and border?",
    "* { ___: border-box; }",
    [
     "box-sizing"
    ]
   ],
   "xs": [
    [
     "Which layer is between the content and the border?",
     "The ___ is between content and border.",
     [
      "padding"
     ]
    ],
    [
     "Which layer is the outermost?",
     "The ___ is the outside layer.",
     [
      "margin"
     ]
    ]
   ],
   "q": [
    "A box has width 100px, padding 10px and border 2px. How wide is it with content-box?",
    [
     "124px",
     "112px",
     "100px"
    ],
    0
   ]
  },
  {
   "t": "CSS Outline",
   "ch": "CSS Basics",
   "b": "An **outline** is a line drawn **outside** the border. It looks like a border, but:\n\n- It does **not** take space – it does not move other elements\n- It is always around **all four** sides\n- It can be moved away with `outline-offset`\n\n```css\noutline: 3px solid purple;\noutline-offset: 5px;\n```\n\n## Outlines and the keyboard\nBrowsers show an outline on buttons and links when you use the **Tab** key. This is very important for people who cannot use a mouse. **Never remove it** without giving a new style:\n\n```css\nbutton:focus-visible { outline: 3px solid #8f00ff; }\n```",
   "code": "<style>\n  p { border: 2px solid forestgreen; outline: 4px dashed #8f00ff; outline-offset: 6px; padding: 10px; margin: 20px; }\n</style>\n<p>This paragraph has a border and an outline outside it.</p>",
   "ex": [
    [
     "A clear focus style for keyboard users",
     "<style>\n  a, button { margin: 6px; }\n  a:focus-visible, button:focus-visible { outline: 3px solid #8f00ff; outline-offset: 3px; }\n</style>\n<p>Click here, then press the Tab key:</p>\n<a href=\"#\">A link</a>\n<button>A button</button>"
    ],
    [
     "Outline does not take space",
     "<style>\n  span { outline: 6px solid rgba(143,0,255,.5); }\n</style>\n<p>The <span>outline</span> covers the text around it but does not push it.</p>"
    ]
   ],
   "x": [
    "Which property moves the outline away from the border?",
    "p { outline: 2px solid red; ___: 4px; }",
    [
     "outline-offset"
    ]
   ],
   "xs": [
    [
     "Which pseudo-class shows the keyboard focus?",
     "button:___ { outline: 3px solid purple; }",
     [
      "focus-visible",
      "focus"
     ]
    ],
    [
     "Does an outline take space? Write yes or no.",
     "An outline takes space: ___",
     [
      "no"
     ]
    ]
   ],
   "q": [
    "Why should you keep focus outlines?",
    [
     "Outlines make the page load faster",
     "Keyboard users need to see where they are",
     "Outlines change the font of the page"
    ],
    1
   ]
  },
  {
   "t": "CSS Text",
   "ch": "Text and Fonts",
   "b": "CSS has many properties for text:\n\n- `color` – the text color\n- `text-align` – `left`, `center`, `right`, `justify` (straight edges on both sides)\n- `text-decoration` – `none`, `underline`, `line-through`, `overline`\n- `text-transform` – `uppercase`, `lowercase`, `capitalize`\n- `letter-spacing` – space between letters\n- `word-spacing` – space between words\n- `line-height` – space between lines (1.5 is easy to read)\n- `text-indent` – indent the first line\n- `text-shadow` – a shadow: `2px 2px 4px gray` (x, y, blur, color)\n- `white-space: nowrap` – never break the line\n\n> Remove the underline from links with `text-decoration: none;` – but make sure people still see that it is a link (a color or a hover effect).",
   "code": "<style>\n  h1 { text-align: center; text-transform: uppercase; letter-spacing: 4px; color: forestgreen; }\n  p { line-height: 1.8; text-indent: 30px; text-align: justify; }\n  .shadow { text-shadow: 2px 2px 4px #8f00ff; font-size: 26px; }\n</style>\n<h1>Text styles</h1>\n<p>This paragraph has a first-line indent, justified text and a comfortable line height. Long texts are easier to read when the lines are not too close together.</p>\n<p class=\"shadow\">Text with a purple shadow</p>",
   "ex": [
    [
     "Text decorations",
     "<style>\n  .a { text-decoration: underline wavy #8f00ff; }\n  .b { text-decoration: line-through; color: gray; }\n  .c { text-decoration: overline; }\n</style>\n<p class=\"a\">Wavy purple underline</p>\n<p class=\"b\">Old price: 100 somoni</p>\n<p class=\"c\">Overline</p>"
    ],
    [
     "Glowing neon text",
     "<style>\n  body { background: #0d2616; }\n  h1 { color: #f3e9d2; text-shadow: 0 0 5px #fff, 0 0 15px #8f00ff, 0 0 30px #8f00ff; font-family: Arial; }\n</style>\n<h1>NEON ECOCODE</h1>"
    ]
   ],
   "x": [
    "Which property makes all letters capital?",
    "h2 { text-transform: ___; }",
    [
     "uppercase"
    ]
   ],
   "xs": [
    [
     "Which property sets the space between lines?",
     "p { ___: 1.6; }",
     [
      "line-height"
     ]
    ],
    [
     "Remove the underline from links.",
     "a { text-decoration: ___; }",
     [
      "none"
     ]
    ]
   ],
   "q": [
    "What does text-align: justify do?",
    [
     "Moves all text to the right side",
     "Makes the text bold and big",
     "Makes both edges of the text straight"
    ],
    2
   ]
  },
  {
   "t": "CSS Fonts",
   "ch": "Text and Fonts",
   "b": "## font-family\n```css\nbody { font-family: \"Segoe UI\", Arial, sans-serif; }\n```\nWrite several fonts: if the first is missing, the browser uses the next one. Always end with a **generic family**:\n- `serif` – letters with small \"feet\" (Times New Roman, Georgia)\n- `sans-serif` – clean letters (Arial, Verdana) – best for screens\n- `monospace` – all letters equally wide (Courier, Consolas) – for code\n- `cursive`, `fantasy`\n\nPut names with spaces in quotes: `\"Times New Roman\"`.\n\n## Other font properties\n- `font-size` – `16px`, `1.2em`, `1.5rem`\n- `font-weight` – `normal`, `bold`, or numbers `100`–`900`\n- `font-style` – `normal`, `italic`\n- `font-variant: small-caps`\n\n## Shorthand\n```css\nfont: italic bold 20px/1.5 Georgia, serif;\n```\n\n## Web fonts\nGoogle Fonts gives free fonts. Add a `<link>` from fonts.google.com and use the name in `font-family`.",
   "code": "<style>\n  .serif { font-family: Georgia, \"Times New Roman\", serif; }\n  .sans { font-family: Arial, Verdana, sans-serif; }\n  .mono { font-family: Consolas, \"Courier New\", monospace; }\n  p { font-size: 20px; }\n</style>\n<p class=\"serif\">Serif font – Georgia</p>\n<p class=\"sans\">Sans-serif font – Arial</p>\n<p class=\"mono\">Monospace font – Consolas</p>",
   "ex": [
    [
     "Font weights and styles",
     "<style>\n  p { font-family: Arial; font-size: 20px; margin: 4px; }\n</style>\n<p style=\"font-weight: 300\">Light 300</p>\n<p style=\"font-weight: 400\">Normal 400</p>\n<p style=\"font-weight: 700\">Bold 700</p>\n<p style=\"font-style: italic\">Italic</p>\n<p style=\"font-variant: small-caps\">Small Caps</p>"
    ],
    [
     "A Google Font",
     "<link href=\"https://fonts.googleapis.com/css2?family=Pacifico&display=swap\" rel=\"stylesheet\">\n<style>\n  h1 { font-family: \"Pacifico\", cursive; color: forestgreen; font-size: 44px; }\n</style>\n<h1>Hello from Google Fonts</h1>"
    ]
   ],
   "x": [
    "Which generic family is best for code?",
    "code { font-family: Consolas, ___; }",
    [
     "monospace"
    ]
   ],
   "xs": [
    [
     "Which property makes text bold?",
     "b { ___: bold; }",
     [
      "font-weight"
     ]
    ],
    [
     "Which value makes text italic?",
     "em { font-style: ___; }",
     [
      "italic"
     ]
    ]
   ],
   "q": [
    "Why do we write several fonts in font-family?",
    [
     "If the first font is missing, the next one is used",
     "The browser mixes all the fonts together",
     "It makes the text load much faster"
    ],
    0
   ]
  },
  {
   "t": "CSS Units",
   "ch": "Text and Fonts",
   "b": "CSS sizes need a **unit**.\n\n## Absolute units\n- `px` – pixels (the most common)\n- `cm`, `mm`, `in`, `pt` – for printing\n\n## Relative units\n- `%` – percent of the parent\n- `em` – relative to the font size of the **element** (2em = two times bigger)\n- `rem` – relative to the font size of the **root** (`<html>`, usually 16px)\n- `vw` – 1% of the screen width\n- `vh` – 1% of the screen height\n- `vmin`, `vmax` – 1% of the smaller / bigger side\n- `ch` – the width of the \"0\" character\n\n> Use `rem` for font sizes: if the user makes the browser text bigger, your whole page grows nicely. `1rem` = 16px by default.\n\n`0` needs no unit: `margin: 0;`",
   "code": "<style>\n  html { font-size: 16px; }\n  .px { font-size: 24px; }\n  .rem { font-size: 1.5rem; }\n  .vw { font-size: 4vw; }\n  .parent { font-size: 20px; }\n  .em { font-size: 2em; }\n</style>\n<p class=\"px\">24px</p>\n<p class=\"rem\">1.5rem = 24px</p>\n<p class=\"vw\">4vw – resize the window</p>\n<div class=\"parent\"><span class=\"em\">2em of a 20px parent = 40px</span></div>",
   "ex": [
    [
     "Percent width",
     "<style>\n  .bar { background: beige; }\n  .fill { width: 70%; background: forestgreen; color: beige; padding: 6px; }\n</style>\n<div class=\"bar\"><div class=\"fill\">70% done</div></div>"
    ],
    [
     "ch for readable lines",
     "<style>\n  p { max-width: 45ch; font-family: Georgia; line-height: 1.6; background: beige; padding: 10px; }\n</style>\n<p>This paragraph is never wider than 45 characters. Short lines are easier to read, and many designers use 45 to 75 characters per line.</p>"
    ]
   ],
   "x": [
    "Which unit is relative to the root font size?",
    "h1 { font-size: 2___; }",
    [
     "rem"
    ]
   ],
   "xs": [
    [
     "Which unit is 1% of the screen width?",
     "h1 { font-size: 5___; }",
     [
      "vw"
     ]
    ],
    [
     "How many pixels is 1rem by default? Write a number.",
     "1rem = ___px",
     [
      "16"
     ]
    ]
   ],
   "q": [
    "Which unit depends on the element's own font size?",
    [
     "px",
     "em",
     "vh"
    ],
    1
   ]
  },
  {
   "t": "Styling Links",
   "ch": "Text and Fonts",
   "b": "Links have four **states** you can style:\n\n- `a:link` – a normal, not visited link\n- `a:visited` – a link the user has already visited\n- `a:hover` – when the mouse is over it\n- `a:active` – the moment it is clicked\n\nThe order matters! Remember **LoVe HAte**: `:link`, `:visited`, `:hover`, `:active`.\n\n## Links as buttons\n```css\na.button {\n  display: inline-block;\n  padding: 10px 20px;\n  background: forestgreen;\n  color: white;\n  text-decoration: none;\n  border-radius: 6px;\n}\n```\n\n## The cursor\n`cursor: pointer` shows a hand. Other cursors: `help`, `wait`, `move`, `not-allowed`, `text`.",
   "code": "<style>\n  a:link { color: forestgreen; }\n  a:visited { color: #6d00c4; }\n  a:hover { color: #8f00ff; text-decoration: none; }\n  a:active { color: red; }\n</style>\n<p><a href=\"#\" target=\"_self\">Move your mouse over this link</a></p>",
   "ex": [
    [
     "Link buttons",
     "<style>\n  .btn { display: inline-block; padding: 10px 22px; border-radius: 6px; text-decoration: none; margin: 4px; }\n  .green { background: forestgreen; color: white; }\n  .green:hover { background: #17572b; }\n  .outline { border: 2px solid #8f00ff; color: #8f00ff; }\n  .outline:hover { background: #8f00ff; color: white; }\n</style>\n<a class=\"btn green\" href=\"#\">Start</a>\n<a class=\"btn outline\" href=\"#\">Learn more</a>"
    ],
    [
     "Different cursors",
     "<style>\n  div { display: inline-block; padding: 14px; margin: 4px; background: beige; }\n</style>\n<div style=\"cursor: pointer\">pointer</div>\n<div style=\"cursor: help\">help</div>\n<div style=\"cursor: wait\">wait</div>\n<div style=\"cursor: not-allowed\">not-allowed</div>\n<div style=\"cursor: move\">move</div>"
    ]
   ],
   "x": [
    "Which state is when the mouse is over the link?",
    "a:___ { color: red; }",
    [
     "hover"
    ]
   ],
   "xs": [
    [
     "Which state is a link the user already opened?",
     "a:___ { color: purple; }",
     [
      "visited"
     ]
    ],
    [
     "Which cursor shows a hand?",
     ".card { cursor: ___; }",
     [
      "pointer"
     ]
    ]
   ],
   "q": [
    "In which order should link states be written?",
    [
     ":hover, :active, :link, :visited",
     ":active, :hover, :visited, :link",
     ":link, :visited, :hover, :active"
    ],
    2
   ]
  },
  {
   "t": "Styling Lists",
   "ch": "Text and Fonts",
   "b": "## Change the markers\n- `list-style-type` – `disc`, `circle`, `square`, `decimal`, `upper-roman`, `lower-alpha`, `none`\n- `list-style-image: url(star.png)` – an image as a marker\n- `list-style-position` – `outside` (default) or `inside`\n\n## Remove the markers\nMenus are usually lists without bullets:\n```css\nul { list-style: none; margin: 0; padding: 0; }\n```\n\n## Custom markers with ::marker\n```css\nli::marker { color: purple; font-weight: bold; }\n```\n\n## Shorthand\n`list-style: square inside;`",
   "code": "<style>\n  .a { list-style-type: square; }\n  .b { list-style-type: upper-roman; }\n  .c { list-style: none; padding: 0; }\n  li::marker { color: #8f00ff; }\n</style>\n<ul class=\"a\"><li>Square</li><li>Bullets</li></ul>\n<ol class=\"b\"><li>Roman</li><li>Numbers</li></ol>\n<ul class=\"c\"><li>No markers</li><li>at all</li></ul>",
   "ex": [
    [
     "Emoji markers",
     "<style>\n  ul { list-style: none; padding: 0; }\n  li::before { content: \"✅ \"; }\n  li { padding: 4px 0; }\n</style>\n<ul><li>Learn HTML</li><li>Learn CSS</li><li>Build a website</li></ul>"
    ],
    [
     "A styled list",
     "<style>\n  ul { list-style: none; padding: 0; width: 220px; }\n  li { padding: 10px 14px; border-bottom: 1px solid #ddd; }\n  li:nth-child(odd) { background: beige; }\n  li:hover { background: #e9d5ff; }\n</style>\n<ul><li>Dushanbe</li><li>Khujand</li><li>Kulob</li><li>Bokhtar</li></ul>"
    ]
   ],
   "x": [
    "Remove the markers of a list.",
    "ul { list-style-type: ___; }",
    [
     "none"
    ]
   ],
   "xs": [
    [
     "Which value shows square bullets?",
     "ul { list-style-type: ___; }",
     [
      "square"
     ]
    ],
    [
     "Which pseudo-element styles the bullet itself?",
     "li::___ { color: red; }",
     [
      "marker"
     ]
    ]
   ],
   "q": [
    "Which list-style-type shows I, II, III?",
    [
     "upper-roman",
     "decimal",
     "upper-alpha"
    ],
    0
   ]
  },
  {
   "t": "Styling Tables",
   "ch": "Text and Fonts",
   "b": "Plain tables look boring. CSS makes them clear and beautiful.\n\n```css\ntable { border-collapse: collapse; width: 100%; }\nth, td { border-bottom: 1px solid #ddd; padding: 10px; text-align: left; }\nth { background: forestgreen; color: white; }\ntr:nth-child(even) { background: #f5f5dc; }\ntr:hover { background: #e9d5ff; }\n```\n\n- `border-collapse: collapse` – single lines instead of double\n- `padding` – space in the cells\n- `:nth-child(even)` – **zebra stripes**\n- `vertical-align` – `top`, `middle`, `bottom`\n\n## Responsive tables\nWide tables do not fit on phones. Put the table in a box with `overflow-x: auto`, so it can scroll sideways.",
   "code": "<style>\n  table { border-collapse: collapse; width: 100%; font-family: Arial; }\n  th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }\n  th { background: forestgreen; color: beige; }\n  tr:nth-child(even) { background: #f5f5dc; }\n  tr:hover { background: #e9d5ff; }\n</style>\n<table>\n  <tr><th>Name</th><th>Class</th><th>Score</th></tr>\n  <tr><td>Ali</td><td>6A</td><td>88</td></tr>\n  <tr><td>Madina</td><td>6A</td><td>95</td></tr>\n  <tr><td>Rustam</td><td>6B</td><td>79</td></tr>\n  <tr><td>Zarina</td><td>6B</td><td>91</td></tr>\n</table>",
   "ex": [
    [
     "A scrolling table for phones",
     "<style>\n  .wrap { overflow-x: auto; border: 1px solid #ccc; }\n  table { border-collapse: collapse; min-width: 700px; }\n  td, th { padding: 8px; border: 1px solid #ccc; }\n</style>\n<div class=\"wrap\">\n  <table>\n    <tr><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr>\n    <tr><td>ICT</td><td>Math</td><td>English</td><td>Physics</td><td>History</td><td>Sport</td></tr>\n  </table>\n</div>"
    ],
    [
     "Rounded table with a caption",
     "<style>\n  table { border-collapse: separate; border-spacing: 0; border: 2px solid #8f00ff; border-radius: 12px; overflow: hidden; }\n  caption { font-weight: bold; padding: 6px; }\n  td, th { padding: 10px 16px; }\n  th { background: #8f00ff; color: white; }\n</style>\n<table>\n  <caption>Prices</caption>\n  <tr><th>Item</th><th>Price</th></tr>\n  <tr><td>Pen</td><td>2</td></tr>\n  <tr><td>Notebook</td><td>5</td></tr>\n</table>"
    ]
   ],
   "x": [
    "Which value removes double borders in tables?",
    "table { border-collapse: ___; }",
    [
     "collapse"
    ]
   ],
   "xs": [
    [
     "Make zebra stripes on even rows.",
     "tr:nth-child(___) { background: beige; }",
     [
      "even"
     ]
    ],
    [
     "Let a wide table scroll sideways.",
     ".wrap { overflow-x: ___; }",
     [
      "auto",
      "scroll"
     ]
    ]
   ],
   "q": [
    "What does tr:hover do in a table?",
    [
     "Hides all the rows of the table",
     "Styles the row under the mouse",
     "Adds a new row to the table"
    ],
    1
   ]
  },
  {
   "t": "CSS Display",
   "ch": "CSS Layout",
   "b": "`display` is the most important property for layout. It decides how an element is shown.\n\n- `block` – starts on a new line, takes the full width (`div`, `p`, `h1`)\n- `inline` – stays in the line, width and height do not work (`span`, `a`)\n- `inline-block` – stays in the line, but width, height and padding work\n- `none` – the element is **hidden** and takes no space\n- `flex` – a flexbox container (see the Flexbox chapter)\n- `grid` – a grid container (see the Grid chapter)\n\n## Hide elements\n- `display: none` – hidden, no space\n- `visibility: hidden` – hidden, but **the space stays**",
   "code": "<style>\n  span.box { display: inline-block; width: 90px; height: 50px; background: forestgreen; color: beige; margin: 4px; text-align: center; line-height: 50px; }\n  a.block { display: block; background: beige; padding: 8px; margin: 4px 0; }\n</style>\n<span class=\"box\">A</span><span class=\"box\">B</span><span class=\"box\">C</span>\n<a class=\"block\" href=\"#\">Link as a block</a>\n<a class=\"block\" href=\"#\">Another block link</a>",
   "ex": [
    [
     "display: none vs visibility: hidden",
     "<style>\n  div { background: beige; padding: 6px; margin: 2px 0; }\n  .none { display: none; }\n  .hidden { visibility: hidden; }\n</style>\n<div>One</div><div class=\"none\">Two (display: none)</div><div>Three</div>\n<hr>\n<div>One</div><div class=\"hidden\">Two (visibility: hidden)</div><div>Three</div>"
    ],
    [
     "Show and hide with JavaScript",
     "<style> #info { display: none; background: #e9d5ff; padding: 10px; } </style>\n<button onclick=\"const s = document.getElementById('info').style; s.display = s.display === 'block' ? 'none' : 'block'\">Show / hide</button>\n<div id=\"info\">Hello! I was hidden with display: none.</div>"
    ]
   ],
   "x": [
    "Which value hides an element and removes its space?",
    ".ad { display: ___; }",
    [
     "none"
    ]
   ],
   "xs": [
    [
     "Which value stays in the line but accepts width and height?",
     "span { display: ___; }",
     [
      "inline-block"
     ]
    ],
    [
     "Which property hides an element but keeps its space?",
     ".x { ___: hidden; }",
     [
      "visibility"
     ]
    ]
   ],
   "q": [
    "Which display value makes an element start on a new line?",
    [
     "inline",
     "none",
     "block"
    ],
    2
   ]
  },
  {
   "t": "CSS Position",
   "ch": "CSS Layout",
   "b": "The `position` property moves elements to exact places. Use it with `top`, `right`, `bottom`, `left`.\n\n- `static` – the default; normal flow\n- `relative` – moved **from its normal place**; the old space stays\n- `absolute` – placed inside the nearest **positioned** parent (a parent with `position: relative`); it leaves the normal flow\n- `fixed` – stays in the same place on the **screen**, even when you scroll (good for chat buttons)\n- `sticky` – normal until you scroll to it, then it sticks (good for headers)\n\n## A very common pattern\n```css\n.card { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; }\n```",
   "code": "<style>\n  .card { position: relative; width: 220px; height: 120px; background: beige; border: 2px solid forestgreen; }\n  .badge { position: absolute; top: 8px; right: 8px; background: #8f00ff; color: white; padding: 2px 8px; border-radius: 10px; font-size: 13px; }\n</style>\n<div class=\"card\">\n  A course card\n  <span class=\"badge\">NEW</span>\n</div>",
   "ex": [
    [
     "A fixed button",
     "<style>\n  body { height: 1200px; }\n  .chat { position: fixed; bottom: 16px; right: 16px; background: forestgreen; color: white; padding: 12px 16px; border-radius: 30px; }\n</style>\n<p>Scroll down – the button does not move.</p>\n<div class=\"chat\">💬 Help</div>"
    ],
    [
     "A sticky header",
     "<style>\n  body { margin: 0; }\n  header { position: sticky; top: 0; background: #173d24; color: beige; padding: 12px; }\n  p { height: 300px; margin: 0; padding: 12px; }\n</style>\n<p>Some text above.</p>\n<header>I am sticky – scroll down!</header>\n<p>Paragraph 1</p><p>Paragraph 2</p><p>Paragraph 3</p>"
    ]
   ],
   "x": [
    "Which value keeps an element on the same place on the screen?",
    ".btn { position: ___; }",
    [
     "fixed"
    ]
   ],
   "xs": [
    [
     "The parent of an absolute element should usually have which position?",
     ".card { position: ___; }",
     [
      "relative"
     ]
    ],
    [
     "Which value sticks the element when you scroll to it?",
     "header { position: ___; top: 0; }",
     [
      "sticky"
     ]
    ]
   ],
   "q": [
    "What is the default value of position?",
    [
     "static",
     "relative",
     "absolute"
    ],
    0
   ]
  },
  {
   "t": "Z-index",
   "ch": "CSS Layout",
   "b": "When positioned elements overlap, `z-index` decides which one is **on top**.\n\n```css\n.front { position: relative; z-index: 2; }\n.back  { position: relative; z-index: 1; }\n```\n\n- A bigger number is closer to you\n- It works only on **positioned** elements (`relative`, `absolute`, `fixed`, `sticky`) and flex/grid items\n- Numbers can be negative: `z-index: -1` puts the element behind its parent's content\n\n> Menus, pop-ups and dialogs often use a big z-index, like 1000, so they are above everything else.",
   "code": "<style>\n  .box { position: absolute; width: 120px; height: 90px; color: white; padding: 8px; }\n  .a { background: forestgreen; top: 20px; left: 20px; z-index: 1; }\n  .b { background: #8f00ff; top: 50px; left: 70px; z-index: 3; }\n  .c { background: #173d24; top: 80px; left: 120px; z-index: 2; }\n</style>\n<div class=\"box a\">z-index 1</div>\n<div class=\"box b\">z-index 3</div>\n<div class=\"box c\">z-index 2</div>",
   "ex": [
    [
     "Text over an image",
     "<style>\n  .wrap { position: relative; width: 320px; }\n  img { width: 320px; display: block; }\n  .title { position: absolute; bottom: 0; left: 0; right: 0; z-index: 1; background: rgba(0,0,0,.6); color: white; padding: 8px; }\n</style>\n<div class=\"wrap\">\n  <img src=\"https://picsum.photos/id/1039/320/200\" alt=\"Waterfall\">\n  <div class=\"title\">Waterfall in the mountains</div>\n</div>"
    ],
    [
     "A pop-up above the page",
     "<style>\n  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); z-index: 1000; display: flex; align-items: center; justify-content: center; }\n  .pop { background: beige; padding: 24px; border-radius: 12px; border-top: 6px solid #8f00ff; }\n</style>\n<p>Page content under the pop-up.</p>\n<div class=\"overlay\"><div class=\"pop\">I am above everything (z-index 1000)</div></div>"
    ]
   ],
   "x": [
    "Which property puts an element on top of another?",
    ".menu { position: absolute; ___: 10; }",
    [
     "z-index"
    ]
   ],
   "xs": [
    [
     "Does a bigger or smaller z-index come to the front?",
     "The ___ number comes to the front.",
     [
      "bigger",
      "higher",
      "larger"
     ]
    ],
    [
     "z-index works on elements with which property set?",
     ".x { ___: relative; z-index: 5; }",
     [
      "position"
     ]
    ]
   ],
   "q": [
    "Element A has z-index 5 and B has z-index 2. Which is on top?",
    [
     "B",
     "A",
     "Both are hidden"
    ],
    1
   ]
  },
  {
   "t": "CSS Overflow",
   "ch": "CSS Layout",
   "b": "What happens when the content is **bigger than the box**? The `overflow` property decides:\n\n- `visible` – the default; content goes outside the box\n- `hidden` – the extra content is cut off\n- `scroll` – always shows scrollbars\n- `auto` – shows scrollbars only when needed (the best choice)\n\nYou can control each direction: `overflow-x` and `overflow-y`.\n\n## Long words\n- `overflow-wrap: break-word` – breaks very long words\n- `text-overflow: ellipsis` – shows \"...\" at the end (needs `white-space: nowrap` and `overflow: hidden`)",
   "code": "<style>\n  div { width: 220px; height: 80px; border: 2px solid forestgreen; margin: 8px 0; background: beige; }\n  .h { overflow: hidden; }\n  .a { overflow: auto; }\n</style>\n<div class=\"h\">overflow: hidden – This text is too long for the box, so the bottom part is cut off and you cannot see it at all.</div>\n<div class=\"a\">overflow: auto – This text is too long for the box, so a scrollbar appears and you can scroll to read everything.</div>",
   "ex": [
    [
     "Three dots at the end",
     "<style>\n  p { width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; border: 1px solid #ccc; padding: 6px; }\n</style>\n<p>This is a very long title that does not fit in one line</p>"
    ],
    [
     "A scrolling chat box",
     "<style>\n  .chat { height: 140px; overflow-y: auto; border: 2px solid #8f00ff; padding: 8px; width: 240px; }\n  .msg { background: beige; margin: 4px 0; padding: 6px; border-radius: 8px; }\n</style>\n<div class=\"chat\">\n  <div class=\"msg\">Hi!</div><div class=\"msg\">Did you finish the CSS lesson?</div>\n  <div class=\"msg\">Yes, now I know overflow.</div><div class=\"msg\">Great!</div>\n  <div class=\"msg\">Let's do flexbox next.</div>\n</div>"
    ]
   ],
   "x": [
    "Which value shows scrollbars only when needed?",
    ".box { overflow: ___; }",
    [
     "auto"
    ]
   ],
   "xs": [
    [
     "Which value cuts off the extra content?",
     ".box { overflow: ___; }",
     [
      "hidden"
     ]
    ],
    [
     "Which value shows \"...\" at the end of the text?",
     "p { text-overflow: ___; }",
     [
      "ellipsis"
     ]
    ]
   ],
   "q": [
    "What is the default value of overflow?",
    [
     "hidden",
     "auto",
     "visible"
    ],
    2
   ]
  },
  {
   "t": "Float and Clear",
   "ch": "CSS Layout",
   "b": "`float` moves an element to the **left** or **right**, and text flows **around** it – like a picture in a newspaper.\n\n```css\nimg { float: right; margin-left: 12px; }\n```\n\n## clear\n`clear: both` makes an element go **below** floating elements.\n\n## Clearfix\nA parent with only floating children has **zero height**. Fix it:\n```css\n.parent::after { content: \"\"; display: table; clear: both; }\n```\nor simply `display: flow-root;` on the parent.\n\n> Floats were used for page layouts in the past. Today, use **Flexbox** and **Grid** for layout, and float only for text around images.",
   "code": "<style>\n  img { float: right; margin: 0 0 8px 12px; border-radius: 8px; }\n  p { font-family: Arial; line-height: 1.6; }\n</style>\n<p><img src=\"https://picsum.photos/id/1025/140/140\" alt=\"A dog\" width=\"140\" height=\"140\">\nThe picture floats to the right and this text flows around it on the left side. This is the classic way to put images inside an article, like in a newspaper or a magazine. Write more text and it continues below the picture as well.</p>",
   "ex": [
    [
     "clear: both",
     "<style>\n  .l { float: left; width: 100px; height: 60px; background: forestgreen; margin-right: 8px; }\n  .c { clear: both; background: beige; }\n</style>\n<div class=\"l\"></div>\n<p>Text next to the float.</p>\n<p class=\"c\">This paragraph has clear: both, so it goes below the green box.</p>"
    ],
    [
     "Fix the parent height with flow-root",
     "<style>\n  .parent { border: 3px solid #8f00ff; display: flow-root; }\n  .child { float: left; width: 80px; height: 80px; background: forestgreen; margin: 6px; }\n</style>\n<div class=\"parent\"><div class=\"child\"></div><div class=\"child\"></div></div>"
    ]
   ],
   "x": [
    "Move the image to the left with text around it.",
    "img { ___: left; }",
    [
     "float"
    ]
   ],
   "xs": [
    [
     "Which property makes an element go below floats?",
     "footer { ___: both; }",
     [
      "clear"
     ]
    ],
    [
     "Which display value fixes the height of a parent with floats?",
     ".parent { display: ___; }",
     [
      "flow-root"
     ]
    ]
   ],
   "q": [
    "What is float best used for today?",
    [
     "Text that flows around an image",
     "The whole layout of a website",
     "Making text bigger and bolder"
    ],
    0
   ]
  },
  {
   "t": "Centering in CSS",
   "ch": "CSS Layout",
   "b": "\"How do I center this?\" is the most famous CSS question. Here are the answers.\n\n## Center text\n`text-align: center;`\n\n## Center a block horizontally\n`width: 300px; margin: 0 auto;`\n\n## Center anything (horizontally and vertically) – Flexbox\n```css\n.parent {\n  display: flex;\n  justify-content: center;  /* horizontal */\n  align-items: center;      /* vertical */\n  height: 300px;\n}\n```\n\n## Center with Grid (the shortest)\n```css\n.parent { display: grid; place-items: center; }\n```\n\n## Center with position\n```css\n.child { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }\n```",
   "code": "<style>\n  .parent { display: flex; justify-content: center; align-items: center; height: 220px; background: beige; border: 2px dashed forestgreen; }\n  .child { background: #8f00ff; color: white; padding: 16px 24px; border-radius: 10px; }\n</style>\n<div class=\"parent\"><div class=\"child\">Perfectly centered!</div></div>",
   "ex": [
    [
     "The shortest way with Grid",
     "<style>\n  .parent { display: grid; place-items: center; height: 180px; background: #173d24; }\n  .child { color: beige; font-size: 24px; }\n</style>\n<div class=\"parent\"><div class=\"child\">place-items: center</div></div>"
    ],
    [
     "Center with position and transform",
     "<style>\n  .parent { position: relative; height: 180px; background: beige; }\n  .child { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: forestgreen; color: white; padding: 12px; }\n</style>\n<div class=\"parent\"><div class=\"child\">Centered</div></div>"
    ]
   ],
   "x": [
    "Which flex property centers horizontally?",
    ".parent { display: flex; ___: center; }",
    [
     "justify-content"
    ]
   ],
   "xs": [
    [
     "Which flex property centers vertically?",
     ".parent { display: flex; ___: center; }",
     [
      "align-items"
     ]
    ],
    [
     "Center with grid in one line.",
     ".parent { display: grid; ___: center; }",
     [
      "place-items"
     ]
    ]
   ],
   "q": [
    "Which line centers text inside a box?",
    [
     "margin: center;",
     "text-align: center;",
     "float: center;"
    ],
    1
   ]
  },
  {
   "t": "Combinators",
   "ch": "CSS Layout",
   "b": "**Combinators** select elements by their **relationship** to other elements.\n\n- **Descendant** (space): `div p` – every `<p>` inside a `<div>` (at any depth)\n- **Child** (`>`): `div > p` – only `<p>` elements that are **direct** children of a `<div>`\n- **Next sibling** (`+`): `h2 + p` – the first `<p>` right after an `<h2>`\n- **All next siblings** (`~`): `h2 ~ p` – every `<p>` after an `<h2>` with the same parent\n\n> `nav a` is very common: \"all links inside the navigation\".",
   "code": "<style>\n  div p { color: forestgreen; }\n  div > p { font-weight: bold; }\n  h2 + p { background: #e9d5ff; }\n</style>\n<div>\n  <p>Child of div (green, bold)</p>\n  <section><p>Grandchild of div (green, not bold)</p></section>\n</div>\n<h2>Heading</h2>\n<p>Right after the h2 (purple background)</p>\n<p>Not right after the h2</p>",
   "ex": [
    [
     "Style links only in the menu",
     "<style>\n  nav a { color: beige; background: forestgreen; padding: 6px 10px; text-decoration: none; }\n</style>\n<nav><a href=\"#\">Home</a> <a href=\"#\">Lessons</a></nav>\n<p><a href=\"#\">A normal link outside nav</a></p>"
    ],
    [
     "All siblings with ~",
     "<style>\n  h3 ~ p { border-left: 4px solid #8f00ff; padding-left: 8px; }\n</style>\n<p>Before the h3 – no border</p>\n<h3>Heading</h3>\n<p>After – border</p>\n<p>After – border</p>"
    ]
   ],
   "x": [
    "Which combinator selects only direct children?",
    "ul ___ li { color: red; }",
    [
     ">"
    ]
   ],
   "xs": [
    [
     "Which combinator selects the element right after another?",
     "h1 ___ p { font-size: 20px; }",
     [
      "+"
     ]
    ],
    [
     "Which combinator selects all following siblings?",
     "h2 ___ p { color: green; }",
     [
      "~"
     ]
    ]
   ],
   "q": [
    "What does \"nav a\" select?",
    [
     "Only the first link in nav",
     "The nav element itself only",
     "All links inside nav"
    ],
    2
   ]
  },
  {
   "t": "Pseudo-classes",
   "ch": "CSS Layout",
   "b": "A **pseudo-class** selects an element in a special **state** or position. It starts with one colon `:`.\n\n## States\n- `:hover` – mouse over\n- `:focus` – selected with the keyboard or clicked (inputs)\n- `:active` – being clicked\n- `:checked` – a checked checkbox or radio\n- `:disabled` – a disabled input\n\n## Position in the parent\n- `:first-child`, `:last-child`\n- `:nth-child(2)` – the second child\n- `:nth-child(odd)`, `:nth-child(even)`\n- `:nth-child(3n)` – every third\n\n## Others\n- `:not(.big)` – everything except `.big`\n- `:empty` – elements with no content",
   "code": "<style>\n  li:first-child { color: forestgreen; font-weight: bold; }\n  li:last-child { color: #8f00ff; }\n  li:nth-child(even) { background: beige; }\n  li:hover { text-decoration: underline; }\n</style>\n<ul>\n  <li>First</li><li>Second</li><li>Third</li><li>Fourth</li><li>Last</li>\n</ul>",
   "ex": [
    [
     "Focus on inputs",
     "<style>\n  input { padding: 8px; border: 2px solid #ccc; border-radius: 6px; outline: none; }\n  input:focus { border-color: #8f00ff; background: #f6efff; }\n</style>\n<input placeholder=\"Click me\">"
    ],
    [
     "A checkbox that changes text",
     "<style>\n  input:checked + label { color: forestgreen; text-decoration: line-through; }\n</style>\n<input type=\"checkbox\" id=\"t1\"><label for=\"t1\">Do my homework</label><br>\n<input type=\"checkbox\" id=\"t2\"><label for=\"t2\">Learn CSS pseudo-classes</label>"
    ]
   ],
   "x": [
    "Which pseudo-class selects the last child?",
    "li:___ { border: none; }",
    [
     "last-child"
    ]
   ],
   "xs": [
    [
     "Select every third item.",
     "li:nth-child(___) { color: red; }",
     [
      "3n"
     ]
    ],
    [
     "Which pseudo-class selects a checked checkbox?",
     "input:___ { outline: 2px solid green; }",
     [
      "checked"
     ]
    ]
   ],
   "q": [
    "Which pseudo-class works when an input is selected for typing?",
    [
     ":focus",
     ":hover",
     ":first-child"
    ],
    0
   ]
  },
  {
   "t": "Pseudo-elements",
   "ch": "CSS Layout",
   "b": "A **pseudo-element** styles a **part** of an element. It starts with two colons `::`.\n\n- `::before` – adds content **before** the element's content\n- `::after` – adds content **after** the content\n- `::first-letter` – the first letter\n- `::first-line` – the first line\n- `::selection` – text that the user selects with the mouse\n- `::placeholder` – the hint text in an input\n- `::marker` – the bullet of a list item\n\n## ::before and ::after need content\n```css\n.new::after { content: \" 🆕\"; }\n```\n`content: \"\"` (empty) is used for decorations like lines and shapes.",
   "code": "<style>\n  p::first-letter { font-size: 40px; color: forestgreen; float: left; margin-right: 6px; line-height: 1; }\n  ::selection { background: #8f00ff; color: white; }\n  .tip::before { content: \"💡 \"; }\n</style>\n<p>Once upon a time there was a student who loved CSS. Select this text with your mouse to see the purple selection color.</p>\n<p class=\"tip\">This tip has an icon from ::before.</p>",
   "ex": [
    [
     "A decorative line under headings",
     "<style>\n  h2::after { content: \"\"; display: block; width: 60px; height: 4px; background: #8f00ff; margin-top: 6px; border-radius: 2px; }\n</style>\n<h2>Our courses</h2>\n<h2>Contact us</h2>"
    ],
    [
     "Placeholder style",
     "<style>\n  input { padding: 8px; }\n  input::placeholder { color: forestgreen; font-style: italic; }\n</style>\n<input placeholder=\"Type your name...\">"
    ]
   ],
   "x": [
    "Which pseudo-element adds content after an element?",
    ".link::___ { content: \" →\"; }",
    [
     "after"
    ]
   ],
   "xs": [
    [
     "Which property is required for ::before and ::after?",
     "p::before { ___: \"★\"; }",
     [
      "content"
     ]
    ],
    [
     "Which pseudo-element styles the first letter?",
     "p::___ { font-size: 30px; }",
     [
      "first-letter"
     ]
    ]
   ],
   "q": [
    "How many colons does a pseudo-element have?",
    [
     "One (:)",
     "Two (::)",
     "Three (:::)"
    ],
    1
   ]
  },
  {
   "t": "Attribute Selectors",
   "ch": "CSS Layout",
   "b": "You can select elements by their **attributes**.\n\n- `[target]` – elements that have a `target` attribute\n- `[type=\"email\"]` – the attribute is exactly this value\n- `[href^=\"https\"]` – the value **starts** with \"https\"\n- `[href$=\".pdf\"]` – the value **ends** with \".pdf\"\n- `[class*=\"btn\"]` – the value **contains** \"btn\"\n\n## Very useful for forms\n```css\ninput[type=\"text\"], input[type=\"email\"] { padding: 8px; }\ninput[type=\"submit\"] { background: green; }\n```",
   "code": "<style>\n  a[target=\"_blank\"]::after { content: \" ↗\"; }\n  a[href$=\".pdf\"] { color: #c00; }\n  a[href^=\"mailto\"] { color: #8f00ff; }\n</style>\n<p><a href=\"https://wikipedia.org\" target=\"_blank\">Opens in a new tab</a></p>\n<p><a href=\"lesson.pdf\">Download the PDF</a></p>\n<p><a href=\"mailto:info@ecocode.tj\">Email us</a></p>",
   "ex": [
    [
     "Style inputs by type",
     "<style>\n  input[type=\"text\"] { border: 2px solid forestgreen; padding: 6px; }\n  input[type=\"password\"] { border: 2px solid #8f00ff; padding: 6px; }\n  input[type=\"submit\"] { background: forestgreen; color: white; border: 0; padding: 8px 16px; }\n</style>\n<input type=\"text\" placeholder=\"Login\"><br><br>\n<input type=\"password\" placeholder=\"Password\"><br><br>\n<input type=\"submit\" value=\"Sign in\">"
    ],
    [
     "Contains a word",
     "<style>\n  [class*=\"alert\"] { padding: 8px; border-radius: 6px; margin: 4px 0; }\n  .alert-ok { background: #d8f0d8; }\n  .alert-bad { background: #fbd5d5; }\n</style>\n<div class=\"alert-ok\">Saved!</div>\n<div class=\"alert-bad\">Error!</div>"
    ]
   ],
   "x": [
    "Select links whose address ends with .pdf.",
    "a[href___\".pdf\"] { color: red; }",
    [
     "$="
    ]
   ],
   "xs": [
    [
     "Select links whose address starts with https.",
     "a[href___\"https\"] { color: green; }",
     [
      "^="
     ]
    ],
    [
     "Select inputs with type email.",
     "input[type=___] { padding: 8px; }",
     [
      "\"email\"",
      "email"
     ]
    ]
   ],
   "q": [
    "What does [class*=\"card\"] select?",
    [
     "Only elements with the id \"card\"",
     "Elements whose class ends with \"card\"",
     "Elements whose class contains \"card\""
    ],
    2
   ]
  },
  {
   "t": "Specificity and !important",
   "ch": "CSS Layout",
   "b": "When two rules style the same element, which one wins? The rule with higher **specificity**.\n\n## Specificity points\n- Inline style – strongest\n- **id** selector – 100 points\n- **class**, pseudo-class, attribute – 10 points\n- **element**, pseudo-element – 1 point\n\nExamples:\n- `p` → 1\n- `.note` → 10\n- `p.note` → 11\n- `#main .note` → 110\n\nIf the points are equal, the rule written **later** wins.\n\n## !important\n```css\np { color: red !important; }\n```\nThis beats almost everything. Use it **very rarely** – it makes CSS hard to change. Better: write a more specific selector.",
   "code": "<style>\n  #title { color: #8f00ff; }\n  .heading { color: forestgreen; }\n  h1 { color: red; }\n</style>\n<h1 id=\"title\" class=\"heading\">Which color am I? (id wins)</h1>",
   "ex": [
    [
     "Equal specificity – the later rule wins",
     "<style>\n  .a { color: red; }\n  .b { color: forestgreen; }\n</style>\n<p class=\"a b\">I am green: .b comes later.</p>"
    ],
    [
     "!important beats the id",
     "<style>\n  #box { background: beige; }\n  div { background: #e9d5ff !important; padding: 10px; }\n</style>\n<div id=\"box\">!important wins (but use it rarely)</div>"
    ]
   ],
   "x": [
    "How many points does a class selector have? Write a number.",
    "A class has ___ points.",
    [
     "10"
    ]
   ],
   "xs": [
    [
     "How many points does an id selector have? Write a number.",
     "An id has ___ points.",
     [
      "100"
     ]
    ],
    [
     "Which keyword makes a declaration win over almost everything?",
     "p { color: red ___; }",
     [
      "!important"
     ]
    ]
   ],
   "q": [
    "Which selector is the most specific?",
    [
     "#menu a",
     ".menu a",
     "nav a"
    ],
    0
   ]
  },
  {
   "t": "CSS Variables",
   "ch": "CSS Layout",
   "b": "**CSS variables** (custom properties) store values you use many times – like your brand colors.\n\n```css\n:root {\n  --forest: #228b22;\n  --sand: #f5f5dc;\n  --accent: #8f00ff;\n}\nbutton { background: var(--accent); }\n```\n\n- Names start with two dashes: `--main-color`\n- Use them with `var(--main-color)`\n- A fallback: `var(--size, 16px)`\n- `:root` means the whole page\n\n## Why they are great\n- Change one value → the whole site changes\n- Make a **dark mode** easily: change the variables in a class\n- JavaScript can change them: `document.documentElement.style.setProperty('--accent', 'red')`\n\n> ECOCODE uses CSS variables for its forest green, sand beige and purple colors!",
   "code": "<style>\n  :root { --forest: #228b22; --sand: #f5f5dc; --accent: #8f00ff; }\n  body { background: var(--sand); }\n  h1 { color: var(--forest); }\n  button { background: var(--accent); color: white; border: 0; padding: 10px 18px; border-radius: 6px; }\n</style>\n<h1>CSS Variables</h1>\n<button>A purple button</button>",
   "ex": [
    [
     "Dark mode with variables",
     "<style>\n  :root { --bg: #fbf6ea; --text: #1c2a20; }\n  .dark { --bg: #173d24; --text: #f3e9d2; }\n  body { background: var(--bg); color: var(--text); transition: .3s; }\n</style>\n<h2>Dark mode</h2>\n<button onclick=\"document.documentElement.classList.toggle('dark')\">Switch theme</button>"
    ],
    [
     "Change a variable with JavaScript",
     "<style>\n  :root { --size: 20px; }\n  p { font-size: var(--size); }\n</style>\n<input type=\"range\" min=\"12\" max=\"48\" value=\"20\" oninput=\"document.documentElement.style.setProperty('--size', this.value + 'px')\">\n<p>Move the slider to change my size.</p>"
    ]
   ],
   "x": [
    "Which function uses a CSS variable?",
    "color: ___(--main);",
    [
     "var"
    ]
   ],
   "xs": [
    [
     "Variable names start with how many dashes? Write the dashes.",
     "___main-color: green;",
     [
      "--"
     ]
    ],
    [
     "Which selector is used for global variables?",
     "___ { --accent: purple; }",
     [
      ":root"
     ]
    ]
   ],
   "q": [
    "Why are CSS variables useful?",
    [
     "They make the browser download faster",
     "You change one value and it changes everywhere",
     "They replace HTML completely"
    ],
    1
   ]
  },
  {
   "t": "CSS Math Functions",
   "ch": "CSS Layout",
   "b": "CSS can calculate!\n\n- `calc()` – mix units: `width: calc(100% - 80px);`\n- `min()` – the smaller value: `width: min(90%, 600px);`\n- `max()` – the bigger value: `font-size: max(16px, 2vw);`\n- `clamp(min, ideal, max)` – a value between limits:\n\n```css\nh1 { font-size: clamp(24px, 5vw, 56px); }\n```\nThe heading grows with the screen, but never smaller than 24px and never bigger than 56px. This is perfect for **responsive text**.\n\n> Put spaces around `+` and `-` in calc: `calc(100% - 20px)`. Without spaces it does not work.",
   "code": "<style>\n  .box { width: calc(100% - 80px); margin: 0 auto; background: forestgreen; color: beige; padding: 10px; }\n  h1 { font-size: clamp(20px, 6vw, 60px); color: #8f00ff; }\n</style>\n<div class=\"box\">width: calc(100% - 80px)</div>\n<h1>Resize me (clamp)</h1>",
   "ex": [
    [
     "min() for a page width",
     "<style>\n  .page { width: min(90%, 500px); margin: auto; background: beige; padding: 12px; }\n</style>\n<div class=\"page\">I am 90% wide on phones, but never wider than 500px.</div>"
    ],
    [
     "Columns with calc",
     "<style>\n  .col { float: left; width: calc((100% - 40px) / 3); margin-right: 20px; background: #e9d5ff; height: 60px; }\n  .col:last-child { margin-right: 0; }\n</style>\n<div class=\"col\"></div><div class=\"col\"></div><div class=\"col\"></div>"
    ]
   ],
   "x": [
    "Which function mixes units like % and px?",
    "width: ___(100% - 50px);",
    [
     "calc"
    ]
   ],
   "xs": [
    [
     "Which function keeps a value between a minimum and a maximum?",
     "font-size: ___(16px, 4vw, 40px);",
     [
      "clamp"
     ]
    ],
    [
     "Which function chooses the smaller value?",
     "width: ___(90%, 700px);",
     [
      "min"
     ]
    ]
   ],
   "q": [
    "What is wrong in calc(100%-20px)?",
    [
     "calc cannot use percent at all",
     "Pixels are not allowed in calc",
     "There must be spaces around the minus"
    ],
    2
   ]
  },
  {
   "t": "Flexbox Introduction",
   "ch": "Flexbox",
   "b": "**Flexbox** is a layout system for arranging items in a **row** or a **column**. It makes menus, cards and toolbars easy.\n\n```css\n.container { display: flex; }\n```\nThe container becomes a **flex container** and its direct children become **flex items**.\n\n## flex-direction\n- `row` – left to right (default)\n- `row-reverse` – right to left\n- `column` – top to bottom\n- `column-reverse` – bottom to top\n\n## gap\n`gap: 16px;` adds space between items – no margins needed!\n\n## flex-wrap\nBy default all items stay in one line. `flex-wrap: wrap;` lets them go to the next line when there is no space.",
   "code": "<style>\n  .row { display: flex; gap: 10px; background: beige; padding: 10px; }\n  .row div { background: forestgreen; color: beige; padding: 20px; }\n</style>\n<div class=\"row\">\n  <div>1</div><div>2</div><div>3</div>\n</div>",
   "ex": [
    [
     "flex-direction: column",
     "<style>\n  .col { display: flex; flex-direction: column; gap: 8px; width: 200px; }\n  .col div { background: #8f00ff; color: white; padding: 10px; }\n</style>\n<div class=\"col\"><div>Top</div><div>Middle</div><div>Bottom</div></div>"
    ],
    [
     "flex-wrap",
     "<style>\n  .wrap { display: flex; flex-wrap: wrap; gap: 8px; }\n  .wrap div { width: 120px; height: 60px; background: forestgreen; }\n</style>\n<div class=\"wrap\"><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>\n<p>Resize the window – the boxes move to new lines.</p>"
    ]
   ],
   "x": [
    "Make a flex container.",
    ".menu { display: ___; }",
    [
     "flex"
    ]
   ],
   "xs": [
    [
     "Arrange the items from top to bottom.",
     ".menu { display: flex; flex-direction: ___; }",
     [
      "column"
     ]
    ],
    [
     "Which property adds space between flex items?",
     ".row { display: flex; ___: 12px; }",
     [
      "gap"
     ]
    ]
   ],
   "q": [
    "What is the default flex-direction?",
    [
     "row",
     "column",
     "wrap"
    ],
    0
   ]
  },
  {
   "t": "Flexbox Alignment",
   "ch": "Flexbox",
   "b": "Flexbox has two **axes**:\n- the **main axis** – the direction of the items (a row: horizontal)\n- the **cross axis** – across it (a row: vertical)\n\n## justify-content (main axis)\n- `flex-start` – at the start (default)\n- `center` – in the middle\n- `flex-end` – at the end\n- `space-between` – first and last at the edges, equal space between\n- `space-around`, `space-evenly` – space around every item\n\n## align-items (cross axis)\n- `stretch` – items fill the height (default)\n- `center`, `flex-start`, `flex-end`\n- `baseline` – the text lines up\n\n## align-content\nWhen there are several lines (with wrap), `align-content` arranges the lines.",
   "code": "<style>\n  .box { display: flex; justify-content: space-between; align-items: center; height: 120px; background: beige; padding: 0 12px; }\n  .box div { background: forestgreen; color: beige; padding: 12px; }\n  .box div:nth-child(2) { padding: 30px 12px; background: #8f00ff; }\n</style>\n<div class=\"box\"><div>A</div><div>B</div><div>C</div></div>",
   "ex": [
    [
     "A navigation bar",
     "<style>\n  nav { display: flex; justify-content: space-between; align-items: center; background: #173d24; padding: 12px 20px; }\n  .logo { color: beige; font-weight: bold; font-size: 20px; }\n  nav ul { display: flex; gap: 18px; list-style: none; margin: 0; padding: 0; }\n  nav a { color: beige; text-decoration: none; }\n  nav a:hover { color: #d4a6ff; }\n</style>\n<nav>\n  <div class=\"logo\">ECOCODE</div>\n  <ul><li><a href=\"#\">Home</a></li><li><a href=\"#\">Lessons</a></li><li><a href=\"#\">Contact</a></li></ul>\n</nav>"
    ],
    [
     "Try all justify-content values",
     "<style>\n  .r { display: flex; background: beige; margin: 6px 0; }\n  .r span { background: forestgreen; color: white; padding: 6px 12px; margin: 2px; }\n</style>\n<div class=\"r\" style=\"justify-content: flex-start\"><span>1</span><span>2</span><span>3</span></div>\n<div class=\"r\" style=\"justify-content: center\"><span>1</span><span>2</span><span>3</span></div>\n<div class=\"r\" style=\"justify-content: flex-end\"><span>1</span><span>2</span><span>3</span></div>\n<div class=\"r\" style=\"justify-content: space-between\"><span>1</span><span>2</span><span>3</span></div>\n<div class=\"r\" style=\"justify-content: space-evenly\"><span>1</span><span>2</span><span>3</span></div>"
    ]
   ],
   "x": [
    "Put equal space between items, with the first and last at the edges.",
    "nav { display: flex; justify-content: ___; }",
    [
     "space-between"
    ]
   ],
   "xs": [
    [
     "Which property aligns items on the cross axis?",
     ".row { display: flex; ___: center; }",
     [
      "align-items"
     ]
    ],
    [
     "Which justify-content value puts items in the middle?",
     ".row { display: flex; justify-content: ___; }",
     [
      "center"
     ]
    ]
   ],
   "q": [
    "In a flex row, which property moves items left and right?",
    [
     "align-items",
     "justify-content",
     "flex-wrap"
    ],
    1
   ]
  },
  {
   "t": "Flex Items: grow, shrink, basis",
   "ch": "Flexbox",
   "b": "You can also style the **items** themselves.\n\n- `flex-grow: 1` – the item **grows** to take free space. An item with `flex-grow: 2` grows twice as much as one with 1.\n- `flex-shrink: 0` – the item does **not shrink** when space is small\n- `flex-basis: 200px` – the starting size before growing or shrinking\n- **Shorthand**: `flex: 1;` (grow 1, shrink 1, basis 0) – all items get **equal** width\n- `order: -1` – change the visual order without changing the HTML\n- `align-self` – align one item differently from the others\n\n## A classic layout\n```css\n.sidebar { flex: 0 0 220px; }  /* fixed 220px */\n.content { flex: 1; }          /* takes the rest */\n```",
   "code": "<style>\n  .row { display: flex; gap: 8px; }\n  .row div { background: forestgreen; color: beige; padding: 14px; }\n  .big { flex: 2; background: #8f00ff !important; }\n  .small { flex: 1; }\n</style>\n<div class=\"row\"><div class=\"small\">flex: 1</div><div class=\"big\">flex: 2</div><div class=\"small\">flex: 1</div></div>",
   "ex": [
    [
     "Sidebar and content",
     "<style>\n  .page { display: flex; gap: 10px; min-height: 160px; }\n  aside { flex: 0 0 160px; background: beige; padding: 10px; }\n  main { flex: 1; background: #e9d5ff; padding: 10px; }\n</style>\n<div class=\"page\"><aside>Sidebar 160px</aside><main>Main content takes the rest of the space.</main></div>"
    ],
    [
     "order and align-self",
     "<style>\n  .row { display: flex; height: 120px; align-items: flex-start; gap: 8px; background: beige; }\n  .row div { background: forestgreen; color: white; padding: 10px; }\n  .first { order: -1; background: #8f00ff !important; }\n  .bottom { align-self: flex-end; }\n</style>\n<div class=\"row\"><div>A</div><div class=\"bottom\">B (align-self)</div><div class=\"first\">C (order: -1)</div></div>"
    ]
   ],
   "x": [
    "Make an item take all free space.",
    ".content { flex-grow: ___; }",
    [
     "1"
    ]
   ],
   "xs": [
    [
     "Which property changes the visual order of an item?",
     ".logo { ___: -1; }",
     [
      "order"
     ]
    ],
    [
     "Which property sets the starting size of a flex item?",
     ".card { ___: 250px; }",
     [
      "flex-basis"
     ]
    ]
   ],
   "q": [
    "Three items have flex: 1. How do they share the space?",
    [
     "The first gets all the space",
     "Nobody gets any space",
     "Equally"
    ],
    2
   ]
  },
  {
   "t": "CSS Grid Introduction",
   "ch": "CSS Grid",
   "b": "**CSS Grid** builds layouts in **two dimensions**: rows and columns at the same time.\n\n```css\n.grid {\n  display: grid;\n  grid-template-columns: 200px 1fr 1fr;\n  gap: 16px;\n}\n```\n\n## The fr unit\n`fr` means \"a fraction of the free space\". `1fr 2fr` → the second column is twice as wide.\n\n## repeat()\n`grid-template-columns: repeat(3, 1fr);` = three equal columns.\n\n## Responsive grid without media queries\n```css\ngrid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n```\nAs many columns as fit, each at least 180px – the magic line for card galleries!\n\n## Rows\n`grid-template-rows: 100px auto 60px;`",
   "code": "<style>\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n  .grid div { background: forestgreen; color: beige; padding: 20px; text-align: center; }\n</style>\n<div class=\"grid\">\n  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>\n</div>",
   "ex": [
    [
     "Responsive cards with auto-fill",
     "<style>\n  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }\n  .cards div { background: beige; border-top: 5px solid #8f00ff; padding: 16px; }\n</style>\n<div class=\"cards\">\n  <div>HTML</div><div>CSS</div><div>JavaScript</div><div>Python</div><div>SQL</div><div>C++</div>\n</div>"
    ],
    [
     "Columns with different sizes",
     "<style>\n  .grid { display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 8px; }\n  .grid div { background: #e9d5ff; padding: 12px; }\n</style>\n<div class=\"grid\"><div>1fr</div><div>2fr (twice as wide)</div><div>1fr</div></div>"
    ]
   ],
   "x": [
    "Make a grid container.",
    ".gallery { display: ___; }",
    [
     "grid"
    ]
   ],
   "xs": [
    [
     "Make four equal columns.",
     ".grid { grid-template-columns: repeat(4, 1___); }",
     [
      "fr"
     ]
    ],
    [
     "Which function sets a minimum and maximum column size?",
     "grid-template-columns: repeat(auto-fill, ___(200px, 1fr));",
     [
      "minmax"
     ]
    ]
   ],
   "q": [
    "What does the fr unit mean?",
    [
     "A fraction of the free space",
     "A fixed number of pixels",
     "The font size of the root"
    ],
    0
   ]
  },
  {
   "t": "Grid Items and Areas",
   "ch": "CSS Grid",
   "b": "## Span many columns or rows\n```css\n.wide { grid-column: span 2; }\n.tall { grid-row: span 2; }\n.full { grid-column: 1 / -1; }  /* from the first to the last line */\n```\n\n## Grid lines\nLines are numbered from 1. `grid-column: 1 / 3` – from line 1 to line 3 (two columns).\n\n## Named areas\nThe most readable way to build a page layout:\n```css\n.page {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    \"header header\"\n    \"side   main\"\n    \"footer footer\";\n}\nheader { grid-area: header; }\n```\n\n## Alignment\n- `justify-items`, `align-items` – align all items in their cells\n- `place-items: center` – both at once",
   "code": "<style>\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; gap: 8px; }\n  .grid div { background: forestgreen; color: beige; padding: 8px; }\n  .wide { grid-column: span 2; background: #8f00ff !important; }\n  .tall { grid-row: span 2; background: #173d24 !important; }\n</style>\n<div class=\"grid\">\n  <div class=\"wide\">span 2 columns</div><div class=\"tall\">span 2 rows</div>\n  <div>3</div><div>4</div><div>5</div><div>6</div>\n</div>",
   "ex": [
    [
     "A page layout with named areas",
     "<style>\n  .page { display: grid; grid-template-columns: 160px 1fr; grid-template-rows: auto 1fr auto; min-height: 260px; gap: 6px;\n    grid-template-areas: \"header header\" \"side main\" \"footer footer\"; }\n  header { grid-area: header; background: #173d24; color: beige; padding: 10px; }\n  aside { grid-area: side; background: beige; padding: 10px; }\n  main { grid-area: main; background: #fff; border: 1px solid #ddd; padding: 10px; }\n  footer { grid-area: footer; background: #8f00ff; color: white; padding: 8px; }\n</style>\n<div class=\"page\"><header>Header</header><aside>Menu</aside><main>Content</main><footer>Footer</footer></div>"
    ],
    [
     "A photo mosaic",
     "<style>\n  .m { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 90px; gap: 6px; }\n  .m img { width: 100%; height: 100%; object-fit: cover; border-radius: 6px; }\n  .big { grid-column: span 2; grid-row: span 2; }\n</style>\n<div class=\"m\">\n  <img class=\"big\" src=\"https://picsum.photos/id/1015/400/400\" alt=\"\">\n  <img src=\"https://picsum.photos/id/1016/200/200\" alt=\"\"><img src=\"https://picsum.photos/id/1018/200/200\" alt=\"\">\n  <img src=\"https://picsum.photos/id/1019/200/200\" alt=\"\"><img src=\"https://picsum.photos/id/1020/200/200\" alt=\"\">\n</div>"
    ]
   ],
   "x": [
    "Make an item two columns wide.",
    ".wide { grid-column: ___ 2; }",
    [
     "span"
    ]
   ],
   "xs": [
    [
     "Which property gives an item a name for grid-template-areas?",
     "header { ___: header; }",
     [
      "grid-area"
     ]
    ],
    [
     "Stretch an item from the first to the last column line.",
     ".full { grid-column: 1 / ___; }",
     [
      "-1"
     ]
    ]
   ],
   "q": [
    "What does grid-row: span 2 do?",
    [
     "The item disappears from the grid",
     "The item is two rows tall",
     "The grid gets two new columns"
    ],
    1
   ]
  },
  {
   "t": "Flexbox or Grid?",
   "ch": "CSS Grid",
   "b": "Both are modern and powerful. When should you use which?\n\n## Use Flexbox for\n- **One direction**: a row OR a column\n- Navigation bars, toolbars, buttons in a row\n- Centering one thing\n- Items with different natural sizes\n\n## Use Grid for\n- **Two directions**: rows AND columns\n- Whole page layouts\n- Galleries and card lists where everything must line up\n- Overlapping items\n\n## Use both together!\nA real page usually has a **Grid** for the page layout and **Flexbox** inside the header and the cards.\n\n> Simple rule: if you think in **lines**, use Flexbox. If you think in **tables/boxes**, use Grid.",
   "code": "<style>\n  .page { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; }\n  .card { display: flex; flex-direction: column; justify-content: space-between; background: beige; padding: 12px; min-height: 130px; border-radius: 10px; }\n  .card button { align-self: flex-start; background: #8f00ff; color: white; border: 0; padding: 6px 12px; border-radius: 6px; }\n</style>\n<div class=\"page\">\n  <div class=\"card\"><b>HTML</b><span>50 lessons</span><button>Start</button></div>\n  <div class=\"card\"><b>CSS</b><span>48 lessons</span><button>Start</button></div>\n  <div class=\"card\"><b>JavaScript</b><span>Coming soon</span><button>Start</button></div>\n</div>",
   "ex": [
    [
     "A header with flex inside a grid page",
     "<style>\n  body { margin: 0; }\n  .site { display: grid; grid-template-rows: auto 1fr; min-height: 200px; }\n  header { display: flex; justify-content: space-between; align-items: center; background: #173d24; color: beige; padding: 10px 16px; }\n  main { padding: 16px; background: #fbf6ea; }\n</style>\n<div class=\"site\">\n  <header><b>Logo</b><span>Home · About · Contact</span></header>\n  <main>Grid for the page, flex for the header.</main>\n</div>"
    ],
    [
     "A footer pushed to the bottom",
     "<style>\n  body { margin: 0; }\n  .wrap { display: flex; flex-direction: column; min-height: 100vh; }\n  main { flex: 1; padding: 16px; }\n  footer { background: forestgreen; color: beige; padding: 10px; }\n</style>\n<div class=\"wrap\"><main>Short content</main><footer>The footer stays at the bottom</footer></div>"
    ]
   ],
   "x": [
    "Which system is best for one direction (a row)?",
    "Use ___ for a single row of buttons.",
    [
     "flexbox",
     "Flexbox",
     "flex"
    ]
   ],
   "xs": [
    [
     "Which system is best for rows and columns together?",
     "Use ___ for a page layout.",
     [
      "grid",
      "Grid"
     ]
    ],
    [
     "Push the main area to fill the height in a flex column.",
     "main { flex: ___; }",
     [
      "1"
     ]
    ]
   ],
   "q": [
    "Can you use Flexbox and Grid on the same page?",
    [
     "No, the browser allows only one",
     "Only if you write !important",
     "Yes, and they work well together"
    ],
    2
   ]
  },
  {
   "t": "Media Queries",
   "ch": "Responsive Design",
   "b": "**Media queries** apply CSS only when a condition is true – usually the **screen width**.\n\n```css\n@media (max-width: 600px) {\n  .menu { flex-direction: column; }\n}\n```\n\"When the screen is 600px or narrower, put the menu in a column.\"\n\n## Common breakpoints\n- `max-width: 600px` – phones\n- `max-width: 900px` – tablets\n- `min-width: 1200px` – big screens\n\n## Mobile first\nA popular method: write the CSS for **phones first**, then add `min-width` queries for bigger screens:\n```css\n.grid { display: grid; }                 /* phone: 1 column */\n@media (min-width: 700px) { .grid { grid-template-columns: 1fr 1fr; } }\n```\n\n## Other conditions\n- `(orientation: landscape)` – the screen is wider than tall\n- `(prefers-color-scheme: dark)` – the user likes dark mode\n- `print` – when the page is printed",
   "code": "<style>\n  .box { background: forestgreen; color: beige; padding: 20px; font-size: 20px; }\n  @media (max-width: 600px) {\n    .box { background: #8f00ff; color: white; }\n    .box::after { content: \" – small screen!\"; }\n  }\n</style>\n<div class=\"box\">Make the window narrow</div>",
   "ex": [
    [
     "A menu that becomes a column",
     "<style>\n  nav { display: flex; gap: 6px; }\n  nav a { flex: 1; background: forestgreen; color: beige; padding: 10px; text-align: center; text-decoration: none; }\n  @media (max-width: 500px) { nav { flex-direction: column; } }\n</style>\n<nav><a href=\"#\">Home</a><a href=\"#\">Lessons</a><a href=\"#\">Exercises</a><a href=\"#\">Contact</a></nav>"
    ],
    [
     "Dark mode for users who prefer it",
     "<style>\n  body { background: #fbf6ea; color: #1c2a20; }\n  @media (prefers-color-scheme: dark) { body { background: #10301b; color: #f3e9d2; } }\n</style>\n<p>If your computer uses dark mode, this page is dark too.</p>"
    ]
   ],
   "x": [
    "Complete the rule for phones.",
    "@media (___: 600px) { body { font-size: 18px; } }",
    [
     "max-width"
    ]
   ],
   "xs": [
    [
     "Which keyword starts a media query?",
     "@___ (min-width: 900px) { ... }",
     [
      "media"
     ]
    ],
    [
     "Which media feature checks if the user likes dark mode?",
     "@media (prefers-color-scheme: ___) { ... }",
     [
      "dark"
     ]
    ]
   ],
   "q": [
    "What does \"mobile first\" mean?",
    [
     "Write CSS for phones first, then add rules for bigger screens",
     "Only phones are allowed to open the website at all",
     "Write CSS for big screens first and forget phones"
    ],
    0
   ]
  },
  {
   "t": "Responsive Images and Video",
   "ch": "Responsive Design",
   "b": "## Images that fit\n```css\nimg { max-width: 100%; height: auto; }\n```\nThe image shrinks on small screens but never grows bigger than its real size.\n\n## object-fit\nWhen an image must fill a box of a fixed size:\n- `object-fit: cover` – fills the box, cuts the edges (no stretching)\n- `object-fit: contain` – shows the whole image, maybe with empty space\n- `object-position` – which part stays visible\n\n## aspect-ratio\nKeep the shape of a box:\n```css\n.video { aspect-ratio: 16 / 9; width: 100%; }\n```\n\n## Background images on phones\nUse media queries to load a smaller image:\n```css\n@media (max-width: 600px) { .hero { background-image: url(small.jpg); } }\n```",
   "code": "<style>\n  img { max-width: 100%; height: auto; display: block; }\n</style>\n<img src=\"https://picsum.photos/id/1015/1000/400\" alt=\"River between mountains\" width=\"1000\" height=\"400\">\n<p>Resize the window – the image always fits.</p>",
   "ex": [
    [
     "object-fit cover vs fill",
     "<style>\n  img { width: 200px; height: 140px; border: 3px solid forestgreen; margin: 4px; }\n</style>\n<img src=\"https://picsum.photos/id/1025/400/300\" alt=\"dog\" style=\"object-fit: fill\">\n<img src=\"https://picsum.photos/id/1025/400/300\" alt=\"dog\" style=\"object-fit: cover\">\n<img src=\"https://picsum.photos/id/1025/400/300\" alt=\"dog\" style=\"object-fit: contain; background: beige\">\n<p>fill (stretched) · cover · contain</p>"
    ],
    [
     "A responsive video box",
     "<style>\n  .video { width: 100%; aspect-ratio: 16 / 9; background: #173d24; color: beige; display: grid; place-items: center; border-radius: 10px; }\n</style>\n<div class=\"video\">▶ 16:9 box – put an iframe or video here</div>"
    ]
   ],
   "x": [
    "Make images never wider than their container.",
    "img { max-width: ___; }",
    [
     "100%"
    ]
   ],
   "xs": [
    [
     "Fill a box with an image without stretching it.",
     "img { object-fit: ___; }",
     [
      "cover"
     ]
    ],
    [
     "Keep a 16:9 shape.",
     ".video { ___: 16 / 9; }",
     [
      "aspect-ratio"
     ]
    ]
   ],
   "q": [
    "What does object-fit: contain do?",
    [
     "Stretches the image to fill the box",
     "Shows the whole image inside the box",
     "Hides the image completely"
    ],
    1
   ]
  },
  {
   "t": "CSS Gradients",
   "ch": "Effects and Animation",
   "b": "A **gradient** is a smooth change from one color to another. Gradients are images, so use them with `background` or `background-image`.\n\n## Linear gradient\n```css\nbackground: linear-gradient(forestgreen, beige);           /* top to bottom */\nbackground: linear-gradient(to right, forestgreen, purple);\nbackground: linear-gradient(45deg, red, yellow, green);\n```\n\n## Radial gradient\nFrom the center outwards:\n```css\nbackground: radial-gradient(circle, #8f00ff, #173d24);\n```\n\n## Conic gradient\nAround a center – like a pie chart:\n```css\nbackground: conic-gradient(forestgreen 0 40%, beige 40% 75%, purple 75%);\n```\n\n## Color stops\n`linear-gradient(to right, green 0%, green 50%, white 50%)` – a sharp line at 50% (stripes!).",
   "code": "<style>\n  div { height: 70px; margin: 6px 0; border-radius: 8px; color: white; padding: 8px; }\n  .a { background: linear-gradient(forestgreen, #173d24); }\n  .b { background: linear-gradient(to right, forestgreen, #8f00ff); }\n  .c { background: radial-gradient(circle, #d4a6ff, #8f00ff); }\n</style>\n<div class=\"a\">top to bottom</div>\n<div class=\"b\">to right</div>\n<div class=\"c\">radial</div>",
   "ex": [
    [
     "A pie chart with conic-gradient",
     "<style>\n  .pie { width: 160px; height: 160px; border-radius: 50%; background: conic-gradient(forestgreen 0 45%, beige 45% 75%, #8f00ff 75%); }\n</style>\n<div class=\"pie\"></div>\n<p>Green 45%, beige 30%, purple 25%</p>"
    ],
    [
     "Gradient text",
     "<style>\n  h1 { font-size: 48px; background: linear-gradient(90deg, forestgreen, #8f00ff); -webkit-background-clip: text; background-clip: text; color: transparent; }\n</style>\n<h1>Gradient text</h1>"
    ]
   ],
   "x": [
    "Which function makes a straight gradient?",
    "background: ___(red, blue);",
    [
     "linear-gradient"
    ]
   ],
   "xs": [
    [
     "Which function makes a gradient from the center outwards?",
     "background: ___(circle, white, green);",
     [
      "radial-gradient"
     ]
    ],
    [
     "Make the gradient go from left to right.",
     "background: linear-gradient(to ___, green, purple);",
     [
      "right"
     ]
    ]
   ],
   "q": [
    "Which gradient is best for a pie chart?",
    [
     "linear-gradient",
     "radial-gradient",
     "conic-gradient"
    ],
    2
   ]
  },
  {
   "t": "Shadows",
   "ch": "Effects and Animation",
   "b": "## box-shadow\n```css\nbox-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);\n```\nThe values: **x offset**, **y offset**, **blur**, (spread), **color**.\n- `inset` puts the shadow inside the box\n- Many shadows: separate with commas\n\n## text-shadow\n```css\ntext-shadow: 2px 2px 4px gray;\n```\nx, y, blur, color.\n\n## Design tip\nSoft, light shadows look modern: small y offset, big blur, low opacity. A card \"lifts up\" when the shadow becomes bigger on hover.",
   "code": "<style>\n  .card { width: 220px; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 4px 14px rgba(0,0,0,.15); transition: .3s; }\n  .card:hover { box-shadow: 0 12px 30px rgba(143,0,255,.35); transform: translateY(-4px); }\n</style>\n<div class=\"card\">Hover me – I lift up!</div>",
   "ex": [
    [
     "Inset and many shadows",
     "<style>\n  .a { width: 160px; height: 70px; background: beige; box-shadow: inset 0 0 12px rgba(0,0,0,.4); margin-bottom: 20px; }\n  .b { width: 160px; height: 70px; background: white; box-shadow: 5px 5px 0 forestgreen, 10px 10px 0 #8f00ff; }\n</style>\n<div class=\"a\"></div>\n<div class=\"b\"></div>"
    ],
    [
     "Text shadows",
     "<style>\n  h1 { font-size: 42px; color: forestgreen; text-shadow: 3px 3px 0 #8f00ff; }\n  h2 { color: white; text-shadow: 0 0 8px black; }\n</style>\n<h1>Retro shadow</h1>\n<h2>White text with a dark glow</h2>"
    ]
   ],
   "x": [
    "Which property adds a shadow to a box?",
    ".card { ___: 0 4px 10px gray; }",
    [
     "box-shadow"
    ]
   ],
   "xs": [
    [
     "Which keyword puts the shadow inside the box?",
     "box-shadow: ___ 0 0 10px black;",
     [
      "inset"
     ]
    ],
    [
     "Which property adds a shadow to text?",
     "h1 { ___: 2px 2px 3px gray; }",
     [
      "text-shadow"
     ]
    ]
   ],
   "q": [
    "In box-shadow: 0 4px 12px black, what is 12px?",
    [
     "The blur",
     "The x offset",
     "The border width"
    ],
    0
   ]
  },
  {
   "t": "2D and 3D Transforms",
   "ch": "Effects and Animation",
   "b": "`transform` moves, turns, scales or bends an element – without changing the layout around it.\n\n## 2D functions\n- `translate(50px, 20px)` – move\n- `rotate(45deg)` – turn\n- `scale(1.5)` – make bigger (0.5 = smaller)\n- `skew(20deg)` – slant\n- Combine them: `transform: translateX(20px) rotate(10deg);`\n\n## transform-origin\nThe point the element turns around: `center` (default), `top left`, `50% 100%`.\n\n## 3D\n- `rotateX(60deg)`, `rotateY(180deg)`, `translateZ(50px)`\n- `perspective: 600px;` on the parent makes 3D look real\n- `backface-visibility: hidden` hides the back side – used for **flip cards**",
   "code": "<style>\n  .box { display: inline-block; width: 90px; height: 90px; margin: 20px; background: forestgreen; color: beige; text-align: center; line-height: 90px; }\n  .r { transform: rotate(20deg); }\n  .s { transform: scale(1.3); background: #8f00ff; }\n  .k { transform: skew(15deg); }\n  .t { transform: translate(20px, 20px); background: #173d24; }\n</style>\n<div class=\"box r\">rotate</div><div class=\"box s\">scale</div><div class=\"box k\">skew</div><div class=\"box t\">translate</div>",
   "ex": [
    [
     "A 3D flip card",
     "<style>\n  .scene { width: 200px; height: 130px; perspective: 600px; }\n  .card { width: 100%; height: 100%; position: relative; transition: transform .8s; transform-style: preserve-3d; }\n  .scene:hover .card { transform: rotateY(180deg); }\n  .face { position: absolute; inset: 0; backface-visibility: hidden; display: grid; place-items: center; border-radius: 10px; font-size: 20px; }\n  .front { background: forestgreen; color: beige; }\n  .back { background: #8f00ff; color: white; transform: rotateY(180deg); }\n</style>\n<div class=\"scene\"><div class=\"card\"><div class=\"face front\">Question</div><div class=\"face back\">Answer!</div></div></div>\n<p>Hover the card.</p>"
    ],
    [
     "transform-origin",
     "<style>\n  .door { width: 80px; height: 120px; background: #8b5a2b; transform-origin: left; transition: 1s; margin: 20px; }\n  .door:hover { transform: perspective(400px) rotateY(-70deg); }\n</style>\n<div class=\"door\"></div>\n<p>Hover the door – it opens from the left side.</p>"
    ]
   ],
   "x": [
    "Which function turns an element?",
    ".icon { transform: ___(90deg); }",
    [
     "rotate"
    ]
   ],
   "xs": [
    [
     "Which function makes an element bigger?",
     ".btn:hover { transform: ___(1.1); }",
     [
      "scale"
     ]
    ],
    [
     "Which function moves an element?",
     ".box { transform: ___(30px, 0); }",
     [
      "translate"
     ]
    ]
   ],
   "q": [
    "Which property makes 3D rotations look real?",
    [
     "opacity",
     "perspective",
     "z-index"
    ],
    1
   ]
  },
  {
   "t": "CSS Transitions",
   "ch": "Effects and Animation",
   "b": "A **transition** makes a change happen **smoothly** instead of instantly.\n\n```css\nbutton { background: forestgreen; transition: background 0.3s ease; }\nbutton:hover { background: purple; }\n```\n\n## The parts\n- `transition-property` – what changes (`background`, `transform`, `all`)\n- `transition-duration` – how long (`0.3s`, `500ms`)\n- `transition-timing-function` – the speed curve: `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`\n- `transition-delay` – wait before starting\n\nShorthand: `transition: transform 0.4s ease-out 0.1s;`\n\n> Good transitions are short: 0.2–0.4 seconds. Long ones make the page feel slow.",
   "code": "<style>\n  .btn { background: forestgreen; color: white; border: 0; padding: 12px 24px; font-size: 18px; border-radius: 8px; transition: all .3s ease; }\n  .btn:hover { background: #8f00ff; transform: scale(1.08); border-radius: 30px; }\n</style>\n<button class=\"btn\">Hover me</button>",
   "ex": [
    [
     "Different speed curves",
     "<style>\n  .lane { background: beige; margin: 4px 0; }\n  .dot { width: 30px; height: 30px; border-radius: 50%; background: #8f00ff; transition: margin-left 1.5s; }\n  .lanes:hover .dot { margin-left: calc(100% - 30px); }\n</style>\n<div class=\"lanes\">\n  <div class=\"lane\"><div class=\"dot\" style=\"transition-timing-function: linear\"></div></div>\n  <div class=\"lane\"><div class=\"dot\" style=\"transition-timing-function: ease-in\"></div></div>\n  <div class=\"lane\"><div class=\"dot\" style=\"transition-timing-function: ease-out\"></div></div>\n  <p>Hover here: linear, ease-in, ease-out</p>\n</div>"
    ],
    [
     "An underline that grows",
     "<style>\n  a { position: relative; color: forestgreen; text-decoration: none; font-size: 22px; }\n  a::after { content: \"\"; position: absolute; left: 0; bottom: -3px; width: 0; height: 3px; background: #8f00ff; transition: width .3s; }\n  a:hover::after { width: 100%; }\n</style>\n<a href=\"#\">Hover this link</a>"
    ]
   ],
   "x": [
    "How long does this transition take? Complete the unit.",
    "transition: background 0.3___;",
    [
     "s"
    ]
   ],
   "xs": [
    [
     "Which value animates every property that changes?",
     "transition: ___ 0.5s;",
     [
      "all"
     ]
    ],
    [
     "Which timing function has the same speed all the time?",
     "transition: width 1s ___;",
     [
      "linear"
     ]
    ]
   ],
   "q": [
    "When does a transition run?",
    [
     "Only once, when the browser is installed",
     "Every single second, forever, by itself",
     "When a property value changes, like on hover"
    ],
    2
   ]
  },
  {
   "t": "CSS Animations",
   "ch": "Effects and Animation",
   "b": "**Animations** can run by themselves, repeat, and have many steps. They use `@keyframes`.\n\n```css\n@keyframes bounce {\n  0%   { transform: translateY(0); }\n  50%  { transform: translateY(-40px); }\n  100% { transform: translateY(0); }\n}\n.ball { animation: bounce 1s ease-in-out infinite; }\n```\n\n## Animation properties\n- `animation-name` – the keyframes name\n- `animation-duration` – `2s`\n- `animation-iteration-count` – a number or `infinite`\n- `animation-direction` – `normal`, `reverse`, `alternate`\n- `animation-delay`, `animation-timing-function`\n- `animation-fill-mode: forwards` – keep the last frame\n\n`from` and `to` are the same as `0%` and `100%`.\n\n> Some people feel sick from strong motion. Respect them: `@media (prefers-reduced-motion: reduce) { * { animation: none; } }`",
   "code": "<style>\n  .ball { width: 50px; height: 50px; border-radius: 50%; background: #8f00ff; margin-top: 60px; animation: bounce 1s ease-in-out infinite; }\n  @keyframes bounce { 50% { transform: translateY(-50px); } }\n</style>\n<div class=\"ball\"></div>",
   "ex": [
    [
     "A loading spinner",
     "<style>\n  .spinner { width: 50px; height: 50px; border: 6px solid beige; border-top-color: forestgreen; border-radius: 50%; animation: spin 0.9s linear infinite; }\n  @keyframes spin { to { transform: rotate(360deg); } }\n</style>\n<div class=\"spinner\"></div>"
    ],
    [
     "Colors that change with alternate",
     "<style>\n  .box { width: 160px; height: 80px; border-radius: 12px; animation: colors 2s ease-in-out infinite alternate; }\n  @keyframes colors { from { background: forestgreen; } to { background: #8f00ff; transform: rotate(5deg); } }\n</style>\n<div class=\"box\"></div>"
    ]
   ],
   "x": [
    "Which at-rule defines the steps of an animation?",
    "@___ spin { to { transform: rotate(360deg); } }",
    [
     "keyframes"
    ]
   ],
   "xs": [
    [
     "Make the animation repeat forever.",
     "animation: spin 1s linear ___;",
     [
      "infinite"
     ]
    ],
    [
     "Which direction value goes forward, then backward?",
     "animation-direction: ___;",
     [
      "alternate"
     ]
    ]
   ],
   "q": [
    "What is the difference between an animation and a transition?",
    [
     "An animation can run by itself and repeat",
     "A transition can run forever by itself",
     "They are the same thing with two names"
    ],
    0
   ]
  },
  {
   "t": "Filters and Blend Modes",
   "ch": "Effects and Animation",
   "b": "`filter` adds photo effects to any element:\n\n- `blur(4px)`\n- `brightness(1.5)` – lighter, `0.5` darker\n- `contrast(200%)`\n- `grayscale(100%)` – black and white\n- `sepia(100%)` – old photo\n- `hue-rotate(90deg)` – change all colors\n- `invert(100%)`\n- `drop-shadow(4px 4px 6px black)` – follows the shape of the image (better than box-shadow for PNG icons)\n- `opacity(50%)`\n\nCombine them: `filter: grayscale(100%) blur(2px);`\n\n## backdrop-filter\nBlurs what is **behind** an element – the \"frosted glass\" effect:\n```css\n.glass { backdrop-filter: blur(10px); background: rgba(255,255,255,.3); }\n```",
   "code": "<style>\n  img { width: 150px; margin: 4px; transition: .4s; }\n  .g { filter: grayscale(100%); }\n  .s { filter: sepia(100%); }\n  .b { filter: blur(3px); }\n  img:hover { filter: none; }\n</style>\n<img class=\"g\" src=\"https://picsum.photos/id/1043/300/200\" alt=\"grayscale\">\n<img class=\"s\" src=\"https://picsum.photos/id/1043/300/200\" alt=\"sepia\">\n<img class=\"b\" src=\"https://picsum.photos/id/1043/300/200\" alt=\"blur\">\n<p>Hover a picture to remove the filter.</p>",
   "ex": [
    [
     "Frosted glass",
     "<style>\n  .bg { height: 200px; background: url(https://picsum.photos/id/1018/600/300) center/cover; display: grid; place-items: center; }\n  .glass { padding: 20px 30px; border-radius: 14px; background: rgba(255,255,255,.25); backdrop-filter: blur(8px); color: white; font-size: 22px; border: 1px solid rgba(255,255,255,.5); }\n</style>\n<div class=\"bg\"><div class=\"glass\">Frosted glass</div></div>"
    ],
    [
     "hue-rotate and brightness",
     "<style>\n  div { display: inline-block; width: 80px; height: 80px; background: forestgreen; margin: 4px; }\n</style>\n<div></div>\n<div style=\"filter: hue-rotate(90deg)\"></div>\n<div style=\"filter: hue-rotate(180deg)\"></div>\n<div style=\"filter: brightness(1.6)\"></div>\n<div style=\"filter: brightness(.5)\"></div>"
    ]
   ],
   "x": [
    "Which filter makes a black-and-white image?",
    "img { filter: ___(100%); }",
    [
     "grayscale"
    ]
   ],
   "xs": [
    [
     "Which filter makes an image blurry?",
     "img { filter: ___(5px); }",
     [
      "blur"
     ]
    ],
    [
     "Which property blurs what is behind an element?",
     ".glass { ___: blur(10px); }",
     [
      "backdrop-filter"
     ]
    ]
   ],
   "q": [
    "Which filter makes an image look like an old photo?",
    [
     "invert(100%)",
     "sepia(100%)",
     "contrast(10%)"
    ],
    1
   ]
  },
  {
   "t": "Styling Forms",
   "ch": "Effects and Animation",
   "b": "Default form fields look plain. CSS makes them friendly.\n\n```css\ninput, select, textarea {\n  width: 100%;\n  padding: 10px;\n  border: 2px solid #ccc;\n  border-radius: 8px;\n  box-sizing: border-box;\n  font: inherit;\n}\ninput:focus { border-color: forestgreen; outline: none; box-shadow: 0 0 0 3px rgba(143,0,255,.25); }\n```\n\n## Useful tips\n- `font: inherit` – inputs use the same font as the page\n- `accent-color: purple` – colors checkboxes, radios and sliders in one line!\n- `:invalid` – style fields with wrong values\n- `resize: vertical` – the textarea can grow only in height\n- `appearance: none` – remove the default look completely",
   "code": "<style>\n  form { max-width: 320px; font-family: Arial; }\n  label { display: block; margin-top: 10px; font-weight: bold; }\n  input, textarea { width: 100%; padding: 10px; margin-top: 4px; border: 2px solid #d6c79f; border-radius: 8px; box-sizing: border-box; font: inherit; }\n  input:focus, textarea:focus { border-color: forestgreen; outline: none; box-shadow: 0 0 0 3px rgba(143,0,255,.2); }\n  textarea { resize: vertical; }\n  button { margin-top: 12px; width: 100%; padding: 12px; background: forestgreen; color: white; border: 0; border-radius: 8px; font-size: 16px; }\n  button:hover { background: #8f00ff; }\n</style>\n<form>\n  <label for=\"n\">Name</label><input id=\"n\">\n  <label for=\"m\">Message</label><textarea id=\"m\" rows=\"3\"></textarea>\n  <button type=\"button\">Send</button>\n</form>",
   "ex": [
    [
     "accent-color",
     "<style>\n  body { accent-color: #8f00ff; }\n</style>\n<label><input type=\"checkbox\" checked> Checkbox</label><br>\n<label><input type=\"radio\" checked> Radio</label><br>\n<input type=\"range\"><br>\n<progress value=\"60\" max=\"100\"></progress>"
    ],
    [
     "Show wrong input",
     "<style>\n  input { padding: 8px; border: 2px solid #ccc; border-radius: 6px; }\n  input:invalid { border-color: #c00; }\n  input:valid { border-color: forestgreen; }\n</style>\n<input type=\"email\" placeholder=\"Type an email\" required>"
    ]
   ],
   "x": [
    "Which property colors checkboxes and sliders?",
    "body { ___: purple; }",
    [
     "accent-color"
    ]
   ],
   "xs": [
    [
     "Let a textarea grow only vertically.",
     "textarea { resize: ___; }",
     [
      "vertical"
     ]
    ],
    [
     "Which pseudo-class styles a field with a wrong value?",
     "input:___ { border-color: red; }",
     [
      "invalid"
     ]
    ]
   ],
   "q": [
    "Why use font: inherit on inputs?",
    [
     "So inputs become invisible on phones",
     "So inputs send their data faster",
     "So inputs use the same font as the page"
    ],
    2
   ]
  },
  {
   "t": "Final Project: A Landing Page",
   "ch": "Effects and Animation",
   "b": "Time to use everything! Build a modern **landing page** for a course, an app or your school club.\n\n## It contains\n1. A **sticky navigation bar** with Flexbox\n2. A **hero section** with a gradient, a big title and a button\n3. A **features grid** with CSS Grid and `auto-fit`\n4. **Cards** with shadows that lift on hover (transitions)\n5. **CSS variables** for the colors\n6. **Media queries** for phones\n7. A small **animation**\n\n## Your tasks\n- Open it in Try it Yourself\n- Change the variables to your own colors\n- Add a fourth feature card\n- Change the animation\n- Make the hero title use `clamp()`\n\n> After this project, take the **CSS course test** to get your certificate!",
   "code": "<style>\n  :root { --forest: #1f5130; --dark: #173d24; --sand: #f3e9d2; --accent: #8f00ff; }\n  * { box-sizing: border-box; }\n  body { margin: 0; font-family: Arial, sans-serif; background: #fbf6ea; color: #1c2a20; }\n  nav { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 14px 6%; background: var(--dark); color: var(--sand); z-index: 10; }\n  nav a { color: var(--sand); margin-left: 18px; text-decoration: none; }\n  nav a:hover { color: #d4a6ff; }\n  .hero { text-align: center; padding: 70px 6%; background: linear-gradient(135deg, var(--forest), var(--dark)); color: var(--sand); }\n  .hero h1 { font-size: clamp(28px, 6vw, 56px); margin: 0 0 10px; animation: fadeUp .8s ease-out; }\n  .btn { display: inline-block; margin-top: 16px; padding: 14px 30px; border-radius: 30px; background: var(--accent); color: white; text-decoration: none; transition: .3s; }\n  .btn:hover { transform: scale(1.06); box-shadow: 0 8px 20px rgba(143,0,255,.4); }\n  .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 18px; padding: 40px 6%; }\n  .card { background: white; padding: 22px; border-radius: 14px; border-top: 5px solid var(--forest); box-shadow: 0 4px 14px rgba(0,0,0,.08); transition: .3s; }\n  .card:hover { transform: translateY(-6px); box-shadow: 0 14px 30px rgba(0,0,0,.15); }\n  footer { text-align: center; padding: 18px; background: var(--dark); color: var(--sand); }\n  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } }\n  @media (max-width: 600px) { nav { flex-direction: column; gap: 8px; } nav a { margin: 0 8px; } }\n</style>\n<nav><b>ECOCODE</b><div><a href=\"#\">Courses</a><a href=\"#\">About</a><a href=\"#\">Contact</a></div></nav>\n<section class=\"hero\">\n  <h1>Learn to code for free</h1>\n  <p>HTML, CSS, JavaScript, Python and more – in English, Russian and Tajik.</p>\n  <a class=\"btn\" href=\"#\">Start now</a>\n</section>\n<section class=\"features\">\n  <div class=\"card\"><h3>🌐 Try it yourself</h3><p>Run code in your browser.</p></div>\n  <div class=\"card\"><h3>✏️ Exercises</h3><p>Practice after every lesson.</p></div>\n  <div class=\"card\"><h3>🎓 Certificates</h3><p>Pass a test and get a certificate.</p></div>\n</section>\n<footer>© 2026 ECOCODE</footer>",
   "ex": [
    [
     "A pricing card to add",
     "<style>\n  .price { width: 220px; padding: 24px; border-radius: 16px; background: white; box-shadow: 0 6px 20px rgba(0,0,0,.12); text-align: center; font-family: Arial; }\n  .price b { display: block; font-size: 40px; color: #8f00ff; margin: 10px 0; }\n  .price a { display: block; padding: 10px; background: forestgreen; color: white; border-radius: 8px; text-decoration: none; }\n</style>\n<div class=\"price\"><h3>Club membership</h3><b>Free</b><p>All lessons and exercises</p><a href=\"#\">Join</a></div>"
    ],
    [
     "A simple animated banner",
     "<style>\n  .banner { overflow: hidden; white-space: nowrap; background: #8f00ff; color: white; padding: 10px 0; font-family: Arial; }\n  .banner span { display: inline-block; padding-left: 100%; animation: move 10s linear infinite; }\n  @keyframes move { to { transform: translateX(-100%); } }\n</style>\n<div class=\"banner\"><span>🎉 New CSS course with 48 lessons! Start learning today! 🎉</span></div>"
    ]
   ],
   "x": [
    "Which CSS feature stores the page colors?",
    ":root { --accent: purple; } is a CSS ___.",
    [
     "variable",
     "variables"
    ]
   ],
   "xs": [
    [
     "Make cards fit automatically in a grid.",
     "grid-template-columns: repeat(___, minmax(200px, 1fr));",
     [
      "auto-fit",
      "auto-fill"
     ]
    ],
    [
     "Which property makes the navigation stay on top when scrolling?",
     "nav { position: ___; top: 0; }",
     [
      "sticky"
     ]
    ]
   ],
   "q": [
    "What should you do after finishing the final project?",
    [
     "Take the CSS course test and get a certificate",
     "Delete all your CSS files from the computer",
     "Never write CSS again in your life"
    ],
    0
   ]
  }
 ]
});
