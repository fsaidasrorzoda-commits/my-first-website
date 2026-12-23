ECO.course("python", {
 "name": "Python",
 "icon": "🐍",
 "run": "python",
 "full": true,
 "desc": [
  "Learn Python from the first print() to data science and artificial intelligence.",
  "Изучите Python: от первого print() до анализа данных и ИИ.",
  "Python-ро аз аввалин print() то таҳлили маълумот ва зеҳни сунъӣ омӯзед."
 ],
 "lessons": [
  {
   "t": "Python Introduction",
   "ch": "Python Basics",
   "b": "**Python** is one of the most popular programming languages in the world. It is easy to read, so it is perfect for beginners – and powerful enough for Google, Instagram, NASA and almost every AI project.\n\n## What can Python do?\n- Build websites and web servers\n- Automate boring tasks (rename 1000 files in a second)\n- Analyse data and draw charts\n- Create games\n- Power **artificial intelligence** and machine learning\n\n## Why Python?\n- The code looks almost like English\n- It needs fewer lines than many other languages\n- It has a huge collection of free libraries\n\n## Your first program\n```python\nprint(\"Hello, World!\")\n```\n\n`print()` shows text on the screen. Text must be inside quotes.\n\n> In ECOCODE, Python runs right in your browser. The first run takes a few seconds because Python is loading.",
   "code": "print(\"Hello, World!\")\nprint(\"Salom, Python!\")\nprint(2 + 3)",
   "ex": [
    [
     "Many values in one print",
     "print(\"I am\", 13, \"years old\")\nprint(\"Python\", \"is\", \"fun\", sep=\" - \")"
    ],
    [
     "A small calculation",
     "price = 25\ncount = 4\nprint(\"Total:\", price * count, \"somoni\")"
    ]
   ],
   "x": [
    "Which function shows text on the screen?",
    "___(\"Hello\")",
    [
     "print"
    ]
   ],
   "xs": [
    [
     "Text in Python must be written inside ___.",
     "print(___Salom\")",
     [
      "\"",
      "'"
     ]
    ]
   ],
   "q": [
    "Which of these is NOT something Python is used for?",
    [
     "Analysing data and drawing charts",
     "Building the walls of a real house",
     "Creating artificial intelligence"
    ],
    1
   ]
  },
  {
   "t": "Syntax and Indentation",
   "ch": "Python Basics",
   "b": "## One statement per line\nPython runs code line by line, from top to bottom. You do not need a semicolon at the end of a line.\n\n```python\nprint(\"First\")\nprint(\"Second\")\n```\n\n## Indentation matters!\nOther languages use `{ }` to make blocks. Python uses **indentation** – spaces at the start of a line:\n\n```python\nif 5 > 2:\n    print(\"Five is bigger than two\")\n    print(\"This line is also inside the if\")\nprint(\"This line is outside\")\n```\n\n- Use **4 spaces** for each level (most editors do it when you press Tab)\n- All lines in one block must have the **same** indentation\n- A line that ends with `:` starts a new block\n\n## Indentation errors\n```python\nif 5 > 2:\nprint(\"Wrong\")   # IndentationError\n```\n\n## Case sensitive\n`print` works, but `Print` and `PRINT` do not. `name` and `Name` are different variables.",
   "code": "temperature = 32\nif temperature > 30:\n    print(\"It is hot today!\")\n    print(\"Drink a lot of water.\")\nprint(\"Have a nice day.\")",
   "ex": [
    [
     "Two levels of indentation",
     "age = 15\nif age > 10:\n    print(\"Older than 10\")\n    if age > 14:\n        print(\"Older than 14 too\")"
    ]
   ],
   "x": [
    "How many spaces should one indentation level have?",
    "___ spaces",
    [
     "4",
     "four"
    ]
   ],
   "xs": [
    [
     "Which character ends the line before an indented block?",
     "if x > 5___",
     [
      ":"
     ]
    ]
   ],
   "q": [
    "What does Python use to show which lines belong to a block?",
    [
     "Curly brackets { } around the block",
     "A semicolon at the end of each line",
     "Indentation (spaces at the start of lines)"
    ],
    2
   ]
  },
  {
   "t": "Python Comments",
   "ch": "Python Basics",
   "b": "Comments are notes for people. Python ignores them.\n\n## Single-line comments\nStart with `#`:\n\n```python\n# This program greets the user\nprint(\"Salom!\")   # a comment at the end of a line\n```\n\n## Multi-line comments\nPython has no special multi-line comment. Use `#` on every line:\n\n```python\n# Line one of the comment\n# Line two of the comment\n```\n\nYou may also see a text in triple quotes. If it is not stored anywhere, Python ignores it:\n\n```python\n\"\"\"\nThis text is ignored\nwhen it is not used.\n\"\"\"\n```\n\n## Switching code off\n```python\n# print(\"This line does not run\")\n```",
   "code": "# Calculate the area of a rectangle\nwidth = 8    # in metres\nheight = 5   # in metres\nprint(\"Area:\", width * height)   # 40",
   "ex": [
    [
     "Switching a line off",
     "print(\"Visible\")\n# print(\"Hidden\")\nprint(\"Visible too\")"
    ]
   ],
   "x": [
    "Which character starts a comment in Python?",
    "___ This is a comment",
    [
     "#"
    ]
   ],
   "q": [
    "What happens to a comment when the program runs?",
    [
     "Python ignores it",
     "Python prints it on the screen",
     "Python shows an error"
    ],
    0
   ]
  },
  {
   "t": "Python Variables",
   "ch": "Python Basics",
   "b": "A **variable** is a name that stores a value. You create it the moment you assign a value with `=`:\n\n```python\nname = \"Madina\"\nage = 13\n```\n\nThere is no special keyword – just a name, `=` and a value.\n\n## Changing values\n```python\nscore = 10\nscore = score + 5   # now 15\nscore = \"done\"      # a variable can even change its type\n```\n\n## Naming rules\n- Letters, digits and `_` only\n- Cannot start with a digit\n- Case sensitive: `age` and `Age` are different\n- Cannot be a Python keyword like `if`, `for`, `class`\n\nPython programmers use **snake_case**: `first_name`, `total_price`, `is_ready`.\n\n## Many variables at once\n```python\nx, y, z = 1, 2, 3\na = b = c = 0\n```\n\n## Swapping\n```python\nx, y = y, x\n```",
   "code": "city = \"Dushanbe\"\nstudents = 28\nstudents = students + 2\nprint(city, \"class has\", students, \"students\")",
   "ex": [
    [
     "Many variables in one line",
     "name, age, grade = \"Ali\", 13, 7\nprint(name, age, grade)"
    ],
    [
     "Swap two values",
     "a = \"apple\"\nb = \"banana\"\na, b = b, a\nprint(a, b)"
    ]
   ],
   "x": [
    "Create a variable called age with the value 12.",
    "___ = 12",
    [
     "age"
    ]
   ],
   "xs": [
    [
     "Write \"total price\" as a Python variable name (snake_case).",
     "___ = 100",
     [
      "total_price"
     ]
    ]
   ],
   "q": [
    "Which variable name is valid?",
    [
     "1st_name",
     "first_name",
     "first-name"
    ],
    1
   ]
  },
  {
   "t": "Data Types",
   "ch": "Python Basics",
   "b": "Every value has a **type**. The main built-in types:\n\n| Type | Name | Example |\n|---|---|---|\n| `str` | text (string) | `\"Salom\"` |\n| `int` | whole number | `42` |\n| `float` | decimal number | `3.14` |\n| `bool` | True or False | `True` |\n| `list` | ordered list | `[1, 2, 3]` |\n| `tuple` | list that cannot change | `(1, 2)` |\n| `dict` | key-value pairs | `{\"name\": \"Ali\"}` |\n| `set` | unique items | `{1, 2, 3}` |\n| `NoneType` | no value | `None` |\n\n## type()\n```python\ntype(\"hi\")     # <class 'str'>\ntype(5)        # <class 'int'>\ntype(5.0)      # <class 'float'>\ntype(True)     # <class 'bool'>\n```\n\n## isinstance()\nChecks if a value has a type:\n\n```python\nisinstance(5, int)   # True\n```",
   "code": "values = [\"Dushanbe\", 2026, 3.5, True, None, [1, 2], {\"a\": 1}]\nfor v in values:\n    print(repr(v), \"->\", type(v).__name__)",
   "ex": [
    [
     "Check a type",
     "age = 13\nprint(isinstance(age, int))\nprint(isinstance(age, str))"
    ]
   ],
   "x": [
    "Which function tells you the type of a value?",
    "___(42)",
    [
     "type"
    ]
   ],
   "xs": [
    [
     "What is the type of 3.14?",
     "<class '___'>",
     [
      "float"
     ]
    ],
    [
     "What is the type of True?",
     "<class '___'>",
     [
      "bool"
     ]
    ]
   ],
   "q": [
    "What is type([1, 2, 3])?",
    [
     "tuple",
     "dict",
     "list"
    ],
    2
   ]
  },
  {
   "t": "Numbers and Math",
   "ch": "Python Basics",
   "b": "## Number types\n```python\na = 10      # int\nb = 2.5     # float\nc = 3 + 4j  # complex (used in science)\n```\n\n## Arithmetic operators\n| Operator | Meaning | Example | Result |\n|---|---|---|---|\n| `+` | add | `7 + 2` | 9 |\n| `-` | subtract | `7 - 2` | 5 |\n| `*` | multiply | `7 * 2` | 14 |\n| `/` | divide | `7 / 2` | 3.5 |\n| `//` | floor division | `7 // 2` | 3 |\n| `%` | remainder | `7 % 2` | 1 |\n| `**` | power | `7 ** 2` | 49 |\n\n`/` always gives a float. `//` gives the whole part.\n\n## Useful functions\n```python\nabs(-7)          # 7\nround(3.14159, 2)  # 3.14\nmax(3, 9, 2)     # 9\nmin(3, 9, 2)     # 2\n```\n\n## The math module\n```python\nimport math\nmath.sqrt(49)    # 7.0\nmath.pi          # 3.14159...\nmath.floor(4.7)  # 4\nmath.ceil(4.1)   # 5\n```\n\n> Python integers can be as big as you like: `2 ** 100` works perfectly!",
   "code": "apples = 17\nfriends = 5\nprint(\"Each friend gets\", apples // friends)\nprint(\"Left over:\", apples % friends)\nprint(\"Exact share:\", apples / friends)\nprint(\"2 to the power of 10:\", 2 ** 10)",
   "ex": [
    [
     "The math module",
     "import math\nr = 5\nprint(\"Area:\", round(math.pi * r ** 2, 2))\nprint(\"Square root of 144:\", math.sqrt(144))"
    ],
    [
     "Huge numbers",
     "print(2 ** 100)"
    ]
   ],
   "x": [
    "Which operator gives the whole part of a division?",
    "7 ___ 2   # 3",
    [
     "//"
    ]
   ],
   "xs": [
    [
     "Which operator raises to a power?",
     "2 ___ 3   # 8",
     [
      "**"
     ]
    ],
    [
     "Round 3.14159 to 2 decimals.",
     "___(3.14159, 2)",
     [
      "round"
     ]
    ]
   ],
   "q": [
    "What is 10 / 4 in Python?",
    [
     "2.5",
     "2",
     "3"
    ],
    0
   ]
  },
  {
   "t": "Type Casting",
   "ch": "Python Basics",
   "b": "**Casting** means changing a value from one type to another.\n\n```python\nint(\"42\")      # 42\nint(3.9)       # 3  (cuts the decimals)\nfloat(\"2.5\")   # 2.5\nfloat(7)       # 7.0\nstr(100)       # \"100\"\nbool(0)        # False\nbool(\"hi\")     # True\n```\n\n## Why you need it\nText and numbers cannot be added together:\n\n```python\nage = 13\nprint(\"I am \" + age)        # TypeError!\nprint(\"I am \" + str(age))   # works\n```\n\nAnd values from `input()` are always text:\n\n```python\na = input(\"Number: \")   # \"5\" is a string\nb = int(a) * 2          # now 10\n```\n\n## Errors\n`int(\"hello\")` gives a `ValueError` – the text is not a number. You will learn to handle errors later.\n\n## Falsy values\nThese become `False`: `0`, `0.0`, `\"\"`, `[]`, `{}`, `None`. Everything else is `True`.",
   "code": "text_number = \"25\"\nnumber = int(text_number)\nprint(number + 5)\nprint(\"Text: \" + text_number + \"5\")\nprint(float(\"3.75\") * 2)\nprint(str(2026) + \" year\")",
   "ex": [
    [
     "True or False?",
     "for value in [0, 1, \"\", \"hi\", [], [0], None]:\n    print(repr(value), \"->\", bool(value))"
    ]
   ],
   "x": [
    "Turn the text \"42\" into a whole number.",
    "___(\"42\")",
    [
     "int"
    ]
   ],
   "xs": [
    [
     "Turn the number 7 into text.",
     "___(7)",
     [
      "str"
     ]
    ],
    [
     "What is int(3.9)?",
     "___",
     [
      "3"
     ]
    ]
   ],
   "q": [
    "What happens with \"I am \" + 13?",
    [
     "It prints \"I am 13\" because Python joins them",
     "A TypeError, because text and a number cannot be added",
     "It prints only the number 13 and ignores the text"
    ],
    1
   ]
  },
  {
   "t": "User Input",
   "ch": "Python Basics",
   "b": "`input()` asks the user to type something:\n\n```python\nname = input(\"What is your name? \")\nprint(\"Salom, \" + name + \"!\")\n```\n\n- The text inside `input()` is the question (prompt)\n- The program waits until the user presses Enter\n- The answer is **always a string**\n\n## Numbers from input\nConvert with `int()` or `float()`:\n\n```python\nage = int(input(\"Your age: \"))\nprint(\"Next year you will be\", age + 1)\n```\n\n## A small calculator\n```python\na = float(input(\"First number: \"))\nb = float(input(\"Second number: \"))\nprint(\"Sum:\", a + b)\n```\n\n> In ECOCODE a small box appears in the browser when `input()` runs. Type your answer and press OK.",
   "code": "name = input(\"What is your name? \")\nage = int(input(\"How old are you? \"))\nprint(\"Salom,\", name + \"!\")\nprint(\"In 5 years you will be\", age + 5)",
   "ex": [
    [
     "A tiny calculator",
     "a = float(input(\"First number: \"))\nb = float(input(\"Second number: \"))\nprint(\"Sum:\", a + b)\nprint(\"Product:\", a * b)"
    ]
   ],
   "x": [
    "Which function asks the user to type something?",
    "name = ___(\"Your name: \")",
    [
     "input"
    ]
   ],
   "xs": [
    [
     "Make the answer a whole number.",
     "age = ___(input(\"Age: \"))",
     [
      "int"
     ]
    ]
   ],
   "q": [
    "What type does input() always return?",
    [
     "int (a whole number)",
     "It depends on what the user types",
     "str (text)"
    ],
    2
   ]
  },
  {
   "t": "Operators",
   "ch": "Python Basics",
   "b": "## Assignment operators\n| Short | Same as |\n|---|---|\n| `x += 3` | `x = x + 3` |\n| `x -= 3` | `x = x - 3` |\n| `x *= 3` | `x = x * 3` |\n| `x /= 3` | `x = x / 3` |\n| `x //= 3` | `x = x // 3` |\n| `x **= 3` | `x = x ** 3` |\n\n> Python has no `++` or `--`. Write `x += 1`.\n\n## Comparison operators\n`==` equal, `!=` not equal, `>`, `<`, `>=`, `<=`. They give `True` or `False`.\n\n## Logical operators\n```python\nage = 15\nage > 12 and age < 18   # True – both must be true\nage < 6 or age > 65     # False – at least one must be true\nnot age > 12            # False\n```\n\n## Membership and identity\n```python\n\"a\" in \"cat\"        # True\n3 not in [1, 2]     # True\nx is None           # checks if x is the None object\n```\n\n## Order of operations\n`**` first, then `* / // %`, then `+ -`, then comparisons, then `not`, `and`, `or`. Use brackets when in doubt.",
   "code": "score = 10\nscore += 5\nscore *= 2\nprint(\"Score:\", score)\nage = 15\nprint(\"Teenager:\", age >= 13 and age <= 19)\nprint(\"Has an e:\", \"e\" in \"Python\")\nprint(\"Is 30 not in the list:\", 30 not in [10, 20])",
   "ex": [
    [
     "Brackets change the result",
     "print(2 + 3 * 4)\nprint((2 + 3) * 4)"
    ]
   ],
   "x": [
    "Add 1 to the variable count.",
    "count ___ 1",
    [
     "+="
    ]
   ],
   "xs": [
    [
     "Both conditions must be true.",
     "age > 12 ___ age < 18",
     [
      "and"
     ]
    ],
    [
     "Check if \"x\" is inside the text.",
     "\"x\" ___ text",
     [
      "in"
     ]
    ]
   ],
   "q": [
    "What is not True?",
    [
     "False",
     "True",
     "None"
    ],
    0
   ]
  },
  {
   "t": "Python Strings",
   "ch": "Strings",
   "b": "A **string** is text in quotes – single or double, both work:\n\n```python\na = \"Salom\"\nb = 'Salom'\n```\n\n## Multi-line strings\nUse three quotes:\n\n```python\npoem = \"\"\"Line one\nLine two\nLine three\"\"\"\n```\n\n## Length and characters\n```python\nword = \"Python\"\nlen(word)    # 6\nword[0]      # \"P\"  – positions start at 0\nword[-1]     # \"n\"  – negative counts from the end\n```\n\n## Joining and repeating\n```python\nfirst = \"Ali\"\nfull = first + \" \" + \"Karimov\"\nline = \"-\" * 20\n```\n\n## Looping over a string\n```python\nfor letter in \"Salom\":\n    print(letter)\n```\n\n## Checking text\n```python\n\"lom\" in \"Salom\"   # True\n```\n\n## Escape characters\n| Code | Result |\n|---|---|\n| `\\n` | new line |\n| `\\t` | tab |\n| `\\\"` | double quote |\n| `\\\\` | backslash |\n\n> Strings cannot be changed in place. `word[0] = \"J\"` gives an error. String methods always make a **new** string.",
   "code": "word = \"Tajikistan\"\nprint(\"Length:\", len(word))\nprint(\"First letter:\", word[0])\nprint(\"Last letter:\", word[-1])\nprint(\"Has 'stan':\", \"stan\" in word)\nprint(\"=\" * 20)",
   "ex": [
    [
     "Every letter on its own line",
     "for letter in \"Salom\":\n    print(letter)"
    ],
    [
     "Escape characters",
     "print(\"Line 1\\nLine 2\")\nprint(\"Name:\\tMadina\")\nprint(\"She said \\\"Salom\\\"\")"
    ]
   ],
   "x": [
    "Get the number of characters.",
    "___(text)",
    [
     "len"
    ]
   ],
   "xs": [
    [
     "Get the last character of word.",
     "word[___]",
     [
      "-1"
     ]
    ],
    [
     "Repeat \"ha\" three times.",
     "\"ha\" ___ 3",
     [
      "*"
     ]
    ]
   ],
   "q": [
    "What is \"Python\"[1]?",
    [
     "\"P\"",
     "\"y\"",
     "\"t\""
    ],
    1
   ]
  },
  {
   "t": "String Slicing",
   "ch": "Strings",
   "b": "**Slicing** cuts out a part of a string:\n\n```python\ntext[start:end]\n```\n\nThe `start` position is included, the `end` position is **not**.\n\n```python\ns = \"Hello, World\"\ns[0:5]    # \"Hello\"\ns[7:12]   # \"World\"\ns[:5]     # \"Hello\"   (from the start)\ns[7:]     # \"World\"   (to the end)\ns[-5:]    # \"World\"   (last 5)\n```\n\n## A step\n```python\ns[::2]    # every second character\ns[::-1]   # reversed!  \"dlroW ,olleH\"\n```\n\n## Slicing works on lists too\n```python\nnumbers = [10, 20, 30, 40, 50]\nnumbers[1:3]   # [20, 30]\n```\n\n## Palindromes\nA word that reads the same backwards:\n\n```python\nword = \"level\"\nprint(word == word[::-1])   # True\n```",
   "code": "s = \"Hello, World\"\nprint(s[0:5])\nprint(s[7:])\nprint(s[-5:])\nprint(s[::-1])",
   "ex": [
    [
     "Is it a palindrome?",
     "for word in [\"level\", \"python\", \"kayak\", \"radar\"]:\n    print(word, word == word[::-1])"
    ],
    [
     "Initials",
     "first = \"Firdavs\"\nlast = \"Saidov\"\nprint(first[0] + \".\" + last[0] + \".\")"
    ]
   ],
   "x": [
    "Get the first 3 characters.",
    "text[___]",
    [
     ":3",
     "0:3"
    ]
   ],
   "xs": [
    [
     "Reverse the string.",
     "text[___]",
     [
      "::-1"
     ]
    ]
   ],
   "q": [
    "What is \"Python\"[2:4]?",
    [
     "\"yth\"",
     "\"tho\"",
     "\"th\""
    ],
    2
   ]
  },
  {
   "t": "String Methods",
   "ch": "Strings",
   "b": "Strings have many built-in **methods**:\n\n## Case\n```python\n\"salom\".upper()        # \"SALOM\"\n\"SALOM\".lower()        # \"salom\"\n\"salom dunyo\".title()  # \"Salom Dunyo\"\n\"salom\".capitalize()   # \"Salom\"\n```\n\n## Cleaning\n```python\n\"  hi  \".strip()       # \"hi\"\n\"xxhixx\".strip(\"x\")    # \"hi\"\n```\n\n## Searching\n```python\ns = \"I like Python\"\ns.find(\"Python\")       # 7  (-1 if not found)\ns.count(\"i\")           # 2\ns.startswith(\"I\")      # True\ns.endswith(\"!\")        # False\n```\n\n## Replacing\n```python\ns.replace(\"like\", \"love\")   # \"I love Python\"\n```\n\n## Splitting and joining\n```python\n\"red,green,blue\".split(\",\")     # ['red', 'green', 'blue']\n\"one two three\".split()         # splits on spaces\n\"-\".join([\"a\", \"b\", \"c\"])       # \"a-b-c\"\n```\n\n## Checking content\n```python\n\"123\".isdigit()   # True\n\"abc\".isalpha()   # True\n```",
   "code": "name = \"  firdavs saidov  \"\nclean = name.strip().title()\nprint(clean)\nprint(clean.upper())\nprint(\"Words:\", clean.split())\nprint(\"Letters a:\", clean.lower().count(\"a\"))",
   "ex": [
    [
     "Replace and join",
     "sentence = \"I like apples and apples like me\"\nprint(sentence.replace(\"apples\", \"pears\"))\nprint(\" | \".join([\"Math\", \"ICT\", \"History\"]))"
    ],
    [
     "Check the input",
     "for answer in [\"42\", \"4.2\", \"abc\", \"007\"]:\n    print(answer, \"is digits only:\", answer.isdigit())"
    ]
   ],
   "x": [
    "Make all letters capital.",
    "text.___()",
    [
     "upper"
    ]
   ],
   "xs": [
    [
     "Remove spaces at both ends.",
     "text.___()",
     [
      "strip"
     ]
    ],
    [
     "Split a sentence into words.",
     "words = sentence.___()",
     [
      "split"
     ]
    ]
   ],
   "q": [
    "What does \", \".join([\"a\", \"b\"]) return?",
    [
     "\"a, b\"",
     "[\"a\", \"b\"]",
     "\"ab, \""
    ],
    0
   ]
  },
  {
   "t": "f-strings and Formatting",
   "ch": "Strings",
   "b": "**f-strings** are the easiest way to put values into text. Write `f` before the quotes and put variables in `{ }`:\n\n```python\nname = \"Laylo\"\nage = 14\nprint(f\"My name is {name} and I am {age} years old.\")\n```\n\n## Any expression works\n```python\nprice = 12.5\ncount = 3\nprint(f\"Total: {price * count} somoni\")\nprint(f\"Next year: {age + 1}\")\nprint(f\"Name in capitals: {name.upper()}\")\n```\n\n## Formatting numbers\n```python\npi = 3.14159265\nf\"{pi:.2f}\"        # \"3.14\"   – 2 decimals\nf\"{1234567:,}\"     # \"1,234,567\"\nf\"{0.85:.0%}\"      # \"85%\"\nf\"{7:03}\"          # \"007\"\n```\n\n## Aligning text\n```python\nf\"{'Ali':<10}|\"    # left, width 10\nf\"{'Ali':>10}|\"    # right\nf\"{'Ali':^10}|\"    # centre\n```\n\nThis is great for printing tables.\n\n## Debug shortcut\n```python\nx = 5\nprint(f\"{x = }\")   # prints: x = 5\n```",
   "code": "name = \"Laylo\"\nmarks = [9, 8, 10]\naverage = sum(marks) / len(marks)\nprint(f\"Student: {name}\")\nprint(f\"Marks: {marks}\")\nprint(f\"Average: {average:.2f}\")\nprint(f\"Progress: {average / 10:.0%}\")",
   "ex": [
    [
     "A neat table",
     "items = [(\"Notebook\", 8, 5), (\"Pen\", 2.5, 10), (\"Bag\", 120, 1)]\nprint(f\"{'Item':<10}{'Price':>8}{'Qty':>5}\")\nfor name, price, qty in items:\n    print(f\"{name:<10}{price:>8.2f}{qty:>5}\")"
    ]
   ],
   "x": [
    "Which letter goes before the quotes of an f-string?",
    "print(___\"Hi {name}\")",
    [
     "f"
    ]
   ],
   "xs": [
    [
     "Show a number with exactly 2 decimals.",
     "f\"{x:___}\"",
     [
      ".2f"
     ]
    ]
   ],
   "q": [
    "What does f\"{2 + 3}\" give?",
    [
     "\"2 + 3\"",
     "\"5\"",
     "\"{2 + 3}\""
    ],
    1
   ]
  },
  {
   "t": "Booleans and Comparisons",
   "ch": "Conditions and Loops",
   "b": "A **Boolean** is `True` or `False` (with a capital letter!).\n\n## Comparison operators\n| Operator | Meaning | Example |\n|---|---|---|\n| `==` | equal | `5 == 5` → True |\n| `!=` | not equal | `5 != 3` → True |\n| `>` | greater | `7 > 3` → True |\n| `<` | less | `7 < 3` → False |\n| `>=` | greater or equal | `5 >= 5` → True |\n| `<=` | less or equal | `4 <= 3` → False |\n\n> `=` assigns a value. `==` compares two values. Mixing them up is a very common mistake.\n\n## Chained comparisons\nPython lets you write ranges like in math:\n\n```python\nage = 15\n13 <= age <= 19   # True\n```\n\n## Comparing strings\n```python\n\"apple\" == \"Apple\"   # False – case matters\n\"apple\" < \"banana\"   # True – alphabetical order\n```\n\n## Storing results\n```python\npassed = mark >= 5\n```",
   "code": "mark = 8\nprint(\"mark == 8:\", mark == 8)\nprint(\"mark > 9:\", mark > 9)\nprint(\"mark != 10:\", mark != 10)\nprint(\"between 5 and 10:\", 5 <= mark <= 10)",
   "ex": [
    [
     "Compare text",
     "print(\"apple\" == \"Apple\")\nprint(\"apple\".lower() == \"Apple\".lower())\nprint(\"apple\" < \"banana\")"
    ]
   ],
   "x": [
    "Which operator checks if two values are equal?",
    "if a ___ b:",
    [
     "=="
    ]
   ],
   "xs": [
    [
     "Which operator means \"not equal\"?",
     "if a ___ b:",
     [
      "!="
     ]
    ]
   ],
   "q": [
    "What is 3 < 5 < 4?",
    [
     "True",
     "An error",
     "False"
    ],
    2
   ]
  },
  {
   "t": "if, elif and else",
   "ch": "Conditions and Loops",
   "b": "`if` runs a block only when the condition is `True`:\n\n```python\nif temperature > 30:\n    print(\"Hot!\")\n```\n\n## else\n```python\nif mark >= 5:\n    print(\"Passed\")\nelse:\n    print(\"Try again\")\n```\n\n## elif (else if)\nChecks more conditions. Only the **first** true block runs:\n\n```python\nif mark >= 9:\n    grade = \"Excellent\"\nelif mark >= 7:\n    grade = \"Good\"\nelif mark >= 5:\n    grade = \"Satisfactory\"\nelse:\n    grade = \"Not passed\"\n```\n\n## Short if (conditional expression)\n```python\nstatus = \"adult\" if age >= 18 else \"child\"\n```\n\n## Nested if\n```python\nif age >= 12:\n    if has_ticket:\n        print(\"Welcome\")\n```\n\n## pass\nAn empty block is not allowed. Use `pass` as a placeholder:\n\n```python\nif x > 0:\n    pass   # do this later\n```",
   "code": "mark = 8\nif mark >= 9:\n    grade = \"Excellent\"\nelif mark >= 7:\n    grade = \"Good\"\nelif mark >= 5:\n    grade = \"Satisfactory\"\nelse:\n    grade = \"Not passed\"\nprint(f\"Mark {mark}: {grade}\")",
   "ex": [
    [
     "Grades for many marks",
     "for mark in [10, 8, 6, 3]:\n    if mark >= 9:\n        grade = \"Excellent\"\n    elif mark >= 7:\n        grade = \"Good\"\n    elif mark >= 5:\n        grade = \"Satisfactory\"\n    else:\n        grade = \"Not passed\"\n    print(mark, grade)"
    ],
    [
     "Short if",
     "age = 16\nprint(\"adult\" if age >= 18 else \"child\")"
    ]
   ],
   "x": [
    "Check another condition after if.",
    "___ mark >= 7:",
    [
     "elif"
    ]
   ],
   "xs": [
    [
     "Run code when no condition is true.",
     "___:",
     [
      "else"
     ]
    ]
   ],
   "q": [
    "mark = 10. Which block runs? if mark >= 5: A / elif mark >= 9: B",
    [
     "A, because it is the first true condition",
     "B, because it is the more exact condition",
     "Both A and B run one after the other"
    ],
    0
   ]
  },
  {
   "t": "match (Pattern Matching)",
   "ch": "Conditions and Loops",
   "b": "`match` compares one value with many cases. It was added in Python 3.10.\n\n```python\nday = 3\nmatch day:\n    case 1:\n        name = \"Monday\"\n    case 2:\n        name = \"Tuesday\"\n    case 3:\n        name = \"Wednesday\"\n    case _:\n        name = \"Another day\"\n```\n\n- `case _:` matches **anything** – like `else`\n- Only one case runs, no `break` is needed\n\n## Many values in one case\n```python\nmatch month:\n    case 12 | 1 | 2:\n        season = \"Winter\"\n    case 6 | 7 | 8:\n        season = \"Summer\"\n    case _:\n        season = \"Spring or autumn\"\n```\n\n## Matching text\n```python\nmatch command:\n    case \"start\":\n        print(\"Starting...\")\n    case \"stop\":\n        print(\"Stopping...\")\n    case _:\n        print(\"Unknown command\")\n```",
   "code": "for month in [1, 4, 7, 10]:\n    match month:\n        case 12 | 1 | 2:\n            season = \"Winter\"\n        case 3 | 4 | 5:\n            season = \"Spring\"\n        case 6 | 7 | 8:\n            season = \"Summer\"\n        case _:\n            season = \"Autumn\"\n    print(month, season)",
   "ex": [
    [
     "Commands",
     "for command in [\"start\", \"stop\", \"jump\"]:\n    match command:\n        case \"start\":\n            print(\"Starting the game\")\n        case \"stop\":\n            print(\"Game over\")\n        case _:\n            print(\"Unknown command:\", command)"
    ]
   ],
   "x": [
    "Which keyword starts a case?",
    "___ 1:",
    [
     "case"
    ]
   ],
   "xs": [
    [
     "Which case matches anything?",
     "case ___:",
     [
      "_"
     ]
    ]
   ],
   "q": [
    "How do you match 1 or 2 in one case?",
    [
     "case 1 or 2:",
     "case 1 | 2:",
     "case [1, 2]:"
    ],
    1
   ]
  },
  {
   "t": "while Loops",
   "ch": "Conditions and Loops",
   "b": "A `while` loop repeats **as long as** the condition is true:\n\n```python\ncount = 1\nwhile count <= 5:\n    print(count)\n    count += 1\n```\n\n> Something inside the loop must change the condition. Otherwise the loop never stops!\n\n## When to use while\nWhen you do not know in advance how many rounds you need:\n\n```python\nsavings = 0\nweeks = 0\nwhile savings < 500:\n    savings += 60\n    weeks += 1\nprint(weeks)   # 9\n```\n\n## while with else\nThe `else` block runs when the condition becomes false (not after `break`):\n\n```python\nn = 3\nwhile n > 0:\n    n -= 1\nelse:\n    print(\"Done\")\n```\n\n## Asking until the answer is right\n```python\nanswer = \"\"\nwhile answer != \"python\":\n    answer = input(\"Guess the language: \").lower()\nprint(\"Correct!\")\n```",
   "code": "savings = 0\nweeks = 0\nwhile savings < 500:\n    savings += 60\n    weeks += 1\nprint(f\"After {weeks} weeks you have {savings} somoni\")",
   "ex": [
    [
     "Countdown",
     "n = 5\nwhile n > 0:\n    print(n)\n    n -= 1\nprint(\"Start! 🚀\")"
    ],
    [
     "Digits of a number",
     "number = 2026\ntotal = 0\nwhile number > 0:\n    total += number % 10\n    number //= 10\nprint(\"Sum of digits:\", total)"
    ]
   ],
   "x": [
    "Repeat as long as x is less than 10.",
    "___ x < 10:",
    [
     "while"
    ]
   ],
   "q": [
    "Why can a while loop run forever?",
    [
     "Python stops every loop after 100 rounds",
     "A while loop always needs a break",
     "The condition never becomes False"
    ],
    2
   ]
  },
  {
   "t": "for Loops and range()",
   "ch": "Conditions and Loops",
   "b": "A `for` loop goes through every item of a sequence:\n\n```python\nfor fruit in [\"apple\", \"pear\", \"grape\"]:\n    print(fruit)\n\nfor letter in \"Salom\":\n    print(letter)\n```\n\n## range()\n`range()` makes a sequence of numbers:\n\n```python\nrange(5)          # 0, 1, 2, 3, 4\nrange(1, 6)       # 1, 2, 3, 4, 5\nrange(0, 20, 5)   # 0, 5, 10, 15\nrange(10, 0, -1)  # 10, 9, ... 1\n```\n\nThe end number is **not** included.\n\n```python\nfor i in range(1, 6):\n    print(i)\n```\n\n## Building a result\n```python\ntotal = 0\nfor n in range(1, 101):\n    total += n\nprint(total)   # 5050\n```\n\n## Loop variable not needed?\nUse `_`:\n\n```python\nfor _ in range(3):\n    print(\"Hip hip hooray!\")\n```",
   "code": "for i in range(1, 11):\n    print(f\"7 x {i} = {7 * i}\")",
   "ex": [
    [
     "Sum from 1 to 100",
     "total = 0\nfor n in range(1, 101):\n    total += n\nprint(total)"
    ],
    [
     "Count vowels",
     "text = \"Programming in Python is fun\"\nvowels = 0\nfor letter in text.lower():\n    if letter in \"aeiou\":\n        vowels += 1\nprint(\"Vowels:\", vowels)"
    ]
   ],
   "x": [
    "Loop from 0 to 4.",
    "for i in ___(5):",
    [
     "range"
    ]
   ],
   "xs": [
    [
     "Complete the for loop.",
     "for fruit ___ fruits:",
     [
      "in"
     ]
    ]
   ],
   "q": [
    "Which numbers does range(2, 6) give?",
    [
     "2, 3, 4, 5",
     "2, 3, 4, 5, 6",
     "3, 4, 5, 6"
    ],
    0
   ]
  },
  {
   "t": "break, continue and Nested Loops",
   "ch": "Conditions and Loops",
   "b": "## break – stop the loop\n```python\nfor n in range(1, 100):\n    if n * n > 50:\n        print(\"First square over 50:\", n * n)\n        break\n```\n\n## continue – skip to the next round\n```python\nfor n in range(1, 11):\n    if n % 2 == 0:\n        continue\n    print(n)   # 1 3 5 7 9\n```\n\n## else on a for loop\nRuns only if the loop was **not** stopped with `break` – great for searching:\n\n```python\nfor name in names:\n    if name.startswith(\"Z\"):\n        print(\"Found\", name)\n        break\nelse:\n    print(\"No name with Z\")\n```\n\n## Nested loops\nA loop inside a loop:\n\n```python\nfor row in range(1, 4):\n    for col in range(1, 4):\n        print(row * col, end=\" \")\n    print()\n```\n\n`end=\" \"` keeps `print` on the same line.",
   "code": "for row in range(1, 6):\n    for col in range(1, 6):\n        print(f\"{row * col:3}\", end=\" \")\n    print()",
   "ex": [
    [
     "Find with break and else",
     "names = [\"Ali\", \"Sino\", \"Umed\", \"Nigina\"]\nfor name in names:\n    if name.startswith(\"N\"):\n        print(\"Found:\", name)\n        break\nelse:\n    print(\"Nobody found\")"
    ],
    [
     "Skip with continue",
     "for n in range(1, 16):\n    if n % 3 == 0:\n        continue\n    print(n, end=\" \")"
    ]
   ],
   "x": [
    "Stop the loop immediately.",
    "if found:\n    ___",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "Skip to the next round.",
     "if n == 3:\n    ___",
     [
      "continue"
     ]
    ]
   ],
   "q": [
    "When does the else of a for loop run?",
    [
     "Every time the loop runs a round",
     "When the loop ends without break",
     "Only when the list is empty"
    ],
    1
   ]
  },
  {
   "t": "Python Lists",
   "ch": "Data Structures",
   "b": "A **list** stores many values in order, in square brackets:\n\n```python\nfruits = [\"apple\", \"pear\", \"grape\"]\nmarks = [9, 7, 10, 8]\nmixed = [\"Ali\", 13, True]\n```\n\n## Reading items\n```python\nfruits[0]     # \"apple\"\nfruits[-1]    # \"grape\" – the last one\nfruits[0:2]   # [\"apple\", \"pear\"]\nlen(fruits)   # 3\n```\n\n## Changing items\n```python\nfruits[1] = \"peach\"\n```\n\n## Checking\n```python\n\"apple\" in fruits   # True\n```\n\n## Looping\n```python\nfor fruit in fruits:\n    print(fruit)\n```\n\n## Useful functions\n```python\nsum(marks)    # 34\nmax(marks)    # 10\nmin(marks)    # 7\nsorted(marks) # [7, 8, 9, 10] – a new list\n```\n\n## Lists inside lists\n```python\ntable = [[1, 2, 3], [4, 5, 6]]\ntable[1][2]   # 6\n```",
   "code": "subjects = [\"Math\", \"ICT\", \"English\", \"History\"]\nsubjects[2] = \"Russian\"\nprint(subjects)\nprint(\"First:\", subjects[0], \"| Last:\", subjects[-1])\nmarks = [9, 7, 10, 8]\nprint(\"Total:\", sum(marks), \"| Average:\", sum(marks) / len(marks))",
   "ex": [
    [
     "A table",
     "table = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nfor row in table:\n    print(row)\nprint(\"Middle:\", table[1][1])"
    ]
   ],
   "x": [
    "Get the first item of the list.",
    "fruits[___]",
    [
     "0"
    ]
   ],
   "xs": [
    [
     "How many items are in the list?",
     "___(fruits)",
     [
      "len"
     ]
    ],
    [
     "Add up all numbers in a list.",
     "___(marks)",
     [
      "sum"
     ]
    ]
   ],
   "q": [
    "What is [5, 8, 2][-1]?",
    [
     "5",
     "8",
     "2"
    ],
    2
   ]
  },
  {
   "t": "List Methods",
   "ch": "Data Structures",
   "b": "## Adding\n```python\nfruits.append(\"melon\")          # at the end\nfruits.insert(0, \"kiwi\")        # at position 0\nfruits.extend([\"fig\", \"lime\"])  # many at once\n```\n\n## Removing\n```python\nfruits.remove(\"pear\")   # by value (first match)\nlast = fruits.pop()     # removes and returns the last item\nfirst = fruits.pop(0)   # removes position 0\ndel fruits[1]           # delete by position\nfruits.clear()          # empty the list\n```\n\n## Searching and counting\n```python\nnums = [3, 1, 3, 2]\nnums.index(2)    # 3\nnums.count(3)    # 2\n```\n\n## Sorting\n```python\nnums.sort()                # changes the list: [1, 2, 3, 3]\nnums.sort(reverse=True)    # big to small\nwords.sort(key=len)        # by length\nnums.reverse()             # reverses the list\n```\n\n`sorted(nums)` returns a **new** sorted list and keeps the original.\n\n## Copying\n```python\ncopy = fruits.copy()   # or fruits[:]\nsame = fruits          # NOT a copy – the same list with two names\n```",
   "code": "queue = [\"Ali\", \"Sino\", \"Umed\"]\nqueue.append(\"Nigina\")\nserved = queue.pop(0)\nqueue.insert(0, \"Teacher\")\nqueue.remove(\"Umed\")\nprint(\"Served:\", served)\nprint(\"Queue now:\", queue)",
   "ex": [
    [
     "Sort in different ways",
     "words = [\"banana\", \"kiwi\", \"apple\", \"fig\"]\nprint(sorted(words))\nprint(sorted(words, key=len))\nprint(sorted(words, reverse=True))"
    ],
    [
     "Copy or the same list?",
     "a = [1, 2, 3]\nsame = a\ncopy = a.copy()\na.append(4)\nprint(\"same:\", same, \"copy:\", copy)"
    ]
   ],
   "x": [
    "Add an item at the end.",
    "fruits.___(\"melon\")",
    [
     "append"
    ]
   ],
   "xs": [
    [
     "Remove and return the last item.",
     "last = fruits.___()",
     [
      "pop"
     ]
    ],
    [
     "Sort the list itself.",
     "marks.___()",
     [
      "sort"
     ]
    ]
   ],
   "q": [
    "What is the difference between sort() and sorted()?",
    [
     "sort() changes the list, sorted() returns a new list",
     "sorted() changes the list, sort() returns a new list",
     "There is no difference between them"
    ],
    0
   ]
  },
  {
   "t": "Tuples",
   "ch": "Data Structures",
   "b": "A **tuple** is like a list that **cannot be changed**. It uses round brackets:\n\n```python\npoint = (3, 5)\ncolors = (\"red\", \"green\", \"blue\")\nsingle = (\"one\",)   # a tuple with one item needs a comma\n```\n\n## Reading\nLike lists: `point[0]`, `colors[-1]`, `len(colors)`, slicing, `in`, loops.\n\n## Cannot change\n```python\npoint[0] = 10   # TypeError\n```\n\n## Why use tuples?\n- Data that should stay the same: coordinates, dates, settings\n- They are a bit faster\n- They can be keys in a dictionary\n\n## Unpacking\n```python\nx, y = point\nname, age, city = (\"Ali\", 13, \"Hisor\")\n```\n\n## Functions return tuples\n```python\ndef min_max(numbers):\n    return min(numbers), max(numbers)\n\nlow, high = min_max([4, 9, 1])\n```",
   "code": "birthday = (2013, 5, 20)\nyear, month, day = birthday\nprint(f\"Born on {day}.{month}.{year}\")\nprint(\"Tuple length:\", len(birthday))\ncities = (\"Dushanbe\", \"Khujand\", \"Bokhtar\")\nprint(\"Khujand\" in cities)",
   "ex": [
    [
     "A tuple cannot change",
     "point = (3, 5)\ntry:\n    point[0] = 10\nexcept TypeError as error:\n    print(\"Error:\", error)"
    ]
   ],
   "x": [
    "Which brackets make a tuple?",
    "point = ___3, 5)",
    [
     "("
    ]
   ],
   "xs": [
    [
     "Unpack the tuple into x and y.",
     "x, y = ___",
     [
      "point"
     ]
    ]
   ],
   "q": [
    "Which line makes a tuple with one item?",
    [
     "t = (\"one\")",
     "t = (\"one\",)",
     "t = [\"one\"]"
    ],
    1
   ]
  },
  {
   "t": "Sets",
   "ch": "Data Structures",
   "b": "A **set** stores **unique** items with no order, in curly brackets:\n\n```python\ncolors = {\"red\", \"green\", \"blue\"}\nnumbers = set([1, 2, 2, 3, 3, 3])   # {1, 2, 3}\nempty = set()                        # {} would be an empty dict!\n```\n\n## Removing duplicates\n```python\nnames = [\"Ali\", \"Sino\", \"Ali\", \"Umed\", \"Sino\"]\nunique = set(names)   # {'Ali', 'Sino', 'Umed'}\n```\n\n## Adding and removing\n```python\ncolors.add(\"yellow\")\ncolors.discard(\"red\")   # no error if missing\n```\n\n## Set math\n```python\na = {1, 2, 3, 4}\nb = {3, 4, 5}\na | b   # union: {1, 2, 3, 4, 5}\na & b   # intersection: {3, 4}\na - b   # difference: {1, 2}\na ^ b   # in one but not both: {1, 2, 5}\n```\n\n## Fast checking\n`\"red\" in colors` is very fast, even for huge sets.",
   "code": "football = {\"Ali\", \"Umed\", \"Sino\", \"Bahrom\"}\nchess = {\"Sino\", \"Nigina\", \"Umed\"}\nprint(\"Both clubs:\", sorted(football & chess))\nprint(\"Any club:\", sorted(football | chess))\nprint(\"Only football:\", sorted(football - chess))",
   "ex": [
    [
     "Remove duplicates",
     "answers = [\"yes\", \"no\", \"yes\", \"maybe\", \"no\", \"yes\"]\nprint(set(answers))\nprint(\"Different answers:\", len(set(answers)))"
    ]
   ],
   "x": [
    "Which function makes an empty set?",
    "empty = ___()",
    [
     "set"
    ]
   ],
   "xs": [
    [
     "Add an item to a set.",
     "colors.___(\"pink\")",
     [
      "add"
     ]
    ],
    [
     "Items in both sets (intersection).",
     "a ___ b",
     [
      "&"
     ]
    ]
   ],
   "q": [
    "What is len({1, 1, 2, 2, 3})?",
    [
     "5",
     "2",
     "3"
    ],
    2
   ]
  },
  {
   "t": "Dictionaries",
   "ch": "Data Structures",
   "b": "A **dictionary** stores **key: value** pairs:\n\n```python\npupil = {\n    \"name\": \"Sitora\",\n    \"age\": 13,\n    \"grade\": 7\n}\n```\n\n## Reading\n```python\npupil[\"name\"]            # \"Sitora\"\npupil.get(\"city\")        # None – no error if missing\npupil.get(\"city\", \"?\")   # \"?\" – a default value\n```\n\n## Changing, adding, deleting\n```python\npupil[\"age\"] = 14\npupil[\"city\"] = \"Hisor\"\ndel pupil[\"grade\"]\npupil.pop(\"city\")\n```\n\n## Checking keys\n```python\n\"name\" in pupil   # True\n```\n\n## Looping\n```python\nfor key in pupil:\n    print(key, pupil[key])\n\nfor key, value in pupil.items():\n    print(key, \"=\", value)\n\npupil.keys()     # all keys\npupil.values()   # all values\n```\n\n## Counting with a dictionary\n```python\ncounts = {}\nfor word in [\"a\", \"b\", \"a\"]:\n    counts[word] = counts.get(word, 0) + 1\n# {'a': 2, 'b': 1}\n```",
   "code": "pupil = {\"name\": \"Sitora\", \"age\": 13, \"grade\": 7}\npupil[\"age\"] += 1\npupil[\"city\"] = \"Hisor\"\nfor key, value in pupil.items():\n    print(f\"{key:>6}: {value}\")\nprint(\"Phone:\", pupil.get(\"phone\", \"not known\"))",
   "ex": [
    [
     "Count words",
     "text = \"the cat and the dog and the bird\"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)"
    ],
    [
     "A dictionary of lists",
     "marks = {\"Ali\": [9, 8], \"Sino\": [10, 9, 10]}\nmarks[\"Ali\"].append(7)\nfor name, m in marks.items():\n    print(name, sum(m) / len(m))"
    ]
   ],
   "x": [
    "Read a value safely (no error if missing).",
    "pupil.___(\"city\")",
    [
     "get"
    ]
   ],
   "xs": [
    [
     "Loop over keys and values together.",
     "for k, v in pupil.___():",
     [
      "items"
     ]
    ],
    [
     "Delete a key.",
     "___ pupil[\"age\"]",
     [
      "del"
     ]
    ]
   ],
   "q": [
    "What does {\"a\": 1}[\"b\"] do?",
    [
     "It raises a KeyError",
     "It returns None",
     "It returns 0"
    ],
    0
   ]
  },
  {
   "t": "List and Dictionary Comprehensions",
   "ch": "Data Structures",
   "b": "A **comprehension** builds a list in one line:\n\n```python\nsquares = [n * n for n in range(1, 6)]\n# [1, 4, 9, 16, 25]\n```\n\nIt is the same as:\n\n```python\nsquares = []\nfor n in range(1, 6):\n    squares.append(n * n)\n```\n\n## With a condition\n```python\nevens = [n for n in range(20) if n % 2 == 0]\npassed = [m for m in marks if m >= 5]\n```\n\n## Changing every item\n```python\nnames = [\"ali\", \"sino\"]\nnice = [n.title() for n in names]   # ['Ali', 'Sino']\n```\n\n## Dictionary comprehension\n```python\nsquares = {n: n * n for n in range(1, 4)}   # {1: 1, 2: 4, 3: 9}\n```\n\n## Set comprehension\n```python\nlengths = {len(w) for w in [\"hi\", \"cat\", \"dog\"]}   # {2, 3}\n```\n\n> Keep comprehensions short. If it gets hard to read, use a normal loop.",
   "code": "marks = [9, 4, 10, 3, 7, 8]\npassed = [m for m in marks if m >= 5]\ndoubled = [m * 2 for m in marks]\ngrades = {m: (\"pass\" if m >= 5 else \"fail\") for m in marks}\nprint(passed)\nprint(doubled)\nprint(grades)",
   "ex": [
    [
     "Words and lengths",
     "words = [\"python\", \"is\", \"really\", \"fun\"]\nprint({w: len(w) for w in words})\nprint([w.upper() for w in words if len(w) > 2])"
    ]
   ],
   "x": [
    "Complete the list comprehension.",
    "squares = [n * n ___ n in range(5)]",
    [
     "for"
    ]
   ],
   "xs": [
    [
     "Keep only even numbers.",
     "evens = [n for n in nums ___ n % 2 == 0]",
     [
      "if"
     ]
    ]
   ],
   "q": [
    "What is [x + 1 for x in [1, 2, 3]]?",
    [
     "[1, 2, 3, 1]",
     "[2, 3, 4]",
     "6"
    ],
    1
   ]
  },
  {
   "t": "enumerate, zip and Unpacking",
   "ch": "Data Structures",
   "b": "## enumerate – index and item together\n```python\nfor i, fruit in enumerate([\"apple\", \"pear\"]):\n    print(i, fruit)          # 0 apple, 1 pear\n\nfor n, name in enumerate(names, start=1):\n    print(f\"{n}. {name}\")\n```\n\n## zip – walk through lists side by side\n```python\nnames = [\"Ali\", \"Sino\", \"Umed\"]\nmarks = [9, 10, 8]\nfor name, mark in zip(names, marks):\n    print(name, mark)\n\npairs = dict(zip(names, marks))   # {'Ali': 9, ...}\n```\n\n## Unpacking with *\n```python\nfirst, *rest = [1, 2, 3, 4]   # first = 1, rest = [2, 3, 4]\n*start, last = [1, 2, 3, 4]   # last = 4\n```\n\n## Spreading lists\n```python\na = [1, 2]\nb = [*a, 3, 4]       # [1, 2, 3, 4]\nprint(*a)            # prints: 1 2\n```\n\n## any() and all()\n```python\nany(m < 5 for m in marks)    # True if at least one fails\nall(m >= 5 for m in marks)   # True if all passed\n```",
   "code": "names = [\"Ali\", \"Sino\", \"Umed\"]\nmarks = [9, 10, 8]\nfor n, (name, mark) in enumerate(zip(names, marks), start=1):\n    print(f\"{n}. {name}: {mark}\")\nprint(dict(zip(names, marks)))\nprint(\"Everyone passed:\", all(m >= 5 for m in marks))",
   "ex": [
    [
     "Unpacking with *",
     "first, *middle, last = [10, 20, 30, 40, 50]\nprint(first, middle, last)"
    ]
   ],
   "x": [
    "Get the index and the item together.",
    "for i, x in ___(items):",
    [
     "enumerate"
    ]
   ],
   "xs": [
    [
     "Walk through two lists side by side.",
     "for a, b in ___(list1, list2):",
     [
      "zip"
     ]
    ]
   ],
   "q": [
    "What does all([True, False, True]) return?",
    [
     "True",
     "[True, True]",
     "False"
    ],
    2
   ]
  },
  {
   "t": "Python Functions",
   "ch": "Functions",
   "b": "A **function** is a named block of code that does one job. Write it once, use it many times.\n\n```python\ndef greet():\n    print(\"Salom!\")\n\ngreet()\ngreet()\n```\n\n- `def` starts the function\n- `greet` is its name (use snake_case verbs: `show_menu`, `add_task`)\n- `()` holds parameters\n- the indented block is the body\n\nThe code inside runs only when you **call** the function: `greet()`.\n\n## Why functions?\n- No copy-paste: write once, use everywhere\n- Programs are split into small, clear parts\n- Easier to test and fix\n\n## Docstrings\nDescribe the function in the first line:\n\n```python\ndef greet():\n    \"\"\"Print a friendly greeting.\"\"\"\n    print(\"Salom!\")\n```\n\n> A function must be defined **before** the line that calls it runs.",
   "code": "def draw_line():\n    print(\"-\" * 25)\n\ndef show_header():\n    draw_line()\n    print(\"   ECOCODE Python\")\n    draw_line()\n\nshow_header()\nprint(\"Welcome to functions!\")\ndraw_line()",
   "ex": [
    [
     "Call it many times",
     "def cheer():\n    print(\"Hip hip hooray! 🎉\")\n\nfor _ in range(3):\n    cheer()"
    ]
   ],
   "x": [
    "Which keyword defines a function?",
    "___ greet():",
    [
     "def"
    ]
   ],
   "xs": [
    [
     "Call the function greet.",
     "___",
     [
      "greet()"
     ]
    ]
   ],
   "q": [
    "When does the code inside a function run?",
    [
     "When the function is called",
     "As soon as the def line is read",
     "Only at the end of the program"
    ],
    0
   ]
  },
  {
   "t": "Parameters and Arguments",
   "ch": "Functions",
   "b": "**Parameters** are the inputs of a function:\n\n```python\ndef greet(name):\n    print(f\"Salom, {name}!\")\n\ngreet(\"Ali\")       # \"Ali\" is an argument\ngreet(\"Sitora\")\n```\n\n## Many parameters\n```python\ndef rectangle(width, height):\n    print(\"Area:\", width * height)\n\nrectangle(4, 5)\n```\n\n## Keyword arguments\nName the arguments – then the order does not matter:\n\n```python\nrectangle(height=5, width=4)\n```\n\n## Default values\n```python\ndef greet(name=\"Guest\", greeting=\"Salom\"):\n    print(f\"{greeting}, {name}!\")\n\ngreet()                    # Salom, Guest!\ngreet(\"Laylo\")             # Salom, Laylo!\ngreet(\"Laylo\", \"Hello\")    # Hello, Laylo!\n```\n\n## Any number of arguments\n```python\ndef total(*numbers):        # numbers is a tuple\n    return sum(numbers)\n\ndef profile(**info):        # info is a dictionary\n    for key, value in info.items():\n        print(key, value)\n\ntotal(1, 2, 3)\nprofile(name=\"Ali\", age=13)\n```",
   "code": "def introduce(name, age, city=\"Dushanbe\"):\n    print(f\"{name} is {age} years old and lives in {city}.\")\n\nintroduce(\"Ali\", 13)\nintroduce(\"Sitora\", 14, \"Khujand\")\nintroduce(age=12, name=\"Umed\")",
   "ex": [
    [
     "Any number of arguments",
     "def average(*marks):\n    return sum(marks) / len(marks)\n\nprint(average(8, 9, 10))\nprint(average(5, 7))"
    ],
    [
     "Keyword arguments into a dictionary",
     "def profile(**info):\n    for key, value in info.items():\n        print(f\"{key}: {value}\")\n\nprofile(name=\"Laylo\", grade=7, club=\"Robotics\")"
    ]
   ],
   "x": [
    "Give the parameter a default value.",
    "def greet(name___\"Guest\"):",
    [
     "="
    ]
   ],
   "xs": [
    [
     "Accept any number of arguments.",
     "def total(___numbers):",
     [
      "*"
     ]
    ]
   ],
   "q": [
    "In greet(\"Ali\"), what is \"Ali\"?",
    [
     "A parameter name",
     "An argument",
     "The return value"
    ],
    1
   ]
  },
  {
   "t": "Return Values",
   "ch": "Functions",
   "b": "`return` sends a result **back** to the caller:\n\n```python\ndef square(n):\n    return n * n\n\nresult = square(6)        # 36\nprint(square(2) + square(3))   # 13\n```\n\n- After `return`, the function stops\n- A function without `return` gives `None`\n\n## Returning many values\nPython returns them as a tuple:\n\n```python\ndef min_max(numbers):\n    return min(numbers), max(numbers)\n\nlow, high = min_max([4, 9, 1])\n```\n\n## Return early\n```python\ndef divide(a, b):\n    if b == 0:\n        return None\n    return a / b\n```\n\n## print or return?\n- `print` only **shows** a value\n- `return` **gives back** a value that the program can keep using\n\nGood functions usually `return` their result and let the caller decide what to do with it.\n\n## Type hints (optional)\n```python\ndef square(n: int) -> int:\n    return n * n\n```",
   "code": "def to_celsius(fahrenheit):\n    return (fahrenheit - 32) * 5 / 9\n\nfor f in [32, 68, 98.6, 212]:\n    print(f\"{f}°F = {to_celsius(f):.1f}°C\")",
   "ex": [
    [
     "Return two values",
     "def min_max(numbers):\n    return min(numbers), max(numbers)\n\nlow, high = min_max([7, 3, 9, 1, 5])\nprint(\"Lowest:\", low, \"Highest:\", high)"
    ],
    [
     "print is not return",
     "def show(x):\n    print(x * 2)\n\ndef give(x):\n    return x * 2\n\na = show(5)\nb = give(5)\nprint(\"a =\", a, \"| b =\", b)"
    ]
   ],
   "x": [
    "Send a value back from a function.",
    "def double(n):\n    ___ n * 2",
    [
     "return"
    ]
   ],
   "xs": [
    [
     "What does a function without return give?",
     "___",
     [
      "None"
     ]
    ]
   ],
   "q": [
    "def f(): return 1, 2 — what is f()?",
    [
     "The list [1, 2]",
     "Only the number 1",
     "The tuple (1, 2)"
    ],
    2
   ]
  },
  {
   "t": "Variable Scope",
   "ch": "Functions",
   "b": "**Scope** decides where a variable can be used.\n\n## Local variables\nA variable made inside a function exists only there:\n\n```python\ndef test():\n    secret = 42\n\ntest()\nprint(secret)   # NameError\n```\n\n## Global variables\nA variable made outside all functions can be **read** everywhere:\n\n```python\napp_name = \"ECOCODE\"\n\ndef show():\n    print(app_name)   # works\n```\n\n## Changing a global variable\nTo **change** a global variable inside a function, use `global`:\n\n```python\ncounter = 0\n\ndef add_one():\n    global counter\n    counter += 1\n```\n\n> Use `global` rarely. It is usually better to pass values as parameters and `return` the result.\n\n## Same name, different variables\n```python\nx = \"global\"\n\ndef demo():\n    x = \"local\"\n    print(x)   # local\n\ndemo()\nprint(x)       # global\n```",
   "code": "counter = 0\n\ndef add_one():\n    global counter\n    counter += 1\n\ndef demo():\n    counter = 100   # a different, local variable\n    return counter\n\nadd_one()\nadd_one()\nprint(\"demo() returns\", demo())\nprint(\"counter is\", counter)",
   "ex": [
    [
     "Better without global",
     "def add_one(value):\n    return value + 1\n\nscore = 0\nscore = add_one(score)\nscore = add_one(score)\nprint(score)"
    ]
   ],
   "x": [
    "Which keyword lets a function change a global variable?",
    "___ counter",
    [
     "global"
    ]
   ],
   "q": [
    "def f(): n = 5 — after f(), what does print(n) do?",
    [
     "NameError: n is not defined",
     "It prints the number 5 from the function",
     "It prints None because n has no value"
    ],
    0
   ]
  },
  {
   "t": "Lambda Functions",
   "ch": "Functions",
   "b": "A **lambda** is a tiny function written in one line, without a name:\n\n```python\nsquare = lambda n: n * n\nsquare(5)   # 25\n\nadd = lambda a, b: a + b\nadd(2, 3)   # 5\n```\n\n`lambda parameters: expression` – the expression is returned automatically.\n\n## Where lambdas are useful\nAs a short function passed to another function:\n\n```python\nwords = [\"banana\", \"kiwi\", \"apple\"]\nsorted(words, key=lambda w: len(w))       # by length\n\npupils = [(\"Ali\", 9), (\"Sino\", 10), (\"Umed\", 8)]\nsorted(pupils, key=lambda p: p[1], reverse=True)   # by mark\n```\n\n## map and filter\n```python\nnums = [1, 2, 3, 4]\nlist(map(lambda n: n * 10, nums))          # [10, 20, 30, 40]\nlist(filter(lambda n: n % 2 == 0, nums))   # [2, 4]\n```\n\n> For longer logic, use a normal `def` function. Comprehensions are often clearer than `map` and `filter`.",
   "code": "pupils = [(\"Ali\", 9), (\"Sino\", 10), (\"Umed\", 8), (\"Nigina\", 10)]\nranking = sorted(pupils, key=lambda p: p[1], reverse=True)\nfor place, (name, mark) in enumerate(ranking, start=1):\n    print(place, name, mark)",
   "ex": [
    [
     "map and filter",
     "nums = [3, 8, 1, 12, 7]\nprint(list(map(lambda n: n * 2, nums)))\nprint(list(filter(lambda n: n > 5, nums)))"
    ]
   ],
   "x": [
    "Which keyword makes a one-line function?",
    "square = ___ n: n * n",
    [
     "lambda"
    ]
   ],
   "xs": [
    [
     "Sort words by their length.",
     "sorted(words, key=___)",
     [
      "len",
      "lambda w: len(w)"
     ]
    ]
   ],
   "q": [
    "What is (lambda x: x + 1)(5)?",
    [
     "5",
     "6",
     "A syntax error"
    ],
    1
   ]
  },
  {
   "t": "Recursion",
   "ch": "Functions",
   "b": "A **recursive** function calls **itself**. It solves a big problem by solving a smaller copy of the same problem.\n\nEvery recursive function needs:\n1. a **base case** – when to stop\n2. a **recursive case** – a call with a smaller problem\n\n## Factorial\n`5! = 5 × 4 × 3 × 2 × 1`\n\n```python\ndef factorial(n):\n    if n <= 1:          # base case\n        return 1\n    return n * factorial(n - 1)   # recursive case\n\nfactorial(5)   # 120\n```\n\n## Countdown\n```python\ndef countdown(n):\n    if n == 0:\n        print(\"Start!\")\n        return\n    print(n)\n    countdown(n - 1)\n```\n\n## Fibonacci\n```python\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n```\n\n> Without a base case the function calls itself forever and Python stops it with a `RecursionError`.",
   "code": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nfor n in range(1, 8):\n    print(f\"{n}! = {factorial(n)}\")",
   "ex": [
    [
     "Sum of digits, recursively",
     "def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)\n\nprint(digit_sum(2026))"
    ],
    [
     "Fibonacci numbers",
     "def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint([fib(i) for i in range(12)])"
    ]
   ],
   "x": [
    "The case that stops recursion is called the ___ case.",
    "if n <= 1: return 1   # the ___ case",
    [
     "base"
    ]
   ],
   "q": [
    "What happens if a recursive function has no base case?",
    [
     "It returns None after ten calls",
     "It runs only once and stops",
     "It calls itself until a RecursionError"
    ],
    2
   ]
  },
  {
   "t": "Errors and try...except",
   "ch": "Errors, Modules and Files",
   "b": "When something goes wrong, Python raises an **exception** and the program stops. You can **catch** it:\n\n```python\ntry:\n    age = int(input(\"Age: \"))\n    print(\"Next year:\", age + 1)\nexcept ValueError:\n    print(\"Please type a number!\")\n```\n\n## Common exceptions\n| Exception | Example |\n|---|---|\n| `ValueError` | `int(\"abc\")` |\n| `ZeroDivisionError` | `10 / 0` |\n| `TypeError` | `\"a\" + 1` |\n| `IndexError` | `[1, 2][5]` |\n| `KeyError` | `{}[\"x\"]` |\n| `NameError` | using a name that does not exist |\n| `FileNotFoundError` | opening a missing file |\n\n## Many except blocks\n```python\ntry:\n    result = 10 / int(text)\nexcept ValueError:\n    print(\"Not a number\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")\n```\n\n## The error message\n```python\nexcept ValueError as error:\n    print(\"Problem:\", error)\n```\n\n## else and finally\n```python\ntry:\n    n = int(\"5\")\nexcept ValueError:\n    print(\"bad\")\nelse:\n    print(\"no error:\", n)     # runs if there was no error\nfinally:\n    print(\"always runs\")\n```",
   "code": "for text in [\"10\", \"abc\", \"0\", \"4\"]:\n    try:\n        result = 100 / int(text)\n    except ValueError:\n        print(f\"{text!r}: not a number\")\n    except ZeroDivisionError:\n        print(f\"{text!r}: cannot divide by zero\")\n    else:\n        print(f\"{text!r}: 100 / {text} = {result}\")",
   "ex": [
    [
     "The error message",
     "try:\n    [1, 2, 3][10]\nexcept IndexError as error:\n    print(\"Error:\", error)"
    ]
   ],
   "x": [
    "Which block catches the error?",
    "try:\n    x = int(t)\n___ ValueError:",
    [
     "except"
    ]
   ],
   "xs": [
    [
     "Which block always runs?",
     "___:\n    print(\"done\")",
     [
      "finally"
     ]
    ],
    [
     "Which exception does int(\"abc\") raise?",
     "___",
     [
      "ValueError"
     ]
    ]
   ],
   "q": [
    "When does the else block of try run?",
    [
     "When no exception happened in try",
     "When an exception happened in try",
     "Always, at the very end"
    ],
    0
   ]
  },
  {
   "t": "Raising Exceptions",
   "ch": "Errors, Modules and Files",
   "b": "You can raise your own exceptions with `raise`:\n\n```python\ndef set_mark(mark):\n    if not 1 <= mark <= 10:\n        raise ValueError(\"A mark must be from 1 to 10\")\n    return mark\n```\n\nThe caller can catch it:\n\n```python\ntry:\n    set_mark(15)\nexcept ValueError as error:\n    print(error)\n```\n\n## Why raise?\n- Stop wrong data early, close to where it appears\n- Give a clear message about what is wrong\n\n## assert\nA quick check while developing:\n\n```python\nassert len(name) > 0, \"Name is empty\"\n```\n\nIf the condition is false, Python raises `AssertionError`.\n\n## Your own exception class\n```python\nclass NotEnoughMoney(Exception):\n    pass\n\nraise NotEnoughMoney(\"Balance is too low\")\n```",
   "code": "def withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError(\"Amount must be positive\")\n    if amount > balance:\n        raise ValueError(\"Not enough money\")\n    return balance - amount\n\nfor amount in [30, -5, 500]:\n    try:\n        print(\"New balance:\", withdraw(100, amount))\n    except ValueError as error:\n        print(\"Error:\", error)",
   "ex": [
    [
     "assert",
     "def average(marks):\n    assert len(marks) > 0, \"The list of marks is empty\"\n    return sum(marks) / len(marks)\n\nprint(average([8, 9]))\ntry:\n    average([])\nexcept AssertionError as error:\n    print(\"AssertionError:\", error)"
    ]
   ],
   "x": [
    "Which keyword raises an exception?",
    "___ ValueError(\"Wrong mark\")",
    [
     "raise"
    ]
   ],
   "q": [
    "What is a good reason to raise an exception?",
    [
     "To make the program run faster",
     "To stop wrong data with a clear message",
     "To print normal results on the screen"
    ],
    1
   ]
  },
  {
   "t": "Modules and import",
   "ch": "Errors, Modules and Files",
   "b": "A **module** is a file with Python code that you can use in your program. Python comes with hundreds of modules (the **standard library**).\n\n## Importing\n```python\nimport math\nprint(math.sqrt(16))\n\nfrom math import sqrt, pi\nprint(sqrt(16), pi)\n\nimport random as rnd      # a short name\nprint(rnd.randint(1, 6))\n```\n\n## Useful standard modules\n| Module | Used for |\n|---|---|\n| `math` | math functions |\n| `random` | random numbers and choices |\n| `datetime` | dates and times |\n| `json` | reading and writing JSON |\n| `statistics` | mean, median, mode |\n| `collections` | `Counter` and other helpful containers |\n| `os` | files and folders |\n\n## Your own modules\nSave functions in `helpers.py`, then in another file:\n\n```python\nimport helpers\nhelpers.greet(\"Ali\")\n```\n\n## External packages\nExtra libraries are installed with `pip`, for example `pip install numpy`. In ECOCODE, popular packages like **numpy**, **pandas** and **matplotlib** load automatically when you import them.",
   "code": "import math\nfrom statistics import mean, median\nfrom collections import Counter\n\nmarks = [9, 7, 10, 8, 7, 9, 7]\nprint(\"Mean:\", round(mean(marks), 2))\nprint(\"Median:\", median(marks))\nprint(\"Most common:\", Counter(marks).most_common(2))\nprint(\"Square root of 2:\", round(math.sqrt(2), 4))",
   "ex": [
    [
     "dir() shows what is inside a module",
     "import math\nprint([name for name in dir(math) if not name.startswith(\"_\")][:15])"
    ]
   ],
   "x": [
    "Load the math module.",
    "___ math",
    [
     "import"
    ]
   ],
   "xs": [
    [
     "Import only sqrt from math.",
     "___ math import sqrt",
     [
      "from"
     ]
    ]
   ],
   "q": [
    "What does import random as rnd do?",
    [
     "Renames the random module file on disk",
     "Imports only the function called rnd",
     "Imports random and lets you call it rnd"
    ],
    2
   ]
  },
  {
   "t": "random and datetime",
   "ch": "Errors, Modules and Files",
   "b": "## random\n```python\nimport random\n\nrandom.random()             # 0.0 to 1.0\nrandom.randint(1, 6)        # a dice: 1 to 6\nrandom.choice([\"a\", \"b\"])   # a random item\nrandom.sample(range(1, 50), 6)   # 6 different numbers\nrandom.shuffle(cards)       # mixes a list in place\nrandom.seed(42)             # the same \"random\" results every time\n```\n\n## datetime\n```python\nfrom datetime import date, datetime, timedelta\n\ntoday = date.today()\nnow = datetime.now()\nprint(today.year, today.month, today.day)\n\nbirthday = date(2013, 5, 20)\nage_days = (today - birthday).days\n\nnext_week = today + timedelta(days=7)\n```\n\n## Formatting dates\n```python\nnow.strftime(\"%d.%m.%Y %H:%M\")   # 23.12.2026 14:30\nnow.strftime(\"%A, %d %B\")        # Wednesday, 23 December\n```",
   "code": "import random\nfrom datetime import date, timedelta\n\nrandom.seed(7)\nprint(\"Dice:\", [random.randint(1, 6) for _ in range(5)])\nprint(\"Today's helper:\", random.choice([\"Ali\", \"Sino\", \"Umed\", \"Nigina\"]))\n\ntoday = date.today()\nnew_year = date(today.year + 1, 1, 1)\nprint(\"Days until New Year:\", (new_year - today).days)\nprint(\"In 100 days:\", (today + timedelta(days=100)).strftime(\"%d.%m.%Y\"))",
   "ex": [
    [
     "Shuffle a list",
     "import random\nstudents = [\"Ali\", \"Sino\", \"Umed\", \"Nigina\", \"Laylo\"]\nrandom.shuffle(students)\nprint(\"Random order:\", students)"
    ]
   ],
   "x": [
    "A random whole number from 1 to 6.",
    "random.___(1, 6)",
    [
     "randint"
    ]
   ],
   "xs": [
    [
     "A random item from a list.",
     "random.___(names)",
     [
      "choice"
     ]
    ]
   ],
   "q": [
    "What does random.seed(42) do?",
    [
     "Makes the random results the same every run",
     "Creates exactly 42 random numbers",
     "Sets the biggest possible number to 42"
    ],
    0
   ]
  },
  {
   "t": "File Handling",
   "ch": "Errors, Modules and Files",
   "b": "Programs can save data in files and read it back later.\n\n## Writing a file\n```python\nwith open(\"notes.txt\", \"w\") as file:\n    file.write(\"First line\\n\")\n    file.write(\"Second line\\n\")\n```\n\n## Reading a file\n```python\nwith open(\"notes.txt\") as file:\n    text = file.read()          # all text\n\nwith open(\"notes.txt\") as file:\n    for line in file:           # line by line\n        print(line.strip())\n```\n\n## Modes\n| Mode | Meaning |\n|---|---|\n| `\"r\"` | read (default) |\n| `\"w\"` | write – **deletes** the old content |\n| `\"a\"` | append – adds at the end |\n| `\"x\"` | create – error if the file exists |\n\n## with\n`with` closes the file automatically, even if an error happens.\n\n## Missing files\n```python\ntry:\n    with open(\"missing.txt\") as file:\n        print(file.read())\nexcept FileNotFoundError:\n    print(\"The file does not exist yet\")\n```\n\n## Text encoding\nFor Cyrillic or Tajik letters, write `open(\"file.txt\", \"w\", encoding=\"utf-8\")`.",
   "code": "with open(\"diary.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Monday: learned Python files\\n\")\n    file.write(\"Tuesday: wrote my first program\\n\")\n\nwith open(\"diary.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Wednesday: read a file back\\n\")\n\nwith open(\"diary.txt\", encoding=\"utf-8\") as file:\n    for number, line in enumerate(file, start=1):\n        print(number, line.strip())",
   "ex": [
    [
     "A file that does not exist",
     "try:\n    with open(\"no_such_file.txt\") as file:\n        print(file.read())\nexcept FileNotFoundError as error:\n    print(\"Error:\", error)"
    ]
   ],
   "x": [
    "Open a file for writing.",
    "open(\"data.txt\", \"___\")",
    [
     "w"
    ]
   ],
   "xs": [
    [
     "Add text at the end of a file.",
     "open(\"data.txt\", \"___\")",
     [
      "a"
     ]
    ],
    [
     "Which keyword closes the file automatically?",
     "___ open(\"data.txt\") as f:",
     [
      "with"
     ]
    ]
   ],
   "q": [
    "What happens to the old content when you open a file with \"w\"?",
    [
     "New text is added after it",
     "It is deleted",
     "Python shows an error"
    ],
    1
   ]
  },
  {
   "t": "JSON and CSV Files",
   "ch": "Errors, Modules and Files",
   "b": "## JSON\nJSON is a text format for data. Python's `json` module turns lists and dictionaries into text and back:\n\n```python\nimport json\n\ndata = {\"name\": \"Ali\", \"marks\": [9, 8, 10]}\ntext = json.dumps(data)          # dict -> text\nback = json.loads(text)          # text -> dict\n\nwith open(\"data.json\", \"w\") as f:\n    json.dump(data, f, indent=2) # save to a file\n\nwith open(\"data.json\") as f:\n    loaded = json.load(f)        # read from a file\n```\n\n## CSV\nCSV (comma-separated values) is a table format that Excel can open:\n\n```python\nimport csv\n\nrows = [[\"name\", \"mark\"], [\"Ali\", 9], [\"Sino\", 10]]\nwith open(\"marks.csv\", \"w\", newline=\"\") as f:\n    csv.writer(f).writerows(rows)\n\nwith open(\"marks.csv\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], row[\"mark\"])\n```\n\n> `DictReader` gives every row as a dictionary with the header names as keys. All values are **strings** – convert numbers with `int()`.",
   "code": "import json\n\nschool = {\n    \"name\": \"Lyceum Adolat\",\n    \"classes\": {\"7A\": [\"Ali\", \"Sino\"], \"7B\": [\"Umed\", \"Nigina\", \"Laylo\"]}\n}\nwith open(\"school.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(school, f, indent=2)\n\nwith open(\"school.json\", encoding=\"utf-8\") as f:\n    loaded = json.load(f)\n\nfor name, pupils in loaded[\"classes\"].items():\n    print(name, \"has\", len(pupils), \"pupils\")",
   "ex": [
    [
     "CSV marks",
     "import csv\n\nwith open(\"marks.csv\", \"w\", newline=\"\") as f:\n    writer = csv.writer(f)\n    writer.writerow([\"name\", \"mark\"])\n    writer.writerows([[\"Ali\", 9], [\"Sino\", 10], [\"Umed\", 7]])\n\nwith open(\"marks.csv\") as f:\n    rows = list(csv.DictReader(f))\nprint(rows)\nprint(\"Average:\", sum(int(r[\"mark\"]) for r in rows) / len(rows))"
    ]
   ],
   "x": [
    "Save a dictionary to a JSON file.",
    "json.___(data, file)",
    [
     "dump"
    ]
   ],
   "xs": [
    [
     "Turn JSON text into a dictionary.",
     "data = json.___(text)",
     [
      "loads"
     ]
    ]
   ],
   "q": [
    "What type are the values from csv.DictReader?",
    [
     "Numbers",
     "Booleans",
     "Strings"
    ],
    2
   ]
  },
  {
   "t": "Classes and Objects",
   "ch": "Object-Oriented Python",
   "b": "A **class** is a blueprint. An **object** is a thing made from that blueprint.\n\n```python\nclass Pupil:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n\n    def introduce(self):\n        print(f\"I am {self.name} from grade {self.grade}\")\n\nali = Pupil(\"Ali\", 7)\nsino = Pupil(\"Sino\", 8)\nali.introduce()\n```\n\n## The parts\n- `class Pupil:` – the class name in **CamelCase**\n- `__init__` – the **constructor**, runs when an object is created\n- `self` – the object itself. Every method gets it as the first parameter\n- `self.name` – an **attribute** (data stored in the object)\n- `introduce` – a **method** (a function inside the class)\n\n## Using objects\n```python\nprint(ali.name)    # read an attribute\nali.grade = 8      # change it\nali.introduce()    # call a method\n```\n\n> Each object has its own data. Changing `ali.name` does not change `sino.name`.",
   "code": "class Pupil:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n        self.marks = []\n\n    def add_mark(self, mark):\n        self.marks.append(mark)\n\n    def average(self):\n        if not self.marks:\n            return 0\n        return sum(self.marks) / len(self.marks)\n\nali = Pupil(\"Ali\", 7)\nfor m in [9, 8, 10]:\n    ali.add_mark(m)\nprint(ali.name, \"average:\", round(ali.average(), 2))",
   "ex": [
    [
     "Many objects",
     "class Dog:\n    def __init__(self, name, sound=\"Woof\"):\n        self.name = name\n        self.sound = sound\n\n    def speak(self):\n        return f\"{self.name} says {self.sound}!\"\n\nfor dog in [Dog(\"Rex\"), Dog(\"Bobik\", \"Gav\")]:\n    print(dog.speak())"
    ]
   ],
   "x": [
    "Which method runs when an object is created?",
    "def ___(self, name):",
    [
     "__init__"
    ]
   ],
   "xs": [
    [
     "What is the first parameter of every method?",
     "def speak(___):",
     [
      "self"
     ]
    ],
    [
     "Which keyword defines a class?",
     "___ Pupil:",
     [
      "class"
     ]
    ]
   ],
   "q": [
    "What is self?",
    [
     "The object that the method belongs to",
     "The name of the class that is being defined",
     "A special global variable shared by all code"
    ],
    0
   ]
  },
  {
   "t": "Class Attributes and Methods",
   "ch": "Object-Oriented Python",
   "b": "## Instance vs class attributes\n- **Instance attributes** (`self.x`) belong to one object\n- **Class attributes** belong to the class and are shared by all objects\n\n```python\nclass Pupil:\n    school = \"Lyceum Adolat\"   # shared by everyone\n    count = 0\n\n    def __init__(self, name):\n        self.name = name        # own for each pupil\n        Pupil.count += 1\n```\n\n## Static methods and class methods\n```python\nclass Converter:\n    @staticmethod\n    def km_to_miles(km):\n        return km * 0.621\n\nConverter.km_to_miles(10)\n```\n\n```python\nclass Pupil:\n    @classmethod\n    def from_text(cls, text):\n        name, grade = text.split(\",\")\n        return cls(name, int(grade))\n```\n\n## Properties\nA property looks like an attribute but runs code:\n\n```python\nclass Circle:\n    def __init__(self, r):\n        self.r = r\n\n    @property\n    def area(self):\n        return 3.14159 * self.r ** 2\n\nCircle(2).area   # no brackets\n```",
   "code": "class Pupil:\n    school = \"Lyceum Adolat\"\n    count = 0\n\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n        Pupil.count += 1\n\n    @classmethod\n    def from_text(cls, text):\n        name, grade = text.split(\",\")\n        return cls(name.strip(), int(grade))\n\na = Pupil(\"Ali\", 7)\nb = Pupil.from_text(\"Sino, 8\")\nprint(b.name, b.grade, b.school)\nprint(\"Pupils created:\", Pupil.count)",
   "ex": [
    [
     "A property",
     "class Rectangle:\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n\n    @property\n    def area(self):\n        return self.w * self.h\n\nr = Rectangle(4, 5)\nprint(r.area)\nr.w = 10\nprint(r.area)"
    ]
   ],
   "x": [
    "Which decorator makes a method that needs no self?",
    "@___",
    [
     "staticmethod"
    ]
   ],
   "xs": [
    [
     "Which decorator lets you read a method like an attribute?",
     "@___",
     [
      "property"
     ]
    ]
   ],
   "q": [
    "Who shares a class attribute?",
    [
     "Only the first object made",
     "All objects of the class",
     "Nobody, it is private"
    ],
    1
   ]
  },
  {
   "t": "Inheritance",
   "ch": "Object-Oriented Python",
   "b": "A class can **inherit** from another class: it gets all its attributes and methods and can add or change some.\n\n```python\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return \"...\"\n\nclass Dog(Animal):          # Dog inherits from Animal\n    def speak(self):        # overrides the method\n        return \"Woof!\"\n\nclass Cat(Animal):\n    def speak(self):\n        return \"Meow!\"\n```\n\n## super()\nCall the parent's version of a method:\n\n```python\nclass Monitor(Pupil):\n    def __init__(self, name, grade, duty):\n        super().__init__(name, grade)   # the parent's __init__\n        self.duty = duty\n```\n\n## Checking\n```python\nisinstance(rex, Dog)       # True\nisinstance(rex, Animal)    # True – a Dog is also an Animal\nissubclass(Dog, Animal)    # True\n```\n\n## Polymorphism\nDifferent classes, same method name:\n\n```python\nfor pet in [Dog(\"Rex\"), Cat(\"Mosh\")]:\n    print(pet.name, pet.speak())\n```",
   "code": "class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return \"...\"\n\n    def describe(self):\n        return f\"{self.name} says {self.speak()}\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"Woof!\"\n\nclass Cat(Animal):\n    def speak(self):\n        return \"Meow!\"\n\nfor pet in [Dog(\"Rex\"), Cat(\"Mosh\"), Animal(\"Fish\")]:\n    print(pet.describe())",
   "ex": [
    [
     "super()",
     "class Pupil:\n    def __init__(self, name):\n        self.name = name\n\nclass Monitor(Pupil):\n    def __init__(self, name, duty):\n        super().__init__(name)\n        self.duty = duty\n\nm = Monitor(\"Laylo\", \"the class plants\")\nprint(m.name, \"is responsible for\", m.duty)\nprint(isinstance(m, Pupil))"
    ]
   ],
   "x": [
    "Make Dog inherit from Animal.",
    "class Dog(___):",
    [
     "Animal"
    ]
   ],
   "xs": [
    [
     "Call the parent's __init__.",
     "___().__init__(name)",
     [
      "super"
     ]
    ]
   ],
   "q": [
    "What is overriding a method?",
    [
     "Deleting a method from the parent class for good",
     "Calling the same method two times in a row",
     "Writing a new version of a parent method in the child class"
    ],
    2
   ]
  },
  {
   "t": "Special Methods",
   "ch": "Object-Oriented Python",
   "b": "Methods with double underscores, like `__init__`, are **special** (also called \"dunder\" methods). Python calls them automatically.\n\n## __str__ – how print shows the object\n```python\nclass Pupil:\n    def __init__(self, name):\n        self.name = name\n\n    def __str__(self):\n        return f\"Pupil {self.name}\"\n\nprint(Pupil(\"Ali\"))   # Pupil Ali\n```\n\n## __repr__ – a developer view\nUsed in the console and inside lists.\n\n## __len__, __eq__, __lt__\n```python\nclass Team:\n    def __init__(self, players):\n        self.players = players\n\n    def __len__(self):\n        return len(self.players)\n\nlen(Team([\"Ali\", \"Sino\"]))   # 2\n```\n\n`__eq__` defines `==`, `__lt__` defines `<` (then `sorted()` works).\n\n## __add__\n```python\nclass Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __add__(self, other):\n        return Money(self.amount + other.amount)\n```\n\n## dataclass – less typing\n```python\nfrom dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: int\n    y: int\n\nPoint(1, 2)   # __init__, __repr__ and __eq__ are made for you\n```",
   "code": "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __add__(self, other):\n        return Money(self.amount + other.amount)\n\n    def __lt__(self, other):\n        return self.amount < other.amount\n\n    def __str__(self):\n        return f\"{self.amount} somoni\"\n\n    def __repr__(self):\n        return f\"Money({self.amount})\"\n\nwallet = [Money(50), Money(20), Money(35)]\nprint(wallet[0] + wallet[1])\nprint(sorted(wallet))",
   "ex": [
    [
     "dataclass",
     "from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    pages: int\n\na = Book(\"Python Basics\", 120)\nprint(a)\nprint(a == Book(\"Python Basics\", 120))"
    ]
   ],
   "x": [
    "Which method decides what print() shows?",
    "def ___(self):",
    [
     "__str__"
    ]
   ],
   "xs": [
    [
     "Which method makes len() work?",
     "def ___(self):",
     [
      "__len__"
     ]
    ]
   ],
   "q": [
    "Which method defines the + operator?",
    [
     "__add__",
     "__plus__",
     "__sum__"
    ],
    0
   ]
  },
  {
   "t": "Iterators and Generators",
   "ch": "Object-Oriented Python",
   "b": "## Iteration\nA `for` loop works on anything that is **iterable**: lists, strings, dictionaries, files, `range`…\n\n`iter()` and `next()` show how it works:\n\n```python\nit = iter([10, 20])\nnext(it)   # 10\nnext(it)   # 20\nnext(it)   # StopIteration\n```\n\n## Generators\nA **generator** is a function with `yield`. It gives values **one by one**, only when they are needed:\n\n```python\ndef count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n\n        n += 1\n\nfor x in count_up(3):\n    print(x)\n```\n\n## Why generators?\nThey use almost no memory – great for huge or endless sequences:\n\n```python\ndef even_numbers():\n    n = 0\n    while True:\n        yield n\n        n += 2\n```\n\n## Generator expressions\nLike a list comprehension, but with round brackets:\n\n```python\ntotal = sum(n * n for n in range(1_000_000))\n```",
   "code": "def fibonacci():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\nnumbers = []\nfor n in fibonacci():\n    if n > 200:\n        break\n    numbers.append(n)\nprint(numbers)",
   "ex": [
    [
     "next() step by step",
     "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\ngen = countdown(3)\nprint(next(gen))\nprint(next(gen))\nprint(list(gen))"
    ]
   ],
   "x": [
    "Which keyword makes a generator give a value?",
    "___ n",
    [
     "yield"
    ]
   ],
   "xs": [
    [
     "Get the next value from an iterator.",
     "___(it)",
     [
      "next"
     ]
    ]
   ],
   "q": [
    "Why are generators good for huge sequences?",
    [
     "They make every value at once and store them all",
     "They make values one at a time and use little memory",
     "They automatically sort the values for you"
    ],
    1
   ]
  },
  {
   "t": "NumPy Introduction",
   "ch": "Data Science",
   "b": "**NumPy** is the main library for fast math with many numbers. Almost all data science and AI in Python is built on it.\n\n```python\nimport numpy as np\n\na = np.array([1, 2, 3, 4])\nprint(a * 10)        # [10 20 30 40] – every item at once!\n```\n\nWith a normal list you would need a loop. NumPy does it in one step – and much faster.\n\n## Making arrays\n```python\nnp.array([[1, 2], [3, 4]])   # 2D array (a table)\nnp.zeros(5)                  # [0. 0. 0. 0. 0.]\nnp.ones((2, 3))              # 2 rows, 3 columns of 1\nnp.arange(0, 10, 2)          # [0 2 4 6 8]\nnp.linspace(0, 1, 5)         # 5 numbers from 0 to 1\nnp.random.randint(1, 7, 10)  # 10 dice throws\n```\n\n## Information\n```python\na.shape    # (4,)\na.ndim     # 1\na.dtype    # int64\na.size     # 4\n```\n\n## Statistics in one line\n```python\na.sum(), a.mean(), a.max(), a.min(), a.std()\n```",
   "code": "import numpy as np\n\nmarks = np.array([9, 7, 10, 8, 6, 9])\nprint(\"Marks:\", marks)\nprint(\"Plus 1 bonus:\", marks + 1)\nprint(\"Mean:\", marks.mean().round(2))\nprint(\"Highest:\", marks.max(), \"| Lowest:\", marks.min())\nprint(\"Passed (>= 7):\", marks[marks >= 7])",
   "ex": [
    [
     "A 2D array",
     "import numpy as np\n\ntable = np.array([[1, 2, 3], [4, 5, 6]])\nprint(table)\nprint(\"Shape:\", table.shape)\nprint(\"Column sums:\", table.sum(axis=0))\nprint(\"Row sums:\", table.sum(axis=1))"
    ]
   ],
   "x": [
    "The usual short name for numpy.",
    "import numpy as ___",
    [
     "np"
    ]
   ],
   "xs": [
    [
     "Make an array from a list.",
     "a = np.___([1, 2, 3])",
     [
      "array"
     ]
    ],
    [
     "Get the average of an array.",
     "a.___()",
     [
      "mean"
     ]
    ]
   ],
   "q": [
    "What is np.array([1, 2, 3]) * 2?",
    [
     "[1 2 3 1 2 3]",
     "An error",
     "[2 4 6]"
    ],
    2
   ]
  },
  {
   "t": "NumPy Indexing and Math",
   "ch": "Data Science",
   "b": "## Indexing and slicing\n```python\na = np.array([10, 20, 30, 40, 50])\na[0], a[-1], a[1:4]\n\nm = np.array([[1, 2, 3], [4, 5, 6]])\nm[1, 2]     # 6  (row 1, column 2)\nm[:, 0]     # first column: [1 4]\nm[0, :]     # first row: [1 2 3]\n```\n\n## Boolean masks\nChoose items with a condition:\n\n```python\na[a > 25]            # [30 40 50]\na[(a > 15) & (a < 45)]\n```\n\n## Math on arrays\n```python\nnp.sqrt(a)\nnp.round(a / 3, 2)\na + b, a * b          # item by item\na @ b                 # dot product (matrix multiplication)\n```\n\n## Reshaping\n```python\nnp.arange(12).reshape(3, 4)   # 3 rows, 4 columns\n```\n\n## Why it matters for AI\nImages, sounds and texts are turned into arrays of numbers. Neural networks are mostly **matrix multiplication** – exactly what NumPy is fast at.",
   "code": "import numpy as np\n\ntemps = np.array([21, 25, 30, 33, 28, 19, 24])\ndays = np.array([\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"])\nprint(\"Hot days:\", days[temps >= 28])\nprint(\"In Fahrenheit:\", temps * 9 / 5 + 32)\ngrid = np.arange(1, 13).reshape(3, 4)\nprint(grid)\nprint(\"Second column:\", grid[:, 1])",
   "ex": [
    [
     "Dot product",
     "import numpy as np\n\nprices = np.array([8, 2.5, 120])\ncounts = np.array([5, 10, 1])\nprint(\"Total cost:\", prices @ counts)"
    ]
   ],
   "x": [
    "Keep only values greater than 5.",
    "a[a ___ 5]",
    [
     ">"
    ]
   ],
   "xs": [
    [
     "Change the shape to 2 rows and 3 columns.",
     "a.___(2, 3)",
     [
      "reshape"
     ]
    ]
   ],
   "q": [
    "What is m[:, 0] for a 2D array m?",
    [
     "The first column",
     "The first row",
     "The first item only"
    ],
    0
   ]
  },
  {
   "t": "Pandas DataFrames",
   "ch": "Data Science",
   "b": "**Pandas** works with tables of data – like Excel, but with code.\n\n```python\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"name\": [\"Ali\", \"Sino\", \"Umed\", \"Nigina\"],\n    \"grade\": [7, 7, 8, 8],\n    \"mark\": [9, 10, 7, 8]\n})\nprint(df)\n```\n\n## Looking at data\n```python\ndf.head()        # first 5 rows\ndf.shape         # (rows, columns)\ndf.columns       # column names\ndf.info()        # types and empty values\ndf.describe()    # statistics for number columns\n```\n\n## Columns\n```python\ndf[\"mark\"]            # one column (a Series)\ndf[[\"name\", \"mark\"]]  # many columns\ndf[\"mark\"].mean()\n```\n\n## New columns\n```python\ndf[\"passed\"] = df[\"mark\"] >= 8\ndf[\"percent\"] = df[\"mark\"] * 10\n```\n\n## Reading files\n```python\ndf = pd.read_csv(\"marks.csv\")\ndf.to_csv(\"result.csv\", index=False)\n```",
   "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"name\": [\"Ali\", \"Sino\", \"Umed\", \"Nigina\", \"Laylo\"],\n    \"grade\": [7, 7, 8, 8, 7],\n    \"math\": [9, 10, 7, 8, 6],\n    \"ict\": [8, 9, 10, 9, 7]\n})\ndf[\"average\"] = (df[\"math\"] + df[\"ict\"]) / 2\nprint(df)\nprint()\nprint(df.describe().round(2))",
   "ex": [
    [
     "One column",
     "import pandas as pd\n\ndf = pd.DataFrame({\"city\": [\"Dushanbe\", \"Khujand\", \"Bokhtar\"], \"people\": [1_000_000, 200_000, 120_000]})\nprint(df[\"people\"].sum())\nprint(df[\"city\"].tolist())"
    ]
   ],
   "x": [
    "The usual short name for pandas.",
    "import pandas as ___",
    [
     "pd"
    ]
   ],
   "xs": [
    [
     "Make a table from a dictionary.",
     "df = pd.___({\"a\": [1, 2]})",
     [
      "DataFrame"
     ]
    ],
    [
     "Read a CSV file into a DataFrame.",
     "df = pd.___(\"data.csv\")",
     [
      "read_csv"
     ]
    ]
   ],
   "q": [
    "What does df.shape return?",
    [
     "The names of all columns",
     "The number of rows and columns",
     "The first five rows"
    ],
    1
   ]
  },
  {
   "t": "Filtering, Sorting and Grouping",
   "ch": "Data Science",
   "b": "## Filtering rows\n```python\ndf[df[\"mark\"] >= 8]\ndf[(df[\"grade\"] == 7) & (df[\"mark\"] >= 8)]\ndf[df[\"name\"].str.startswith(\"S\")]\n```\n\n## Sorting\n```python\ndf.sort_values(\"mark\", ascending=False)\ndf.sort_values([\"grade\", \"mark\"])\n```\n\n## Grouping\nCalculate statistics for each group:\n\n```python\ndf.groupby(\"grade\")[\"mark\"].mean()\ndf.groupby(\"grade\").agg(average=(\"mark\", \"mean\"), best=(\"mark\", \"max\"))\n```\n\n## Counting\n```python\ndf[\"grade\"].value_counts()\n```\n\n## Missing values\n```python\ndf.isna().sum()          # count empty cells\ndf.dropna()              # remove rows with empty cells\ndf.fillna(0)             # fill empty cells\n```\n\n## Selecting with loc\n```python\ndf.loc[df[\"mark\"] > 8, [\"name\", \"mark\"]]\n```",
   "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"name\": [\"Ali\", \"Sino\", \"Umed\", \"Nigina\", \"Laylo\", \"Bahrom\"],\n    \"grade\": [7, 7, 8, 8, 7, 8],\n    \"mark\": [9, 10, 7, 8, 6, 10]\n})\nprint(\"Top students:\")\nprint(df[df[\"mark\"] >= 9].sort_values(\"mark\", ascending=False))\nprint()\nprint(\"By grade:\")\nprint(df.groupby(\"grade\")[\"mark\"].agg([\"mean\", \"max\", \"count\"]))",
   "ex": [
    [
     "Missing values",
     "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\"name\": [\"A\", \"B\", \"C\"], \"mark\": [9, np.nan, 7]})\nprint(df.isna().sum())\nprint(df.fillna(0))"
    ]
   ],
   "x": [
    "Sort by a column.",
    "df.___(\"mark\")",
    [
     "sort_values"
    ]
   ],
   "xs": [
    [
     "Calculate the mean mark for every grade.",
     "df.___(\"grade\")[\"mark\"].mean()",
     [
      "groupby"
     ]
    ]
   ],
   "q": [
    "What does df[df[\"mark\"] > 8] return?",
    [
     "A column with True and False values",
     "The number of marks greater than 8",
     "Only the rows with a mark greater than 8"
    ],
    2
   ]
  },
  {
   "t": "Charts with Matplotlib",
   "ch": "Data Science",
   "b": "**Matplotlib** draws charts. ECOCODE shows them under the output.\n\n```python\nimport matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3, 4], [10, 20, 15, 30])\nplt.title(\"My first chart\")\nplt.show()\n```\n\n## Chart types\n```python\nplt.plot(x, y)              # line\nplt.bar(names, values)      # bars\nplt.scatter(x, y)           # points\nplt.hist(data, bins=10)     # histogram\nplt.pie(values, labels=names)\n```\n\n## Making it clear\n```python\nplt.title(\"Marks in 7A\")\nplt.xlabel(\"Student\")\nplt.ylabel(\"Mark\")\nplt.grid(True)\nplt.legend()\n```\n\n## From pandas\n```python\ndf.plot(x=\"name\", y=\"mark\", kind=\"bar\")\nplt.show()\n```\n\n> A chart should answer one question. Give it a title and label the axes.",
   "code": "import matplotlib.pyplot as plt\n\nnames = [\"Ali\", \"Sino\", \"Umed\", \"Nigina\", \"Laylo\"]\nmarks = [9, 10, 7, 8, 6]\ncolors = [\"forestgreen\" if m >= 8 else \"orange\" for m in marks]\nplt.bar(names, marks, color=colors)\nplt.title(\"ICT marks in 7A\")\nplt.ylabel(\"Mark\")\nplt.ylim(0, 10)\nplt.show()",
   "ex": [
    [
     "A line chart with two lines",
     "import matplotlib.pyplot as plt\n\nmonths = [\"Sep\", \"Oct\", \"Nov\", \"Dec\"]\nplt.plot(months, [6, 7, 8, 9], marker=\"o\", label=\"Ali\")\nplt.plot(months, [9, 9, 8, 10], marker=\"o\", label=\"Sino\")\nplt.title(\"Progress\")\nplt.legend()\nplt.grid(True)\nplt.show()"
    ]
   ],
   "x": [
    "The usual import for matplotlib.",
    "import matplotlib.pyplot as ___",
    [
     "plt"
    ]
   ],
   "xs": [
    [
     "Draw a bar chart.",
     "plt.___(names, values)",
     [
      "bar"
     ]
    ],
    [
     "Give the chart a title.",
     "plt.___(\"Marks\")",
     [
      "title"
     ]
    ]
   ],
   "q": [
    "Which chart shows how often values appear in ranges?",
    [
     "A histogram (plt.hist)",
     "A pie chart (plt.pie)",
     "A line chart (plt.plot)"
    ],
    0
   ]
  },
  {
   "t": "Statistics for Data",
   "ch": "Data Science",
   "b": "Before using AI, you must **understand the data**. Statistics helps.\n\n## Centre\n- **Mean** – the average: sum divided by count\n- **Median** – the middle value when sorted (not affected by extreme values)\n- **Mode** – the most common value\n\n## Spread\n- **Range** – max minus min\n- **Standard deviation** – how far values are from the mean on average\n\n```python\nimport numpy as np\ndata = np.array([7, 8, 8, 9, 30])\ndata.mean()       # 12.4 – pulled up by 30!\nnp.median(data)   # 8\ndata.std()\n```\n\n## Correlation\nDo two things change together? The correlation is a number from **-1** to **1**:\n- near 1 – when one grows, the other grows\n- near -1 – when one grows, the other falls\n- near 0 – no simple relation\n\n```python\nnp.corrcoef(hours, marks)[0, 1]\n```\n\n> Correlation does not prove that one thing **causes** the other.",
   "code": "import numpy as np\n\nhours = np.array([1, 2, 2, 3, 4, 5, 6, 7])\nmarks = np.array([4, 5, 6, 6, 7, 8, 9, 10])\nprint(\"Mean mark:\", marks.mean())\nprint(\"Median mark:\", np.median(marks))\nprint(\"Std deviation:\", marks.std().round(2))\nprint(\"Correlation hours vs marks:\", np.corrcoef(hours, marks)[0, 1].round(3))",
   "ex": [
    [
     "The mean and an outlier",
     "import numpy as np\n\nsalaries = np.array([3000, 3200, 3100, 2900, 50000])\nprint(\"Mean:\", salaries.mean())\nprint(\"Median:\", np.median(salaries))"
    ]
   ],
   "x": [
    "The middle value of sorted data is the ___.",
    "np.___(data)",
    [
     "median"
    ]
   ],
   "q": [
    "A correlation of -0.9 means…",
    [
     "The two values have nothing to do with each other",
     "When one value grows, the other usually falls",
     "One value causes the other to change"
    ],
    1
   ]
  },
  {
   "t": "What is AI and Machine Learning?",
   "ch": "Python for AI",
   "b": "**Artificial intelligence (AI)** means computers doing tasks that normally need human intelligence: understanding speech, recognising faces, translating, playing chess, chatting.\n\n## Machine learning\nMost modern AI is **machine learning (ML)**: instead of writing every rule, we show the computer many **examples** and it **learns** the rules itself.\n\n| Normal program | Machine learning |\n|---|---|\n| Rules + data → answers | Data + answers → rules (a **model**) |\n\n## Kinds of machine learning\n- **Supervised learning** – examples with correct answers. Predict a number (**regression**) or a category (**classification**)\n- **Unsupervised learning** – find groups in data without answers (**clustering**)\n- **Reinforcement learning** – learn by trying and getting rewards (games, robots)\n\n## The ML workflow\n1. Collect data\n2. Clean and explore it\n3. Split into **training** and **test** data\n4. Train a model\n5. Measure how good it is on the test data\n6. Use it to predict new cases\n\n## Features and labels\n- **Features** (`X`) – the information we know: hours studied, age, pixels\n- **Label** (`y`) – what we want to predict: the mark, \"spam\" or \"not spam\"",
   "code": "# A \"learning\" program in plain Python:\n# find the best number k so that mark ≈ k * hours\nhours = [1, 2, 3, 4, 5]\nmarks = [2, 4, 6, 8, 10]\n\nbest_k, best_error = None, float(\"inf\")\nfor k in [x / 10 for x in range(0, 51)]:\n    error = sum((k * h - m) ** 2 for h, m in zip(hours, marks))\n    if error < best_error:\n        best_k, best_error = k, error\n\nprint(\"Learned rule: mark =\", best_k, \"* hours\")\nprint(\"Prediction for 7 hours:\", best_k * 7)",
   "x": [
    "What we want to predict is called the ___.",
    "y = the ___",
    [
     "label"
    ]
   ],
   "xs": [
    [
     "Predicting a number is called ___.",
     "mark = 7.5  # this task is ___",
     [
      "regression"
     ]
    ]
   ],
   "q": [
    "What does a machine learning model learn from?",
    [
     "Rules that a programmer writes by hand",
     "Random numbers only",
     "Examples (data with answers)"
    ],
    2
   ]
  },
  {
   "t": "Linear Regression from Scratch",
   "ch": "Python for AI",
   "b": "**Linear regression** finds the straight line that fits the data best:\n\n```\ny = w * x + b\n```\n\n- `w` – the **weight** (slope)\n- `b` – the **bias** (where the line starts)\n\n## How does it learn? Gradient descent\n1. Start with random `w` and `b`\n2. Predict, and measure the **error** (mean squared error)\n3. Move `w` and `b` a little in the direction that makes the error smaller\n4. Repeat many times\n\n```python\nfor step in range(1000):\n    pred = w * x + b\n    error = pred - y\n    w -= lr * (error * x).mean()\n    b -= lr * error.mean()\n```\n\n`lr` is the **learning rate** – how big each step is. Too big: it jumps around. Too small: it learns very slowly.\n\n> This simple loop is the heart of how **all** neural networks learn – even ChatGPT-like models use gradient descent.",
   "code": "import numpy as np\n\nhours = np.array([1, 2, 3, 4, 5, 6, 7, 8], dtype=float)\nmarks = np.array([3.1, 4.2, 4.8, 6.1, 6.9, 8.2, 8.8, 9.9])\n\nw, b, lr = 0.0, 0.0, 0.02\nfor step in range(2000):\n    pred = w * hours + b\n    error = pred - marks\n    w -= lr * (error * hours).mean()\n    b -= lr * error.mean()\n    if step % 500 == 0:\n        print(f\"step {step:4}: error = {(error ** 2).mean():.3f}\")\n\nprint(f\"Learned: mark = {w:.2f} * hours + {b:.2f}\")\nprint(f\"Prediction for 10 hours: {w * 10 + b:.1f}\")",
   "ex": [
    [
     "See the line",
     "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([1, 2, 3, 4, 5, 6, 7, 8])\ny = np.array([3.1, 4.2, 4.8, 6.1, 6.9, 8.2, 8.8, 9.9])\nw, b = np.polyfit(x, y, 1)\nplt.scatter(x, y, label=\"data\")\nplt.plot(x, w * x + b, color=\"purple\", label=f\"y = {w:.2f}x + {b:.2f}\")\nplt.legend()\nplt.title(\"Linear regression\")\nplt.show()"
    ]
   ],
   "x": [
    "The slope of the line is called the ___.",
    "y = ___ * x + b",
    [
     "w",
     "weight"
    ]
   ],
   "xs": [
    [
     "The step size in gradient descent is the ___ rate.",
     "lr = 0.01  # ___ rate",
     [
      "learning"
     ]
    ]
   ],
   "q": [
    "What does gradient descent do in each step?",
    [
     "Moves the weights a little to make the error smaller",
     "Chooses completely new random weights each time",
     "Deletes the data points with the biggest error"
    ],
    0
   ]
  },
  {
   "t": "scikit-learn: Your First Model",
   "ch": "Python for AI",
   "b": "**scikit-learn** (`sklearn`) is the most popular library for classic machine learning. Every model works the same way:\n\n```python\nmodel = SomeModel()\nmodel.fit(X_train, y_train)      # learn\nmodel.predict(X_test)            # use\nmodel.score(X_test, y_test)      # how good?\n```\n\n## Train and test\nNever test a model on the data it learned from – that is like giving pupils the exam answers in advance.\n\n```python\nfrom sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)\n```\n\n## Linear regression\n```python\nfrom sklearn.linear_model import LinearRegression\n\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\nprint(model.coef_, model.intercept_)\n```\n\n`X` must be a **table** (2D): one row per example, one column per feature. `y` is a list of answers.\n\n## Many features\nA model can use many features at once – hours studied, sleep, homework done – to predict a mark.",
   "code": "import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\n\nrng = np.random.default_rng(0)\nhours = rng.uniform(0, 10, 60)\nsleep = rng.uniform(5, 10, 60)\nmark = 2 + 0.6 * hours + 0.3 * sleep + rng.normal(0, 0.5, 60)\n\nX = np.column_stack([hours, sleep])\nX_train, X_test, y_train, y_test = train_test_split(X, mark, test_size=0.25, random_state=1)\n\nmodel = LinearRegression().fit(X_train, y_train)\nprint(\"Weights:\", model.coef_.round(2), \"Bias:\", round(model.intercept_, 2))\nprint(\"Score on test data (R²):\", round(model.score(X_test, y_test), 3))\nprint(\"5 hours study, 8 hours sleep ->\", model.predict([[5, 8]]).round(1))",
   "x": [
    "Which method trains a scikit-learn model?",
    "model.___(X_train, y_train)",
    [
     "fit"
    ]
   ],
   "xs": [
    [
     "Which method makes predictions?",
     "model.___(X_test)",
     [
      "predict"
     ]
    ]
   ],
   "q": [
    "Why do we split data into training and test sets?",
    [
     "To make training run two times faster",
     "To check the model on data it has not seen",
     "Because the models need two copies of the data"
    ],
    1
   ]
  },
  {
   "t": "Classification",
   "ch": "Python for AI",
   "b": "**Classification** predicts a **category**: spam or not spam, cat or dog, pass or fail.\n\n## k-Nearest Neighbours (k-NN)\nThe simplest idea: look at the `k` most similar known examples and take the most common answer.\n\n```python\nfrom sklearn.neighbors import KNeighborsClassifier\nmodel = KNeighborsClassifier(n_neighbors=3)\n```\n\n## Decision trees\nA tree of yes/no questions learned from the data:\n\n```python\nfrom sklearn.tree import DecisionTreeClassifier\nmodel = DecisionTreeClassifier(max_depth=3)\n```\n\n## Accuracy\nThe share of correct answers:\n\n```python\nmodel.score(X_test, y_test)    # 0.95 = 95% correct\n```\n\n## The famous Iris dataset\n150 flowers, 4 measurements each, 3 species. scikit-learn includes it:\n\n```python\nfrom sklearn.datasets import load_iris\ndata = load_iris()\nX, y = data.data, data.target\n```\n\n> Accuracy is not everything: if 95% of emails are normal, a model that always says \"normal\" is 95% accurate – and useless!",
   "code": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\ndata = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(\n    data.data, data.target, test_size=0.3, random_state=42)\n\nfor model in [KNeighborsClassifier(n_neighbors=3), DecisionTreeClassifier(max_depth=3, random_state=0)]:\n    model.fit(X_train, y_train)\n    print(type(model).__name__, \"accuracy:\", round(model.score(X_test, y_test), 3))\n\nflower = [[5.9, 3.0, 5.1, 1.8]]\nprint(\"This flower is:\", data.target_names[model.predict(flower)[0]])",
   "ex": [
    [
     "Pass or fail with k-NN",
     "from sklearn.neighbors import KNeighborsClassifier\n\n# [hours studied, homework done (0-10)]\nX = [[1, 2], [2, 1], [2, 4], [5, 7], [6, 8], [7, 6], [3, 3], [8, 9]]\ny = [\"fail\", \"fail\", \"fail\", \"pass\", \"pass\", \"pass\", \"fail\", \"pass\"]\nmodel = KNeighborsClassifier(n_neighbors=3).fit(X, y)\nprint(model.predict([[4, 6], [1, 5]]))"
    ]
   ],
   "x": [
    "Predicting a category is called ___.",
    "spam / not spam -> ___",
    [
     "classification"
    ]
   ],
   "xs": [
    [
     "The share of correct answers is the ___.",
     "model.score(...)  # the ___",
     [
      "accuracy"
     ]
    ]
   ],
   "q": [
    "How does k-NN decide the answer?",
    [
     "It draws a straight line through the data points",
     "It picks a completely random category",
     "It looks at the k most similar known examples"
    ],
    2
   ]
  },
  {
   "t": "A Neural Network with NumPy",
   "ch": "Python for AI",
   "b": "A **neural network** is made of layers of simple **neurons**. Each neuron:\n\n1. multiplies its inputs by **weights**\n2. adds a **bias**\n3. passes the result through an **activation function**\n\n```python\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))   # squeezes any number into 0..1\n```\n\n## Learning XOR\nXOR is a classic problem a single straight line cannot solve: the answer is 1 when exactly one input is 1.\n\n| a | b | XOR |\n|---|---|---|\n| 0 | 0 | 0 |\n| 0 | 1 | 1 |\n| 1 | 0 | 1 |\n| 1 | 1 | 0 |\n\nA network with one **hidden layer** can learn it.\n\n## Training\n- **Forward pass** – compute the prediction\n- **Loss** – how wrong it is\n- **Backpropagation** – find how each weight affected the error\n- **Update** – gradient descent, like in linear regression\n\nBig networks like image recognisers and chatbots use exactly these steps – just with millions or billions of weights.",
   "code": "import numpy as np\n\nrng = np.random.default_rng(1)\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\ny = np.array([[0], [1], [1], [0]])\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\nW1, b1 = rng.normal(size=(2, 4)), np.zeros(4)\nW2, b2 = rng.normal(size=(4, 1)), np.zeros(1)\nlr = 1.0\n\nfor step in range(5001):\n    h = sigmoid(X @ W1 + b1)           # hidden layer\n    out = sigmoid(h @ W2 + b2)         # output layer\n    loss = ((out - y) ** 2).mean()\n    d_out = (out - y) * out * (1 - out)\n    d_h = (d_out @ W2.T) * h * (1 - h)\n    W2 -= lr * h.T @ d_out\n    b2 -= lr * d_out.sum(axis=0)\n    W1 -= lr * X.T @ d_h\n    b1 -= lr * d_h.sum(axis=0)\n    if step % 1000 == 0:\n        print(f\"step {step}: loss {loss:.4f}\")\n\nprint(\"Predictions:\", out.round(2).ravel())",
   "ex": [
    [
     "One neuron",
     "import numpy as np\n\ndef neuron(inputs, weights, bias):\n    z = np.dot(inputs, weights) + bias\n    return 1 / (1 + np.exp(-z))\n\n# Should I go outside? [sunny, warm, homework done]\nprint(round(neuron([1, 1, 1], [2.0, 1.5, 3.0], -4), 3))\nprint(round(neuron([0, 1, 0], [2.0, 1.5, 3.0], -4), 3))"
    ]
   ],
   "x": [
    "The function that squeezes a number into 0..1 is the ___.",
    "def ___(z): return 1 / (1 + np.exp(-z))",
    [
     "sigmoid"
    ]
   ],
   "xs": [
    [
     "Finding how each weight affected the error is called ___.",
     "# forward pass, loss, ___, update",
     [
      "backpropagation"
     ]
    ]
   ],
   "q": [
    "What does a neuron do with its inputs first?",
    [
     "Multiplies them by weights and adds a bias",
     "Sorts all the inputs from small to big",
     "Turns every input into a piece of text"
    ],
    0
   ]
  },
  {
   "t": "AI for Text",
   "ch": "Python for AI",
   "b": "Computers do not understand words – they understand numbers. So text AI starts by turning words into numbers.\n\n## Bag of words\nCount how often each word appears:\n\n```python\nfrom sklearn.feature_extraction.text import CountVectorizer\nvectorizer = CountVectorizer()\nX = vectorizer.fit_transform([\"I love Python\", \"I hate bugs\"])\n```\n\n## Sentiment analysis\nIs a review **positive** or **negative**? Train a classifier on labelled examples:\n\n```python\nfrom sklearn.naive_bayes import MultinomialNB\nmodel = MultinomialNB().fit(X, labels)\n```\n\n## Chatbots\nA simple chatbot can find the known question most similar to the user's message and give its answer. Modern chatbots (large language models) learn from billions of texts and predict the next word – but the idea of turning text into numbers is the same.\n\n## Being responsible with AI\n- AI learns from data – if the data is unfair, the AI is unfair too\n- AI can be confidently wrong – always check important answers\n- Respect privacy: do not use people's data without permission",
   "code": "from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\n\nreviews = [\n    \"I love this lesson\", \"great and fun game\", \"very good teacher\",\n    \"amazing app I like it\", \"this is boring\", \"bad and slow app\",\n    \"I hate this game\", \"terrible and boring lesson\"\n]\nlabels = [\"positive\"] * 4 + [\"negative\"] * 4\n\nvectorizer = CountVectorizer()\nX = vectorizer.fit_transform(reviews)\nmodel = MultinomialNB().fit(X, labels)\n\nfor text in [\"what a fun lesson\", \"the app is so slow\", \"I like the teacher\"]:\n    print(f\"{text!r} -> {model.predict(vectorizer.transform([text]))[0]}\")",
   "ex": [
    [
     "A tiny chatbot",
     "from difflib import get_close_matches\n\nanswers = {\n    \"hello\": \"Salom! How can I help you?\",\n    \"what is python\": \"Python is a programming language.\",\n    \"what is ai\": \"AI means computers that learn from data.\",\n    \"bye\": \"Goodbye! Keep coding!\"\n}\nfor message in [\"helo\", \"what is pyhton\", \"wat is ai\", \"bye\"]:\n    match = get_close_matches(message.lower(), answers.keys(), n=1, cutoff=0.5)\n    print(\"You:\", message, \"| Bot:\", answers[match[0]] if match else \"Sorry, I don't understand.\")"
    ]
   ],
   "x": [
    "Deciding if a review is positive or negative is called ___ analysis.",
    "positive / negative -> ___ analysis",
    [
     "sentiment"
    ]
   ],
   "q": [
    "Why must text be turned into numbers for AI?",
    [
     "Numbers take more space than words",
     "Models can only calculate with numbers",
     "Text is not allowed inside Python programs"
    ],
    1
   ]
  },
  {
   "t": "Final Project: A Smart Study Helper",
   "ch": "Python for AI",
   "b": "You now know Python from the first `print()` to neural networks! This final example combines:\n\n- **dictionaries and lists** for the data\n- **functions** and **classes**\n- **pandas** to analyse marks\n- **matplotlib** to draw progress\n- **machine learning** to predict the next mark\n\n## How it works\n1. Every subject has a list of marks\n2. The helper calculates averages and finds the weakest subject\n3. A linear regression predicts the next mark from the trend\n4. A chart shows the progress\n\n## Your turn\nChange the marks, add subjects, and try:\n- warn if a predicted mark is below 6\n- recommend how many extra hours to study\n- save the data to a JSON file\n\n> The **course project** builds a Grade Book app step by step with automatic checks. Finish it and the test to get your Python certificate!",
   "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nclass StudyHelper:\n    def __init__(self, name):\n        self.name = name\n        self.marks = {}\n\n    def add(self, subject, marks):\n        self.marks[subject] = marks\n\n    def predict_next(self, subject):\n        y = np.array(self.marks[subject], dtype=float)\n        x = np.arange(len(y))\n        w, b = np.polyfit(x, y, 1)\n        return float(np.clip(w * len(y) + b, 1, 10))\n\n    def report(self):\n        df = pd.DataFrame({s: pd.Series(m) for s, m in self.marks.items()})\n        summary = pd.DataFrame({\"average\": df.mean().round(2),\n                                \"next (AI)\": [round(self.predict_next(s), 1) for s in df.columns]})\n        print(f\"Report for {self.name}\")\n        print(summary.sort_values(\"average\"))\n        weakest = summary[\"average\"].idxmin()\n        print(f\"Focus on {weakest} this week!\")\n        df.plot(marker=\"o\", title=f\"{self.name}'s progress\")\n        plt.ylabel(\"Mark\")\n        plt.show()\n\nhelper = StudyHelper(\"Madina\")\nhelper.add(\"Math\", [6, 7, 7, 8, 8])\nhelper.add(\"ICT\", [9, 9, 10, 10, 10])\nhelper.add(\"English\", [7, 6, 6, 5, 6])\nhelper.report()",
   "x": [
    "Which numpy function fits a straight line to points?",
    "w, b = np.___(x, y, 1)",
    [
     "polyfit"
    ]
   ],
   "q": [
    "What should you do after finishing the course lessons?",
    [
     "Delete all your Python files at once",
     "Stop practising programming for a year",
     "Finish the course project and take the test"
    ],
    2
   ]
  }
 ]
});
