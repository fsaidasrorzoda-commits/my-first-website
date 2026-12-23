ECO.course("javascript", {
 "name": "JavaScript",
 "icon": "⚡",
 "run": "web",
 "full": true,
 "desc": [
  "Make web pages interactive – from variables and loops to the DOM, events, storage and fetching data.",
  "Делайте веб-страницы интерактивными.",
  "Саҳифаҳои вебро интерактивӣ кунед."
 ],
 "lessons": [
  {
   "t": "JavaScript Introduction",
   "ch": "JavaScript Basics",
   "b": "**JavaScript** is the programming language of the web. Every modern website uses it.\n\n- **HTML** builds the structure of a page\n- **CSS** decides how it looks\n- **JavaScript** gives it **behavior**: it reacts to clicks, changes text, checks forms, makes games and talks to servers\n\n## What can JavaScript do?\n- Change the text and the style of any element\n- React when the user clicks, types or moves the mouse\n- Do calculations and make decisions\n- Save data in the browser\n- Load new data without reloading the page\n\n## Where does it run?\nJavaScript runs **inside the browser**. You do not need to install anything – every browser (Chrome, Firefox, Edge, Safari) understands it. With **Node.js** it can also run on servers.\n\n> JavaScript and Java are **two different languages**. The names are similar only because of marketing in 1995.\n\nPress **Try it Yourself**, click the button in the result and see JavaScript at work.",
   "code": "<h2 id=\"demo\">Hello!</h2>\n<button onclick=\"changeText()\">Click me</button>\n\n<script>\n  function changeText() {\n    document.getElementById(\"demo\").textContent = \"JavaScript changed this text!\";\n  }\n</script>",
   "ex": [
    [
     "Change a style",
     "<p id=\"box\">Watch my color.</p>\n<button onclick=\"document.getElementById('box').style.color = 'purple'\">Make it purple</button>"
    ],
    [
     "Do a calculation",
     "<p id=\"result\"></p>\n<script>\n  let price = 25;\n  let count = 4;\n  document.getElementById(\"result\").textContent = \"Total: \" + price * count + \" somoni\";\n</script>"
    ]
   ],
   "x": [
    "Which language gives a web page behavior?",
    "___ makes pages interactive.",
    [
     "JavaScript",
     "JS"
    ]
   ],
   "xs": [
    [
     "Complete the method that finds an element by its id.",
     "document.___(\"demo\")",
     [
      "getElementById"
     ]
    ]
   ],
   "q": [
    "What does JavaScript add to a web page?",
    [
     "The structure of the page",
     "Behavior and interaction",
     "Only colors and fonts"
    ],
    1
   ]
  },
  {
   "t": "Where to Put JavaScript",
   "ch": "JavaScript Basics",
   "b": "JavaScript code lives inside a `<script>` element.\n\n## In the body\nThe most common place is at the **end of the body**. Then all HTML elements already exist when the script runs:\n\n```html\n<body>\n  <h1 id=\"title\">Hi</h1>\n  <script>\n    document.getElementById(\"title\").textContent = \"Hello!\";\n  </script>\n</body>\n```\n\n## In the head\nYou can put scripts in `<head>` too, but then the elements below do not exist yet. Use the `defer` attribute to make the browser wait until the page is ready:\n\n```html\n<script src=\"app.js\" defer></script>\n```\n\n## In an external file\nFor bigger projects put the code in a separate file, for example `app.js`, and link it:\n\n```html\n<script src=\"app.js\"></script>\n```\n\nExternal files:\n- keep HTML and JavaScript separate\n- are easier to read and to reuse on many pages\n- are cached by the browser, so pages load faster\n\n> A `<script>` with a `src` attribute must not contain code inside it – the code inside is ignored.",
   "code": "<h1 id=\"title\">Old title</h1>\n<p>The script below runs after the heading exists.</p>\n\n<script>\n  document.getElementById(\"title\").textContent = \"New title from JavaScript\";\n</script>",
   "ex": [
    [
     "Two scripts on one page",
     "<p id=\"a\"></p>\n<p id=\"b\"></p>\n<script>\n  document.getElementById(\"a\").textContent = \"First script\";\n</script>\n<script>\n  document.getElementById(\"b\").textContent = \"Second script\";\n</script>"
    ]
   ],
   "x": [
    "Which element holds JavaScript code?",
    "<___> ... </script>",
    [
     "script"
    ]
   ],
   "xs": [
    [
     "Which attribute links an external JavaScript file?",
     "<script ___=\"app.js\"></script>",
     [
      "src"
     ]
    ],
    [
     "Which attribute makes a script in the head wait until the page is ready?",
     "<script src=\"app.js\" ___></script>",
     [
      "defer"
     ]
    ]
   ],
   "q": [
    "Why do we often put scripts at the end of the body?",
    [
     "Scripts at the end of the page run much faster",
     "The browser ignores scripts that are in the head",
     "The HTML elements already exist when the script runs"
    ],
    2
   ]
  },
  {
   "t": "JavaScript Output",
   "ch": "JavaScript Basics",
   "b": "JavaScript can show results in several ways.\n\n## console.log()\nWrites to the **console**. Programmers use it all the time to test code. In ECOCODE you see it under the result in the **Console** box.\n\n```js\nconsole.log(\"Hello\");\nconsole.log(2 + 3);\n```\n\n## textContent and innerHTML\nPut text **into an element** of the page:\n\n```js\ndocument.getElementById(\"demo\").textContent = \"Hello!\";\ndocument.getElementById(\"demo\").innerHTML = \"<b>Bold</b> hello!\";\n```\n\n- `textContent` – plain text (safe, recommended)\n- `innerHTML` – also understands HTML tags\n\n## alert()\nShows a small window with a message. It stops the page until the user clicks OK, so use it rarely.\n\n```js\nalert(\"Welcome!\");\n```\n\n> `document.write()` is an old way to write into the page. Do not use it: if it runs after the page has loaded, it deletes the whole page.",
   "code": "<p id=\"demo\"></p>\n\n<script>\n  console.log(\"This goes to the console\");\n  console.log(10 * 5);\n  document.getElementById(\"demo\").textContent = \"This goes to the page\";\n</script>",
   "ex": [
    [
     "innerHTML understands tags",
     "<p id=\"demo\"></p>\n<script>\n  document.getElementById(\"demo\").innerHTML = \"I am <b>bold</b> and <i>italic</i>\";\n</script>"
    ],
    [
     "Many values in one console.log",
     "<p>Open the Console box below.</p>\n<script>\n  let name = \"Aziz\";\n  let age = 13;\n  console.log(\"Name:\", name, \"Age:\", age);\n</script>"
    ]
   ],
   "x": [
    "Write to the console.",
    "console.___(\"Hello\");",
    [
     "log"
    ]
   ],
   "xs": [
    [
     "Which property puts plain text into an element?",
     "document.getElementById(\"demo\").___ = \"Hi\";",
     [
      "textContent",
      "innerText",
      "innerHTML"
     ]
    ]
   ],
   "q": [
    "Which output method is used most for testing code?",
    [
     "console.log()",
     "alert()",
     "document.write()"
    ],
    0
   ]
  },
  {
   "t": "Statements and Syntax",
   "ch": "JavaScript Basics",
   "b": "A JavaScript program is a list of **statements**. The browser runs them one by one, from top to bottom.\n\n```js\nlet a = 5;          // statement 1\nlet b = 6;          // statement 2\nlet c = a + b;      // statement 3\nconsole.log(c);     // statement 4\n```\n\n## Semicolons\nA semicolon `;` ends a statement. JavaScript can often add it automatically, but writing it yourself is a good habit.\n\n## Code blocks\nStatements can be grouped in a block with curly brackets `{ }`. You will see blocks in functions, `if` and loops.\n\n## JavaScript is case sensitive\n`myName`, `MyName` and `myname` are **three different** names. `console.log` works, but `Console.Log` does not.\n\n## Identifiers (names)\nNames of variables and functions:\n- can contain letters, digits, `_` and `$`\n- must not start with a digit\n- cannot be reserved words like `let`, `if` or `function`\n\nMost JavaScript programmers use **camelCase**: `firstName`, `totalPrice`, `isReady`.\n\n## White space\nExtra spaces and empty lines are ignored. Use them to make code easy to read.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let firstName = \"Madina\";\n  let lastName = \"Karimova\";\n  let fullName = firstName + \" \" + lastName;\n  document.getElementById(\"demo\").textContent = fullName;\n</script>",
   "ex": [
    [
     "Case sensitivity",
     "<p id=\"demo\"></p>\n<script>\n  let score = 10;\n  let Score = 99;\n  document.getElementById(\"demo\").textContent = \"score = \" + score + \", Score = \" + Score;\n</script>"
    ]
   ],
   "x": [
    "Which character usually ends a statement?",
    "let x = 5___",
    [
     ";"
    ]
   ],
   "xs": [
    [
     "Write the name \"total price\" in camelCase.",
     "let ___ = 100;",
     [
      "totalPrice"
     ]
    ]
   ],
   "q": [
    "Which of these is a valid variable name?",
    [
     "2userName",
     "user_name2",
     "user-name"
    ],
    1
   ]
  },
  {
   "t": "JavaScript Comments",
   "ch": "JavaScript Basics",
   "b": "Comments are notes for people. JavaScript ignores them.\n\n## Single-line comments\nStart with `//`. Everything after them on that line is ignored:\n\n```js\n// Show the greeting\nconsole.log(\"Hi\"); // this also works at the end of a line\n```\n\n## Multi-line comments\nStart with `/*` and end with `*/`:\n\n```js\n/*\n  This program calculates\n  the price of all books.\n*/\n```\n\n## Why comment?\n- Explain **why** you did something\n- Leave notes for your classmates or for yourself in the future\n- Temporarily **switch off** a line while testing:\n\n```js\n// console.log(\"not now\");\n```\n\n> Good code explains itself with clear names. Use comments for the things that names cannot explain.",
   "code": "<p id=\"demo\"></p>\n<script>\n  // Change the paragraph text\n  document.getElementById(\"demo\").textContent = \"Comments are not shown\";\n\n  /*\n    This line is switched off:\n    document.getElementById(\"demo\").textContent = \"You will not see this\";\n  */\n</script>",
   "ex": [
    [
     "Switching code off",
     "<p id=\"demo\"></p>\n<script>\n  let message = \"First\";\n  // message = \"Second\";\n  document.getElementById(\"demo\").textContent = message;\n</script>"
    ]
   ],
   "x": [
    "Start a single-line comment.",
    "___ This is a comment",
    [
     "//"
    ]
   ],
   "xs": [
    [
     "End a multi-line comment.",
     "/* Comment over\n   two lines ___",
     [
      "*/"
     ]
    ]
   ],
   "q": [
    "What happens to comments when the code runs?",
    [
     "They are shown in an alert",
     "They are written to the console",
     "They are ignored"
    ],
    2
   ]
  },
  {
   "t": "JavaScript Variables",
   "ch": "JavaScript Basics",
   "b": "A **variable** is a box with a name that stores a value.\n\n```js\nlet city = \"Dushanbe\";\nlet students = 28;\n```\n\n- `let` creates (declares) the variable\n- `city` is its name\n- `=` puts a value into it – this is called **assignment**\n\n## Three keywords\n| Keyword | Can change? | Use it |\n|---|---|---|\n| `const` | No | for values that stay the same (most of the time) |\n| `let` | Yes | for values that will change |\n| `var` | Yes | old way – avoid it in new code |\n\n## Changing a value\n```js\nlet points = 0;\npoints = 10;      // new value\npoints = points + 5;\nconsole.log(points); // 15\n```\n\n## Declaring without a value\n```js\nlet answer;\nconsole.log(answer); // undefined\n```\n\n> Rule of thumb: start with `const`. Change it to `let` only if the value really needs to change.",
   "code": "<p id=\"demo\"></p>\n<script>\n  const school = \"Lyceum Adolat\";\n  let pupils = 25;\n  pupils = pupils + 3;\n  document.getElementById(\"demo\").textContent = school + \" has \" + pupils + \" pupils in this class\";\n</script>",
   "ex": [
    [
     "Swap two values",
     "<p id=\"demo\"></p>\n<script>\n  let a = \"apple\";\n  let b = \"banana\";\n  let temp = a;\n  a = b;\n  b = temp;\n  document.getElementById(\"demo\").textContent = \"a = \" + a + \", b = \" + b;\n</script>"
    ],
    [
     "Many variables in one statement",
     "<p id=\"demo\"></p>\n<script>\n  let x = 2, y = 3, z = x * y;\n  document.getElementById(\"demo\").textContent = z;\n</script>"
    ]
   ],
   "x": [
    "Declare a variable that can change.",
    "___ age = 12;",
    [
     "let"
    ]
   ],
   "xs": [
    [
     "Declare a variable that never changes.",
     "___ PI = 3.14;",
     [
      "const"
     ]
    ],
    [
     "What value does a declared variable have before you assign one?",
     "let a; // a is ___",
     [
      "undefined"
     ]
    ]
   ],
   "q": [
    "Which keyword should you avoid in new code?",
    [
     "var",
     "let",
     "const"
    ],
    0
   ]
  },
  {
   "t": "let and const",
   "ch": "JavaScript Basics",
   "b": "`let` and `const` are the modern ways to create variables. They have two important rules.\n\n## 1. Block scope\nA variable made with `let` or `const` lives only inside the `{ }` block where it was created:\n\n```js\n{\n  let inside = \"hello\";\n}\nconsole.log(inside); // Error: inside is not defined\n```\n\n## 2. No double declaration\nYou cannot declare the same name twice in one block:\n\n```js\nlet x = 1;\nlet x = 2; // SyntaxError\n```\n\n## const cannot be re-assigned\n```js\nconst year = 2026;\nyear = 2027; // TypeError\n```\n\n## But const objects can change inside\n`const` protects the **box**, not the **contents**. You can change items of an array or properties of an object:\n\n```js\nconst colors = [\"red\", \"green\"];\ncolors.push(\"blue\");     // allowed\ncolors = [];             // NOT allowed\n```\n\n## A const must get a value at once\n```js\nconst name;  // SyntaxError: missing initializer\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  const fruits = [\"apple\", \"pear\"];\n  fruits.push(\"grape\");        // changing the contents is fine\n  let total = fruits.length;\n  {\n    let total = 100;           // a different variable inside the block\n  }\n  document.getElementById(\"demo\").textContent = fruits + \" (\" + total + \" fruits)\";\n</script>",
   "ex": [
    [
     "Re-assigning const gives an error",
     "<p id=\"demo\"></p>\n<script>\n  const year = 2026;\n  try {\n    year = 2027;\n  } catch (error) {\n    document.getElementById(\"demo\").textContent = \"Error: \" + error.message;\n  }\n</script>"
    ]
   ],
   "x": [
    "Which keyword gives an error when you assign a new value?",
    "___ max = 10; max = 20; // TypeError",
    [
     "const"
    ]
   ],
   "xs": [
    [
     "Where does a let variable live?",
     "let and const have ___ scope.",
     [
      "block"
     ]
    ]
   ],
   "q": [
    "Is this allowed? const list = [1, 2]; list.push(3);",
    [
     "No, a const array can never change at all",
     "Yes, the contents of a const array can change",
     "Only if you write let in front of push"
    ],
    1
   ]
  },
  {
   "t": "Data Types",
   "ch": "JavaScript Basics",
   "b": "Every value in JavaScript has a **type**.\n\n| Type | Example |\n|---|---|\n| String (text) | `\"Hello\"`, `'Salom'` |\n| Number | `42`, `3.14`, `-7` |\n| Boolean | `true`, `false` |\n| Undefined | `undefined` – no value yet |\n| Null | `null` – \"empty on purpose\" |\n| BigInt | `12345678901234567890n` |\n| Symbol | `Symbol(\"id\")` – a unique value |\n| Object | `{ name: \"Ali\" }`, arrays `[1, 2, 3]` |\n\nThe first seven are **primitive** types. Everything else is an **object**.\n\n## typeof\nThe `typeof` operator tells you the type:\n\n```js\ntypeof \"hi\"      // \"string\"\ntypeof 7         // \"number\"\ntypeof true      // \"boolean\"\ntypeof undefined // \"undefined\"\ntypeof [1, 2]    // \"object\"\ntypeof null      // \"object\"  (a famous old bug!)\n```\n\n## Dynamic types\nA variable can hold any type, and the type can change:\n\n```js\nlet x = 5;      // number\nx = \"five\";     // now a string\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  let values = [\"Dushanbe\", 2026, true, undefined, null, [1, 2], { a: 1 }];\n  let lines = [];\n  for (const v of values) {\n    lines.push(String(v) + \" → \" + typeof v);\n  }\n  document.getElementById(\"demo\").innerHTML = lines.join(\"<br>\");\n</script>",
   "ex": [
    [
     "The type can change",
     "<p id=\"demo\"></p>\n<script>\n  let x = 5;\n  let first = typeof x;\n  x = \"five\";\n  document.getElementById(\"demo\").textContent = first + \" then \" + typeof x;\n</script>"
    ]
   ],
   "x": [
    "Which operator tells you the type of a value?",
    "___ \"hello\"   // \"string\"",
    [
     "typeof"
    ]
   ],
   "xs": [
    [
     "What type are true and false?",
     "typeof true  // \"___\"",
     [
      "boolean"
     ]
    ],
    [
     "What does typeof 3.14 return?",
     "typeof 3.14  // \"___\"",
     [
      "number"
     ]
    ]
   ],
   "q": [
    "What does typeof null return?",
    [
     "\"null\"",
     "\"undefined\"",
     "\"object\""
    ],
    2
   ]
  },
  {
   "t": "Arithmetic and Assignment",
   "ch": "JavaScript Basics",
   "b": "## Arithmetic operators\n| Operator | Meaning | Example | Result |\n|---|---|---|---|\n| `+` | add | `7 + 2` | 9 |\n| `-` | subtract | `7 - 2` | 5 |\n| `*` | multiply | `7 * 2` | 14 |\n| `/` | divide | `7 / 2` | 3.5 |\n| `%` | remainder | `7 % 2` | 1 |\n| `**` | power | `7 ** 2` | 49 |\n\n## Order of operations\nLike in math: `**` first, then `*` `/` `%`, then `+` `-`. Use brackets to change the order:\n\n```js\n2 + 3 * 4     // 14\n(2 + 3) * 4   // 20\n```\n\n## Increment and decrement\n```js\nlet n = 5;\nn++;   // n is 6\nn--;   // n is 5 again\n```\n\n## Assignment operators\n| Short | Same as |\n|---|---|\n| `x += 5` | `x = x + 5` |\n| `x -= 5` | `x = x - 5` |\n| `x *= 5` | `x = x * 5` |\n| `x /= 5` | `x = x / 5` |\n| `x %= 5` | `x = x % 5` |\n\n> The remainder `%` is very useful: `n % 2 === 0` means `n` is **even**.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let apples = 17;\n  let friends = 5;\n  let each = Math.floor(apples / friends);\n  let left = apples % friends;\n  document.getElementById(\"demo\").textContent =\n    \"Each friend gets \" + each + \" apples, \" + left + \" are left.\";\n</script>",
   "ex": [
    [
     "Assignment operators",
     "<p id=\"demo\"></p>\n<script>\n  let score = 10;\n  score += 5;   // 15\n  score *= 2;   // 30\n  score -= 4;   // 26\n  score++;      // 27\n  document.getElementById(\"demo\").textContent = score;\n</script>"
    ],
    [
     "Brackets change the result",
     "<p id=\"demo\"></p>\n<script>\n  document.getElementById(\"demo\").textContent = (2 + 3 * 4) + \" and \" + ((2 + 3) * 4);\n</script>"
    ]
   ],
   "x": [
    "Which operator gives the remainder of a division?",
    "10 ___ 3   // 1",
    [
     "%"
    ]
   ],
   "xs": [
    [
     "Add 1 to the variable count.",
     "count___;",
     [
      "++"
     ]
    ],
    [
     "Write the short form of x = x * 2.",
     "x ___ 2;",
     [
      "*="
     ]
    ]
   ],
   "q": [
    "What is the result of 2 + 3 * 2?",
    [
     "8",
     "10",
     "7"
    ],
    0
   ]
  },
  {
   "t": "JavaScript Strings",
   "ch": "Strings and Numbers",
   "b": "A **string** is text. Write it in quotes:\n\n```js\nlet a = \"double quotes\";\nlet b = 'single quotes';\nlet c = `backticks`;   // template literal – see a later lesson\n```\n\n## Quotes inside quotes\nUse the other kind of quote, or **escape** it with a backslash:\n\n```js\nlet s1 = \"It's fine\";\nlet s2 = 'He said \"Salom\"';\nlet s3 = 'It\\'s also fine';\n```\n\n## Escape characters\n| Code | Result |\n|---|---|\n| `\\'` | single quote |\n| `\\\"` | double quote |\n| `\\\\` | backslash |\n| `\\n` | new line |\n| `\\t` | tab |\n\n## Length\n```js\nlet word = \"JavaScript\";\nword.length   // 10\n```\n\n## Joining strings (concatenation)\n```js\nlet first = \"Ali\";\nlet full = first + \" \" + \"Rahimov\";   // \"Ali Rahimov\"\nfull += \"!\";                          // \"Ali Rahimov!\"\n```\n\n## Characters by position\nPositions start at **0**:\n\n```js\nlet w = \"Hello\";\nw[0]          // \"H\"\nw[w.length - 1]  // \"o\"\nw.at(-1)      // \"o\" – counts from the end\n```\n\n> Strings cannot be changed in place. `w[0] = \"J\"` does nothing – string methods always return a **new** string.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let first = \"Firdavs\";\n  let city = \"Dushanbe\";\n  let text = first + \" lives in \" + city + \".\";\n  document.getElementById(\"demo\").textContent = text + \" (\" + text.length + \" characters)\";\n</script>",
   "ex": [
    [
     "First and last letter",
     "<p id=\"demo\"></p>\n<script>\n  let word = \"Tajikistan\";\n  document.getElementById(\"demo\").textContent = \"First: \" + word[0] + \", last: \" + word.at(-1);\n</script>"
    ],
    [
     "A new line in the console",
     "<p>Look at the Console box.</p>\n<script>\n  console.log(\"Line one\\nLine two\\n\\tIndented line\");\n</script>"
    ]
   ],
   "x": [
    "Get the number of characters in a string.",
    "let n = name.___;",
    [
     "length"
    ]
   ],
   "xs": [
    [
     "Get the first character of the string word.",
     "word[___]",
     [
      "0"
     ]
    ],
    [
     "Which escape code makes a new line?",
     "\"One___Two\"",
     [
      "\\n"
     ]
    ]
   ],
   "q": [
    "What is \"5\" + \"5\"?",
    [
     "10",
     "\"55\"",
     "\"10\""
    ],
    1
   ]
  },
  {
   "t": "String Methods",
   "ch": "Strings and Numbers",
   "b": "Strings have many built-in **methods**. A method is called with a dot: `text.method()`.\n\n## Changing case\n```js\n\"Hello\".toUpperCase()   // \"HELLO\"\n\"Hello\".toLowerCase()   // \"hello\"\n```\n\n## Cutting parts out\n```js\nlet s = \"JavaScript\";\ns.slice(0, 4)     // \"Java\"  (from 0 up to, but not including, 4)\ns.slice(4)        // \"Script\"\ns.slice(-3)       // \"ipt\"   (last 3)\n```\n\n## Searching\n```js\ns.indexOf(\"S\")        // 4   (-1 if not found)\ns.includes(\"Script\")  // true\ns.startsWith(\"Java\")  // true\ns.endsWith(\"x\")       // false\n```\n\n## Replacing\n```js\n\"I like cats\".replace(\"cats\", \"dogs\")      // \"I like dogs\"\n\"a-b-c\".replaceAll(\"-\", \"+\")               // \"a+b+c\"\n```\n\n## Cleaning and splitting\n```js\n\"   hi   \".trim()          // \"hi\"\n\"red,green,blue\".split(\",\") // [\"red\", \"green\", \"blue\"]\n\"7\".padStart(3, \"0\")        // \"007\"\n\"ha\".repeat(3)              // \"hahaha\"\n```\n\n> None of these methods change the original string. They return a **new** one, so store the result: `name = name.trim();`",
   "code": "<p id=\"demo\"></p>\n<script>\n  let input = \"   firdavs saidov   \";\n  let clean = input.trim();\n  let nice = clean[0].toUpperCase() + clean.slice(1);\n  document.getElementById(\"demo\").textContent = '\"' + nice + '\"';\n</script>",
   "ex": [
    [
     "Search in a text",
     "<p id=\"demo\"></p>\n<script>\n  let sentence = \"Learning JavaScript is fun\";\n  document.getElementById(\"demo\").textContent =\n    \"Has 'Java': \" + sentence.includes(\"Java\") + \", position: \" + sentence.indexOf(\"Java\");\n</script>"
    ],
    [
     "Split and count words",
     "<p id=\"demo\"></p>\n<script>\n  let text = \"one two three four five\";\n  let words = text.split(\" \");\n  document.getElementById(\"demo\").textContent = words.length + \" words, the third is \" + words[2];\n</script>"
    ]
   ],
   "x": [
    "Make a string all capital letters.",
    "\"salom\".___()",
    [
     "toUpperCase"
    ]
   ],
   "xs": [
    [
     "Remove the spaces at both ends.",
     "\"  hi  \".___()",
     [
      "trim"
     ]
    ],
    [
     "Check if a string contains another string.",
     "email.___(\"@\")",
     [
      "includes"
     ]
    ],
    [
     "Cut \"Java\" out of \"JavaScript\".",
     "\"JavaScript\".slice(0, ___)",
     [
      "4"
     ]
    ]
   ],
   "q": [
    "What does \"a,b,c\".split(\",\") return?",
    [
     "The string \"a b c\" with spaces",
     "The number of commas, which is 2",
     "An array: [\"a\", \"b\", \"c\"]"
    ],
    2
   ]
  },
  {
   "t": "Template Literals",
   "ch": "Strings and Numbers",
   "b": "**Template literals** are strings written with **backticks** `` ` ``. They make building text much easier.\n\n## Inserting values with ${ }\n```js\nlet name = \"Zarina\";\nlet age = 14;\nlet text = `My name is ${name} and I am ${age} years old.`;\n```\n\nCompare with the old way:\n\n```js\nlet old = \"My name is \" + name + \" and I am \" + age + \" years old.\";\n```\n\n## Any expression works\n```js\nlet price = 12;\nlet count = 3;\n`Total: ${price * count} somoni`      // \"Total: 36 somoni\"\n`Grade: ${score >= 5 ? \"pass\" : \"fail\"}`\n```\n\n## Many lines\nTemplate literals can go over several lines without `\\n`:\n\n```js\nlet html = `\n  <h2>${name}</h2>\n  <p>Age: ${age}</p>\n`;\n```\n\n> This is perfect for building HTML in JavaScript. You will use it a lot in the DOM chapter.",
   "code": "<div id=\"card\"></div>\n<script>\n  let name = \"Zarina\";\n  let age = 14;\n  let city = \"Khujand\";\n  document.getElementById(\"card\").innerHTML = `\n    <h2>${name}</h2>\n    <p>${name} is ${age} years old and lives in ${city}.</p>\n    <p>In 5 years she will be ${age + 5}.</p>\n  `;\n</script>",
   "ex": [
    [
     "A shopping total",
     "<p id=\"demo\"></p>\n<script>\n  let item = \"notebook\";\n  let price = 8;\n  let count = 5;\n  document.getElementById(\"demo\").textContent = `${count} × ${item} = ${price * count} somoni`;\n</script>"
    ]
   ],
   "x": [
    "Which character starts a template literal?",
    "let s = ___Hello ${name}`;",
    [
     "`"
    ]
   ],
   "xs": [
    [
     "Insert the variable name into a template literal.",
     "`Hi, ___name}!`",
     [
      "${"
     ]
    ]
   ],
   "q": [
    "What is `2 + 3 = ${2 + 3}`?",
    [
     "\"2 + 3 = 5\"",
     "\"2 + 3 = 2 + 3\"",
     "\"5 = 5\""
    ],
    0
   ]
  },
  {
   "t": "JavaScript Numbers",
   "ch": "Strings and Numbers",
   "b": "JavaScript has one main number type for whole numbers and decimals:\n\n```js\nlet a = 42;\nlet b = 3.14;\nlet c = -7;\nlet d = 2.5e6;   // 2500000\n```\n\n## Decimal surprises\nComputers store decimals in binary, so some results are not exact:\n\n```js\n0.1 + 0.2   // 0.30000000000000004\n```\n\nRound the result when you show it: `(0.1 + 0.2).toFixed(2)` → `\"0.30\"`.\n\n## Special values\n- `Infinity` – for example `1 / 0`\n- `NaN` – \"Not a Number\", the result of a bad calculation like `\"abc\" * 2`\n\nCheck for NaN with `Number.isNaN(x)`.\n\n## Useful number methods\n```js\nlet n = 3.14159;\nn.toFixed(2)          // \"3.14\"  (a string!)\nNumber(\"42\")          // 42\nparseInt(\"42px\")      // 42\nparseFloat(\"3.5kg\")   // 3.5\nNumber.isInteger(5)   // true\n```\n\n## Big numbers\n`Number.MAX_SAFE_INTEGER` is 9007199254740991. For bigger whole numbers use **BigInt**: `123n`.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let price = 19.999;\n  let tax = price * 0.15;\n  document.getElementById(\"demo\").textContent =\n    `Price ${price.toFixed(2)}, tax ${tax.toFixed(2)}, total ${(price + tax).toFixed(2)}`;\n</script>",
   "ex": [
    [
     "Reading numbers from text",
     "<p id=\"demo\"></p>\n<script>\n  let width = \"250px\";\n  let n = parseInt(width);\n  document.getElementById(\"demo\").textContent = `${n} + 50 = ${n + 50}`;\n</script>"
    ],
    [
     "NaN",
     "<p id=\"demo\"></p>\n<script>\n  let bad = \"hello\" * 3;\n  document.getElementById(\"demo\").textContent = `${bad} – is it NaN? ${Number.isNaN(bad)}`;\n</script>"
    ]
   ],
   "x": [
    "Show a number with exactly 2 decimals.",
    "price.___(2)",
    [
     "toFixed"
    ]
   ],
   "xs": [
    [
     "Read the whole number from \"42px\".",
     "___(\"42px\")   // 42",
     [
      "parseInt",
      "Number.parseInt"
     ]
    ],
    [
     "What is the result of a bad calculation like \"abc\" * 2?",
     "___",
     [
      "NaN"
     ]
    ]
   ],
   "q": [
    "What does (5).toFixed(2) return?",
    [
     "The number 5",
     "The string \"5.00\"",
     "The number 5.002"
    ],
    1
   ]
  },
  {
   "t": "The Math Object",
   "ch": "Strings and Numbers",
   "b": "`Math` is a built-in object full of useful math tools.\n\n## Rounding\n```js\nMath.round(4.6)   // 5  (nearest)\nMath.floor(4.6)   // 4  (down)\nMath.ceil(4.1)    // 5  (up)\nMath.trunc(-4.6)  // -4 (cut the decimals)\n```\n\n## Powers and roots\n```js\nMath.pow(2, 3)    // 8  (same as 2 ** 3)\nMath.sqrt(49)     // 7\nMath.cbrt(27)     // 3\n```\n\n## Biggest, smallest, absolute\n```js\nMath.max(3, 9, 2)   // 9\nMath.min(3, 9, 2)   // 2\nMath.abs(-15)       // 15\n```\n\n## Constants\n```js\nMath.PI   // 3.141592653589793\n```\n\n## Example: area of a circle\n```js\nlet r = 5;\nlet area = Math.PI * r ** 2;\nconsole.log(area.toFixed(1));   // 78.5\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  let marks = [7, 9, 6, 10, 8];\n  let best = Math.max(...marks);\n  let worst = Math.min(...marks);\n  let average = (7 + 9 + 6 + 10 + 8) / marks.length;\n  document.getElementById(\"demo\").textContent =\n    `Best ${best}, worst ${worst}, average ${Math.round(average)}`;\n</script>",
   "ex": [
    [
     "Rounding in different ways",
     "<p id=\"demo\"></p>\n<script>\n  let x = 7.45;\n  document.getElementById(\"demo\").textContent =\n    `round ${Math.round(x)}, floor ${Math.floor(x)}, ceil ${Math.ceil(x)}`;\n</script>"
    ],
    [
     "Circle calculator",
     "<p id=\"demo\"></p>\n<script>\n  let r = 4;\n  document.getElementById(\"demo\").textContent =\n    `Radius ${r}: area ${(Math.PI * r ** 2).toFixed(2)}, length ${(2 * Math.PI * r).toFixed(2)}`;\n</script>"
    ]
   ],
   "x": [
    "Round a number to the nearest whole number.",
    "Math.___(4.6)   // 5",
    [
     "round"
    ]
   ],
   "xs": [
    [
     "Always round down.",
     "Math.___(4.9)   // 4",
     [
      "floor"
     ]
    ],
    [
     "Get the square root of 81.",
     "Math.___(81)   // 9",
     [
      "sqrt"
     ]
    ]
   ],
   "q": [
    "What does Math.ceil(2.1) return?",
    [
     "2",
     "2.1",
     "3"
    ],
    2
   ]
  },
  {
   "t": "Random Numbers",
   "ch": "Strings and Numbers",
   "b": "`Math.random()` gives a random decimal number from **0** (included) up to **1** (not included):\n\n```js\nMath.random()   // for example 0.7302...\n```\n\n## A random whole number\nMultiply and round down:\n\n```js\nMath.floor(Math.random() * 10)       // 0 to 9\nMath.floor(Math.random() * 10) + 1   // 1 to 10\n```\n\n## A helper function\n```js\nfunction randomInt(min, max) {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n}\nrandomInt(1, 6)   // a dice: 1, 2, 3, 4, 5 or 6\n```\n\n## A random item from a list\n```js\nlet colors = [\"red\", \"green\", \"blue\"];\nlet pick = colors[Math.floor(Math.random() * colors.length)];\n```\n\nRandom numbers are used in games, quizzes, lotteries and for shuffling cards.",
   "code": "<p id=\"demo\">Press the button to roll the dice.</p>\n<button onclick=\"roll()\">🎲 Roll</button>\n<script>\n  function roll() {\n    let dice = Math.floor(Math.random() * 6) + 1;\n    document.getElementById(\"demo\").textContent = \"You rolled \" + dice;\n  }\n</script>",
   "ex": [
    [
     "A random color",
     "<div id=\"box\" style=\"width:150px;height:80px;border:1px solid #333\"></div>\n<button onclick=\"paint()\">New color</button>\n<script>\n  function paint() {\n    let colors = [\"forestgreen\", \"beige\", \"purple\", \"orange\", \"teal\"];\n    let pick = colors[Math.floor(Math.random() * colors.length)];\n    document.getElementById(\"box\").style.background = pick;\n  }\n  paint();\n</script>"
    ]
   ],
   "x": [
    "Which method gives a random number from 0 to 1?",
    "Math.___()",
    [
     "random"
    ]
   ],
   "xs": [
    [
     "Complete a random whole number from 1 to 10.",
     "Math.floor(Math.random() * 10) ___ 1",
     [
      "+"
     ]
    ]
   ],
   "q": [
    "What can Math.floor(Math.random() * 3) return?",
    [
     "0, 1 or 2",
     "1, 2 or 3",
     "0, 1, 2 or 3"
    ],
    0
   ]
  },
  {
   "t": "Type Conversion",
   "ch": "Strings and Numbers",
   "b": "Sometimes you need to change a value from one type to another.\n\n## To a number\n```js\nNumber(\"42\")      // 42\nNumber(\"4.5\")     // 4.5\nNumber(\"\")        // 0\nNumber(\"abc\")     // NaN\nNumber(true)      // 1\n+\"42\"             // 42 (the short way)\n```\n\n## To a string\n```js\nString(42)        // \"42\"\n(42).toString()   // \"42\"\n42 + \"\"           // \"42\"\n```\n\n## To a boolean\n```js\nBoolean(1)        // true\nBoolean(0)        // false\nBoolean(\"\")       // false\nBoolean(\"hi\")     // true\n```\n\nValues that become `false` are called **falsy**: `0`, `\"\"`, `null`, `undefined`, `NaN`, `false`. Everything else is **truthy**.\n\n## Automatic conversion\nJavaScript sometimes converts by itself – and the results can surprise you:\n\n```js\n\"5\" + 2    // \"52\"  (+ with a string joins text)\n\"5\" - 2    // 3     (- always calculates)\n\"5\" * \"2\"  // 10\n```\n\n> Values from input fields are **always strings**. Convert them with `Number()` before you calculate!",
   "code": "<input id=\"a\" value=\"5\"> + <input id=\"b\" value=\"7\">\n<button onclick=\"add()\">=</button>\n<p id=\"demo\"></p>\n<script>\n  function add() {\n    let a = document.getElementById(\"a\").value;\n    let b = document.getElementById(\"b\").value;\n    document.getElementById(\"demo\").textContent =\n      `Without Number(): ${a + b}. With Number(): ${Number(a) + Number(b)}`;\n  }\n  add();\n</script>",
   "ex": [
    [
     "Surprising results",
     "<p id=\"demo\"></p>\n<script>\n  document.getElementById(\"demo\").innerHTML =\n    `\"5\" + 2 = ${\"5\" + 2}<br>\"5\" - 2 = ${\"5\" - 2}<br>\"5\" * \"2\" = ${\"5\" * \"2\"}`;\n</script>"
    ]
   ],
   "x": [
    "Convert the string \"42\" to a number.",
    "___(\"42\")",
    [
     "Number",
     "parseInt",
     "parseFloat"
    ]
   ],
   "xs": [
    [
     "Convert the number 7 to a string.",
     "___(7)",
     [
      "String"
     ]
    ],
    [
     "What is \"5\" + 2?",
     "\"___\"",
     [
      "52"
     ]
    ]
   ],
   "q": [
    "Which value is falsy?",
    [
     "\"0\" (a string with zero)",
     "\"\" (an empty string)",
     "[] (an empty array)"
    ],
    1
   ]
  },
  {
   "t": "Booleans and Comparisons",
   "ch": "Conditions and Loops",
   "b": "A **Boolean** has only two values: `true` or `false`. Comparisons give Booleans.\n\n| Operator | Meaning | Example | Result |\n|---|---|---|---|\n| `===` | equal (value **and** type) | `5 === 5` | true |\n| `!==` | not equal | `5 !== 3` | true |\n| `>` | greater than | `7 > 3` | true |\n| `<` | less than | `7 < 3` | false |\n| `>=` | greater or equal | `5 >= 5` | true |\n| `<=` | less or equal | `4 <= 3` | false |\n\n## === or ==?\n`==` converts types before comparing, which gives strange results:\n\n```js\n5 == \"5\"     // true  (!)\n0 == \"\"      // true  (!)\n5 === \"5\"    // false – different types\n```\n\n> Always use `===` and `!==`. They are strict and predictable.\n\n## Comparing strings\nStrings are compared letter by letter, by their character codes:\n\n```js\n\"apple\" < \"banana\"   // true\n\"Z\" < \"a\"            // true – capital letters come first\n```\n\n## Storing a result\n```js\nlet age = 15;\nlet canVote = age >= 18;   // false\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  let mark = 8;\n  document.getElementById(\"demo\").innerHTML = `\n    mark === 8: ${mark === 8}<br>\n    mark > 9: ${mark > 9}<br>\n    mark !== 10: ${mark !== 10}<br>\n    5 == \"5\": ${5 == \"5\"}, but 5 === \"5\": ${5 === \"5\"}\n  `;\n</script>",
   "ex": [
    [
     "Store a comparison",
     "<p id=\"demo\"></p>\n<script>\n  let age = 15;\n  let isTeen = age >= 13 && age <= 19;\n  document.getElementById(\"demo\").textContent = \"Teenager: \" + isTeen;\n</script>"
    ]
   ],
   "x": [
    "Which operator checks value and type?",
    "if (a ___ b)",
    [
     "==="
    ]
   ],
   "xs": [
    [
     "Which operator means \"not equal\" (strict)?",
     "if (a ___ b)",
     [
      "!=="
     ]
    ],
    [
     "What are the two Boolean values?",
     "true and ___",
     [
      "false"
     ]
    ]
   ],
   "q": [
    "What is 5 === \"5\"?",
    [
     "true",
     "undefined",
     "false"
    ],
    2
   ]
  },
  {
   "t": "if, else and else if",
   "ch": "Conditions and Loops",
   "b": "`if` runs code only when a condition is `true`.\n\n```js\nif (temperature > 30) {\n  console.log(\"It is hot!\");\n}\n```\n\n## else\nRuns when the condition is `false`:\n\n```js\nif (mark >= 5) {\n  console.log(\"Passed\");\n} else {\n  console.log(\"Try again\");\n}\n```\n\n## else if\nChecks more conditions, from top to bottom. Only the **first** true block runs:\n\n```js\nif (mark >= 9) {\n  grade = \"Excellent\";\n} else if (mark >= 7) {\n  grade = \"Good\";\n} else if (mark >= 5) {\n  grade = \"Satisfactory\";\n} else {\n  grade = \"Not passed\";\n}\n```\n\n## Truthy values in conditions\nThe condition is converted to a Boolean, so you can write:\n\n```js\nif (name) { ... }   // runs when name is not an empty string\n```\n\n> Put the most specific conditions first. If `mark >= 5` came first, a 10 would get \"Satisfactory\"!",
   "code": "<input id=\"mark\" type=\"number\" value=\"8\" min=\"1\" max=\"10\">\n<button onclick=\"check()\">Check</button>\n<p id=\"demo\"></p>\n<script>\n  function check() {\n    let mark = Number(document.getElementById(\"mark\").value);\n    let grade;\n    if (mark >= 9) {\n      grade = \"Excellent 🌟\";\n    } else if (mark >= 7) {\n      grade = \"Good 👍\";\n    } else if (mark >= 5) {\n      grade = \"Satisfactory\";\n    } else {\n      grade = \"Not passed – try again\";\n    }\n    document.getElementById(\"demo\").textContent = grade;\n  }\n  check();\n</script>",
   "ex": [
    [
     "Morning, afternoon or evening",
     "<p id=\"demo\"></p>\n<script>\n  let hour = new Date().getHours();\n  let greeting;\n  if (hour < 12) {\n    greeting = \"Good morning\";\n  } else if (hour < 18) {\n    greeting = \"Good afternoon\";\n  } else {\n    greeting = \"Good evening\";\n  }\n  document.getElementById(\"demo\").textContent = greeting + \"! It is \" + hour + \" o'clock.\";\n</script>"
    ]
   ],
   "x": [
    "Run code when the condition is false.",
    "if (ok) { ... } ___ { ... }",
    [
     "else"
    ]
   ],
   "xs": [
    [
     "Check another condition.",
     "if (a) { ... } ___ (b) { ... }",
     [
      "else if"
     ]
    ]
   ],
   "q": [
    "mark is 10. Which block runs? if (mark >= 5) {A} else if (mark >= 9) {B}",
    [
     "A, because it is the first true condition",
     "B, because it is the more exact condition",
     "Both A and B run one after the other"
    ],
    0
   ]
  },
  {
   "t": "Logical Operators",
   "ch": "Conditions and Loops",
   "b": "Logical operators combine conditions.\n\n- `&&` (**AND**) – true when **both** sides are true\n- `||` (**OR**) – true when **at least one** side is true\n- `!` (**NOT**) – turns true into false and false into true\n\n```js\nlet age = 15;\nlet hasTicket = true;\n\nage >= 12 && hasTicket    // true\nage < 6 || age > 65       // false\n!hasTicket                // false\n```\n\n## Short-circuit\nJavaScript stops as soon as the answer is clear:\n- `false && anything` → `false` (the right side is not checked)\n- `true || anything` → `true`\n\n## Default values\n`||` and `??` give a value when the left side is missing:\n\n```js\nlet name = input || \"Guest\";     // \"Guest\" if input is falsy (\"\" or 0 too)\nlet count = saved ?? 0;          // 0 only if saved is null or undefined\n```\n\n`??` is called the **nullish coalescing** operator. Use it when `0` or `\"\"` are good values that you want to keep.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let age = 15;\n  let hasTicket = true;\n  let isWeekend = false;\n  document.getElementById(\"demo\").innerHTML = `\n    Can enter: ${age >= 12 && hasTicket}<br>\n    Free day: ${isWeekend || age < 7}<br>\n    No ticket: ${!hasTicket}\n  `;\n</script>",
   "ex": [
    [
     "|| and ?? with zero",
     "<p id=\"demo\"></p>\n<script>\n  let saved = 0;\n  document.getElementById(\"demo\").textContent = `|| gives ${saved || 10}, ?? gives ${saved ?? 10}`;\n</script>"
    ]
   ],
   "x": [
    "Both conditions must be true.",
    "if (age > 12 ___ age < 18)",
    [
     "&&"
    ]
   ],
   "xs": [
    [
     "Use 0 only when saved is null or undefined.",
     "let count = saved ___ 0;",
     [
      "??"
     ]
    ],
    [
     "Reverse a Boolean.",
     "if (___isReady)",
     [
      "!"
     ]
    ]
   ],
   "q": [
    "What is true && false?",
    [
     "true",
     "false",
     "undefined"
    ],
    1
   ]
  },
  {
   "t": "The Ternary Operator",
   "ch": "Conditions and Loops",
   "b": "The **ternary operator** is a short `if...else` that gives a value:\n\n```js\ncondition ? valueIfTrue : valueIfFalse\n```\n\n## Example\n```js\nlet age = 20;\nlet status = age >= 18 ? \"adult\" : \"child\";\n```\n\nThe same with `if...else`:\n\n```js\nlet status;\nif (age >= 18) {\n  status = \"adult\";\n} else {\n  status = \"child\";\n}\n```\n\n## Inside a template literal\n```js\n`You have ${n} new ${n === 1 ? \"message\" : \"messages\"}`\n```\n\n## Chaining (use carefully)\n```js\nlet size = n > 100 ? \"big\" : n > 10 ? \"medium\" : \"small\";\n```\n\n> Use the ternary for short choices between two values. For longer logic, a normal `if...else` is easier to read.",
   "code": "<input id=\"n\" type=\"number\" value=\"1\" min=\"0\">\n<button onclick=\"show()\">Show</button>\n<p id=\"demo\"></p>\n<script>\n  function show() {\n    let n = Number(document.getElementById(\"n\").value);\n    document.getElementById(\"demo\").textContent = `You have ${n} new ${n === 1 ? \"message\" : \"messages\"}.`;\n  }\n  show();\n</script>",
   "ex": [
    [
     "Even or odd",
     "<p id=\"demo\"></p>\n<script>\n  let number = 17;\n  document.getElementById(\"demo\").textContent = number + \" is \" + (number % 2 === 0 ? \"even\" : \"odd\");\n</script>"
    ]
   ],
   "x": [
    "Complete the ternary operator.",
    "let text = ok ___ \"yes\" : \"no\";",
    [
     "?"
    ]
   ],
   "xs": [
    [
     "Which character separates the two values?",
     "let text = ok ? \"yes\" ___ \"no\";",
     [
      ":"
     ]
    ]
   ],
   "q": [
    "What is 5 > 3 ? \"A\" : \"B\"?",
    [
     "\"B\"",
     "true",
     "\"A\""
    ],
    2
   ]
  },
  {
   "t": "The switch Statement",
   "ch": "Conditions and Loops",
   "b": "`switch` compares one value with many possible cases. It is neat when you have many exact values to check.\n\n```js\nswitch (day) {\n  case 1:\n    name = \"Monday\";\n    break;\n  case 2:\n    name = \"Tuesday\";\n    break;\n  default:\n    name = \"Another day\";\n}\n```\n\n## How it works\n1. The value in `switch ( )` is compared with each `case` using `===`\n2. When a case matches, its code runs\n3. `break` jumps out of the switch\n4. `default` runs if no case matches\n\n## Forgetting break\nWithout `break`, the code \"falls through\" into the next case. Sometimes this is useful to group cases:\n\n```js\nswitch (month) {\n  case 12:\n  case 1:\n  case 2:\n    season = \"Winter\";\n    break;\n  case 6:\n  case 7:\n  case 8:\n    season = \"Summer\";\n    break;\n  default:\n    season = \"Spring or autumn\";\n}\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  let day = new Date().getDay();\n  let name;\n  switch (day) {\n    case 0: name = \"Sunday\"; break;\n    case 1: name = \"Monday\"; break;\n    case 2: name = \"Tuesday\"; break;\n    case 3: name = \"Wednesday\"; break;\n    case 4: name = \"Thursday\"; break;\n    case 5: name = \"Friday\"; break;\n    case 6: name = \"Saturday\"; break;\n  }\n  document.getElementById(\"demo\").textContent = \"Today is \" + name;\n</script>",
   "ex": [
    [
     "Grouped cases",
     "<p id=\"demo\"></p>\n<script>\n  let month = new Date().getMonth() + 1;\n  let season;\n  switch (month) {\n    case 12: case 1: case 2: season = \"Winter ❄️\"; break;\n    case 3: case 4: case 5: season = \"Spring 🌸\"; break;\n    case 6: case 7: case 8: season = \"Summer ☀️\"; break;\n    default: season = \"Autumn 🍂\";\n  }\n  document.getElementById(\"demo\").textContent = `Month ${month}: ${season}`;\n</script>"
    ]
   ],
   "x": [
    "Which keyword stops a case?",
    "case 1: name = \"Mon\"; ___;",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "Which keyword runs when no case matches?",
     "___: name = \"Unknown\";",
     [
      "default"
     ]
    ]
   ],
   "q": [
    "What happens if you forget break?",
    [
     "The code continues into the next case",
     "JavaScript shows a syntax error",
     "The whole switch runs again"
    ],
    0
   ]
  },
  {
   "t": "The for Loop",
   "ch": "Conditions and Loops",
   "b": "A **loop** repeats code. The `for` loop is used when you know how many times to repeat.\n\n```js\nfor (let i = 1; i <= 5; i++) {\n  console.log(\"Number \" + i);\n}\n```\n\n## The three parts\n```js\nfor (start; condition; step) { ... }\n```\n\n1. **start** – runs once: `let i = 1`\n2. **condition** – checked before every round: `i <= 5`\n3. **step** – runs after every round: `i++`\n\nWhen the condition becomes `false`, the loop stops.\n\n## Counting in other ways\n```js\nfor (let i = 10; i >= 0; i--) { ... }     // countdown\nfor (let i = 0; i <= 100; i += 10) { ... } // 0, 10, 20 ... 100\n```\n\n## Building a result\n```js\nlet sum = 0;\nfor (let i = 1; i <= 100; i++) {\n  sum += i;\n}\nconsole.log(sum); // 5050\n```\n\n> Be careful: if the condition never becomes false, you get an **endless loop** and the page freezes.",
   "code": "<ul id=\"list\"></ul>\n<script>\n  let html = \"\";\n  for (let i = 1; i <= 10; i++) {\n    html += `<li>7 × ${i} = ${7 * i}</li>`;\n  }\n  document.getElementById(\"list\").innerHTML = html;\n</script>",
   "ex": [
    [
     "Sum from 1 to 100",
     "<p id=\"demo\"></p>\n<script>\n  let sum = 0;\n  for (let i = 1; i <= 100; i++) {\n    sum += i;\n  }\n  document.getElementById(\"demo\").textContent = \"1 + 2 + ... + 100 = \" + sum;\n</script>"
    ],
    [
     "Countdown in the console",
     "<p>See the Console box.</p>\n<script>\n  for (let i = 5; i >= 1; i--) {\n    console.log(i);\n  }\n  console.log(\"Start! 🚀\");\n</script>"
    ]
   ],
   "x": [
    "Complete the loop that counts from 0 to 4.",
    "for (let i = 0; i < 5; ___) { }",
    [
     "i++",
     "i += 1",
     "i = i + 1",
     "++i"
    ]
   ],
   "xs": [
    [
     "Which keyword starts this loop?",
     "___ (let i = 0; i < 3; i++) { }",
     [
      "for"
     ]
    ]
   ],
   "q": [
    "How many times does for (let i = 0; i < 3; i++) run?",
    [
     "4 times",
     "3 times",
     "2 times"
    ],
    1
   ]
  },
  {
   "t": "while and do...while",
   "ch": "Conditions and Loops",
   "b": "The `while` loop repeats **as long as** a condition is true. Use it when you do not know the number of rounds in advance.\n\n```js\nlet money = 100;\nlet days = 0;\nwhile (money > 0) {\n  money -= 15;\n  days++;\n}\nconsole.log(days);   // 7\n```\n\n## do...while\nRuns the code **first**, then checks the condition. So it always runs at least once:\n\n```js\nlet n = 10;\ndo {\n  console.log(n);\n  n++;\n} while (n < 5);\n// prints 10 once\n```\n\n## for or while?\n- You know the count → `for`\n- You repeat **until** something happens → `while`\n\n> Inside a `while` loop, something must change the condition. Otherwise the loop never ends.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let savings = 0;\n  let weeks = 0;\n  while (savings < 500) {\n    savings += 60;\n    weeks++;\n  }\n  document.getElementById(\"demo\").textContent =\n    `Saving 60 somoni a week, you need ${weeks} weeks to get 500 (you will have ${savings}).`;\n</script>",
   "ex": [
    [
     "Guess until correct",
     "<p id=\"demo\"></p>\n<script>\n  let secret = 7;\n  let tries = 0;\n  let guess;\n  do {\n    guess = Math.floor(Math.random() * 10) + 1;\n    tries++;\n  } while (guess !== secret);\n  document.getElementById(\"demo\").textContent = `The computer found ${secret} after ${tries} tries.`;\n</script>"
    ]
   ],
   "x": [
    "Repeat as long as x is less than 10.",
    "___ (x < 10) { x++; }",
    [
     "while"
    ]
   ],
   "xs": [
    [
     "Which loop always runs at least once?",
     "___ { ... } while (ok);",
     [
      "do"
     ]
    ]
   ],
   "q": [
    "When is a while loop better than a for loop?",
    [
     "When you want to count from 1 to 10",
     "When the code must never run more than once",
     "When you do not know how many rounds you need"
    ],
    2
   ]
  },
  {
   "t": "break and continue",
   "ch": "Conditions and Loops",
   "b": "Two keywords control loops from the inside.\n\n## break – leave the loop\n```js\nfor (let i = 1; i <= 100; i++) {\n  if (i * i > 50) {\n    console.log(\"First square over 50: \" + i * i);\n    break;\n  }\n}\n```\n\n## continue – skip to the next round\n```js\nfor (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) continue;   // skip even numbers\n  console.log(i);              // 1, 3, 5, 7, 9\n}\n```\n\n## Loops inside loops\nYou can put one loop inside another – for example to build a table:\n\n```js\nfor (let row = 1; row <= 3; row++) {\n  for (let col = 1; col <= 3; col++) {\n    console.log(row, col);\n  }\n}\n```\n\n> `break` only leaves the **innermost** loop.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let names = [\"Ali\", \"Sino\", \"Bahrom\", \"Nigina\", \"Umed\"];\n  let found = \"nobody\";\n  for (let i = 0; i < names.length; i++) {\n    if (names[i].startsWith(\"N\")) {\n      found = names[i];\n      break;\n    }\n  }\n  document.getElementById(\"demo\").textContent = \"First name with N: \" + found;\n</script>",
   "ex": [
    [
     "Skip with continue",
     "<p id=\"demo\"></p>\n<script>\n  let odd = [];\n  for (let i = 1; i <= 15; i++) {\n    if (i % 2 === 0) continue;\n    odd.push(i);\n  }\n  document.getElementById(\"demo\").textContent = \"Odd numbers: \" + odd.join(\", \");\n</script>"
    ],
    [
     "A multiplication table with two loops",
     "<table id=\"t\" border=\"1\" cellpadding=\"6\"></table>\n<script>\n  let html = \"\";\n  for (let r = 1; r <= 5; r++) {\n    html += \"<tr>\";\n    for (let c = 1; c <= 5; c++) {\n      html += `<td>${r * c}</td>`;\n    }\n    html += \"</tr>\";\n  }\n  document.getElementById(\"t\").innerHTML = html;\n</script>"
    ]
   ],
   "x": [
    "Leave the loop immediately.",
    "if (found) ___;",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "Skip the rest of this round.",
     "if (i === 3) ___;",
     [
      "continue"
     ]
    ]
   ],
   "q": [
    "What does continue do?",
    [
     "It jumps to the next round of the loop",
     "It stops the loop completely",
     "It starts the loop again from zero"
    ],
    0
   ]
  },
  {
   "t": "JavaScript Functions",
   "ch": "Functions",
   "b": "A **function** is a named block of code that does one job. You write it once and use it many times.\n\n```js\nfunction greet() {\n  console.log(\"Salom!\");\n}\n\ngreet();   // Salom!\ngreet();   // Salom!\n```\n\n## Declaring and calling\n- `function` – the keyword\n- `greet` – the name (usually a verb: `showMenu`, `addTask`, `calculateTotal`)\n- `()` – brackets for parameters\n- `{ }` – the body with the code\n\nWriting the function does **not** run it. You run (call) it with its name and brackets: `greet()`.\n\n## Why use functions?\n- **Reuse** – no copy-paste of the same code\n- **Order** – a big program is split into small, clear parts\n- **Easy changes** – fix a bug in one place\n\n## Functions and events\nFunctions are often called when something happens, for example a click:\n\n```html\n<button onclick=\"greet()\">Say hi</button>\n```\n\n> Function declarations are \"hoisted\": you can call them even before the line where they are written.",
   "code": "<button onclick=\"showTime()\">What time is it?</button>\n<p id=\"demo\"></p>\n<script>\n  function showTime() {\n    let now = new Date();\n    document.getElementById(\"demo\").textContent = \"It is \" + now.toLocaleTimeString();\n  }\n</script>",
   "ex": [
    [
     "One function, many calls",
     "<p id=\"demo\"></p>\n<script>\n  let count = 0;\n  function addStar() {\n    count++;\n    document.getElementById(\"demo\").textContent = \"⭐\".repeat(count);\n  }\n  addStar();\n  addStar();\n  addStar();\n</script>"
    ]
   ],
   "x": [
    "Which keyword declares a function?",
    "___ greet() { }",
    [
     "function"
    ]
   ],
   "xs": [
    [
     "Call the function greet.",
     "___;",
     [
      "greet()"
     ]
    ]
   ],
   "q": [
    "When does the code inside a function run?",
    [
     "As soon as the function is written",
     "When the function is called",
     "Only when the page is closed"
    ],
    1
   ]
  },
  {
   "t": "Parameters and Return",
   "ch": "Functions",
   "b": "## Parameters\nParameters are the inputs of a function. You write them in the brackets:\n\n```js\nfunction greet(name) {\n  console.log(\"Salom, \" + name + \"!\");\n}\ngreet(\"Ali\");     // Salom, Ali!\ngreet(\"Sitora\");  // Salom, Sitora!\n```\n\nThe values you pass (`\"Ali\"`) are called **arguments**. A function can have many parameters:\n\n```js\nfunction area(width, height) {\n  console.log(width * height);\n}\narea(4, 5);   // 20\n```\n\n## return\n`return` sends a value **back** to the place where the function was called:\n\n```js\nfunction square(n) {\n  return n * n;\n}\nlet result = square(6);       // 36\nlet sum = square(2) + square(3); // 13\n```\n\n- After `return` the function stops immediately\n- A function without `return` gives `undefined`\n\n## Return early\n```js\nfunction divide(a, b) {\n  if (b === 0) {\n    return \"Cannot divide by zero\";\n  }\n  return a / b;\n}\n```\n\n> A good function gets everything it needs through parameters and gives its result with `return`. Then it is easy to test and reuse.",
   "code": "<p id=\"demo\"></p>\n<script>\n  function toCelsius(fahrenheit) {\n    return (5 / 9) * (fahrenheit - 32);\n  }\n  let temps = [32, 68, 98.6, 212];\n  let lines = temps.map(f => `${f}°F = ${toCelsius(f).toFixed(1)}°C`);\n  document.getElementById(\"demo\").innerHTML = lines.join(\"<br>\");\n</script>",
   "ex": [
    [
     "Two parameters",
     "<p id=\"demo\"></p>\n<script>\n  function rectangle(w, h) {\n    return `Area ${w * h}, perimeter ${2 * (w + h)}`;\n  }\n  document.getElementById(\"demo\").textContent = rectangle(6, 4);\n</script>"
    ],
    [
     "Return early",
     "<p id=\"demo\"></p>\n<script>\n  function divide(a, b) {\n    if (b === 0) return \"Cannot divide by zero\";\n    return a / b;\n  }\n  document.getElementById(\"demo\").textContent = divide(10, 4) + \" | \" + divide(5, 0);\n</script>"
    ]
   ],
   "x": [
    "Send a value back from a function.",
    "function double(n) { ___ n * 2; }",
    [
     "return"
    ]
   ],
   "xs": [
    [
     "What does a function without return give?",
     "___",
     [
      "undefined"
     ]
    ],
    [
     "What is the result of add(2, 3)? function add(a, b) { return a + b; }",
     "___",
     [
      "5"
     ]
    ]
   ],
   "q": [
    "In greet(\"Ali\"), what is \"Ali\"?",
    [
     "A parameter name",
     "The return value",
     "An argument"
    ],
    2
   ]
  },
  {
   "t": "Arrow Functions",
   "ch": "Functions",
   "b": "**Arrow functions** are a shorter way to write functions:\n\n```js\n// normal function\nfunction square(n) {\n  return n * n;\n}\n\n// arrow function\nconst square = (n) => {\n  return n * n;\n};\n\n// even shorter\nconst square = n => n * n;\n```\n\n## The short rules\n- One parameter → brackets are optional: `n => n * 2`\n- No parameters → empty brackets: `() => \"hi\"`\n- Many parameters → brackets needed: `(a, b) => a + b`\n- One expression → no `{ }` and no `return` needed – the value is returned automatically\n- More lines → use `{ }` and write `return`\n\n## Where you will see them\nArrow functions are everywhere in modern code, especially as small helper functions:\n\n```js\nlet numbers = [1, 2, 3];\nlet doubled = numbers.map(n => n * 2);   // [2, 4, 6]\n\nbutton.addEventListener(\"click\", () => {\n  console.log(\"Clicked!\");\n});\n```\n\n> Arrow functions do not have their own `this`. That is why we use normal functions for object methods (see the Objects lessons).",
   "code": "<p id=\"demo\"></p>\n<script>\n  const add = (a, b) => a + b;\n  const isEven = n => n % 2 === 0;\n  const hello = () => \"Salom!\";\n  document.getElementById(\"demo\").innerHTML = `\n    add(4, 5) = ${add(4, 5)}<br>\n    isEven(7) = ${isEven(7)}<br>\n    hello() = ${hello()}\n  `;\n</script>",
   "ex": [
    [
     "Arrow function with a body",
     "<p id=\"demo\"></p>\n<script>\n  const bmiText = (kg, m) => {\n    const bmi = kg / (m * m);\n    return `BMI is ${bmi.toFixed(1)}`;\n  };\n  document.getElementById(\"demo\").textContent = bmiText(50, 1.6);\n</script>"
    ]
   ],
   "x": [
    "Which symbol makes an arrow function?",
    "const double = n ___ n * 2;",
    [
     "=>"
    ]
   ],
   "xs": [
    [
     "Write the brackets for an arrow function without parameters.",
     "const hi = ___ => \"hi\";",
     [
      "()"
     ]
    ]
   ],
   "q": [
    "What does const f = x => x + 1; f(5) return?",
    [
     "6",
     "5",
     "undefined"
    ],
    0
   ]
  },
  {
   "t": "Scope",
   "ch": "Functions",
   "b": "**Scope** decides where a variable can be used.\n\n## Global scope\nA variable created outside every function and block is **global** – it can be used everywhere:\n\n```js\nlet appName = \"ECOCODE\";\nfunction show() {\n  console.log(appName);   // works\n}\n```\n\n## Function (local) scope\nA variable created inside a function exists only there:\n\n```js\nfunction test() {\n  let secret = 42;\n}\nconsole.log(secret);   // ReferenceError\n```\n\n## Block scope\n`let` and `const` inside `{ }` (for example in `if` or `for`) exist only in that block.\n\n## Same name, different variables\nA local variable can have the same name as a global one. Inside the function, the local one wins:\n\n```js\nlet x = \"global\";\nfunction demo() {\n  let x = \"local\";\n  console.log(x);   // \"local\"\n}\ndemo();\nconsole.log(x);     // \"global\"\n```\n\n> Use as few global variables as possible. Local variables cannot be changed by accident from other parts of the program.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let counter = 0;              // global\n  function addOne() {\n    let step = 1;               // local\n    counter += step;\n  }\n  addOne();\n  addOne();\n  document.getElementById(\"demo\").textContent =\n    `counter = ${counter}, step outside the function is ${typeof step}`;\n</script>",
   "ex": [
    [
     "Local wins",
     "<p id=\"demo\"></p>\n<script>\n  let x = \"global\";\n  function demo() {\n    let x = \"local\";\n    return x;\n  }\n  document.getElementById(\"demo\").textContent = `Inside: ${demo()}, outside: ${x}`;\n</script>"
    ]
   ],
   "x": [
    "A variable made outside all functions has ___ scope.",
    "let a = 1; // ___ scope",
    [
     "global"
    ]
   ],
   "xs": [
    [
     "A variable made inside a function has function or ___ scope.",
     "function f() { let b = 2; } // ___ scope",
     [
      "local"
     ]
    ]
   ],
   "q": [
    "function f() { let n = 5; } f(); console.log(n); What happens?",
    [
     "It prints the number 5",
     "An error: n is not defined",
     "It prints the word undefined"
    ],
    1
   ]
  },
  {
   "t": "Default and Rest Parameters",
   "ch": "Functions",
   "b": "## Default parameters\nGive a parameter a value to use when no argument is passed:\n\n```js\nfunction greet(name = \"Guest\") {\n  return \"Salom, \" + name;\n}\ngreet();         // \"Salom, Guest\"\ngreet(\"Laylo\");  // \"Salom, Laylo\"\n```\n\n## Rest parameters\n`...` collects **any number** of arguments into an array:\n\n```js\nfunction sum(...numbers) {\n  let total = 0;\n  for (const n of numbers) total += n;\n  return total;\n}\nsum(1, 2);          // 3\nsum(5, 10, 15, 20); // 50\n```\n\nThe rest parameter must be the **last** one:\n\n```js\nfunction report(title, ...marks) { ... }\n```\n\n## Spread when calling\n`...` can also spread an array into separate arguments:\n\n```js\nlet marks = [7, 9, 4];\nMath.max(...marks);   // 9\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  function average(...marks) {\n    if (marks.length === 0) return 0;\n    let total = 0;\n    for (const m of marks) total += m;\n    return total / marks.length;\n  }\n  function price(amount, discount = 0) {\n    return amount - amount * discount / 100;\n  }\n  document.getElementById(\"demo\").innerHTML = `\n    average(8, 9, 10) = ${average(8, 9, 10)}<br>\n    price(200) = ${price(200)}<br>\n    price(200, 25) = ${price(200, 25)}\n  `;\n</script>",
   "ex": [
    [
     "Spread an array",
     "<p id=\"demo\"></p>\n<script>\n  let marks = [7, 9, 4, 10, 6];\n  document.getElementById(\"demo\").textContent = `Best mark: ${Math.max(...marks)}`;\n</script>"
    ]
   ],
   "x": [
    "Give the parameter a default value of 1.",
    "function grow(step ___ 1) { }",
    [
     "="
    ]
   ],
   "xs": [
    [
     "Collect all arguments into an array.",
     "function sum(___numbers) { }",
     [
      "..."
     ]
    ]
   ],
   "q": [
    "function hi(name = \"Guest\") { return name; } What is hi()?",
    [
     "undefined",
     "An error",
     "\"Guest\""
    ],
    2
   ]
  },
  {
   "t": "Callback Functions",
   "ch": "Functions",
   "b": "In JavaScript, functions are **values**. You can store them in variables and pass them to other functions.\n\n```js\nconst sayHi = function () {\n  console.log(\"Hi\");\n};\n```\n\n## Callbacks\nA **callback** is a function that you give to another function, so it can call it later:\n\n```js\nfunction doTwice(action) {\n  action();\n  action();\n}\ndoTwice(() => console.log(\"Hello\"));\n```\n\n## Callbacks are everywhere\n```js\n// call later, after 2 seconds\nsetTimeout(() => alert(\"Time!\"), 2000);\n\n// call on every click\nbutton.addEventListener(\"click\", showMenu);\n\n// call for every array item\n[1, 2, 3].forEach(n => console.log(n));\n```\n\n## Pass the function, not its result\n```js\nbutton.addEventListener(\"click\", showMenu);    // correct\nbutton.addEventListener(\"click\", showMenu());  // wrong – runs it now!\n```\n\n> A function that takes or returns another function is called a **higher-order function**. `forEach`, `map` and `filter` are examples.",
   "code": "<p id=\"demo\"></p>\n<script>\n  function calculate(a, b, operation) {\n    return operation(a, b);\n  }\n  const add = (x, y) => x + y;\n  const multiply = (x, y) => x * y;\n  document.getElementById(\"demo\").textContent =\n    `calculate(6, 7, add) = ${calculate(6, 7, add)}, calculate(6, 7, multiply) = ${calculate(6, 7, multiply)}`;\n</script>",
   "ex": [
    [
     "Repeat an action",
     "<ul id=\"list\"></ul>\n<script>\n  function repeat(times, action) {\n    for (let i = 1; i <= times; i++) action(i);\n  }\n  repeat(4, n => {\n    document.getElementById(\"list\").innerHTML += `<li>Round ${n}</li>`;\n  });\n</script>"
    ]
   ],
   "x": [
    "A function passed to another function is called a ___ function.",
    "setTimeout(myFunction, 1000); // myFunction is a ___",
    [
     "callback"
    ]
   ],
   "xs": [
    [
     "Pass the function showMenu as a click handler (do not call it).",
     "button.addEventListener(\"click\", ___);",
     [
      "showMenu"
     ]
    ]
   ],
   "q": [
    "Why is addEventListener(\"click\", go()) a mistake?",
    [
     "go runs at once, and its result is used as the handler",
     "Functions cannot be passed to other functions",
     "The event name click must be written with capitals"
    ],
    0
   ]
  },
  {
   "t": "JavaScript Arrays",
   "ch": "Arrays and Objects",
   "b": "An **array** stores many values in one variable, in order.\n\n```js\nlet fruits = [\"apple\", \"pear\", \"grape\"];\nlet marks = [9, 7, 10, 8];\nlet mixed = [\"Ali\", 13, true];\n```\n\n## Reading items\nItems are numbered from **0** – this number is the **index**:\n\n```js\nfruits[0]                  // \"apple\"\nfruits[2]                  // \"grape\"\nfruits[fruits.length - 1]  // the last item\nfruits.at(-1)              // also the last item\n```\n\n## Changing items\n```js\nfruits[1] = \"peach\";\n```\n\n## Length\n```js\nfruits.length   // 3\n```\n\n## Adding at the end\n```js\nfruits.push(\"melon\");\n```\n\n## Is it an array?\n`typeof` says `\"object\"` for arrays, so use:\n\n```js\nArray.isArray(fruits)   // true\n```\n\n## Arrays in the page\n```js\nfruits.join(\", \")   // \"apple, peach, grape, melon\"\n```\n\n> An empty array is `[]`. Arrays can even contain other arrays: `[[1, 2], [3, 4]]`.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let subjects = [\"Math\", \"ICT\", \"English\", \"History\"];\n  subjects[2] = \"Russian\";\n  subjects.push(\"Biology\");\n  document.getElementById(\"demo\").innerHTML = `\n    First: ${subjects[0]}<br>\n    Last: ${subjects.at(-1)}<br>\n    All ${subjects.length}: ${subjects.join(\", \")}\n  `;\n</script>",
   "ex": [
    [
     "A list from an array",
     "<ol id=\"list\"></ol>\n<script>\n  let cities = [\"Dushanbe\", \"Khujand\", \"Bokhtar\", \"Kulob\", \"Farkhor\"];\n  let html = \"\";\n  for (let i = 0; i < cities.length; i++) {\n    html += `<li>${cities[i]}</li>`;\n  }\n  document.getElementById(\"list\").innerHTML = html;\n</script>"
    ]
   ],
   "x": [
    "Get the first item of the array colors.",
    "colors[___]",
    [
     "0"
    ]
   ],
   "xs": [
    [
     "How many items are in the array?",
     "colors.___",
     [
      "length"
     ]
    ],
    [
     "Add an item at the end of an array.",
     "colors.___(\"blue\");",
     [
      "push"
     ]
    ]
   ],
   "q": [
    "let a = [5, 8, 2]; What is a[1]?",
    [
     "5",
     "8",
     "2"
    ],
    1
   ]
  },
  {
   "t": "Array Methods",
   "ch": "Arrays and Objects",
   "b": "## Adding and removing\n| Method | What it does |\n|---|---|\n| `push(x)` | add at the **end** |\n| `pop()` | remove the **last** item and return it |\n| `unshift(x)` | add at the **start** |\n| `shift()` | remove the **first** item and return it |\n\n## splice – remove or insert in the middle\n```js\nlet a = [\"a\", \"b\", \"c\", \"d\"];\na.splice(1, 2);          // removes 2 items from index 1 → a is [\"a\", \"d\"]\na.splice(1, 0, \"X\");     // inserts \"X\" at index 1 → [\"a\", \"X\", \"d\"]\n```\n\n## slice – copy a part (the original stays)\n```js\nlet n = [10, 20, 30, 40];\nn.slice(1, 3)   // [20, 30]\n```\n\n## Searching\n```js\nn.indexOf(30)     // 2   (-1 if not found)\nn.includes(50)    // false\n```\n\n## Joining\n```js\n[1, 2].concat([3, 4])   // [1, 2, 3, 4]\n[...[1, 2], ...[3, 4]]   // the same with spread\n[\"a\", \"b\"].join(\"-\")     // \"a-b\"\nn.reverse()              // reverses the array itself\n```\n\n> `push`, `pop`, `shift`, `unshift`, `splice`, `sort` and `reverse` **change** the array. `slice`, `concat`, `join`, `map` and `filter` return something **new**.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let queue = [\"Ali\", \"Sino\", \"Umed\"];\n  queue.push(\"Nigina\");        // comes at the end\n  let first = queue.shift();   // first one is served\n  queue.unshift(\"Teacher\");    // goes first\n  queue.splice(2, 1);          // one person leaves\n  document.getElementById(\"demo\").textContent = `Served: ${first}. Queue now: ${queue.join(\", \")}`;\n</script>",
   "ex": [
    [
     "Remove an item by value",
     "<p id=\"demo\"></p>\n<script>\n  let tasks = [\"read\", \"write\", \"draw\", \"run\"];\n  let i = tasks.indexOf(\"draw\");\n  if (i !== -1) tasks.splice(i, 1);\n  document.getElementById(\"demo\").textContent = tasks.join(\", \");\n</script>"
    ]
   ],
   "x": [
    "Remove the last item.",
    "list.___();",
    [
     "pop"
    ]
   ],
   "xs": [
    [
     "Add an item at the start.",
     "list.___(\"first\");",
     [
      "unshift"
     ]
    ],
    [
     "Remove 1 item at index 2.",
     "list.___(2, 1);",
     [
      "splice"
     ]
    ]
   ],
   "q": [
    "Which method does NOT change the original array?",
    [
     "splice()",
     "push()",
     "slice()"
    ],
    2
   ]
  },
  {
   "t": "Looping Over Arrays",
   "ch": "Arrays and Objects",
   "b": "There are several ways to go through every item.\n\n## The classic for loop\n```js\nfor (let i = 0; i < fruits.length; i++) {\n  console.log(i, fruits[i]);\n}\n```\nUse it when you need the index or want to go backwards.\n\n## for...of\nThe simplest way to read every item:\n\n```js\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n```\n\n## forEach\nCalls a function for every item. The function gets the item and its index:\n\n```js\nfruits.forEach((fruit, index) => {\n  console.log(index + 1 + \". \" + fruit);\n});\n```\n\n## Counting and summing\n```js\nlet marks = [9, 7, 10, 8];\nlet total = 0;\nfor (const m of marks) {\n  total += m;\n}\nlet average = total / marks.length;   // 8.5\n```\n\n> `for...in` exists too, but it is for **object keys**. For arrays use `for`, `for...of` or `forEach`.",
   "code": "<ul id=\"list\"></ul>\n<p id=\"avg\"></p>\n<script>\n  let pupils = [\"Ali\", \"Sino\", \"Umed\", \"Nigina\"];\n  let marks = [9, 7, 10, 8];\n  pupils.forEach((name, i) => {\n    document.getElementById(\"list\").innerHTML += `<li>${name}: ${marks[i]}</li>`;\n  });\n  let total = 0;\n  for (const m of marks) total += m;\n  document.getElementById(\"avg\").textContent = \"Class average: \" + total / marks.length;\n</script>",
   "ex": [
    [
     "Count matching items",
     "<p id=\"demo\"></p>\n<script>\n  let answers = [\"yes\", \"no\", \"yes\", \"yes\", \"no\"];\n  let yes = 0;\n  for (const a of answers) {\n    if (a === \"yes\") yes++;\n  }\n  document.getElementById(\"demo\").textContent = `${yes} of ${answers.length} said yes`;\n</script>"
    ]
   ],
   "x": [
    "Complete the for...of loop.",
    "for (const item ___ list) { }",
    [
     "of"
    ]
   ],
   "xs": [
    [
     "Call a function for every item.",
     "list.___(item => console.log(item));",
     [
      "forEach"
     ]
    ]
   ],
   "q": [
    "What does the second parameter of the forEach callback get?",
    [
     "The index of the item",
     "The length of the array",
     "The previous item"
    ],
    0
   ]
  },
  {
   "t": "map, filter and reduce",
   "ch": "Arrays and Objects",
   "b": "These three methods are the most powerful array tools. They do not change the original array.\n\n## map – change every item\nReturns a **new array** of the same length:\n\n```js\nlet prices = [10, 20, 30];\nlet withTax = prices.map(p => p * 1.15);   // [11.5, 23, 34.5]\nlet names = [\"ali\", \"sino\"].map(n => n.toUpperCase());\n```\n\n## filter – keep some items\nReturns a new array with the items for which the function returns `true`:\n\n```js\nlet marks = [9, 4, 10, 3, 7];\nlet passed = marks.filter(m => m >= 5);   // [9, 10, 7]\n```\n\n## reduce – make one value\nGoes through the array and **accumulates** a result:\n\n```js\nlet total = marks.reduce((sum, m) => sum + m, 0);   // 33\n```\n\n- `sum` is the result so far (starts with `0`, the second argument)\n- `m` is the current item\n\n## Chaining\n```js\nlet goodTotal = marks\n  .filter(m => m >= 5)\n  .map(m => m * 10)\n  .reduce((s, m) => s + m, 0);   // 260\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  let marks = [9, 4, 10, 3, 7, 8];\n  let passed = marks.filter(m => m >= 5);\n  let stars = marks.map(m => \"★\".repeat(Math.round(m / 2)));\n  let total = marks.reduce((sum, m) => sum + m, 0);\n  document.getElementById(\"demo\").innerHTML = `\n    Passed: ${passed.join(\", \")}<br>\n    Stars: ${stars.join(\" | \")}<br>\n    Total: ${total}, average: ${(total / marks.length).toFixed(1)}\n  `;\n</script>",
   "ex": [
    [
     "Build HTML with map",
     "<ul id=\"list\"></ul>\n<script>\n  let fruits = [\"apple\", \"pear\", \"grape\"];\n  document.getElementById(\"list\").innerHTML = fruits.map(f => `<li>${f}</li>`).join(\"\");\n</script>"
    ],
    [
     "Count with filter",
     "<p id=\"demo\"></p>\n<script>\n  let words = [\"sun\", \"school\", \"sky\", \"book\", \"star\"];\n  let withS = words.filter(w => w.startsWith(\"s\"));\n  document.getElementById(\"demo\").textContent = `${withS.length} words start with s: ${withS.join(\", \")}`;\n</script>"
    ]
   ],
   "x": [
    "Make a new array with every number doubled.",
    "let doubled = nums.___(n => n * 2);",
    [
     "map"
    ]
   ],
   "xs": [
    [
     "Keep only the numbers greater than 5.",
     "let big = nums.___(n => n > 5);",
     [
      "filter"
     ]
    ],
    [
     "Add up all numbers into one value.",
     "let sum = nums.___((s, n) => s + n, 0);",
     [
      "reduce"
     ]
    ]
   ],
   "q": [
    "[1, 2, 3, 4].filter(n => n % 2 === 0) gives…",
    [
     "[1, 3]",
     "[2, 4]",
     "2"
    ],
    1
   ]
  },
  {
   "t": "Sorting and Searching",
   "ch": "Arrays and Objects",
   "b": "## sort\n`sort()` sorts **as text** by default:\n\n```js\n[\"pear\", \"apple\", \"fig\"].sort()   // [\"apple\", \"fig\", \"pear\"]\n[10, 9, 100].sort()               // [10, 100, 9]  – as text!\n```\n\nFor numbers, give a **compare function**:\n\n```js\nnums.sort((a, b) => a - b);   // small to big\nnums.sort((a, b) => b - a);   // big to small\n```\n\nThe compare function returns a negative number if `a` should come first, a positive number if `b` should come first.\n\n## Sorting objects\n```js\npupils.sort((a, b) => b.mark - a.mark);          // best first\npupils.sort((a, b) => a.name.localeCompare(b.name)); // A to Z\n```\n\n## Searching\n| Method | Returns |\n|---|---|\n| `find(fn)` | the **first item** that matches (or `undefined`) |\n| `findIndex(fn)` | the **index** of the first match (or `-1`) |\n| `some(fn)` | `true` if **at least one** matches |\n| `every(fn)` | `true` if **all** match |\n\n```js\nlet marks = [9, 4, 10];\nmarks.find(m => m < 5)     // 4\nmarks.some(m => m === 10)  // true\nmarks.every(m => m >= 5)   // false\n```\n\n> `sort` changes the original array. To keep the original, sort a copy: `[...nums].sort(...)` or `nums.toSorted(...)`.",
   "code": "<ol id=\"list\"></ol>\n<script>\n  let results = [\n    { name: \"Ali\", points: 72 },\n    { name: \"Sino\", points: 95 },\n    { name: \"Umed\", points: 88 }\n  ];\n  results.sort((a, b) => b.points - a.points);\n  document.getElementById(\"list\").innerHTML =\n    results.map(r => `<li>${r.name} – ${r.points}</li>`).join(\"\");\n</script>",
   "ex": [
    [
     "Numbers sorted correctly",
     "<p id=\"demo\"></p>\n<script>\n  let nums = [10, 9, 100, 25, 3];\n  let asText = [...nums].sort();\n  let asNumbers = [...nums].sort((a, b) => a - b);\n  document.getElementById(\"demo\").innerHTML = `As text: ${asText}<br>As numbers: ${asNumbers}`;\n</script>"
    ],
    [
     "find, some, every",
     "<p id=\"demo\"></p>\n<script>\n  let ages = [12, 15, 17, 11];\n  document.getElementById(\"demo\").textContent =\n    `First over 14: ${ages.find(a => a > 14)}, anyone 17: ${ages.some(a => a === 17)}, all teens: ${ages.every(a => a >= 13)}`;\n</script>"
    ]
   ],
   "x": [
    "Sort numbers from small to big.",
    "nums.sort((a, b) => a ___ b);",
    [
     "-"
    ]
   ],
   "xs": [
    [
     "Get the first item that matches.",
     "let x = list.___(n => n > 10);",
     [
      "find"
     ]
    ],
    [
     "Check that all items match.",
     "let ok = marks.___(m => m >= 5);",
     [
      "every"
     ]
    ]
   ],
   "q": [
    "What is [10, 9, 100].sort()?",
    [
     "[9, 10, 100]",
     "[100, 10, 9]",
     "[10, 100, 9]"
    ],
    2
   ]
  },
  {
   "t": "JavaScript Objects",
   "ch": "Arrays and Objects",
   "b": "An **object** groups related data with names. Each piece is a **property**: a key and a value.\n\n```js\nlet pupil = {\n  name: \"Sitora\",\n  age: 13,\n  grade: 7,\n  isMonitor: true\n};\n```\n\n## Reading properties\n```js\npupil.name        // \"Sitora\"  (dot notation)\npupil[\"age\"]      // 13        (bracket notation)\n```\n\nBracket notation is needed when the key is in a variable:\n\n```js\nlet key = \"grade\";\npupil[key]        // 7\n```\n\n## Changing, adding, deleting\n```js\npupil.age = 14;          // change\npupil.city = \"Hisor\";    // add\ndelete pupil.isMonitor;  // delete\n```\n\n## Checking a property\n```js\n\"city\" in pupil          // true\npupil.phone              // undefined – does not exist\n```\n\n## Looping over an object\n```js\nfor (const key in pupil) {\n  console.log(key + \": \" + pupil[key]);\n}\nObject.keys(pupil)     // [\"name\", \"age\", \"grade\", \"city\"]\nObject.values(pupil)   // [\"Sitora\", 14, 7, \"Hisor\"]\n```\n\n## Arrays of objects\nReal data is often a list of objects:\n\n```js\nlet tasks = [\n  { title: \"Read a book\", done: true },\n  { title: \"Do homework\", done: false }\n];\n```",
   "code": "<div id=\"card\"></div>\n<script>\n  let pupil = { name: \"Sitora\", age: 13, grade: 7 };\n  pupil.city = \"Hisor\";\n  pupil.age++;\n  let rows = \"\";\n  for (const key in pupil) {\n    rows += `<tr><th>${key}</th><td>${pupil[key]}</td></tr>`;\n  }\n  document.getElementById(\"card\").innerHTML = `<table border=\"1\" cellpadding=\"6\">${rows}</table>`;\n</script>",
   "ex": [
    [
     "An array of objects",
     "<ul id=\"list\"></ul>\n<script>\n  let tasks = [\n    { title: \"Read a book\", done: true },\n    { title: \"Do homework\", done: false },\n    { title: \"Play football\", done: true }\n  ];\n  document.getElementById(\"list\").innerHTML =\n    tasks.map(t => `<li>${t.done ? \"✅\" : \"⬜\"} ${t.title}</li>`).join(\"\");\n</script>"
    ]
   ],
   "x": [
    "Read the property name of the object user.",
    "user.___",
    [
     "name"
    ]
   ],
   "xs": [
    [
     "Delete a property.",
     "___ user.phone;",
     [
      "delete"
     ]
    ],
    [
     "Get all keys of an object as an array.",
     "Object.___(user)",
     [
      "keys"
     ]
    ]
   ],
   "q": [
    "let car = { color: \"red\" }; What is car.speed?",
    [
     "undefined",
     "null",
     "An error"
    ],
    0
   ]
  },
  {
   "t": "Object Methods and this",
   "ch": "Arrays and Objects",
   "b": "A function stored in an object is called a **method**:\n\n```js\nlet pupil = {\n  name: \"Bahrom\",\n  marks: [8, 9, 10],\n  average: function () {\n    let total = this.marks.reduce((s, m) => s + m, 0);\n    return total / this.marks.length;\n  }\n};\npupil.average();   // 9\n```\n\n## The short way\n```js\nlet pupil = {\n  name: \"Bahrom\",\n  greet() {\n    return \"Salom, I am \" + this.name;\n  }\n};\n```\n\n## this\nInside a method, `this` means **the object that owns the method**. So `this.name` is the name of this pupil.\n\n## Arrow functions and this\nArrow functions do not have their own `this`. Do not use them as object methods:\n\n```js\nlet bad = {\n  name: \"Ali\",\n  hi: () => \"I am \" + this.name   // this is NOT the object!\n};\n```\n\n## Built-in methods\nYou already used many methods on objects: `console.log()`, `Math.round()`, `\"text\".toUpperCase()`, `list.push()`.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let account = {\n    owner: \"Madina\",\n    balance: 100,\n    deposit(amount) {\n      this.balance += amount;\n      return this.balance;\n    },\n    info() {\n      return `${this.owner} has ${this.balance} somoni`;\n    }\n  };\n  account.deposit(50);\n  account.deposit(25);\n  document.getElementById(\"demo\").textContent = account.info();\n</script>",
   "ex": [
    [
     "A counter object",
     "<p id=\"demo\">0</p>\n<button onclick=\"counter.up()\">+1</button>\n<button onclick=\"counter.reset()\">Reset</button>\n<script>\n  let counter = {\n    value: 0,\n    up() { this.value++; this.show(); },\n    reset() { this.value = 0; this.show(); },\n    show() { document.getElementById(\"demo\").textContent = this.value; }\n  };\n</script>"
    ]
   ],
   "x": [
    "Inside a method, which keyword means \"this object\"?",
    "return ___.name;",
    [
     "this"
    ]
   ],
   "xs": [
    [
     "A function stored in an object is called a ___.",
     "pupil.greet() // greet is a ___",
     [
      "method"
     ]
    ]
   ],
   "q": [
    "Why should you not use an arrow function as an object method?",
    [
     "Arrow functions cannot return any values",
     "Arrow functions do not have their own this",
     "Objects cannot store arrow functions"
    ],
    1
   ]
  },
  {
   "t": "Destructuring and Spread",
   "ch": "Arrays and Objects",
   "b": "## Array destructuring\nTake items out of an array into variables:\n\n```js\nlet [first, second] = [\"gold\", \"silver\", \"bronze\"];\n// first = \"gold\", second = \"silver\"\n```\n\n## Object destructuring\nTake properties out by their names:\n\n```js\nlet pupil = { name: \"Ali\", age: 13, city: \"Vahdat\" };\nlet { name, city } = pupil;\n// name = \"Ali\", city = \"Vahdat\"\n```\n\nIt is very handy in function parameters:\n\n```js\nfunction card({ name, age }) {\n  return `${name} (${age})`;\n}\ncard(pupil);\n```\n\n## Spread ...\nCopy or combine arrays and objects:\n\n```js\nlet a = [1, 2];\nlet b = [...a, 3, 4];          // [1, 2, 3, 4]\n\nlet base = { color: \"green\", size: \"M\" };\nlet shirt = { ...base, size: \"L\" };   // { color: \"green\", size: \"L\" }\n```\n\n## Copy, do not share\n```js\nlet list2 = list;         // the SAME array with two names\nlet copy = [...list];     // a NEW array\n```\n\n> When you change an object that two variables point to, both \"see\" the change. Spread makes a separate copy.",
   "code": "<p id=\"demo\"></p>\n<script>\n  let pupil = { name: \"Ali\", age: 13, city: \"Vahdat\" };\n  let { name, city } = pupil;\n  let older = { ...pupil, age: pupil.age + 1 };\n  let [gold, silver] = [\"Sino\", \"Umed\", \"Nigina\"];\n  document.getElementById(\"demo\").innerHTML = `\n    ${name} from ${city}<br>\n    Next year: ${older.age} (original stays ${pupil.age})<br>\n    Gold: ${gold}, silver: ${silver}\n  `;\n</script>",
   "ex": [
    [
     "Shared or copied?",
     "<p id=\"demo\"></p>\n<script>\n  let list = [1, 2, 3];\n  let same = list;\n  let copy = [...list];\n  list.push(4);\n  document.getElementById(\"demo\").textContent = `same: ${same}, copy: ${copy}`;\n</script>"
    ]
   ],
   "x": [
    "Take the property name out of user.",
    "let { ___ } = user;",
    [
     "name"
    ]
   ],
   "xs": [
    [
     "Copy the array list with spread.",
     "let copy = [___list];",
     [
      "..."
     ]
    ]
   ],
   "q": [
    "let [a, b] = [5, 6, 7]; What is b?",
    [
     "5",
     "[6, 7]",
     "6"
    ],
    2
   ]
  },
  {
   "t": "JSON",
   "ch": "Arrays and Objects",
   "b": "**JSON** (JavaScript Object Notation) is a text format for data. Websites use it to send and save data.\n\n```json\n{\n  \"name\": \"Sitora\",\n  \"age\": 13,\n  \"subjects\": [\"Math\", \"ICT\"],\n  \"monitor\": true\n}\n```\n\n## JSON rules\n- Keys must be in **double quotes**\n- Strings use **double quotes**\n- Allowed values: strings, numbers, `true`, `false`, `null`, arrays, objects\n- No functions, no comments, no trailing commas\n\n## From object to text\n```js\nlet text = JSON.stringify(pupil);\n// '{\"name\":\"Sitora\",\"age\":13,...}'\n```\n\n## From text to object\n```js\nlet obj = JSON.parse(text);\nobj.name   // \"Sitora\"\n```\n\n## Pretty printing\n```js\nJSON.stringify(pupil, null, 2)   // with line breaks and 2-space indents\n```\n\n> `JSON.parse` throws an error if the text is not valid JSON. Wrap it in `try...catch` when the text comes from outside.",
   "code": "<pre id=\"demo\"></pre>\n<script>\n  let tasks = [\n    { title: \"Read\", done: true },\n    { title: \"Write\", done: false }\n  ];\n  let text = JSON.stringify(tasks, null, 2);\n  let back = JSON.parse(text);\n  document.getElementById(\"demo\").textContent = text + \"\\n\\nFirst title after parse: \" + back[0].title;\n</script>",
   "ex": [
    [
     "A wrong JSON text",
     "<p id=\"demo\"></p>\n<script>\n  try {\n    JSON.parse(\"{name: 'Ali'}\");\n  } catch (e) {\n    document.getElementById(\"demo\").textContent = \"Not valid JSON: \" + e.message;\n  }\n</script>"
    ]
   ],
   "x": [
    "Turn an object into a JSON string.",
    "let text = JSON.___(obj);",
    [
     "stringify"
    ]
   ],
   "xs": [
    [
     "Turn a JSON string back into an object.",
     "let obj = JSON.___(text);",
     [
      "parse"
     ]
    ]
   ],
   "q": [
    "Which is valid JSON?",
    [
     "{\"name\": \"Ali\"}",
     "{name: \"Ali\"}",
     "{'name': 'Ali'}"
    ],
    0
   ]
  },
  {
   "t": "DOM Introduction",
   "ch": "The DOM",
   "b": "When a page loads, the browser builds the **DOM** (Document Object Model): a tree of objects, one for every element.\n\n```\ndocument\n └── html\n      ├── head\n      │    └── title\n      └── body\n           ├── h1\n           └── p\n```\n\nWith JavaScript you can use this tree to:\n- **find** elements\n- **change** their text, HTML, attributes and styles\n- **react** to events like clicks and typing\n- **add** and **remove** elements\n\n## The document object\n`document` is the entry point to the page:\n\n```js\ndocument.title            // the page title\ndocument.body             // the <body> element\ndocument.getElementById(\"demo\")\n```\n\n## Elements are objects\nEvery element has properties and methods:\n\n```js\nlet h = document.querySelector(\"h1\");\nh.textContent        // the text\nh.id                 // the id\nh.style.color = \"green\";\n```\n\n> The DOM is not the HTML file. It is the **live** version in memory. When JavaScript changes the DOM, the page changes at once – the file stays the same.",
   "code": "<h1>DOM demo</h1>\n<p>First paragraph</p>\n<p>Second paragraph</p>\n<pre id=\"info\"></pre>\n<script>\n  let info = \"\";\n  info += \"Title of the page: \" + document.title + \"\\n\";\n  info += \"Children of body: \" + document.body.children.length + \"\\n\";\n  info += \"Number of <p> elements: \" + document.querySelectorAll(\"p\").length + \"\\n\";\n  info += \"Text of h1: \" + document.querySelector(\"h1\").textContent;\n  document.getElementById(\"info\").textContent = info;\n</script>",
   "ex": [
    [
     "Change the page title",
     "<p>Look at this page's title in the code result.</p>\n<p id=\"demo\"></p>\n<script>\n  document.title = \"Changed by JS\";\n  document.getElementById(\"demo\").textContent = \"document.title is now: \" + document.title;\n</script>"
    ]
   ],
   "x": [
    "Which object is the entry point to the page?",
    "___.getElementById(\"demo\")",
    [
     "document"
    ]
   ],
   "xs": [
    [
     "What does DOM stand for?",
     "Document ___ Model",
     [
      "Object"
     ]
    ]
   ],
   "q": [
    "When JavaScript changes the DOM, what happens?",
    [
     "The HTML file on the computer is rewritten",
     "The page in the browser changes at once",
     "Nothing, until you reload the page"
    ],
    1
   ]
  },
  {
   "t": "Selecting Elements",
   "ch": "The DOM",
   "b": "Before you change an element, you must **find** it.\n\n## By id\n```js\ndocument.getElementById(\"title\")\n```\n\n## With CSS selectors (the modern way)\n```js\ndocument.querySelector(\"#title\")       // by id\ndocument.querySelector(\".card\")        // the FIRST element with class card\ndocument.querySelector(\"ul li\")        // the first li inside a ul\ndocument.querySelectorAll(\".card\")     // ALL elements with class card\n```\n\n`querySelectorAll` returns a **NodeList**. You can loop over it with `forEach` or `for...of`:\n\n```js\ndocument.querySelectorAll(\"li\").forEach(li => {\n  li.style.color = \"green\";\n});\n```\n\n## Other ways (older)\n```js\ndocument.getElementsByClassName(\"card\")\ndocument.getElementsByTagName(\"p\")\n```\n\n## If nothing is found\n`getElementById` and `querySelector` return `null`. Using `null.textContent` gives an error, so check it:\n\n```js\nlet box = document.querySelector(\"#box\");\nif (box) box.textContent = \"Found!\";\n```\n\n## Searching inside an element\n```js\nlet menu = document.querySelector(\"nav\");\nlet links = menu.querySelectorAll(\"a\");\n```",
   "code": "<ul>\n  <li class=\"fruit\">Apple</li>\n  <li class=\"fruit\">Pear</li>\n  <li class=\"veg\">Carrot</li>\n  <li class=\"fruit\">Grape</li>\n</ul>\n<p id=\"demo\"></p>\n<script>\n  let fruits = document.querySelectorAll(\".fruit\");\n  fruits.forEach(li => li.style.color = \"forestgreen\");\n  document.querySelector(\".veg\").style.textDecoration = \"line-through\";\n  document.getElementById(\"demo\").textContent = fruits.length + \" fruits were colored green\";\n</script>",
   "ex": [
    [
     "Search inside one element",
     "<nav><a href=\"#\">Home</a> <a href=\"#\">About</a></nav>\n<p><a href=\"#\">Other link</a></p>\n<p id=\"demo\"></p>\n<script>\n  let navLinks = document.querySelector(\"nav\").querySelectorAll(\"a\");\n  document.getElementById(\"demo\").textContent = \"Links in nav: \" + navLinks.length + \" (the page has \" + document.querySelectorAll(\"a\").length + \")\";\n</script>"
    ]
   ],
   "x": [
    "Find the first element with the class card.",
    "document.___(\".card\")",
    [
     "querySelector"
    ]
   ],
   "xs": [
    [
     "Find all elements with the class card.",
     "document.___(\".card\")",
     [
      "querySelectorAll"
     ]
    ],
    [
     "What does querySelector return when nothing matches?",
     "___",
     [
      "null"
     ]
    ]
   ],
   "q": [
    "Which selector finds the element with id=\"menu\"?",
    [
     "document.querySelector(\".menu\")",
     "document.querySelector(\"menu\")",
     "document.querySelector(\"#menu\")"
    ],
    2
   ]
  },
  {
   "t": "Changing Content and Styles",
   "ch": "The DOM",
   "b": "## Text and HTML\n```js\nel.textContent = \"New text\";       // plain text\nel.innerHTML = \"<b>New</b> text\";  // HTML\n```\n\n> Never put text typed by a user into `innerHTML` – it could contain harmful code. Use `textContent` for user text.\n\n## Styles\n```js\nel.style.color = \"white\";\nel.style.backgroundColor = \"forestgreen\";   // camelCase!\nel.style.fontSize = \"24px\";\n```\n\nCSS names with a dash become camelCase: `background-color` → `backgroundColor`.\n\n## Classes (the best way to style)\nKeep the design in CSS and switch classes with JavaScript:\n\n```js\nel.classList.add(\"active\");\nel.classList.remove(\"active\");\nel.classList.toggle(\"dark\");       // add if missing, remove if there\nel.classList.contains(\"active\");   // true or false\n```\n\n## Attributes\n```js\nimg.src = \"cat.jpg\";\nlink.href = \"https://example.com\";\ninput.value = \"Hello\";\nel.setAttribute(\"title\", \"Tooltip\");\nel.getAttribute(\"title\");\nel.hidden = true;                  // hide the element\n```",
   "code": "<style>\n  .dark { background: #173d24; color: beige; padding: 10px; border-radius: 8px; }\n</style>\n<div id=\"box\">Click the buttons to change me.</div>\n<button onclick=\"box.classList.toggle('dark')\">Toggle dark</button>\n<button onclick=\"box.style.fontSize = '28px'\">Big text</button>\n<button onclick=\"box.textContent = 'Text changed at ' + new Date().toLocaleTimeString()\">New text</button>\n<script>\n  const box = document.getElementById(\"box\");\n</script>",
   "ex": [
    [
     "Change an image",
     "<img id=\"pic\" src=\"https://picsum.photos/id/10/300/150\" alt=\"A photo\" width=\"300\">\n<br>\n<button onclick=\"document.getElementById('pic').src = 'https://picsum.photos/id/1015/300/150'\">Next photo</button>"
    ],
    [
     "Show and hide",
     "<button onclick=\"let t = document.getElementById('tip'); t.hidden = !t.hidden;\">Show / hide the tip</button>\n<p id=\"tip\" hidden>💡 Tip: practise a little every day!</p>"
    ]
   ],
   "x": [
    "Add a class to an element.",
    "el.classList.___(\"active\");",
    [
     "add"
    ]
   ],
   "xs": [
    [
     "Switch a class on and off.",
     "el.classList.___(\"dark\");",
     [
      "toggle"
     ]
    ],
    [
     "Write background-color in JavaScript style.",
     "el.style.___ = \"green\";",
     [
      "backgroundColor"
     ]
    ]
   ],
   "q": [
    "Why is textContent safer than innerHTML for user text?",
    [
     "It never runs HTML or scripts inside the text",
     "It makes the text appear on the page faster",
     "It also saves the text in the browser"
    ],
    0
   ]
  },
  {
   "t": "JavaScript Events",
   "ch": "The DOM",
   "b": "**Events** are things that happen on the page. JavaScript can react to them.\n\n## Common events\n| Event | When it happens |\n|---|---|\n| `click` | the user clicks an element |\n| `dblclick` | double click |\n| `input` | the value of an input field changes |\n| `change` | a select, checkbox or input is changed and left |\n| `submit` | a form is sent |\n| `keydown` | a key is pressed |\n| `mouseover` / `mouseout` | the mouse enters / leaves an element |\n| `load` | the page has finished loading |\n\n## HTML event attributes\nThe simple way you have already used:\n\n```html\n<button onclick=\"sayHi()\">Hi</button>\n```\n\n## The property way\n```js\nbutton.onclick = sayHi;\n```\n\n## The best way: addEventListener\n```js\nbutton.addEventListener(\"click\", sayHi);\n```\n\nIt keeps JavaScript out of the HTML and lets you add **many** listeners to one element. You will learn it in detail in the next lesson.",
   "code": "<input id=\"name\" placeholder=\"Type your name\">\n<p id=\"hello\">Hello!</p>\n<div id=\"box\" style=\"padding:20px;background:beige;width:200px\">Move the mouse over me</div>\n<script>\n  document.getElementById(\"name\").oninput = function () {\n    document.getElementById(\"hello\").textContent = \"Hello, \" + this.value + \"!\";\n  };\n  let box = document.getElementById(\"box\");\n  box.onmouseover = () => box.style.background = \"#d4a6ff\";\n  box.onmouseout = () => box.style.background = \"beige\";\n</script>",
   "ex": [
    [
     "Double click",
     "<p id=\"demo\" ondblclick=\"this.textContent = '🎉 You double-clicked!'\">Double-click this text.</p>"
    ],
    [
     "Pressed keys",
     "<input id=\"field\" placeholder=\"Press some keys here\">\n<p id=\"demo\"></p>\n<script>\n  document.getElementById(\"field\").onkeydown = function (event) {\n    document.getElementById(\"demo\").textContent = \"You pressed: \" + event.key;\n  };\n</script>"
    ]
   ],
   "x": [
    "Which event happens when the user clicks?",
    "button.addEventListener(\"___\", go);",
    [
     "click"
    ]
   ],
   "xs": [
    [
     "Which event happens every time an input value changes?",
     "field.addEventListener(\"___\", update);",
     [
      "input"
     ]
    ],
    [
     "Which event happens when a form is sent?",
     "form.addEventListener(\"___\", save);",
     [
      "submit"
     ]
    ]
   ],
   "q": [
    "Which is the best way to react to events?",
    [
     "onclick=\"...\" in the HTML",
     "addEventListener()",
     "document.write()"
    ],
    1
   ]
  },
  {
   "t": "addEventListener and the Event Object",
   "ch": "The DOM",
   "b": "```js\nelement.addEventListener(\"click\", function);\n```\n\n## Examples\n```js\nconst btn = document.querySelector(\"#save\");\n\nbtn.addEventListener(\"click\", () => {\n  console.log(\"Saved!\");\n});\n\nfunction hello() { console.log(\"Hi\"); }\nbtn.addEventListener(\"click\", hello);   // a second listener\nbtn.removeEventListener(\"click\", hello);\n```\n\n## The event object\nThe listener gets an **event object** with information about what happened:\n\n```js\ndocument.addEventListener(\"click\", (event) => {\n  console.log(event.target);          // the element that was clicked\n  console.log(event.clientX, event.clientY); // mouse position\n});\n\ninput.addEventListener(\"keydown\", (e) => {\n  if (e.key === \"Enter\") addTask();\n});\n```\n\n## preventDefault\nStops the browser's normal action – for example a form reloading the page or a link opening:\n\n```js\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n});\n```\n\n## Event delegation\nPut one listener on a parent and check `event.target`. This also works for elements added later:\n\n```js\nlist.addEventListener(\"click\", (e) => {\n  if (e.target.tagName === \"LI\") e.target.classList.toggle(\"done\");\n});\n```",
   "code": "<style>.done { text-decoration: line-through; color: gray; }</style>\n<p>Click the tasks:</p>\n<ul id=\"list\">\n  <li>Read a book</li>\n  <li>Do homework</li>\n  <li>Help at home</li>\n</ul>\n<p id=\"info\"></p>\n<script>\n  const list = document.getElementById(\"list\");\n  list.addEventListener(\"click\", (event) => {\n    if (event.target.tagName === \"LI\") {\n      event.target.classList.toggle(\"done\");\n      let done = list.querySelectorAll(\".done\").length;\n      document.getElementById(\"info\").textContent = `${done} of ${list.children.length} done`;\n    }\n  });\n</script>",
   "ex": [
    [
     "Press Enter",
     "<input id=\"field\" placeholder=\"Type and press Enter\">\n<p id=\"demo\"></p>\n<script>\n  document.getElementById(\"field\").addEventListener(\"keydown\", (e) => {\n    if (e.key === \"Enter\") {\n      document.getElementById(\"demo\").textContent = \"You wrote: \" + e.target.value;\n      e.target.value = \"\";\n    }\n  });\n</script>"
    ],
    [
     "Stop a link",
     "<a id=\"link\" href=\"https://example.com\">This link will not open</a>\n<p id=\"demo\"></p>\n<script>\n  document.getElementById(\"link\").addEventListener(\"click\", (e) => {\n    e.preventDefault();\n    document.getElementById(\"demo\").textContent = \"preventDefault() stopped the link.\";\n  });\n</script>"
    ]
   ],
   "x": [
    "Add a click listener.",
    "btn.___(\"click\", go);",
    [
     "addEventListener"
    ]
   ],
   "xs": [
    [
     "Stop the normal action of the browser.",
     "event.___();",
     [
      "preventDefault"
     ]
    ],
    [
     "Which property of the event is the element that was clicked?",
     "event.___",
     [
      "target"
     ]
    ]
   ],
   "q": [
    "What is event delegation?",
    [
     "Every child gets its own listener in a loop",
     "The browser decides which element gets the event",
     "One listener on a parent handles events of its children"
    ],
    2
   ]
  },
  {
   "t": "Creating and Removing Elements",
   "ch": "The DOM",
   "b": "## Create an element\n```js\nconst li = document.createElement(\"li\");\nli.textContent = \"New task\";\nli.classList.add(\"task\");\n```\n\n## Put it in the page\n```js\nlist.append(li);        // at the end\nlist.prepend(li);       // at the start\nbox.before(li);         // before box\nbox.after(li);          // after box\n```\n\n## Remove an element\n```js\nli.remove();\n```\n\n## Clear all children\n```js\nlist.innerHTML = \"\";\n```\n\n## Render from data\nA common pattern: keep your data in an **array**, and draw the whole list again from it whenever something changes:\n\n```js\nlet tasks = [\"Read\", \"Write\"];\n\nfunction render() {\n  list.innerHTML = \"\";\n  for (const t of tasks) {\n    const li = document.createElement(\"li\");\n    li.textContent = t;\n    list.append(li);\n  }\n}\nrender();\n```\n\n> Data first, page second. If the array is correct, `render()` makes the page correct.",
   "code": "<input id=\"field\" placeholder=\"New item\">\n<button id=\"add\">Add</button>\n<ul id=\"list\"></ul>\n<script>\n  let items = [\"Milk\", \"Bread\"];\n  const list = document.getElementById(\"list\");\n\n  function render() {\n    list.innerHTML = \"\";\n    items.forEach((text, i) => {\n      const li = document.createElement(\"li\");\n      li.textContent = text + \" \";\n      const del = document.createElement(\"button\");\n      del.textContent = \"✕\";\n      del.addEventListener(\"click\", () => {\n        items.splice(i, 1);\n        render();\n      });\n      li.append(del);\n      list.append(li);\n    });\n  }\n\n  document.getElementById(\"add\").addEventListener(\"click\", () => {\n    const field = document.getElementById(\"field\");\n    if (field.value.trim() === \"\") return;\n    items.push(field.value.trim());\n    field.value = \"\";\n    render();\n  });\n  render();\n</script>",
   "ex": [
    [
     "Make cards from data",
     "<style>.card { display:inline-block; margin:5px; padding:10px; background:beige; border-radius:8px; }</style>\n<div id=\"cards\"></div>\n<script>\n  let animals = [\"🐱 Cat\", \"🐶 Dog\", \"🐼 Panda\", \"🦊 Fox\"];\n  for (const a of animals) {\n    const div = document.createElement(\"div\");\n    div.className = \"card\";\n    div.textContent = a;\n    document.getElementById(\"cards\").append(div);\n  }\n</script>"
    ]
   ],
   "x": [
    "Create a new <li> element.",
    "const li = document.___(\"li\");",
    [
     "createElement"
    ]
   ],
   "xs": [
    [
     "Put the element at the end of the list.",
     "list.___(li);",
     [
      "append",
      "appendChild"
     ]
    ],
    [
     "Remove an element from the page.",
     "li.___();",
     [
      "remove"
     ]
    ]
   ],
   "q": [
    "What does the render pattern mean?",
    [
     "Keep data in an array and redraw the list from it",
     "Change every element by hand after each click",
     "Reload the whole page after every change"
    ],
    0
   ]
  },
  {
   "t": "Forms and Input",
   "ch": "The DOM",
   "b": "## Reading values\n```js\nconst name = document.querySelector(\"#name\").value;   // always a string!\nconst age = Number(document.querySelector(\"#age\").value);\nconst agreed = document.querySelector(\"#agree\").checked;   // checkbox: true / false\nconst city = document.querySelector(\"#city\").value;        // select\n```\n\n## Handling a form\nListen to the form's `submit` event and stop the page from reloading:\n\n```js\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const data = new FormData(form);\n  console.log(data.get(\"name\"));\n});\n```\n\n## Simple validation\n```js\nif (name.trim() === \"\") {\n  error.textContent = \"Please write your name\";\n  return;\n}\nif (age < 6 || age > 18) {\n  error.textContent = \"Age must be from 6 to 18\";\n  return;\n}\n```\n\nHTML can help too: `required`, `min`, `max`, `minlength`, `type=\"email\"`.\n\n## Live updates\nThe `input` event fires on every key – good for counters and live previews:\n\n```js\ntextarea.addEventListener(\"input\", () => {\n  counter.textContent = textarea.value.length + \" / 200\";\n});\n```\n\n## Clearing the form\n```js\nform.reset();\n```",
   "code": "<form id=\"form\">\n  <input name=\"name\" placeholder=\"Name\"><br><br>\n  <input name=\"age\" type=\"number\" placeholder=\"Age\"><br><br>\n  <select name=\"club\"><option>Football</option><option>Chess</option><option>Robotics</option></select><br><br>\n  <button>Join the club</button>\n</form>\n<p id=\"msg\"></p>\n<script>\n  const form = document.getElementById(\"form\");\n  const msg = document.getElementById(\"msg\");\n  form.addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n    const data = new FormData(form);\n    const name = data.get(\"name\").trim();\n    const age = Number(data.get(\"age\"));\n    if (name === \"\") { msg.textContent = \"❗ Please write your name\"; return; }\n    if (age < 6 || age > 18) { msg.textContent = \"❗ Age must be from 6 to 18\"; return; }\n    msg.textContent = `✅ ${name} (${age}) joined ${data.get(\"club\")}!`;\n    form.reset();\n  });\n</script>",
   "ex": [
    [
     "A live character counter",
     "<textarea id=\"text\" rows=\"4\" cols=\"40\" maxlength=\"100\" placeholder=\"Write up to 100 characters\"></textarea>\n<p id=\"count\">0 / 100</p>\n<script>\n  const text = document.getElementById(\"text\");\n  text.addEventListener(\"input\", () => {\n    document.getElementById(\"count\").textContent = text.value.length + \" / 100\";\n  });\n</script>"
    ],
    [
     "A checkbox",
     "<label><input type=\"checkbox\" id=\"dark\"> Dark mode</label>\n<script>\n  document.getElementById(\"dark\").addEventListener(\"change\", (e) => {\n    document.body.style.background = e.target.checked ? \"#173d24\" : \"white\";\n    document.body.style.color = e.target.checked ? \"beige\" : \"black\";\n  });\n</script>"
    ]
   ],
   "x": [
    "Read the text of an input field.",
    "let text = field.___;",
    [
     "value"
    ]
   ],
   "xs": [
    [
     "Read if a checkbox is ticked.",
     "let ok = box.___;",
     [
      "checked"
     ]
    ],
    [
     "Clear all fields of a form.",
     "form.___();",
     [
      "reset"
     ]
    ]
   ],
   "q": [
    "What type is input.value for <input type=\"number\">?",
    [
     "A number",
     "A string",
     "A boolean"
    ],
    1
   ]
  },
  {
   "t": "JavaScript Dates",
   "ch": "Advanced JavaScript",
   "b": "The `Date` object works with dates and times.\n\n## Creating dates\n```js\nnew Date()                      // now\nnew Date(2026, 8, 1)            // 1 September 2026 (months start at 0!)\nnew Date(\"2026-09-01\")          // from text\nnew Date(2026, 8, 1, 8, 30)     // with hour and minute\n```\n\n## Reading parts\n```js\nlet d = new Date();\nd.getFullYear()   // 2026\nd.getMonth()      // 0–11  (0 = January)\nd.getDate()       // 1–31  (day of the month)\nd.getDay()        // 0–6   (0 = Sunday)\nd.getHours()      // 0–23\nd.getMinutes()    // 0–59\n```\n\n## Showing dates nicely\n```js\nd.toLocaleDateString()          // depends on the user's language\nd.toLocaleDateString(\"ru-RU\")   // 23.12.2026\nd.toLocaleTimeString()          // 12:30:15\nd.toLocaleDateString(\"en-GB\", { weekday: \"long\", day: \"numeric\", month: \"long\" })\n// \"Wednesday 23 December\"\n```\n\n## Calculating with dates\nDates are stored as **milliseconds** since 1 January 1970. Subtracting two dates gives milliseconds:\n\n```js\nlet summer = new Date(2027, 5, 1);\nlet days = Math.ceil((summer - new Date()) / (1000 * 60 * 60 * 24));\n```",
   "code": "<p id=\"demo\"></p>\n<script>\n  let now = new Date();\n  let newYear = new Date(now.getFullYear() + 1, 0, 1);\n  let days = Math.ceil((newYear - now) / (1000 * 60 * 60 * 24));\n  document.getElementById(\"demo\").innerHTML = `\n    Today: ${now.toLocaleDateString(\"en-GB\", { weekday: \"long\", day: \"numeric\", month: \"long\", year: \"numeric\" })}<br>\n    Time: ${now.toLocaleTimeString()}<br>\n    Days until New Year: ${days} 🎄\n  `;\n</script>",
   "ex": [
    [
     "Your age in days",
     "<input id=\"birth\" type=\"date\" value=\"2013-05-20\">\n<button onclick=\"calc()\">Calculate</button>\n<p id=\"demo\"></p>\n<script>\n  function calc() {\n    let birth = new Date(document.getElementById(\"birth\").value);\n    let days = Math.floor((new Date() - birth) / 86400000);\n    document.getElementById(\"demo\").textContent = `You have lived ${days} days!`;\n  }\n  calc();\n</script>"
    ]
   ],
   "x": [
    "Create a date for right now.",
    "let now = ___ Date();",
    [
     "new"
    ]
   ],
   "xs": [
    [
     "Get the year.",
     "d.___()",
     [
      "getFullYear"
     ]
    ],
    [
     "Which number is January in getMonth()?",
     "d.getMonth() // January = ___",
     [
      "0"
     ]
    ]
   ],
   "q": [
    "What does getDay() return?",
    [
     "The day of the month, 1 to 31",
     "The number of days in the month",
     "The day of the week, 0 to 6"
    ],
    2
   ]
  },
  {
   "t": "Timers",
   "ch": "Advanced JavaScript",
   "b": "## setTimeout – run once, later\n```js\nsetTimeout(() => {\n  console.log(\"2 seconds later\");\n}, 2000);   // milliseconds\n```\n\n## setInterval – run again and again\n```js\nlet id = setInterval(() => {\n  console.log(\"Every second\");\n}, 1000);\n```\n\n## Stopping timers\nBoth return an **id**. Use it to stop the timer:\n\n```js\nclearInterval(id);\nclearTimeout(timeoutId);\n```\n\n## A clock\n```js\nfunction tick() {\n  clock.textContent = new Date().toLocaleTimeString();\n}\ntick();\nsetInterval(tick, 1000);\n```\n\n## A countdown\n```js\nlet seconds = 10;\nlet timer = setInterval(() => {\n  seconds--;\n  if (seconds === 0) clearInterval(timer);\n}, 1000);\n```\n\n> Timers do not stop the rest of the code. JavaScript continues with the next lines and runs the timer function later.",
   "code": "<h2 id=\"clock\"></h2>\n<p id=\"count\">10</p>\n<button id=\"start\">Start countdown</button>\n<script>\n  function tick() {\n    document.getElementById(\"clock\").textContent = \"🕒 \" + new Date().toLocaleTimeString();\n  }\n  tick();\n  setInterval(tick, 1000);\n\n  document.getElementById(\"start\").addEventListener(\"click\", () => {\n    let n = 10;\n    const out = document.getElementById(\"count\");\n    out.textContent = n;\n    const timer = setInterval(() => {\n      n--;\n      out.textContent = n > 0 ? n : \"🚀 Go!\";\n      if (n <= 0) clearInterval(timer);\n    }, 1000);\n  });\n</script>",
   "ex": [
    [
     "Show a message later",
     "<button onclick=\"later()\">Remind me in 2 seconds</button>\n<p id=\"demo\"></p>\n<script>\n  function later() {\n    document.getElementById(\"demo\").textContent = \"Waiting...\";\n    setTimeout(() => {\n      document.getElementById(\"demo\").textContent = \"⏰ Time to drink some water!\";\n    }, 2000);\n  }\n</script>"
    ],
    [
     "Code order with timers",
     "<p>See the Console box.</p>\n<script>\n  console.log(\"1. first\");\n  setTimeout(() => console.log(\"3. timer (runs last)\"), 0);\n  console.log(\"2. second\");\n</script>"
    ]
   ],
   "x": [
    "Run a function once after 3 seconds.",
    "___(go, 3000);",
    [
     "setTimeout"
    ]
   ],
   "xs": [
    [
     "Run a function every second.",
     "___(tick, 1000);",
     [
      "setInterval"
     ]
    ],
    [
     "Stop an interval.",
     "___(id);",
     [
      "clearInterval"
     ]
    ]
   ],
   "q": [
    "In setTimeout(fn, 1000), what is 1000?",
    [
     "The time in milliseconds",
     "The time in seconds",
     "How many times fn runs"
    ],
    0
   ]
  },
  {
   "t": "localStorage",
   "ch": "Advanced JavaScript",
   "b": "**localStorage** saves data in the browser. It stays there after the page is closed – even after the computer is restarted.\n\n## Saving and reading\n```js\nlocalStorage.setItem(\"name\", \"Laylo\");\nlet name = localStorage.getItem(\"name\");   // \"Laylo\"\nlocalStorage.removeItem(\"name\");\nlocalStorage.clear();                       // removes everything\n```\n\n- `getItem` returns `null` if the key does not exist\n- Each site has its own storage (about 5 MB)\n\n## Only strings!\nlocalStorage stores **text only**. Save arrays and objects as JSON:\n\n```js\nlet tasks = [{ title: \"Read\", done: false }];\nlocalStorage.setItem(\"tasks\", JSON.stringify(tasks));\n\nlet saved = JSON.parse(localStorage.getItem(\"tasks\")) || [];\n```\n\n## A safe loading pattern\n```js\nfunction load() {\n  try {\n    return JSON.parse(localStorage.getItem(\"tasks\")) || [];\n  } catch (e) {\n    return [];   // the text was broken\n  }\n}\n```\n\n> Never store passwords or private data in localStorage – anyone using that browser can read it.\n\n**sessionStorage** works the same way, but forgets everything when the tab is closed.",
   "code": "<p>You have visited this example <b id=\"visits\">0</b> times.</p>\n<input id=\"name\" placeholder=\"Your name\">\n<button id=\"save\">Save my name</button>\n<p id=\"hello\"></p>\n<script>\n  let visits = Number(localStorage.getItem(\"visits\")) + 1;\n  localStorage.setItem(\"visits\", visits);\n  document.getElementById(\"visits\").textContent = visits;\n\n  function showName() {\n    let name = localStorage.getItem(\"name\");\n    document.getElementById(\"hello\").textContent = name ? `Welcome back, ${name}!` : \"No name saved yet.\";\n  }\n  document.getElementById(\"save\").addEventListener(\"click\", () => {\n    localStorage.setItem(\"name\", document.getElementById(\"name\").value);\n    showName();\n  });\n  showName();\n</script>",
   "ex": [
    [
     "Save an array as JSON",
     "<p id=\"demo\"></p>\n<script>\n  let colors = [\"green\", \"beige\", \"purple\"];\n  localStorage.setItem(\"colors\", JSON.stringify(colors));\n  let back = JSON.parse(localStorage.getItem(\"colors\"));\n  document.getElementById(\"demo\").textContent = `Saved and loaded ${back.length} colors: ${back.join(\", \")}`;\n</script>"
    ]
   ],
   "x": [
    "Save a value.",
    "localStorage.___(\"theme\", \"dark\");",
    [
     "setItem"
    ]
   ],
   "xs": [
    [
     "Read a value.",
     "let theme = localStorage.___(\"theme\");",
     [
      "getItem"
     ]
    ],
    [
     "Save an array as text.",
     "localStorage.setItem(\"list\", JSON.___(list));",
     [
      "stringify"
     ]
    ]
   ],
   "q": [
    "What does getItem return for a key that does not exist?",
    [
     "undefined",
     "null",
     "An empty string"
    ],
    1
   ]
  },
  {
   "t": "Errors and try...catch",
   "ch": "Advanced JavaScript",
   "b": "Programs meet problems: wrong input, missing data, broken JSON. Without handling, an error **stops** the script.\n\n## try...catch\n```js\ntry {\n  let data = JSON.parse(text);   // may fail\n  console.log(data);\n} catch (error) {\n  console.log(\"Problem: \" + error.message);\n}\n```\n\n- Code in `try` runs normally\n- If an error happens, JavaScript jumps to `catch`\n- The rest of the program keeps working\n\n## finally\nRuns always – with or without an error:\n\n```js\ntry { ... } catch (e) { ... } finally {\n  loading.hidden = true;\n}\n```\n\n## Throwing your own errors\n```js\nfunction setAge(age) {\n  if (age < 0) throw new Error(\"Age cannot be negative\");\n  return age;\n}\n```\n\n## Common error types\n| Error | Example |\n|---|---|\n| `ReferenceError` | using a variable that does not exist |\n| `TypeError` | `null.length`, calling something that is not a function |\n| `SyntaxError` | a mistake in the code or in JSON |\n| `RangeError` | a number outside the allowed range |\n\n> Read error messages carefully – they tell you **what** went wrong and on **which line**.",
   "code": "<input id=\"json\" size=\"40\" value='{\"name\": \"Ali\", \"age\": 13}'>\n<button id=\"go\">Read JSON</button>\n<p id=\"demo\"></p>\n<script>\n  document.getElementById(\"go\").addEventListener(\"click\", () => {\n    const out = document.getElementById(\"demo\");\n    try {\n      const data = JSON.parse(document.getElementById(\"json\").value);\n      out.textContent = `✅ Name: ${data.name}, age: ${data.age}`;\n    } catch (error) {\n      out.textContent = \"❌ Not valid JSON: \" + error.message;\n    } finally {\n      console.log(\"Checked at \" + new Date().toLocaleTimeString());\n    }\n  });\n  document.getElementById(\"go\").click();\n</script>",
   "ex": [
    [
     "Throw your own error",
     "<p id=\"demo\"></p>\n<script>\n  function withdraw(balance, amount) {\n    if (amount > balance) throw new Error(\"Not enough money\");\n    return balance - amount;\n  }\n  try {\n    withdraw(100, 250);\n  } catch (e) {\n    document.getElementById(\"demo\").textContent = \"Error: \" + e.message;\n  }\n</script>"
    ],
    [
     "Error types",
     "<p id=\"demo\"></p>\n<script>\n  let lines = [];\n  try { missingVariable; } catch (e) { lines.push(e.name); }\n  try { null.length; } catch (e) { lines.push(e.name); }\n  try { JSON.parse(\"{bad}\"); } catch (e) { lines.push(e.name); }\n  document.getElementById(\"demo\").textContent = lines.join(\", \");\n</script>"
    ]
   ],
   "x": [
    "Which block handles the error?",
    "try { ... } ___ (e) { ... }",
    [
     "catch"
    ]
   ],
   "xs": [
    [
     "Which block runs always?",
     "try { } catch (e) { } ___ { }",
     [
      "finally"
     ]
    ],
    [
     "Create your own error.",
     "___ new Error(\"Wrong age\");",
     [
      "throw"
     ]
    ]
   ],
   "q": [
    "What happens after an error inside try?",
    [
     "The whole page reloads by itself",
     "The error is ignored without any sign",
     "JavaScript jumps to the catch block"
    ],
    2
   ]
  },
  {
   "t": "JavaScript Classes",
   "ch": "Advanced JavaScript",
   "b": "A **class** is a template for making many similar objects.\n\n```js\nclass Pupil {\n  constructor(name, grade) {\n    this.name = name;\n    this.grade = grade;\n    this.marks = [];\n  }\n\n  addMark(mark) {\n    this.marks.push(mark);\n  }\n\n  average() {\n    if (this.marks.length === 0) return 0;\n    return this.marks.reduce((s, m) => s + m, 0) / this.marks.length;\n  }\n}\n\nconst ali = new Pupil(\"Ali\", 7);\nali.addMark(9);\nali.addMark(8);\nali.average();   // 8.5\n```\n\n- `constructor` runs when you write `new Pupil(...)`\n- `this` is the new object\n- methods are written without the word `function`\n\n## Inheritance\nA class can **extend** another class and get all its features:\n\n```js\nclass Monitor extends Pupil {\n  constructor(name, grade, duty) {\n    super(name, grade);    // call the parent constructor\n    this.duty = duty;\n  }\n  report() {\n    return `${this.name} is responsible for ${this.duty}`;\n  }\n}\n```",
   "code": "<ul id=\"list\"></ul>\n<script>\n  class Pupil {\n    constructor(name, grade) {\n      this.name = name;\n      this.grade = grade;\n      this.marks = [];\n    }\n    addMark(mark) {\n      this.marks.push(mark);\n      return this;\n    }\n    average() {\n      if (this.marks.length === 0) return 0;\n      return this.marks.reduce((s, m) => s + m, 0) / this.marks.length;\n    }\n  }\n  const pupils = [new Pupil(\"Ali\", 7), new Pupil(\"Sino\", 7)];\n  pupils[0].addMark(9).addMark(8).addMark(10);\n  pupils[1].addMark(7).addMark(10);\n  document.getElementById(\"list\").innerHTML =\n    pupils.map(p => `<li>${p.name}: average ${p.average().toFixed(1)}</li>`).join(\"\");\n</script>",
   "ex": [
    [
     "extends and super",
     "<p id=\"demo\"></p>\n<script>\n  class Animal {\n    constructor(name) { this.name = name; }\n    speak() { return `${this.name} makes a sound`; }\n  }\n  class Dog extends Animal {\n    speak() { return `${this.name} says Woof! 🐶`; }\n  }\n  document.getElementById(\"demo\").innerHTML = new Animal(\"Fish\").speak() + \"<br>\" + new Dog(\"Rex\").speak();\n</script>"
    ]
   ],
   "x": [
    "Which method runs when an object is created?",
    "class Car { ___(color) { this.color = color; } }",
    [
     "constructor"
    ]
   ],
   "xs": [
    [
     "Create an object from the class Car.",
     "const c = ___ Car(\"red\");",
     [
      "new"
     ]
    ],
    [
     "Make a class get the features of another class.",
     "class Dog ___ Animal { }",
     [
      "extends"
     ]
    ]
   ],
   "q": [
    "What does super(name) do in a constructor?",
    [
     "It calls the constructor of the parent class",
     "It makes the name property read-only",
     "It creates a second copy of the object"
    ],
    0
   ]
  },
  {
   "t": "Promises and async/await",
   "ch": "Advanced JavaScript",
   "b": "Some tasks take time: loading data from the internet, waiting for a timer. JavaScript does not stop and wait – it uses **promises**.\n\n## A promise\nA promise is \"a result that will come later\". It is first **pending**, then **fulfilled** (success) or **rejected** (error).\n\n```js\nconst wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));\n\nwait(1000).then(() => console.log(\"1 second passed\"));\n```\n\n## then and catch\n```js\nloadData()\n  .then(data => console.log(data))\n  .catch(error => console.log(\"Error:\", error.message));\n```\n\n## async and await\nA cleaner way to write the same thing. `await` waits for a promise **inside an async function**:\n\n```js\nasync function start() {\n  try {\n    console.log(\"Loading...\");\n    await wait(1000);\n    console.log(\"Done!\");\n  } catch (error) {\n    console.log(\"Error:\", error.message);\n  }\n}\nstart();\n```\n\n## Many promises at once\n```js\nconst results = await Promise.all([taskA(), taskB()]);\n```\n\n> `await` only works inside an `async` function (or at the top level of a module).",
   "code": "<button id=\"go\">Make tea ☕</button>\n<ol id=\"steps\"></ol>\n<script>\n  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));\n  const steps = document.getElementById(\"steps\");\n  function say(text) { steps.innerHTML += `<li>${text}</li>`; }\n\n  async function makeTea() {\n    steps.innerHTML = \"\";\n    say(\"Boil water...\");\n    await wait(1000);\n    say(\"Put the tea in the pot...\");\n    await wait(800);\n    say(\"Wait 3 minutes (1 second here)...\");\n    await wait(1000);\n    say(\"Your tea is ready! 🍵\");\n  }\n  document.getElementById(\"go\").addEventListener(\"click\", makeTea);\n  makeTea();\n</script>",
   "ex": [
    [
     "A promise that fails",
     "<p id=\"demo\"></p>\n<script>\n  function checkAge(age) {\n    return new Promise((resolve, reject) => {\n      setTimeout(() => {\n        if (age >= 18) resolve(\"Welcome!\");\n        else reject(new Error(\"Too young\"));\n      }, 500);\n    });\n  }\n  checkAge(15)\n    .then(msg => document.getElementById(\"demo\").textContent = msg)\n    .catch(err => document.getElementById(\"demo\").textContent = \"Rejected: \" + err.message);\n</script>"
    ]
   ],
   "x": [
    "Which keyword waits for a promise?",
    "let data = ___ loadData();",
    [
     "await"
    ]
   ],
   "xs": [
    [
     "Which keyword must the function have to use await?",
     "___ function start() { await wait(500); }",
     [
      "async"
     ]
    ],
    [
     "Which method handles the success of a promise?",
     "loadData().___(data => show(data));",
     [
      "then"
     ]
    ]
   ],
   "q": [
    "Which states can a promise have?",
    [
     "started, running or stopped",
     "pending, fulfilled or rejected",
     "true, false or undefined"
    ],
    1
   ]
  },
  {
   "t": "Fetch API",
   "ch": "Advanced JavaScript",
   "b": "`fetch()` loads data from the internet. It returns a **promise**.\n\n```js\nasync function loadUser() {\n  const response = await fetch(\"https://jsonplaceholder.typicode.com/users/1\");\n  const user = await response.json();\n  console.log(user.name);\n}\n```\n\n## Two steps\n1. `fetch(url)` gives a **response** (the answer of the server)\n2. `response.json()` reads the body and turns JSON into objects\n\n## Checking for errors\n`fetch` only fails when there is no connection. A \"404 Not Found\" is not an error for `fetch`, so check `response.ok`:\n\n```js\ntry {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\"Server answered \" + res.status);\n  const data = await res.json();\n} catch (error) {\n  message.textContent = \"Could not load data: \" + error.message;\n}\n```\n\n## Sending data\n```js\nawait fetch(url, {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ title: \"New task\" })\n});\n```\n\n> Data from the internet is called an **API**. Many free APIs exist: weather, countries, jokes, quotes. Some need a key; read their documentation first.",
   "code": "<button id=\"load\">Load users</button>\n<ul id=\"list\"></ul>\n<p id=\"msg\"></p>\n<script>\n  async function loadUsers() {\n    const msg = document.getElementById(\"msg\");\n    msg.textContent = \"Loading...\";\n    try {\n      const res = await fetch(\"https://jsonplaceholder.typicode.com/users\");\n      if (!res.ok) throw new Error(\"Server answered \" + res.status);\n      const users = await res.json();\n      document.getElementById(\"list\").innerHTML =\n        users.slice(0, 5).map(u => `<li>${u.name} – ${u.address.city}</li>`).join(\"\");\n      msg.textContent = `Loaded ${users.length} users.`;\n    } catch (error) {\n      msg.textContent = \"❌ Could not load data: \" + error.message;\n    }\n  }\n  document.getElementById(\"load\").addEventListener(\"click\", loadUsers);\n  loadUsers();\n</script>",
   "ex": [
    [
     "Load one item",
     "<p id=\"demo\">Loading...</p>\n<script>\n  async function loadTodo() {\n    try {\n      const res = await fetch(\"https://jsonplaceholder.typicode.com/todos/1\");\n      const todo = await res.json();\n      document.getElementById(\"demo\").textContent = `Task: \"${todo.title}\" – done: ${todo.completed}`;\n    } catch (e) {\n      document.getElementById(\"demo\").textContent = \"No internet connection: \" + e.message;\n    }\n  }\n  loadTodo();\n</script>"
    ]
   ],
   "x": [
    "Which function loads data from a URL?",
    "const res = await ___(url);",
    [
     "fetch"
    ]
   ],
   "xs": [
    [
     "Turn the response body into objects.",
     "const data = await res.___();",
     [
      "json"
     ]
    ],
    [
     "Which property tells you that the server answered with success?",
     "if (!res.___) throw new Error(\"Failed\");",
     [
      "ok"
     ]
    ]
   ],
   "q": [
    "Does fetch throw an error for \"404 Not Found\"?",
    [
     "Yes, every 404 answer becomes a catch error",
     "No, because a 404 answer is also a success",
     "No, you must check response.ok yourself"
    ],
    2
   ]
  },
  {
   "t": "Final Project: A To-Do App",
   "ch": "Advanced JavaScript",
   "b": "Congratulations – you know enough JavaScript to build real apps! This example uses almost everything from the course:\n\n- **variables** and **objects** for the data\n- **arrays** with `filter`, `map` and `forEach`\n- **functions** and **arrow functions**\n- **DOM**: `createElement`, `classList`, events\n- **forms**: reading input and `preventDefault`\n- **localStorage** and **JSON** to remember the tasks\n- **try...catch** to load safely\n\n## How it is built\n1. The data is an array: `[{ title: \"Read\", done: false }, ...]`\n2. `render()` draws the list from the array\n3. Every change (add, toggle, delete) changes the **array**, then calls `save()` and `render()`\n\n## Your turn\nOpen **Try it Yourself** and improve it:\n- add a \"Clear done\" button\n- show tasks for \"today\" and \"later\"\n- add a priority (⭐) to each task\n- count down the days until a deadline\n\n> The **course project** builds this kind of app step by step, with automatic checks. Finish it to get your certificate!",
   "code": "<style>\n  body { font-family: Arial, sans-serif; max-width: 420px; margin: 20px auto; }\n  form { display: flex; gap: 6px; }\n  input { flex: 1; padding: 8px; }\n  li { display: flex; justify-content: space-between; padding: 8px; border-bottom: 1px solid #ddd; cursor: pointer; }\n  li.done span { text-decoration: line-through; color: gray; }\n  li button { border: 0; background: none; cursor: pointer; }\n</style>\n<h2>✅ My To-Do List</h2>\n<form id=\"form\"><input id=\"field\" placeholder=\"New task\"><button>Add</button></form>\n<ul id=\"list\"></ul>\n<p id=\"info\"></p>\n<script>\n  let tasks = load();\n\n  function load() {\n    try {\n      return JSON.parse(localStorage.getItem(\"demo-tasks\")) || [{ title: \"Learn JavaScript\", done: true }, { title: \"Build my app\", done: false }];\n    } catch (e) {\n      return [];\n    }\n  }\n  function save() {\n    localStorage.setItem(\"demo-tasks\", JSON.stringify(tasks));\n  }\n  function render() {\n    const list = document.getElementById(\"list\");\n    list.innerHTML = \"\";\n    tasks.forEach((task, i) => {\n      const li = document.createElement(\"li\");\n      li.classList.toggle(\"done\", task.done);\n      li.innerHTML = \"<span></span><button title='Delete'>🗑️</button>\";\n      li.querySelector(\"span\").textContent = task.title;\n      li.addEventListener(\"click\", () => { task.done = !task.done; save(); render(); });\n      li.querySelector(\"button\").addEventListener(\"click\", (e) => {\n        e.stopPropagation();\n        tasks.splice(i, 1); save(); render();\n      });\n      list.append(li);\n    });\n    const done = tasks.filter(t => t.done).length;\n    document.getElementById(\"info\").textContent = `${done} of ${tasks.length} done`;\n  }\n  document.getElementById(\"form\").addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n    const field = document.getElementById(\"field\");\n    if (field.value.trim() === \"\") return;\n    tasks.push({ title: field.value.trim(), done: false });\n    field.value = \"\";\n    save();\n    render();\n  });\n  render();\n</script>",
   "x": [
    "Which method stops a click from reaching the parent element?",
    "e.___();",
    [
     "stopPropagation"
    ]
   ],
   "xs": [
    [
     "Which method keeps only the done tasks?",
     "tasks.___(t => t.done)",
     [
      "filter"
     ]
    ]
   ],
   "q": [
    "What should you do after finishing this course?",
    [
     "Finish the course project and take the test",
     "Delete all JavaScript files from your computer",
     "Learn nothing new for a whole year"
    ],
    0
   ]
  }
 ]
});
