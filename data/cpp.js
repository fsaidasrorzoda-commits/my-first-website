ECO.course("cpp", {
 "name": "C++",
 "icon": "⚙️",
 "run": "cpp",
 "full": true,
 "desc": [
  "Learn C++ from the first cout to classes, pointers, the STL and templates – and build a real shop program.",
  "Изучите C++: от первого cout до классов, указателей, STL и шаблонов – и создайте настоящую программу магазина.",
  "C++-ро аз аввалин cout то синфҳо, ишоракунакҳо, STL ва шаблонҳо омӯзед ва барномаи воқеии мағоза созед."
 ],
 "lessons": [
  {
   "t": "C++ Introduction",
   "ch": "C++ Basics",
   "b": "**C++** is a fast, powerful programming language. It is used to build games (Unreal Engine), web browsers (Chrome), operating systems, robots and programs that must run very quickly.\n\n## Why learn C++?\n- It is one of the **fastest** languages\n- It teaches you how a computer really works (memory, types)\n- Olympiad and programming contest students use it\n- After C++, languages like Java, C# and JavaScript feel easy\n\n## Compiled language\nC++ code is first **compiled** – translated into machine code – and then run. In ECOCODE this happens on a real compiler on the internet, so the first run can take a few seconds.\n\n## Your first program\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"Hello, World!\";\n  return 0;\n}\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"Hello, World!\" << endl;\n  cout << \"Salom, C++!\" << endl;\n  return 0;\n}",
   "ex": [
    [
     "Print a number and a calculation",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << 2026 << endl;\n  cout << 7 * 6 << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Which object prints text on the screen?",
    "___ << \"Hello\";",
    [
     "cout"
    ]
   ],
   "xs": [
    [
     "Every C++ program starts running in the function…",
     "int ___() { return 0; }",
     [
      "main"
     ]
    ]
   ],
   "q": [
    "What happens to C++ code before it runs?",
    [
     "It is translated into a picture",
     "It is compiled into machine code",
     "It is sent to a printer first"
    ],
    1
   ],
   "out": "Hello, World!\nSalom, C++!"
  },
  {
   "t": "Syntax and Output",
   "ch": "C++ Basics",
   "b": "## The parts of a program\n```cpp\n#include <iostream>     // library for input and output\nusing namespace std;    // so we can write cout instead of std::cout\n\nint main() {            // the program starts here\n  cout << \"Hi!\";        // a statement\n  return 0;             // the program ended without errors\n}\n```\n\n## Rules\n- Every statement ends with a **semicolon** `;`\n- Text goes in **double quotes** `\"...\"`\n- Code blocks are inside curly brackets `{ }`\n- C++ is **case-sensitive**: `cout` is not `Cout`\n\n## New lines\n`cout` does not start a new line by itself. Use `endl` or `\"\\n\"`:\n\n```cpp\ncout << \"Line 1\" << endl;\ncout << \"Line 2\\n\";\n```\n\n## Chain many values\n```cpp\ncout << \"I am \" << 13 << \" years old\" << endl;\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"Line 1\" << endl;\n  cout << \"Line 2\\n\";\n  cout << \"I am \" << 13 << \" years old\" << endl;\n  return 0;\n}",
   "ex": [
    [
     "Without endl everything stays on one line",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"One \";\n  cout << \"two \";\n  cout << \"three\";\n  return 0;\n}"
    ],
    [
     "Special characters",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"Tab:\\tafter tab\\n\";\n  cout << \"Quote: \\\"Hello\\\"\\n\";\n  cout << \"Backslash: \\\\\\n\";\n  return 0;\n}"
    ]
   ],
   "x": [
    "Which symbol ends every statement?",
    "cout << \"Hi\"___",
    [
     ";"
    ]
   ],
   "xs": [
    [
     "Start a new line after the text.",
     "cout << \"Salom\" << ___;",
     [
      "endl",
      "\"\\n\""
     ]
    ]
   ],
   "q": [
    "What does \"\\n\" do inside a text?",
    [
     "Prints the letter n",
     "Ends the program",
     "Starts a new line"
    ],
    2
   ],
   "out": "Line 1\nLine 2\nI am 13 years old"
  },
  {
   "t": "Comments",
   "ch": "C++ Basics",
   "b": "## Explain your code\nComments are notes for people. The compiler ignores them.\n\n```cpp\n// one-line comment\n\n/* a comment\n   on many lines */\n```\n\n## Use comments to\n- explain **why** the code does something\n- turn off a line while testing\n\n```cpp\n// cout << \"This line will not run\";\ncout << \"This line runs\";\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  // Print a greeting\n  cout << \"Hello!\" << endl;\n  /* The next line is turned off:\n  cout << \"Bye!\" << endl; */\n  cout << \"Done\" << endl;  // a comment at the end of a line\n  return 0;\n}",
   "x": [
    "Write a one-line comment.",
    "___ this is my comment",
    [
     "//"
    ]
   ],
   "xs": [
    [
     "Close a multi-line comment.",
     "/* first line\n   second line ___",
     [
      "*/"
     ]
    ]
   ],
   "q": [
    "What does the compiler do with comments?",
    [
     "Ignores them",
     "Prints them",
     "Counts them as errors"
    ],
    0
   ],
   "out": "Hello!\nDone"
  },
  {
   "t": "Variables",
   "ch": "C++ Basics",
   "b": "## Boxes for values\nA **variable** keeps a value. In C++ you must say the **type** of the variable:\n\n```cpp\nint age = 13;\nstring name = \"Ali\";\ndouble height = 1.52;\n```\n\n## Change a variable\n```cpp\nint score = 10;\nscore = 15;        // new value\nscore = score + 5; // now 20\n```\n\n## Many variables at once\n```cpp\nint x = 1, y = 2, z = 3;\n```\n\n## Naming rules\n- letters, digits and `_`, but not starting with a digit\n- no spaces, no keywords like `int`\n- good names: `studentAge`, `total_price`",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string name = \"Ali\";\n  int age = 13;\n  double height = 1.52;\n  cout << name << \" is \" << age << \" years old and \" << height << \" m tall.\" << endl;\n  return 0;\n}",
   "ex": [
    [
     "Change a variable",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int score = 10;\n  cout << score << endl;\n  score = score + 5;\n  cout << score << endl;\n  score += 10;\n  cout << score << endl;\n  return 0;\n}"
    ],
    [
     "Swap two values",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int a = 5, b = 9;\n  int temp = a;\n  a = b;\n  b = temp;\n  cout << \"a = \" << a << \", b = \" << b << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Create a whole-number variable called count with the value 7.",
    "___ count = 7;",
    [
     "int"
    ]
   ],
   "xs": [
    [
     "Add 1 to the variable points.",
     "points = points ___ 1;",
     [
      "+"
     ]
    ]
   ],
   "q": [
    "Which variable name is NOT allowed?",
    [
     "second_place",
     "2ndPlace",
     "secondPlace"
    ],
    1
   ],
   "out": "Ali is 13 years old and 1.52 m tall."
  },
  {
   "t": "Data Types",
   "ch": "C++ Basics",
   "b": "## Basic types\n| Type | Keeps | Example |\n|---|---|---|\n| `int` | whole numbers | `42` |\n| `double` | decimal numbers | `3.14` |\n| `float` | decimal numbers (less exact) | `3.14f` |\n| `char` | one character | `'A'` |\n| `bool` | true or false | `true` |\n| `string` | text | `\"Hello\"` |\n\n> `char` uses **single** quotes, `string` uses **double** quotes.\n\n## Size in memory\n`sizeof` shows how many bytes a type uses:\n\n```cpp\ncout << sizeof(int);    // usually 4\ncout << sizeof(double); // 8\n```\n\n## Big numbers\n`int` goes up to about 2 billion. For bigger numbers use `long long`.",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  int students = 25;\n  double price = 12.5;\n  char grade = 'A';\n  bool passed = true;\n  string city = \"Dushanbe\";\n  cout << students << \" \" << price << \" \" << grade << \" \" << passed << \" \" << city << endl;\n  return 0;\n}",
   "ex": [
    [
     "sizeof",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << \"int: \" << sizeof(int) << \" bytes\" << endl;\n  cout << \"double: \" << sizeof(double) << \" bytes\" << endl;\n  cout << \"char: \" << sizeof(char) << \" byte\" << endl;\n  cout << \"long long: \" << sizeof(long long) << \" bytes\" << endl;\n  return 0;\n}"
    ],
    [
     "long long for big numbers",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  long long people = 8100000000LL;\n  cout << \"People on Earth: \" << people << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Which type keeps one character like 'B'?",
    "___ letter = 'B';",
    [
     "char"
    ]
   ],
   "xs": [
    [
     "Which type keeps a decimal number?",
     "___ temperature = 36.6;",
     [
      "double",
      "float"
     ]
    ]
   ],
   "q": [
    "How does C++ print the bool value true with cout?",
    [
     "true",
     "yes",
     "1"
    ],
    2
   ],
   "out": "25 12.5 A 1 Dushanbe"
  },
  {
   "t": "Constants",
   "ch": "C++ Basics",
   "b": "## Values that never change\nUse `const` for a value that must not change:\n\n```cpp\nconst double PI = 3.14159;\nconst int DAYS_IN_WEEK = 7;\n```\n\nIf you try to change a constant, the program does not compile:\n\n```cpp\nPI = 3;   // error!\n```\n\n## Why constants?\n- the code is easier to read (`DAYS_IN_WEEK` instead of `7`)\n- nobody can change the value by mistake\n\n> Constant names are often written in CAPITAL letters.",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  const double PI = 3.14159;\n  double r = 5;\n  cout << \"Circle area: \" << PI * r * r << endl;\n  return 0;\n}",
   "ex": [
    [
     "Constants make code clear",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  const int LESSONS_PER_DAY = 6;\n  const int SCHOOL_DAYS = 5;\n  cout << \"Lessons per week: \" << LESSONS_PER_DAY * SCHOOL_DAYS << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Make MAX_SCORE a constant.",
    "___ int MAX_SCORE = 100;",
    [
     "const"
    ]
   ],
   "xs": [
    [
     "Finish the constant for the number of months.",
     "const int MONTHS = ___;",
     [
      "12"
     ]
    ]
   ],
   "q": [
    "What happens if you change a const variable?",
    [
     "The program does not compile",
     "The value changes normally",
     "The program prints a warning and runs"
    ],
    0
   ],
   "out": "Circle area: 78.5397"
  },
  {
   "t": "User Input",
   "ch": "C++ Basics",
   "b": "## Read from the keyboard\n`cin >>` reads a value into a variable:\n\n```cpp\nint age;\ncin >> age;\n```\n\n> In ECOCODE, type the input in the **Program input** box under the editor before you press Run.\n\n## Read many values\nValues are separated by spaces or new lines:\n\n```cpp\nint a, b;\ncin >> a >> b;\n```\n\n## Read a whole line\n`cin >>` stops at a space. For a full line with spaces use `getline`:\n\n```cpp\nstring fullName;\ngetline(cin, fullName);\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int a, b;\n  cout << \"Type two numbers in Program input, for example: 4 9\" << endl;\n  cin >> a >> b;\n  cout << \"Sum: \" << a + b << endl;\n  return 0;\n}",
   "ex": [
    [
     "Read a name",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string name;\n  cin >> name;\n  cout << \"Hello, \" << name << \"!\" << endl;\n  return 0;\n}"
    ],
    [
     "Read a full line with getline",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string fullName;\n  getline(cin, fullName);\n  cout << \"Full name: \" << fullName << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Read a value into the variable age.",
    "___ >> age;",
    [
     "cin"
    ]
   ],
   "xs": [
    [
     "Read a whole line (with spaces) into text.",
     "___(cin, text);",
     [
      "getline"
     ]
    ]
   ],
   "q": [
    "Why use getline instead of cin >> for a full name?",
    [
     "getline is always faster than cin >>",
     "cin >> stops reading at the first space",
     "cin >> can read only whole numbers"
    ],
    1
   ],
   "out": "Type two numbers in Program input, for example: 4 9\nSum: 13"
  },
  {
   "t": "Operators",
   "ch": "C++ Basics",
   "b": "## Arithmetic\n| Operator | Meaning | Example | Result |\n|---|---|---|---|\n| `+` | add | `7 + 2` | 9 |\n| `-` | subtract | `7 - 2` | 5 |\n| `*` | multiply | `7 * 2` | 14 |\n| `/` | divide | `7 / 2` | 3 |\n| `%` | remainder | `7 % 2` | 1 |\n\n> `7 / 2` is `3` because both numbers are `int`. Write `7.0 / 2` to get `3.5`.\n\n## Assignment shortcuts\n`x += 3` is `x = x + 3`. Also `-=`, `*=`, `/=`.\n\n## Increment\n`x++` adds 1, `x--` subtracts 1.\n\n## Comparison and logic\n`==` `!=` `>` `<` `>=` `<=` give `true` or `false`. `&&` (and), `||` (or), `!` (not) combine them.",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << 7 + 2 << \" \" << 7 - 2 << \" \" << 7 * 2 << endl;\n  cout << 7 / 2 << \" \" << 7.0 / 2 << \" \" << 7 % 2 << endl;\n  return 0;\n}",
   "ex": [
    [
     "Shortcuts and ++",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 10;\n  x += 5;\n  x *= 2;\n  x++;\n  cout << x << endl;\n  return 0;\n}"
    ],
    [
     "Comparison and logic",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int age = 13;\n  cout << (age >= 12) << endl;\n  cout << (age > 12 && age < 18) << endl;\n  cout << !(age == 13) << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Get the remainder of 17 divided by 5.",
    "cout << 17 ___ 5;",
    [
     "%"
    ]
   ],
   "xs": [
    [
     "Add 1 to the variable lives.",
     "lives___;",
     [
      "++"
     ]
    ]
   ],
   "q": [
    "What is 9 / 2 in C++ when both are int?",
    [
     "4.5",
     "5",
     "4"
    ],
    2
   ],
   "out": "9 5 14\n3 3.5 1"
  },
  {
   "t": "Strings",
   "ch": "Strings and Math",
   "b": "## Text in C++\nAdd `#include <string>` and use the `string` type:\n\n```cpp\nstring greeting = \"Salom\";\n```\n\n## Join strings\n`+` joins strings together (concatenation):\n\n```cpp\nstring first = \"Ali\";\nstring last = \"Karimov\";\nstring full = first + \" \" + last;\n```\n\n## Length and characters\n```cpp\nstring word = \"Python\";\ncout << word.length();  // 6\ncout << word[0];        // P (positions start at 0)\nword[0] = 'J';          // Jython\n```",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string first = \"Ali\";\n  string last = \"Karimov\";\n  string full = first + \" \" + last;\n  cout << full << endl;\n  cout << \"Length: \" << full.length() << endl;\n  cout << \"First letter: \" << full[0] << endl;\n  return 0;\n}",
   "ex": [
    [
     "Change one character",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string word = \"Python\";\n  word[0] = 'J';\n  cout << word << endl;\n  cout << \"Last letter: \" << word[word.length() - 1] << endl;\n  return 0;\n}"
    ],
    [
     "Numbers and strings",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  int age = 13;\n  string text = \"I am \" + to_string(age) + \" years old\";\n  cout << text << endl;\n  int n = stoi(\"42\");\n  cout << n + 8 << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Get the number of characters in name.",
    "cout << name.___();",
    [
     "length",
     "size"
    ]
   ],
   "xs": [
    [
     "Get the first character of word.",
     "cout << word[___];",
     [
      "0"
     ]
    ]
   ],
   "q": [
    "What does to_string(25) return?",
    [
     "The text \"25\"",
     "The number 25.0",
     "An error message"
    ],
    0
   ],
   "out": "Ali Karimov\nLength: 11\nFirst letter: A"
  },
  {
   "t": "String Functions",
   "ch": "Strings and Math",
   "b": "## Useful functions\n| Function | What it does |\n|---|---|\n| `s.substr(start, count)` | part of the text |\n| `s.find(\"x\")` | position of \"x\" (or `string::npos` if not found) |\n| `s.append(\"x\")` | add text at the end |\n| `s.insert(pos, \"x\")` | insert text |\n| `s.erase(pos, count)` | remove characters |\n| `s.replace(pos, count, \"x\")` | replace a part |\n| `s.empty()` | is the text empty? |\n\n## Upper and lower case\n`toupper` and `tolower` work on **one character**. Use a loop for a whole string:\n\n```cpp\nfor (char &c : s) c = toupper(c);\n```",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string s = \"Hello, Dushanbe!\";\n  cout << s.substr(7, 8) << endl;\n  cout << s.find(\"Dushanbe\") << endl;\n  s.replace(7, 8, \"Khujand\");\n  cout << s << endl;\n  return 0;\n}",
   "ex": [
    [
     "find a word",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string text = \"I love programming\";\n  if (text.find(\"love\") != string::npos) {\n    cout << \"Found!\" << endl;\n  }\n  if (text.find(\"hate\") == string::npos) {\n    cout << \"Not found\" << endl;\n  }\n  return 0;\n}"
    ],
    [
     "CAPITAL letters",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string s = \"ecocode\";\n  for (char &c : s) c = toupper(c);\n  cout << s << endl;\n  return 0;\n}"
    ],
    [
     "insert and erase",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string s = \"Hello World\";\n  s.insert(5, \",\");\n  cout << s << endl;\n  s.erase(0, 7);\n  cout << s << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Take 3 characters starting at position 0.",
    "cout << s.___(0, 3);",
    [
     "substr"
    ]
   ],
   "xs": [
    [
     "Find the position of \"cat\" in s.",
     "cout << s.___(\"cat\");",
     [
      "find"
     ]
    ]
   ],
   "q": [
    "What does find return when the text is not found?",
    [
     "the position 0 of the text",
     "string::npos",
     "the number -1 as an int"
    ],
    1
   ],
   "out": "Dushanbe\n7\nHello, Khujand!"
  },
  {
   "t": "Math",
   "ch": "Strings and Math",
   "b": "## The cmath library\nAdd `#include <cmath>` for maths functions:\n\n| Function | Result |\n|---|---|\n| `sqrt(x)` | square root |\n| `pow(x, y)` | x to the power y |\n| `abs(x)` | value without minus |\n| `round(x)` | nearest whole number |\n| `ceil(x)` / `floor(x)` | round up / round down |\n| `max(a, b)` / `min(a, b)` | bigger / smaller |\n\n## Show decimals nicely\n`fixed` and `setprecision` (from `<iomanip>`) control the decimals:\n\n```cpp\ncout << fixed << setprecision(2) << 3.14159;  // 3.14\n```",
   "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n  cout << sqrt(81) << endl;\n  cout << pow(2, 10) << endl;\n  cout << abs(-7) << endl;\n  cout << round(4.6) << \" \" << ceil(4.1) << \" \" << floor(4.9) << endl;\n  cout << max(12, 30) << \" \" << min(12, 30) << endl;\n  return 0;\n}",
   "ex": [
    [
     "Two decimals",
     "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n  double price = 12.0 / 7;\n  cout << price << endl;\n  cout << fixed << setprecision(2) << price << endl;\n  return 0;\n}"
    ],
    [
     "Distance between two points",
     "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint main() {\n  double x1 = 0, y1 = 0, x2 = 3, y2 = 4;\n  double d = sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));\n  cout << \"Distance: \" << d << endl;\n  return 0;\n}"
    ],
    [
     "Random numbers",
     "#include <iostream>\n#include <cstdlib>\n#include <ctime>\nusing namespace std;\n\nint main() {\n  srand(time(0));\n  int dice = rand() % 6 + 1;\n  cout << \"Dice: \" << dice << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Get the square root of 49.",
    "cout << ___(49);",
    [
     "sqrt"
    ]
   ],
   "xs": [
    [
     "Show the number with exactly 2 decimals.",
     "cout << fixed << ___(2) << x;",
     [
      "setprecision"
     ]
    ]
   ],
   "q": [
    "What is pow(3, 2)?",
    [
     "6",
     "8",
     "9"
    ],
    2
   ],
   "out": "9\n1024\n7\n5 5 4\n30 12"
  },
  {
   "t": "Booleans",
   "ch": "Strings and Math",
   "b": "## true or false\nA `bool` has only two values: `true` and `false`.\n\n```cpp\nbool isRaining = false;\nbool likesCode = true;\n```\n\n## Comparisons give booleans\n```cpp\nint age = 13;\nbool teen = age >= 13;   // true\n```\n\n## Show true and false as words\n`cout` prints `1` and `0`. With `boolalpha` it prints `true` and `false`:\n\n```cpp\ncout << boolalpha << teen;   // true\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int age = 13;\n  bool teen = age >= 13;\n  cout << teen << endl;\n  cout << boolalpha << teen << endl;\n  cout << (5 > 10) << endl;\n  return 0;\n}",
   "ex": [
    [
     "Combine booleans",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  bool hasTicket = true;\n  bool isAdult = false;\n  cout << boolalpha;\n  cout << (hasTicket && isAdult) << endl;\n  cout << (hasTicket || isAdult) << endl;\n  cout << !hasTicket << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Print true/false as words.",
    "cout << ___ << (3 < 5);",
    [
     "boolalpha"
    ]
   ],
   "xs": [
    [
     "Which type keeps true or false?",
     "___ ready = true;",
     [
      "bool"
     ]
    ]
   ],
   "q": [
    "What does cout << (2 == 2); print without boolalpha?",
    [
     "1",
     "true",
     "2"
    ],
    0
   ],
   "out": "1\ntrue\nfalse"
  },
  {
   "t": "If and Else",
   "ch": "Conditions and Loops",
   "b": "## Make decisions\n```cpp\nif (condition) {\n  // runs when the condition is true\n} else if (other condition) {\n  // runs when the first is false and this is true\n} else {\n  // runs when everything above is false\n}\n```\n\n## Example\n```cpp\nint mark = 8;\nif (mark >= 9) {\n  cout << \"Excellent\";\n} else if (mark >= 6) {\n  cout << \"Good\";\n} else {\n  cout << \"Try again\";\n}\n```\n\n## Short if: the ternary operator\n```cpp\nstring result = (mark >= 6) ? \"passed\" : \"failed\";\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int mark = 8;\n  if (mark >= 9) {\n    cout << \"Excellent\" << endl;\n  } else if (mark >= 6) {\n    cout << \"Good\" << endl;\n  } else {\n    cout << \"Try again\" << endl;\n  }\n  return 0;\n}",
   "ex": [
    [
     "Even or odd",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int n = 17;\n  if (n % 2 == 0) {\n    cout << n << \" is even\" << endl;\n  } else {\n    cout << n << \" is odd\" << endl;\n  }\n  return 0;\n}"
    ],
    [
     "Ternary operator",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  int mark = 5;\n  string result = (mark >= 6) ? \"passed\" : \"failed\";\n  cout << result << endl;\n  return 0;\n}"
    ],
    [
     "Two conditions",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int age = 14;\n  bool hasTicket = true;\n  if (age >= 12 && hasTicket) {\n    cout << \"You can enter\" << endl;\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Finish the condition block.",
    "if (x > 0) { cout << \"positive\"; } ___ { cout << \"not positive\"; }",
    [
     "else"
    ]
   ],
   "xs": [
    [
     "Check if n is equal to 10.",
     "if (n ___ 10) cout << \"ten\";",
     [
      "=="
     ]
    ]
   ],
   "q": [
    "When does the else block run?",
    [
     "Always after the if block",
     "When all conditions above it are false",
     "When the first condition is true"
    ],
    1
   ],
   "out": "Good"
  },
  {
   "t": "Switch",
   "ch": "Conditions and Loops",
   "b": "## Choose by value\n`switch` compares one value with many cases:\n\n```cpp\nswitch (day) {\n  case 1:\n    cout << \"Monday\";\n    break;\n  case 2:\n    cout << \"Tuesday\";\n    break;\n  default:\n    cout << \"Another day\";\n}\n```\n\n- `break` stops the switch. Without it the next case also runs!\n- `default` runs when no case matches.\n- switch works with `int` and `char` (not with `string`).",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int day = 3;\n  switch (day) {\n    case 1: cout << \"Monday\" << endl; break;\n    case 2: cout << \"Tuesday\" << endl; break;\n    case 3: cout << \"Wednesday\" << endl; break;\n    case 4: cout << \"Thursday\" << endl; break;\n    case 5: cout << \"Friday\" << endl; break;\n    default: cout << \"Weekend\" << endl;\n  }\n  return 0;\n}",
   "ex": [
    [
     "A simple calculator",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  double a = 12, b = 4;\n  char op = '*';\n  switch (op) {\n    case '+': cout << a + b << endl; break;\n    case '-': cout << a - b << endl; break;\n    case '*': cout << a * b << endl; break;\n    case '/': cout << a / b << endl; break;\n    default: cout << \"Unknown operator\" << endl;\n  }\n  return 0;\n}"
    ],
    [
     "Without break the next case runs too",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int x = 1;\n  switch (x) {\n    case 1: cout << \"one \";\n    case 2: cout << \"two \";\n    case 3: cout << \"three\" << endl;\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Stop the switch after this case.",
    "case 1: cout << \"One\"; ___;",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "Which case runs when nothing else matches?",
     "___: cout << \"Other\";",
     [
      "default"
     ]
    ]
   ],
   "q": [
    "What happens if you forget break in a case?",
    [
     "The program does not compile",
     "The switch starts again",
     "The next case runs too"
    ],
    2
   ],
   "out": "Wednesday"
  },
  {
   "t": "While Loop",
   "ch": "Conditions and Loops",
   "b": "## Repeat while true\n```cpp\nint i = 1;\nwhile (i <= 5) {\n  cout << i << endl;\n  i++;\n}\n```\nThe loop repeats as long as the condition is true. Do not forget to change `i` – otherwise the loop never ends!\n\n## do … while\n`do while` runs the block **at least once**, then checks:\n\n```cpp\nint n = 10;\ndo {\n  cout << n;\n} while (n < 5);   // prints 10 once\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int i = 1;\n  while (i <= 5) {\n    cout << i << endl;\n    i++;\n  }\n  return 0;\n}",
   "ex": [
    [
     "Sum of digits",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int n = 2026, sum = 0;\n  while (n > 0) {\n    sum += n % 10;\n    n /= 10;\n  }\n  cout << \"Sum of digits: \" << sum << endl;\n  return 0;\n}"
    ],
    [
     "do while runs at least once",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int n = 10;\n  do {\n    cout << \"n = \" << n << endl;\n    n++;\n  } while (n < 5);\n  return 0;\n}"
    ]
   ],
   "x": [
    "Repeat while count is less than 10.",
    "___ (count < 10) { count++; }",
    [
     "while"
    ]
   ],
   "xs": [
    [
     "Finish the do-while loop.",
     "do { x++; } ___ (x < 3);",
     [
      "while"
     ]
    ]
   ],
   "q": [
    "How many times does a do-while loop run at least?",
    [
     "One time",
     "Zero times",
     "Two times"
    ],
    0
   ],
   "out": "1\n2\n3\n4\n5"
  },
  {
   "t": "For Loop",
   "ch": "Conditions and Loops",
   "b": "## Count with for\nWhen you know how many times to repeat, use `for`:\n\n```cpp\nfor (int i = 1; i <= 5; i++) {\n  cout << i << endl;\n}\n```\n\nThe three parts: **start** (`int i = 1`); **condition** (`i <= 5`); **step** (`i++`).\n\n## Other steps\n```cpp\nfor (int i = 10; i >= 0; i -= 2)  // 10 8 6 4 2 0\n```\n\n## Range-based for\nGo through every item of a string or a list:\n\n```cpp\nstring word = \"code\";\nfor (char c : word) cout << c << \" \";\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 5; i++) {\n    cout << \"Lesson \" << i << endl;\n  }\n  return 0;\n}",
   "ex": [
    [
     "Multiplication table of 7",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 10; i++) {\n    cout << \"7 x \" << i << \" = \" << 7 * i << endl;\n  }\n  return 0;\n}"
    ],
    [
     "Count down by 2",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 10; i >= 0; i -= 2) cout << i << \" \";\n  cout << endl;\n  return 0;\n}"
    ],
    [
     "Range-based for",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string word = \"code\";\n  for (char c : word) cout << c << \"-\";\n  cout << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Finish the loop that prints 0 to 4.",
    "for (int i = 0; i < 5; ___) cout << i;",
    [
     "i++",
     "++i",
     "i += 1"
    ]
   ],
   "xs": [
    [
     "Loop through every character c of word.",
     "for (char c ___ word) cout << c;",
     [
      ":"
     ]
    ]
   ],
   "q": [
    "How many times does for (int i = 0; i < 3; i++) run?",
    [
     "2 times",
     "3 times",
     "4 times"
    ],
    1
   ],
   "out": "Lesson 1\nLesson 2\nLesson 3\nLesson 4\nLesson 5"
  },
  {
   "t": "Break and Continue",
   "ch": "Conditions and Loops",
   "b": "## break – leave the loop\n```cpp\nfor (int i = 1; i <= 10; i++) {\n  if (i == 5) break;   // stop completely\n  cout << i;\n}\n```\n\n## continue – skip to the next round\n```cpp\nfor (int i = 1; i <= 10; i++) {\n  if (i % 2 == 0) continue;  // skip even numbers\n  cout << i;\n}\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 10; i++) {\n    if (i == 5) break;\n    cout << i << \" \";\n  }\n  cout << endl;\n  for (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) continue;\n    cout << i << \" \";\n  }\n  cout << endl;\n  return 0;\n}",
   "ex": [
    [
     "Find the first number divisible by 7",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int n = 50; n <= 100; n++) {\n    if (n % 7 == 0) {\n      cout << \"First: \" << n << endl;\n      break;\n    }\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Stop the loop completely.",
    "if (found) ___;",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "Skip this round and go to the next.",
     "if (x < 0) ___;",
     [
      "continue"
     ]
    ]
   ],
   "q": [
    "What does continue do?",
    [
     "Stops the whole loop at once forever",
     "Starts the whole program again",
     "Skips the rest of this round of the loop"
    ],
    2
   ],
   "out": "1 2 3 4 \n1 3 5 7 9 "
  },
  {
   "t": "Nested Loops",
   "ch": "Conditions and Loops",
   "b": "## A loop inside a loop\nThe inner loop runs completely for **every** round of the outer loop:\n\n```cpp\nfor (int row = 1; row <= 3; row++) {\n  for (int col = 1; col <= 4; col++) {\n    cout << \"* \";\n  }\n  cout << endl;\n}\n```\nThis draws 3 rows with 4 stars.\n\n## Use them for\n- tables (rows and columns)\n- drawing shapes\n- checking all pairs of things",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int row = 1; row <= 3; row++) {\n    for (int col = 1; col <= 4; col++) {\n      cout << \"* \";\n    }\n    cout << endl;\n  }\n  return 0;\n}",
   "ex": [
    [
     "A triangle",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= i; j++) cout << \"#\";\n    cout << endl;\n  }\n  return 0;\n}"
    ],
    [
     "Multiplication square",
     "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n  for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 5; j++) cout << setw(4) << i * j;\n    cout << endl;\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "The inner loop should run 3 times.",
    "for (int i = 0; i < 2; i++) { for (int j = 0; j < ___; j++) cout << \"x\"; }",
    [
     "3"
    ]
   ],
   "xs": [
    [
     "Start a new line after each row.",
     "for (int r = 0; r < 3; r++) { cout << \"***\"; cout << ___; }",
     [
      "endl",
      "\"\\n\""
     ]
    ]
   ],
   "q": [
    "An outer loop runs 3 times and the inner loop 4 times. How many times does the inner body run?",
    [
     "12",
     "7",
     "4"
    ],
    0
   ],
   "out": "* * * * \n* * * * \n* * * * "
  },
  {
   "t": "Arrays",
   "ch": "Arrays and Vectors",
   "b": "## Many values in one variable\nAn **array** keeps many values of the same type:\n\n```cpp\nint marks[5] = {9, 7, 10, 8, 6};\nstring cities[3] = {\"Dushanbe\", \"Khujand\", \"Kulob\"};\n```\n\n## Access the items\nPositions (indexes) start at **0**:\n\n```cpp\ncout << marks[0];   // 9\nmarks[1] = 8;       // change the second item\n```\n\n## Size is fixed\nAn array cannot grow. Its size is decided when it is created. The number of items:\n\n```cpp\nint n = sizeof(marks) / sizeof(marks[0]);  // 5\n```\n\n> Reading `marks[5]` in an array of 5 items is a serious mistake – the last index is 4.",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  int marks[5] = {9, 7, 10, 8, 6};\n  string cities[3] = {\"Dushanbe\", \"Khujand\", \"Kulob\"};\n  cout << marks[0] << \" \" << marks[4] << endl;\n  marks[1] = 8;\n  cout << marks[1] << endl;\n  cout << cities[2] << endl;\n  return 0;\n}",
   "ex": [
    [
     "The size of an array",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int marks[] = {9, 7, 10, 8, 6, 5};\n  int n = sizeof(marks) / sizeof(marks[0]);\n  cout << \"Items: \" << n << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Get the first item of the array days.",
    "cout << days[___];",
    [
     "0"
    ]
   ],
   "xs": [
    [
     "Create an array of 4 whole numbers.",
     "___ nums[4] = {1, 2, 3, 4};",
     [
      "int"
     ]
    ]
   ],
   "q": [
    "In an array of 10 items, what is the last index?",
    [
     "10",
     "9",
     "11"
    ],
    1
   ],
   "out": "9 6\n8\nKulob"
  },
  {
   "t": "Arrays and Loops",
   "ch": "Arrays and Vectors",
   "b": "## Go through all items\n```cpp\nint marks[5] = {9, 7, 10, 8, 6};\nfor (int i = 0; i < 5; i++) {\n  cout << marks[i] << \" \";\n}\n```\n\nOr with range-based for:\n\n```cpp\nfor (int m : marks) cout << m << \" \";\n```\n\n## Typical tasks\n- sum and average\n- find the biggest / smallest\n- count items that match a rule",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int marks[5] = {9, 7, 10, 8, 6};\n  int sum = 0;\n  for (int i = 0; i < 5; i++) {\n    sum += marks[i];\n  }\n  cout << \"Sum: \" << sum << endl;\n  cout << \"Average: \" << sum / 5.0 << endl;\n  return 0;\n}",
   "ex": [
    [
     "The biggest value",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int marks[] = {9, 7, 10, 8, 6};\n  int best = marks[0];\n  for (int m : marks) {\n    if (m > best) best = m;\n  }\n  cout << \"Best mark: \" << best << endl;\n  return 0;\n}"
    ],
    [
     "Count good marks",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int marks[] = {9, 4, 10, 5, 8, 6};\n  int good = 0;\n  for (int m : marks) if (m >= 7) good++;\n  cout << \"Good marks: \" << good << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Add every item to sum.",
    "for (int i = 0; i < 5; i++) sum += a[___];",
    [
     "i"
    ]
   ],
   "xs": [
    [
     "Loop over each value m in marks.",
     "for (int m ___ marks) cout << m;",
     [
      ":"
     ]
    ]
   ],
   "q": [
    "Why do we divide by 5.0 instead of 5 for the average?",
    [
     "Because 5 is not allowed",
     "To make the program faster",
     "To get a decimal result"
    ],
    2
   ],
   "out": "Sum: 40\nAverage: 8"
  },
  {
   "t": "Multi-Dimensional Arrays",
   "ch": "Arrays and Vectors",
   "b": "## Tables\nA 2D array has **rows** and **columns**:\n\n```cpp\nint table[2][3] = {\n  {1, 2, 3},\n  {4, 5, 6}\n};\ncout << table[1][2];   // row 1, column 2 → 6\n```\n\n## Loop through a table\nUse two nested loops: one for rows, one for columns.\n\n```cpp\nfor (int r = 0; r < 2; r++) {\n  for (int c = 0; c < 3; c++) cout << table[r][c] << \" \";\n  cout << endl;\n}\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int table[2][3] = {\n    {1, 2, 3},\n    {4, 5, 6}\n  };\n  for (int r = 0; r < 2; r++) {\n    for (int c = 0; c < 3; c++) cout << table[r][c] << \" \";\n    cout << endl;\n  }\n  cout << \"Row 1, column 2: \" << table[1][2] << endl;\n  return 0;\n}",
   "ex": [
    [
     "A tic-tac-toe board",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  char board[3][3] = {\n    {'X', 'O', 'X'},\n    {' ', 'X', 'O'},\n    {'O', ' ', 'X'}\n  };\n  for (int r = 0; r < 3; r++) {\n    for (int c = 0; c < 3; c++) cout << board[r][c] << (c < 2 ? \" | \" : \"\");\n    cout << endl;\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Get the item in row 0, column 1.",
    "cout << grid[0][___];",
    [
     "1"
    ]
   ],
   "xs": [
    [
     "Create a 3 by 3 table of whole numbers.",
     "int t[3][___];",
     [
      "3"
     ]
    ]
   ],
   "q": [
    "How many items does int a[4][5] have?",
    [
     "20",
     "9",
     "45"
    ],
    0
   ],
   "out": "1 2 3 \n4 5 6 \nRow 1, column 2: 6"
  },
  {
   "t": "Vectors",
   "ch": "Arrays and Vectors",
   "b": "## Arrays that can grow\nA **vector** (from `<vector>`) is like an array, but it can change its size:\n\n```cpp\nvector<int> marks = {9, 7, 10};\nmarks.push_back(8);       // add at the end\ncout << marks.size();     // 4\n```\n\n## Access items\n```cpp\ncout << marks[0];         // 9\ncout << marks.at(1);      // 7 (checks the index)\ncout << marks.front() << marks.back();\n```\n\n## Loop\n```cpp\nfor (int m : marks) cout << m << \" \";\n```\n\n> In modern C++, vectors are used much more often than plain arrays.",
   "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n  vector<int> marks = {9, 7, 10};\n  marks.push_back(8);\n  cout << \"Size: \" << marks.size() << endl;\n  for (int m : marks) cout << m << \" \";\n  cout << endl;\n  cout << \"First: \" << marks.front() << \", last: \" << marks.back() << endl;\n  return 0;\n}",
   "ex": [
    [
     "A vector of strings",
     "#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nint main() {\n  vector<string> friends;\n  friends.push_back(\"Madina\");\n  friends.push_back(\"Rustam\");\n  friends.push_back(\"Zarina\");\n  for (int i = 0; i < (int)friends.size(); i++) {\n    cout << i + 1 << \". \" << friends[i] << endl;\n  }\n  return 0;\n}"
    ],
    [
     "at() checks the index",
     "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n  vector<int> v = {1, 2, 3};\n  cout << v.at(2) << endl;\n  try {\n    cout << v.at(10) << endl;\n  } catch (...) {\n    cout << \"Index 10 does not exist\" << endl;\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Add the value 5 at the end of the vector v.",
    "v.___(5);",
    [
     "push_back"
    ]
   ],
   "xs": [
    [
     "Get the number of items in v.",
     "cout << v.___();",
     [
      "size"
     ]
    ]
   ],
   "q": [
    "What is the main difference between a vector and an array?",
    [
     "A vector can keep only text",
     "A vector can change its size",
     "A vector does not have indexes"
    ],
    1
   ],
   "out": "Size: 4\n9 7 10 8 \nFirst: 9, last: 8"
  },
  {
   "t": "Vector Functions",
   "ch": "Arrays and Vectors",
   "b": "## Remove and change\n| Function | What it does |\n|---|---|\n| `v.pop_back()` | remove the last item |\n| `v.insert(v.begin() + i, x)` | insert x at position i |\n| `v.erase(v.begin() + i)` | remove the item at position i |\n| `v.clear()` | remove everything |\n| `v.empty()` | is the vector empty? |\n\n## Sort\n`sort` from `<algorithm>` puts the items in order:\n\n```cpp\nsort(v.begin(), v.end());               // small → big\nsort(v.begin(), v.end(), greater<int>()); // big → small\n```\n\n## Sum\n`accumulate` from `<numeric>` adds all items:\n\n```cpp\nint total = accumulate(v.begin(), v.end(), 0);\n```",
   "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\nusing namespace std;\n\nint main() {\n  vector<int> v = {7, 3, 9, 1, 5};\n  sort(v.begin(), v.end());\n  for (int x : v) cout << x << \" \";\n  cout << endl;\n  cout << \"Total: \" << accumulate(v.begin(), v.end(), 0) << endl;\n  v.pop_back();\n  v.erase(v.begin());\n  for (int x : v) cout << x << \" \";\n  cout << endl;\n  return 0;\n}",
   "ex": [
    [
     "Sort from big to small",
     "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n  vector<int> scores = {72, 95, 88, 60};\n  sort(scores.begin(), scores.end(), greater<int>());\n  for (int s : scores) cout << s << \" \";\n  cout << endl;\n  return 0;\n}"
    ],
    [
     "Insert and clear",
     "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n  vector<int> v = {1, 2, 4};\n  v.insert(v.begin() + 2, 3);\n  for (int x : v) cout << x << \" \";\n  cout << endl;\n  v.clear();\n  cout << \"Empty: \" << boolalpha << v.empty() << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Remove the last item of v.",
    "v.___();",
    [
     "pop_back"
    ]
   ],
   "xs": [
    [
     "Sort the vector from small to big.",
     "___(v.begin(), v.end());",
     [
      "sort"
     ]
    ]
   ],
   "q": [
    "What does v.clear() do?",
    [
     "Removes the first item",
     "Sorts the items",
     "Removes all items"
    ],
    2
   ],
   "out": "1 3 5 7 9 \nTotal: 25\n3 5 7 "
  },
  {
   "t": "Functions",
   "ch": "Functions",
   "b": "## Reusable blocks of code\nA **function** is a named block of code. Write it once, call it many times:\n\n```cpp\nvoid sayHello() {\n  cout << \"Hello!\" << endl;\n}\n\nint main() {\n  sayHello();\n  sayHello();\n}\n```\n\n- `void` means the function returns nothing\n- write the function **above** `main()`, or declare it first:\n\n```cpp\nvoid sayHello();   // declaration\nint main() { sayHello(); }\nvoid sayHello() { cout << \"Hi\"; }  // definition\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nvoid sayHello() {\n  cout << \"Hello from a function!\" << endl;\n}\n\nint main() {\n  sayHello();\n  sayHello();\n  return 0;\n}",
   "ex": [
    [
     "Declaration first, definition later",
     "#include <iostream>\nusing namespace std;\n\nvoid drawLine();\n\nint main() {\n  drawLine();\n  cout << \"  ECOCODE\" << endl;\n  drawLine();\n  return 0;\n}\n\nvoid drawLine() {\n  cout << \"==========\" << endl;\n}"
    ]
   ],
   "x": [
    "A function that returns nothing starts with…",
    "___ greet() { cout << \"Hi\"; }",
    [
     "void"
    ]
   ],
   "xs": [
    [
     "Call the function greet.",
     "___();",
     [
      "greet"
     ]
    ]
   ],
   "q": [
    "Where must a function be written if it is not declared first?",
    [
     "Above main()",
     "Inside main()",
     "At the very end of the file"
    ],
    0
   ],
   "out": "Hello from a function!\nHello from a function!"
  },
  {
   "t": "Parameters and Return",
   "ch": "Functions",
   "b": "## Give data to a function\n**Parameters** are the inputs of a function:\n\n```cpp\nvoid greet(string name, int age) {\n  cout << name << \" is \" << age;\n}\ngreet(\"Ali\", 13);\n```\n\n## Return a result\n```cpp\nint square(int x) {\n  return x * x;\n}\nint s = square(6);   // 36\n```\nThe type before the name (`int`) is the type of the result.\n\n## Default values\n```cpp\nvoid power(int x, int p = 2) { ... }\npower(5);     // p is 2\npower(5, 3);  // p is 3\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint square(int x) {\n  return x * x;\n}\n\ndouble average(double a, double b) {\n  return (a + b) / 2;\n}\n\nint main() {\n  cout << square(6) << endl;\n  cout << average(8, 9) << endl;\n  return 0;\n}",
   "ex": [
    [
     "Parameters of different types",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid greet(string name, int age) {\n  cout << name << \" is \" << age << \" years old\" << endl;\n}\n\nint main() {\n  greet(\"Ali\", 13);\n  greet(\"Madina\", 12);\n  return 0;\n}"
    ],
    [
     "Default parameter",
     "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint power(int x, int p = 2) {\n  return (int)pow(x, p);\n}\n\nint main() {\n  cout << power(5) << endl;\n  cout << power(2, 8) << endl;\n  return 0;\n}"
    ],
    [
     "A function that returns bool",
     "#include <iostream>\nusing namespace std;\n\nbool isEven(int n) {\n  return n % 2 == 0;\n}\n\nint main() {\n  for (int i = 1; i <= 6; i++) {\n    cout << i << (isEven(i) ? \" even\" : \" odd\") << endl;\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Send the result back from the function.",
    "int twice(int x) { ___ x * 2; }",
    [
     "return"
    ]
   ],
   "xs": [
    [
     "The function gives back a decimal number.",
     "___ half(double x) { return x / 2; }",
     [
      "double"
     ]
    ]
   ],
   "q": [
    "What is a parameter?",
    [
     "The name of the main function in C++",
     "An input value that a function receives",
     "A comment written inside a function"
    ],
    1
   ],
   "out": "36\n8.5"
  },
  {
   "t": "Pass by Reference",
   "ch": "Functions",
   "b": "## Copies by default\nNormally a function gets a **copy** of the value. Changing the copy does not change the original:\n\n```cpp\nvoid addOne(int x) { x++; }   // changes only the copy\n```\n\n## Pass by reference with &\nWith `&` the function works with the **original** variable:\n\n```cpp\nvoid addOne(int &x) { x++; }\nint n = 5;\naddOne(n);   // n is now 6\n```\n\n## const reference\nFor big data (strings, vectors), `const &` avoids a slow copy and still forbids changes:\n\n```cpp\nvoid show(const vector<int> &v) { ... }\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nvoid addOneCopy(int x) { x++; }\nvoid addOneRef(int &x) { x++; }\n\nint main() {\n  int n = 5;\n  addOneCopy(n);\n  cout << \"After copy: \" << n << endl;\n  addOneRef(n);\n  cout << \"After reference: \" << n << endl;\n  return 0;\n}",
   "ex": [
    [
     "Swap with references",
     "#include <iostream>\nusing namespace std;\n\nvoid mySwap(int &a, int &b) {\n  int t = a;\n  a = b;\n  b = t;\n}\n\nint main() {\n  int x = 1, y = 2;\n  mySwap(x, y);\n  cout << x << \" \" << y << endl;\n  return 0;\n}"
    ],
    [
     "const reference for a vector",
     "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint total(const vector<int> &v) {\n  int s = 0;\n  for (int x : v) s += x;\n  return s;\n}\n\nint main() {\n  vector<int> marks = {9, 8, 10};\n  cout << total(marks) << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Make x a reference, so the original changes.",
    "void reset(int ___x) { x = 0; }",
    [
     "&"
    ]
   ],
   "xs": [
    [
     "Pass the vector without copying and without changes.",
     "void show(___ vector<int> &v);",
     [
      "const"
     ]
    ]
   ],
   "q": [
    "What does & in a parameter mean?",
    [
     "The function makes two separate copies",
     "The parameter must always be a number",
     "The function uses the original variable"
    ],
    2
   ],
   "out": "After copy: 5\nAfter reference: 6"
  },
  {
   "t": "Function Overloading",
   "ch": "Functions",
   "b": "## Same name, different parameters\nC++ allows many functions with the **same name** if their parameters are different:\n\n```cpp\nint add(int a, int b) { return a + b; }\ndouble add(double a, double b) { return a + b; }\nint add(int a, int b, int c) { return a + b + c; }\n```\n\nThe compiler chooses the right one by the types and number of arguments.",
   "code": "#include <iostream>\nusing namespace std;\n\nint add(int a, int b) { return a + b; }\ndouble add(double a, double b) { return a + b; }\nint add(int a, int b, int c) { return a + b + c; }\n\nint main() {\n  cout << add(2, 3) << endl;\n  cout << add(2.5, 3.1) << endl;\n  cout << add(1, 2, 3) << endl;\n  return 0;\n}",
   "ex": [
    [
     "print for different types",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid print(int x) { cout << \"Number: \" << x << endl; }\nvoid print(string s) { cout << \"Text: \" << s << endl; }\n\nint main() {\n  print(42);\n  print(string(\"Salom\"));\n  return 0;\n}"
    ]
   ],
   "x": [
    "Overloaded functions have the same ___ but different parameters.",
    "// same ___",
    [
     "name"
    ]
   ],
   "xs": [
    [
     "Which add() is used for add(1.5, 2.5)? The one with ___ parameters.",
     "// ___ parameters",
     [
      "double"
     ]
    ]
   ],
   "q": [
    "How does C++ choose between overloaded functions?",
    [
     "By the number and types of the arguments",
     "It always uses the first function",
     "By the length of the function name"
    ],
    0
   ],
   "out": "5\n5.6\n6"
  },
  {
   "t": "Recursion",
   "ch": "Functions",
   "b": "## A function that calls itself\n**Recursion** solves a problem by solving a smaller version of the same problem.\n\n```cpp\nint factorial(int n) {\n  if (n <= 1) return 1;          // base case: stop here\n  return n * factorial(n - 1);   // recursive case\n}\n```\n`factorial(4)` = 4 × 3 × 2 × 1 = 24.\n\n## Always have a base case\nWithout a base case the function calls itself forever and the program crashes.",
   "code": "#include <iostream>\nusing namespace std;\n\nint factorial(int n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\n\nint main() {\n  for (int i = 1; i <= 6; i++) {\n    cout << i << \"! = \" << factorial(i) << endl;\n  }\n  return 0;\n}",
   "ex": [
    [
     "Fibonacci numbers",
     "#include <iostream>\nusing namespace std;\n\nint fib(int n) {\n  if (n < 2) return n;\n  return fib(n - 1) + fib(n - 2);\n}\n\nint main() {\n  for (int i = 0; i < 10; i++) cout << fib(i) << \" \";\n  cout << endl;\n  return 0;\n}"
    ],
    [
     "Sum of digits with recursion",
     "#include <iostream>\nusing namespace std;\n\nint digitSum(int n) {\n  if (n == 0) return 0;\n  return n % 10 + digitSum(n / 10);\n}\n\nint main() {\n  cout << digitSum(2026) << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Finish the base case of the countdown.",
    "void down(int n) { if (n == ___) return; cout << n; down(n - 1); }",
    [
     "0"
    ]
   ],
   "xs": [
    [
     "The case where recursion stops is called the ___ case.",
     "// ___ case",
     [
      "base"
     ]
    ]
   ],
   "q": [
    "What happens if a recursive function has no base case?",
    [
     "It returns 0 automatically at the end",
     "It calls itself forever and crashes",
     "It runs only one single time"
    ],
    1
   ],
   "out": "1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120\n6! = 720"
  },
  {
   "t": "Scope",
   "ch": "Functions",
   "b": "## Where does a variable live?\n- A **local** variable is created inside a function or block `{ }`. It exists only there.\n- A **global** variable is created outside all functions. Every function can use it.\n\n```cpp\nint counter = 0;        // global\n\nvoid add() {\n  int step = 1;         // local\n  counter += step;\n}\n```\n\n> Use global variables rarely – they make big programs hard to understand.\n\n## Blocks\nA variable made inside a loop or `if` disappears after the block ends.",
   "code": "#include <iostream>\nusing namespace std;\n\nint counter = 0;\n\nvoid add() {\n  int step = 1;\n  counter += step;\n}\n\nint main() {\n  add();\n  add();\n  add();\n  cout << \"Counter: \" << counter << endl;\n  return 0;\n}",
   "ex": [
    [
     "A block variable",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  for (int i = 0; i < 3; i++) {\n    int square = i * i;\n    cout << square << \" \";\n  }\n  cout << endl;\n  // cout << square;  // error: square does not exist here\n  return 0;\n}"
    ]
   ],
   "x": [
    "A variable made inside a function is called…",
    "// a ___ variable",
    [
     "local"
    ]
   ],
   "xs": [
    [
     "A variable made outside all functions is called…",
     "// a ___ variable",
     [
      "global"
     ]
    ]
   ],
   "q": [
    "Where can a local variable be used?",
    [
     "In every function of the program",
     "Only in the main function",
     "Only inside its function or block"
    ],
    2
   ],
   "out": "Counter: 3"
  },
  {
   "t": "References",
   "ch": "Pointers and Memory",
   "b": "## Another name for a variable\nA **reference** is a second name for an existing variable:\n\n```cpp\nstring food = \"Plov\";\nstring &meal = food;   // meal is another name for food\nmeal = \"Qurutob\";\ncout << food;          // Qurutob\n```\n\n- a reference must be connected when it is created\n- it can never be connected to another variable later\n\n## Memory address\nEvery variable lives somewhere in memory. `&variable` gives its **address**:\n\n```cpp\ncout << &food;   // something like 0x7ffd5e8c\n```",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string food = \"Plov\";\n  string &meal = food;\n  meal = \"Qurutob\";\n  cout << food << endl;\n  cout << \"Address of food: \" << &food << endl;\n  cout << \"Address of meal: \" << &meal << endl;\n  return 0;\n}",
   "ex": [
    [
     "References in a loop change the items",
     "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n  vector<int> marks = {7, 8, 6};\n  for (int &m : marks) m += 1;\n  for (int m : marks) cout << m << \" \";\n  cout << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Make r a reference to x.",
    "int ___r = x;",
    [
     "&"
    ]
   ],
   "xs": [
    [
     "Print the memory address of the variable age.",
     "cout << ___age;",
     [
      "&"
     ]
    ]
   ],
   "q": [
    "After int &r = x; r = 5; what is x?",
    [
     "5",
     "Its old value",
     "An address"
    ],
    0
   ],
   "out": "Qurutob\nAddress of food: 0x7fff9d9aebd0\nAddress of meal: 0x7fff9d9aebd0"
  },
  {
   "t": "Pointers",
   "ch": "Pointers and Memory",
   "b": "## A variable that keeps an address\nA **pointer** stores the memory address of another variable:\n\n```cpp\nint age = 13;\nint *p = &age;      // p points to age\ncout << p;          // the address\ncout << *p;         // 13 – the value at that address\n*p = 14;            // changes age!\n```\n\n- `int *p` – a pointer to an int\n- `&age` – the address of age\n- `*p` – **dereference**: the value p points to\n\n## nullptr\nA pointer that points to nothing should be `nullptr`:\n\n```cpp\nint *q = nullptr;\nif (q == nullptr) cout << \"empty pointer\";\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int age = 13;\n  int *p = &age;\n  cout << \"Address: \" << p << endl;\n  cout << \"Value: \" << *p << endl;\n  *p = 14;\n  cout << \"age is now \" << age << endl;\n  return 0;\n}",
   "ex": [
    [
     "nullptr",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int *q = nullptr;\n  if (q == nullptr) cout << \"q points to nothing\" << endl;\n  int x = 5;\n  q = &x;\n  cout << \"Now q points to \" << *q << endl;\n  return 0;\n}"
    ],
    [
     "Pointer as a function parameter",
     "#include <iostream>\nusing namespace std;\n\nvoid doubleIt(int *n) {\n  *n = *n * 2;\n}\n\nint main() {\n  int x = 21;\n  doubleIt(&x);\n  cout << x << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Create a pointer p to the variable x.",
    "int *p = ___x;",
    [
     "&"
    ]
   ],
   "xs": [
    [
     "Get the value that p points to.",
     "cout << ___p;",
     [
      "*"
     ]
    ]
   ],
   "q": [
    "What does *p mean when p is a pointer?",
    [
     "The address of the pointer p",
     "The value at the address in p",
     "p multiplied by something"
    ],
    1
   ],
   "out": "Address: 0x7ffd38432a9c\nValue: 13\nage is now 14"
  },
  {
   "t": "Pointers and Arrays",
   "ch": "Pointers and Memory",
   "b": "## Arrays are pointers\nThe name of an array is the address of its first item:\n\n```cpp\nint a[4] = {10, 20, 30, 40};\nint *p = a;        // same as &a[0]\ncout << *p;        // 10\ncout << *(p + 2);  // 30\n```\n\n## Pointer arithmetic\n`p + 1` moves to the **next item**, not the next byte. The compiler knows the size of the type.\n\n```cpp\nfor (int *q = a; q < a + 4; q++) cout << *q << \" \";\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int a[4] = {10, 20, 30, 40};\n  int *p = a;\n  cout << *p << endl;\n  cout << *(p + 2) << endl;\n  for (int *q = a; q < a + 4; q++) cout << *q << \" \";\n  cout << endl;\n  return 0;\n}",
   "ex": [
    [
     "An array given to a function",
     "#include <iostream>\nusing namespace std;\n\nint sum(int *arr, int n) {\n  int s = 0;\n  for (int i = 0; i < n; i++) s += arr[i];\n  return s;\n}\n\nint main() {\n  int marks[] = {9, 8, 10, 7};\n  cout << sum(marks, 4) << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Move the pointer to the next item.",
    "p___;",
    [
     "++"
    ]
   ],
   "xs": [
    [
     "Get the third item using pointer p (p points to the first).",
     "cout << *(p + ___);",
     [
      "2"
     ]
    ]
   ],
   "q": [
    "If p points to a[0], what does *(p + 1) give?",
    [
     "The address plus one byte",
     "The value of a[0] plus 1",
     "The value of a[1]"
    ],
    2
   ],
   "out": "10\n30\n10 20 30 40 "
  },
  {
   "t": "Dynamic Memory",
   "ch": "Pointers and Memory",
   "b": "## new and delete\nSometimes we need memory while the program runs. `new` creates it, `delete` gives it back:\n\n```cpp\nint *p = new int(42);\ncout << *p;\ndelete p;\n```\n\nFor an array:\n\n```cpp\nint n = 5;\nint *arr = new int[n];\ndelete[] arr;\n```\n\n> Every `new` needs a `delete`. Forgetting it causes a **memory leak**.\n\n## The modern way\nModern C++ prefers `vector` and **smart pointers**, which free memory automatically:\n\n```cpp\n#include <memory>\nunique_ptr<int> p = make_unique<int>(42);  // no delete needed\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n  int n = 5;\n  int *arr = new int[n];\n  for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;\n  for (int i = 0; i < n; i++) cout << arr[i] << \" \";\n  cout << endl;\n  delete[] arr;\n  return 0;\n}",
   "ex": [
    [
     "new for one value",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int *p = new int(42);\n  cout << *p << endl;\n  delete p;\n  p = nullptr;\n  return 0;\n}"
    ],
    [
     "unique_ptr frees memory itself",
     "#include <iostream>\n#include <memory>\nusing namespace std;\n\nint main() {\n  unique_ptr<int> p = make_unique<int>(7);\n  cout << *p * 6 << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Free memory that was created with new int[10].",
    "___[] arr;",
    [
     "delete"
    ]
   ],
   "xs": [
    [
     "Create memory for one int with the value 5.",
     "int *p = ___ int(5);",
     [
      "new"
     ]
    ]
   ],
   "q": [
    "What is a memory leak?",
    [
     "Memory made with new that is never deleted",
     "A pointer that is equal to nullptr",
     "A variable that has no name"
    ],
    0
   ],
   "out": "10 20 30 40 50 "
  },
  {
   "t": "Classes and Objects",
   "ch": "Object-Oriented C++",
   "b": "## A blueprint for objects\nA **class** describes what data and actions an object has. An **object** is one thing made from the class:\n\n```cpp\nclass Student {\npublic:\n  string name;\n  int age;\n\n  void introduce() {\n    cout << \"I am \" << name;\n  }\n};\n\nStudent s1;\ns1.name = \"Ali\";\ns1.age = 13;\ns1.introduce();\n```\n\n- **attributes** – the data (`name`, `age`)\n- **methods** – the functions (`introduce`)\n- do not forget the `;` after the class!",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Student {\npublic:\n  string name;\n  int age;\n\n  void introduce() {\n    cout << \"I am \" << name << \", I am \" << age << \" years old.\" << endl;\n  }\n};\n\nint main() {\n  Student s1;\n  s1.name = \"Ali\";\n  s1.age = 13;\n  Student s2;\n  s2.name = \"Madina\";\n  s2.age = 12;\n  s1.introduce();\n  s2.introduce();\n  return 0;\n}",
   "ex": [
    [
     "A method that returns a value",
     "#include <iostream>\nusing namespace std;\n\nclass Rectangle {\npublic:\n  double width, height;\n  double area() { return width * height; }\n};\n\nint main() {\n  Rectangle r;\n  r.width = 4;\n  r.height = 2.5;\n  cout << \"Area: \" << r.area() << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Create a class called Car.",
    "___ Car { public: string model; };",
    [
     "class"
    ]
   ],
   "xs": [
    [
     "Call the method start of the object c.",
     "c___start();",
     [
      "."
     ]
    ]
   ],
   "q": [
    "What is an object?",
    [
     "A comment inside a class",
     "One thing made from a class",
     "The library for classes"
    ],
    1
   ],
   "out": "I am Ali, I am 13 years old.\nI am Madina, I am 12 years old."
  },
  {
   "t": "Constructors",
   "ch": "Object-Oriented C++",
   "b": "## Set up an object when it is created\nA **constructor** is a special method with the **same name as the class** and no return type. It runs automatically:\n\n```cpp\nclass Student {\npublic:\n  string name;\n  int age;\n  Student(string n, int a) {\n    name = n;\n    age = a;\n  }\n};\n\nStudent s(\"Ali\", 13);\n```\n\n## Initializer list\nA shorter, common way:\n\n```cpp\nStudent(string n, int a) : name(n), age(a) {}\n```\n\n## Several constructors\nYou can overload constructors, for example a default one: `Student() : name(\"New\"), age(0) {}`.",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Student {\npublic:\n  string name;\n  int age;\n  Student(string n, int a) : name(n), age(a) {}\n  void introduce() { cout << name << \" (\" << age << \")\" << endl; }\n};\n\nint main() {\n  Student s1(\"Ali\", 13);\n  Student s2(\"Zarina\", 12);\n  s1.introduce();\n  s2.introduce();\n  return 0;\n}",
   "ex": [
    [
     "Two constructors",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Book {\npublic:\n  string title;\n  int pages;\n  Book() : title(\"Unknown\"), pages(0) {}\n  Book(string t, int p) : title(t), pages(p) {}\n};\n\nint main() {\n  Book a;\n  Book b(\"Shahnameh\", 990);\n  cout << a.title << \" \" << a.pages << endl;\n  cout << b.title << \" \" << b.pages << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "The constructor of class Dog has the name…",
    "class Dog { public: ___() { cout << \"Woof\"; } };",
    [
     "Dog"
    ]
   ],
   "xs": [
    [
     "Finish the initializer list.",
     "Point(int a, int b) ___ x(a), y(b) {}",
     [
      ":"
     ]
    ]
   ],
   "q": [
    "When does a constructor run?",
    [
     "Only when you call it by its name",
     "When the whole program ends",
     "Automatically when an object is created"
    ],
    2
   ],
   "out": "Ali (13)\nZarina (12)"
  },
  {
   "t": "Access and Encapsulation",
   "ch": "Object-Oriented C++",
   "b": "## public and private\n- `public` members can be used from anywhere\n- `private` members can be used **only inside the class**\n\n## Encapsulation\nHide the data and give safe methods (**getters and setters**) to read or change it:\n\n```cpp\nclass BankAccount {\nprivate:\n  double balance = 0;\npublic:\n  void deposit(double amount) {\n    if (amount > 0) balance += amount;\n  }\n  double getBalance() { return balance; }\n};\n```\n\nNow nobody can write `acc.balance = -1000;` – the class protects its data.",
   "code": "#include <iostream>\nusing namespace std;\n\nclass BankAccount {\nprivate:\n  double balance = 0;\npublic:\n  void deposit(double amount) {\n    if (amount > 0) balance += amount;\n  }\n  bool withdraw(double amount) {\n    if (amount > balance) return false;\n    balance -= amount;\n    return true;\n  }\n  double getBalance() { return balance; }\n};\n\nint main() {\n  BankAccount acc;\n  acc.deposit(500);\n  acc.deposit(-100);\n  cout << \"Withdraw 800: \" << (acc.withdraw(800) ? \"ok\" : \"not enough money\") << endl;\n  acc.withdraw(200);\n  cout << \"Balance: \" << acc.getBalance() << endl;\n  return 0;\n}",
   "ex": [
    [
     "A setter with a check",
     "#include <iostream>\nusing namespace std;\n\nclass Student {\nprivate:\n  int mark = 1;\npublic:\n  void setMark(int m) {\n    if (m >= 1 && m <= 10) mark = m;\n    else cout << \"Wrong mark: \" << m << endl;\n  }\n  int getMark() { return mark; }\n};\n\nint main() {\n  Student s;\n  s.setMark(9);\n  s.setMark(15);\n  cout << \"Mark: \" << s.getMark() << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "These members can be used only inside the class.",
    "class A { ___: int secret; };",
    [
     "private"
    ]
   ],
   "xs": [
    [
     "A method that returns a private value is called a ___.",
     "// a ___",
     [
      "getter"
     ]
    ]
   ],
   "q": [
    "Why do we make data private?",
    [
     "To protect it from wrong changes",
     "To make the program run faster",
     "Because public data cannot be printed"
    ],
    0
   ],
   "out": "Withdraw 800: not enough money\nBalance: 300"
  },
  {
   "t": "Inheritance",
   "ch": "Object-Oriented C++",
   "b": "## Reuse a class\nA class can **inherit** from another class. It gets all its public members and can add new ones:\n\n```cpp\nclass Animal {\npublic:\n  string name;\n  void eat() { cout << name << \" is eating\"; }\n};\n\nclass Dog : public Animal {   // Dog inherits from Animal\npublic:\n  void bark() { cout << \"Woof!\"; }\n};\n```\n\n- `Animal` is the **base** (parent) class\n- `Dog` is the **derived** (child) class\n\n## protected\n`protected` members are hidden from outside, but child classes can use them.",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Animal {\npublic:\n  string name;\n  void eat() { cout << name << \" is eating\" << endl; }\n};\n\nclass Dog : public Animal {\npublic:\n  void bark() { cout << name << \" says Woof!\" << endl; }\n};\n\nint main() {\n  Dog d;\n  d.name = \"Rex\";\n  d.eat();\n  d.bark();\n  return 0;\n}",
   "ex": [
    [
     "Calling the parent constructor",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Person {\nprotected:\n  string name;\npublic:\n  Person(string n) : name(n) {}\n};\n\nclass Teacher : public Person {\n  string subject;\npublic:\n  Teacher(string n, string s) : Person(n), subject(s) {}\n  void info() { cout << name << \" teaches \" << subject << endl; }\n};\n\nint main() {\n  Teacher t(\"Saidova\", \"ICT\");\n  t.info();\n  return 0;\n}"
    ]
   ],
   "x": [
    "Make Cat inherit from Animal.",
    "class Cat ___ public Animal {};",
    [
     ":"
    ]
   ],
   "xs": [
    [
     "Hidden from outside, but visible to child classes.",
     "class A { ___: int x; };",
     [
      "protected"
     ]
    ]
   ],
   "q": [
    "What does a derived class get from its base class?",
    [
     "Only its private members and data",
     "Its public and protected members",
     "Nothing at all, it starts empty"
    ],
    1
   ],
   "out": "Rex is eating\nRex says Woof!"
  },
  {
   "t": "Polymorphism",
   "ch": "Object-Oriented C++",
   "b": "## One name, many forms\nWith `virtual` methods, a child class can **override** a method, and C++ calls the right version even through a base pointer:\n\n```cpp\nclass Shape {\npublic:\n  virtual double area() { return 0; }\n};\n\nclass Circle : public Shape {\n  double r;\npublic:\n  Circle(double r) : r(r) {}\n  double area() override { return 3.14159 * r * r; }\n};\n```\n\n```cpp\nShape *s = new Circle(2);\ncout << s->area();   // Circle's area!\n```\n\n`->` is used to reach members through a pointer.\n\n## Pure virtual\n`virtual double area() = 0;` makes the class **abstract** – it cannot be created, only inherited.",
   "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass Shape {\npublic:\n  virtual double area() = 0;\n  virtual ~Shape() {}\n};\n\nclass Circle : public Shape {\n  double r;\npublic:\n  Circle(double r) : r(r) {}\n  double area() override { return 3.14159 * r * r; }\n};\n\nclass Square : public Shape {\n  double a;\npublic:\n  Square(double a) : a(a) {}\n  double area() override { return a * a; }\n};\n\nint main() {\n  vector<Shape*> shapes = { new Circle(1), new Square(3), new Circle(2) };\n  for (Shape *s : shapes) cout << s->area() << endl;\n  for (Shape *s : shapes) delete s;\n  return 0;\n}",
   "ex": [
    [
     "Animal sounds",
     "#include <iostream>\nusing namespace std;\n\nclass Animal {\npublic:\n  virtual void speak() { cout << \"...\" << endl; }\n  virtual ~Animal() {}\n};\nclass Cat : public Animal { public: void speak() override { cout << \"Meow\" << endl; } };\nclass Cow : public Animal { public: void speak() override { cout << \"Moo\" << endl; } };\n\nint main() {\n  Animal *animals[] = { new Cat(), new Cow(), new Animal() };\n  for (Animal *a : animals) { a->speak(); delete a; }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Allow child classes to change this method.",
    "class A { public: ___ void show() {} };",
    [
     "virtual"
    ]
   ],
   "xs": [
    [
     "Reach a member through the pointer p.",
     "p___area();",
     [
      "->"
     ]
    ]
   ],
   "q": [
    "What does override mean?",
    [
     "It can never be called again later",
     "It always runs two times in a row",
     "It replaces a virtual method of the parent"
    ],
    2
   ],
   "out": "3.14159\n9\n12.5664"
  },
  {
   "t": "Operator Overloading",
   "ch": "Object-Oriented C++",
   "b": "## Your own + and <<\nYou can teach C++ how operators work with your classes:\n\n```cpp\nclass Point {\npublic:\n  int x, y;\n  Point(int x, int y) : x(x), y(y) {}\n  Point operator+(const Point &o) const {\n    return Point(x + o.x, y + o.y);\n  }\n};\n\nPoint c = Point(1, 2) + Point(3, 4);   // (4, 6)\n```\n\n## Print an object with cout\n```cpp\nostream& operator<<(ostream &out, const Point &p) {\n  return out << \"(\" << p.x << \", \" << p.y << \")\";\n}\n```",
   "code": "#include <iostream>\nusing namespace std;\n\nclass Point {\npublic:\n  int x, y;\n  Point(int x, int y) : x(x), y(y) {}\n  Point operator+(const Point &o) const { return Point(x + o.x, y + o.y); }\n  bool operator==(const Point &o) const { return x == o.x && y == o.y; }\n};\n\nostream& operator<<(ostream &out, const Point &p) {\n  return out << \"(\" << p.x << \", \" << p.y << \")\";\n}\n\nint main() {\n  Point a(1, 2), b(3, 4);\n  Point c = a + b;\n  cout << a << \" + \" << b << \" = \" << c << endl;\n  cout << boolalpha << (c == Point(4, 6)) << endl;\n  return 0;\n}",
   "ex": [
    [
     "Money with +",
     "#include <iostream>\nusing namespace std;\n\nclass Money {\npublic:\n  int somoni, diram;\n  Money(int s, int d) : somoni(s), diram(d) {}\n  Money operator+(const Money &o) const {\n    int total = (somoni + o.somoni) * 100 + diram + o.diram;\n    return Money(total / 100, total % 100);\n  }\n};\n\nint main() {\n  Money a(5, 70), b(3, 50);\n  Money c = a + b;\n  cout << c.somoni << \" somoni \" << c.diram << \" diram\" << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Write the name of the method for +.",
    "Point ___+(const Point &o) const;",
    [
     "operator"
    ]
   ],
   "xs": [
    [
     "Which stream type do we return for printing with cout?",
     "___& operator<<(ostream &out, const Point &p);",
     [
      "ostream"
     ]
    ]
   ],
   "q": [
    "What is operator overloading?",
    [
     "Defining how operators work with your own classes",
     "Using too many operators in one line of code",
     "Making the + operator work faster on numbers"
    ],
    0
   ],
   "out": "(1, 2) + (3, 4) = (4, 6)\ntrue"
  },
  {
   "t": "Map and Set",
   "ch": "Advanced C++",
   "b": "## map – keys and values\nA `map` (from `<map>`) connects a **key** with a **value**, like a dictionary:\n\n```cpp\nmap<string, int> marks;\nmarks[\"Ali\"] = 9;\nmarks[\"Madina\"] = 10;\ncout << marks[\"Ali\"];   // 9\n```\n\n- keys are kept **sorted**\n- each key appears only once\n- `marks.count(\"Ali\")` is 1 if the key exists, 0 if not\n\n## Loop through a map\n```cpp\nfor (auto &p : marks) cout << p.first << \": \" << p.second << endl;\n```\n\n## set – unique values\nA `set` keeps each value only once, sorted:\n\n```cpp\nset<string> cities = {\"Kulob\", \"Dushanbe\", \"Kulob\"};  // 2 items\n```",
   "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n  map<string, int> marks;\n  marks[\"Ali\"] = 9;\n  marks[\"Madina\"] = 10;\n  marks[\"Farrukh\"] = 7;\n  marks[\"Ali\"] = 8;\n  for (auto &p : marks) cout << p.first << \": \" << p.second << endl;\n  cout << \"Is Zarina here? \" << marks.count(\"Zarina\") << endl;\n  return 0;\n}",
   "ex": [
    [
     "Count words",
     "#include <iostream>\n#include <map>\n#include <sstream>\n#include <string>\nusing namespace std;\n\nint main() {\n  string text = \"the cat and the dog and the bird\";\n  map<string, int> freq;\n  stringstream ss(text);\n  string w;\n  while (ss >> w) freq[w]++;\n  for (auto &p : freq) cout << p.first << \" \" << p.second << endl;\n  return 0;\n}"
    ],
    [
     "set removes repeats",
     "#include <iostream>\n#include <set>\n#include <string>\nusing namespace std;\n\nint main() {\n  set<string> cities = {\"Kulob\", \"Dushanbe\", \"Kulob\", \"Khujand\", \"Dushanbe\"};\n  cout << \"Different cities: \" << cities.size() << endl;\n  for (const string &c : cities) cout << c << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Create a map from names (string) to ages (int).",
    "___<string, int> ages;",
    [
     "map"
    ]
   ],
   "xs": [
    [
     "In a map loop, the value is p.___",
     "for (auto &p : m) cout << p.first << p.___;",
     [
      "second"
     ]
    ]
   ],
   "q": [
    "What happens if you add the same value to a set twice?",
    [
     "The set stores it two times",
     "It is kept only once",
     "The program stops with an error"
    ],
    1
   ],
   "out": "Ali: 8\nFarrukh: 7\nMadina: 10\nIs Zarina here? 0"
  },
  {
   "t": "Algorithms and Lambdas",
   "ch": "Advanced C++",
   "b": "## The algorithm library\n`<algorithm>` has ready functions:\n\n| Function | What it does |\n|---|---|\n| `sort(b, e)` | sort |\n| `reverse(b, e)` | reverse |\n| `find(b, e, x)` | find a value |\n| `count(b, e, x)` | count a value |\n| `max_element(b, e)` | biggest item |\n| `count_if(b, e, rule)` | count by a rule |\n\n## Lambdas – small functions without a name\n```cpp\nauto isGood = [](int m) { return m >= 7; };\ncout << isGood(9);   // 1\n```\n\nLambdas are perfect as rules:\n\n```cpp\nsort(v.begin(), v.end(), [](int a, int b) { return a > b; });\n```",
   "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n  vector<int> marks = {7, 10, 4, 9, 6, 8};\n  sort(marks.begin(), marks.end(), [](int a, int b) { return a > b; });\n  for (int m : marks) cout << m << \" \";\n  cout << endl;\n  int good = count_if(marks.begin(), marks.end(), [](int m) { return m >= 7; });\n  cout << \"Good marks: \" << good << endl;\n  cout << \"Best: \" << *max_element(marks.begin(), marks.end()) << endl;\n  return 0;\n}",
   "ex": [
    [
     "Sort students by mark",
     "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nstruct Student { string name; int mark; };\n\nint main() {\n  vector<Student> s = {{\"Ali\", 8}, {\"Madina\", 10}, {\"Rustam\", 6}};\n  sort(s.begin(), s.end(), [](const Student &a, const Student &b) { return a.mark > b.mark; });\n  for (auto &x : s) cout << x.name << \" \" << x.mark << endl;\n  return 0;\n}"
    ],
    [
     "find and reverse",
     "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n  vector<int> v = {3, 8, 1, 9};\n  auto it = find(v.begin(), v.end(), 1);\n  if (it != v.end()) cout << \"Found at position \" << (it - v.begin()) << endl;\n  reverse(v.begin(), v.end());\n  for (int x : v) cout << x << \" \";\n  cout << endl;\n  return 0;\n}"
    ],
    [
     "A lambda that uses an outside variable",
     "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n  vector<int> v = {5, 12, 8, 20, 3};\n  int limit = 7;\n  int above = count_if(v.begin(), v.end(), [limit](int x) { return x > limit; });\n  cout << above << \" numbers are bigger than \" << limit << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Start a lambda (no name, no outside variables).",
    "auto twice = ___(int x) { return x * 2; };",
    [
     "[]"
    ]
   ],
   "xs": [
    [
     "Get the biggest item of v.",
     "cout << *___(v.begin(), v.end());",
     [
      "max_element"
     ]
    ]
   ],
   "q": [
    "What is a lambda?",
    [
     "A loop that never ends",
     "A special kind of variable type",
     "A small function without a name"
    ],
    2
   ],
   "out": "10 9 8 7 6 4 \nGood marks: 4\nBest: 10"
  },
  {
   "t": "Exceptions",
   "ch": "Advanced C++",
   "b": "## Handle errors\nWhen something goes wrong, code can **throw** an exception. Another part **catches** it:\n\n```cpp\ntry {\n  if (age < 0) throw invalid_argument(\"Age cannot be negative\");\n  cout << \"OK\";\n} catch (const exception &e) {\n  cout << \"Error: \" << e.what();\n}\n```\n\n- `try` – code that may fail\n- `throw` – report a problem\n- `catch` – handle the problem\n- `e.what()` – the error message\n\nCommon types (from `<stdexcept>`): `invalid_argument`, `out_of_range`, `runtime_error`.",
   "code": "#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\ndouble divide(double a, double b) {\n  if (b == 0) throw runtime_error(\"Division by zero!\");\n  return a / b;\n}\n\nint main() {\n  try {\n    cout << divide(10, 4) << endl;\n    cout << divide(5, 0) << endl;\n    cout << \"This line is skipped\" << endl;\n  } catch (const exception &e) {\n    cout << \"Error: \" << e.what() << endl;\n  }\n  cout << \"The program continues\" << endl;\n  return 0;\n}",
   "ex": [
    [
     "Check a mark",
     "#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\nvoid setMark(int m) {\n  if (m < 1 || m > 10) throw invalid_argument(\"Mark must be from 1 to 10\");\n  cout << \"Mark \" << m << \" saved\" << endl;\n}\n\nint main() {\n  int marks[] = {9, 12, 5};\n  for (int m : marks) {\n    try {\n      setMark(m);\n    } catch (const invalid_argument &e) {\n      cout << \"Error: \" << e.what() << endl;\n    }\n  }\n  return 0;\n}"
    ],
    [
     "stoi throws for bad text",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  try {\n    int n = stoi(\"abc\");\n    cout << n << endl;\n  } catch (const exception &e) {\n    cout << \"Not a number!\" << endl;\n  }\n  return 0;\n}"
    ]
   ],
   "x": [
    "Report a problem.",
    "if (x < 0) ___ runtime_error(\"negative\");",
    [
     "throw"
    ]
   ],
   "xs": [
    [
     "Handle the problem after try.",
     "try { risky(); } ___ (const exception &e) { cout << e.what(); }",
     [
      "catch"
     ]
    ]
   ],
   "q": [
    "What does e.what() return?",
    [
     "The error message",
     "The line number",
     "The type name"
    ],
    0
   ],
   "out": "2.5\nError: Division by zero!\nThe program continues"
  },
  {
   "t": "Templates",
   "ch": "Advanced C++",
   "b": "## One function for many types\nA **template** lets you write code once for any type:\n\n```cpp\ntemplate <typename T>\nT biggest(T a, T b) {\n  return (a > b) ? a : b;\n}\n\nbiggest(3, 9);          // int\nbiggest(2.5, 1.5);      // double\nbiggest(string(\"a\"), string(\"b\"));\n```\n\n## Class templates\n`vector<int>` and `map<string,int>` are class templates! You can write your own:\n\n```cpp\ntemplate <typename T>\nclass Box {\n  T value;\npublic:\n  Box(T v) : value(v) {}\n  T get() { return value; }\n};\nBox<int> b(5);\n```",
   "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\ntemplate <typename T>\nT biggest(T a, T b) {\n  return (a > b) ? a : b;\n}\n\nint main() {\n  cout << biggest(3, 9) << endl;\n  cout << biggest(2.5, 1.5) << endl;\n  cout << biggest(string(\"apple\"), string(\"banana\")) << endl;\n  return 0;\n}",
   "ex": [
    [
     "A class template",
     "#include <iostream>\n#include <string>\nusing namespace std;\n\ntemplate <typename T>\nclass Box {\n  T value;\npublic:\n  Box(T v) : value(v) {}\n  T get() { return value; }\n};\n\nint main() {\n  Box<int> a(5);\n  Box<string> b(\"Salom\");\n  cout << a.get() << \" \" << b.get() << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Start a template with the type name T.",
    "template <___ T>",
    [
     "typename",
     "class"
    ]
   ],
   "xs": [
    [
     "Create a Box that keeps a double.",
     "Box<___> b(3.5);",
     [
      "double"
     ]
    ]
   ],
   "q": [
    "Why use templates?",
    [
     "To make the program use less memory",
     "To write one piece of code for many types",
     "To hide code from other people"
    ],
    1
   ],
   "out": "9\n2.5\nbanana"
  },
  {
   "t": "Files",
   "ch": "Advanced C++",
   "b": "## Write and read files\n`<fstream>` gives:\n- `ofstream` – write to a file\n- `ifstream` – read from a file\n\n```cpp\nofstream out(\"notes.txt\");\nout << \"Line one\" << endl;\nout.close();\n\nifstream in(\"notes.txt\");\nstring line;\nwhile (getline(in, line)) cout << line << endl;\n```\n\n## Add to a file\n```cpp\nofstream out(\"notes.txt\", ios::app);   // append at the end\n```\n\n## Check the file\n`if (!in) cout << \"Cannot open file\";`",
   "code": "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n  ofstream out(\"notes.txt\");\n  out << \"Ali 9\" << endl;\n  out << \"Madina 10\" << endl;\n  out.close();\n\n  ifstream in(\"notes.txt\");\n  string line;\n  while (getline(in, line)) cout << \"Read: \" << line << endl;\n  return 0;\n}",
   "ex": [
    [
     "Read numbers from a file",
     "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nint main() {\n  ofstream(\"marks.txt\") << \"Ali 9\\nMadina 10\\nRustam 7\\n\";\n  ifstream in(\"marks.txt\");\n  string name;\n  int mark, sum = 0, n = 0;\n  while (in >> name >> mark) { sum += mark; n++; }\n  cout << \"Average: \" << (double)sum / n << endl;\n  return 0;\n}"
    ],
    [
     "A file that does not exist",
     "#include <iostream>\n#include <fstream>\nusing namespace std;\n\nint main() {\n  ifstream in(\"missing.txt\");\n  if (!in) cout << \"Cannot open missing.txt\" << endl;\n  return 0;\n}"
    ]
   ],
   "x": [
    "Which type writes to a file?",
    "___ out(\"data.txt\");",
    [
     "ofstream"
    ]
   ],
   "xs": [
    [
     "Add text at the end of an existing file.",
     "ofstream out(\"log.txt\", ios::___);",
     [
      "app"
     ]
    ]
   ],
   "q": [
    "Which type reads from a file?",
    [
     "ofstream",
     "iostream",
     "ifstream"
    ],
    2
   ],
   "out": "Read: Ali 9\nRead: Madina 10"
  },
  {
   "t": "C++ Final Project",
   "ch": "Advanced C++",
   "b": "## A school marks program\nEverything together: a class, vectors, functions, sorting with a lambda, a map and exceptions.\n\n## What you learned\n- variables, types, input and output\n- conditions and loops\n- arrays and vectors\n- functions, references and recursion\n- pointers and memory\n- classes, inheritance and polymorphism\n- STL: map, set, algorithms, lambdas\n- exceptions, templates and files\n\n## Next steps\n- Finish the **course project** \"My Shop\" (link in the course menu)\n- Solve problems on sites like Codeforces or acm.timus.ru\n- Try a game library like SFML or raylib",
   "code": "#include <iostream>\n#include <vector>\n#include <map>\n#include <string>\n#include <algorithm>\n#include <iomanip>\n#include <stdexcept>\nusing namespace std;\n\nclass Student {\n  string name;\n  vector<int> marks;\npublic:\n  Student(string n) : name(n) {}\n  void addMark(int m) {\n    if (m < 1 || m > 10) throw invalid_argument(\"bad mark \" + to_string(m));\n    marks.push_back(m);\n  }\n  double average() const {\n    if (marks.empty()) return 0;\n    double s = 0;\n    for (int m : marks) s += m;\n    return s / marks.size();\n  }\n  string getName() const { return name; }\n};\n\nint main() {\n  vector<Student> cls = { Student(\"Ali\"), Student(\"Madina\"), Student(\"Rustam\") };\n  int data[3][3] = { {9, 8, 10}, {10, 10, 9}, {6, 7, 12} };\n  for (int i = 0; i < 3; i++) {\n    for (int m : data[i]) {\n      try { cls[i].addMark(m); }\n      catch (const exception &e) { cout << \"Skipped: \" << e.what() << endl; }\n    }\n  }\n  sort(cls.begin(), cls.end(), [](const Student &a, const Student &b) { return a.average() > b.average(); });\n  map<string, int> levels;\n  cout << fixed << setprecision(1);\n  for (auto &s : cls) {\n    string level = s.average() >= 9 ? \"Excellent\" : s.average() >= 7 ? \"Good\" : \"Needs help\";\n    levels[level]++;\n    cout << s.getName() << \": \" << s.average() << \" (\" << level << \")\" << endl;\n  }\n  for (auto &p : levels) cout << p.first << \": \" << p.second << endl;\n  return 0;\n}",
   "x": [
    "Sort by a rule written as a lambda.",
    "sort(v.begin(), v.end(), ___(int a, int b) { return a > b; });",
    [
     "[]"
    ]
   ],
   "xs": [
    [
     "Catch any standard error.",
     "catch (const ___ &e) { cout << e.what(); }",
     [
      "exception"
     ]
    ]
   ],
   "q": [
    "Which feature would you use to count how many students have each level?",
    [
     "A map from level to count",
     "A pointer to each student",
     "A template for the levels"
    ],
    0
   ],
   "out": "Skipped: bad mark 12\nMadina: 9.7 (Excellent)\nAli: 9.0 (Excellent)\nRustam: 6.5 (Needs help)\nExcellent: 2\nNeeds help: 1"
  }
 ]
});
