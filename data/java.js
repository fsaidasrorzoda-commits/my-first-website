ECO.course("java", {
 "name": "Java",
 "icon": "☕",
 "run": "java",
 "full": true,
 "desc": [
  "Learn Java from the first println to classes, interfaces, maps and lambdas – and build a real quiz game.",
  "Изучите Java: от первого println до классов, интерфейсов, словарей и лямбд – и создайте настоящую игру-викторину.",
  "Java-ро аз аввалин println то синфҳо, интерфейсҳо, луғатҳо ва лямбдаҳо омӯзед ва бозии воқеии викторина созед."
 ],
 "lessons": [
  {
   "t": "Java Introduction",
   "ch": "Java Basics",
   "b": "**Java** is one of the most popular programming languages in the world. It is used for Android apps, big company systems, banks, web servers and games like Minecraft.\n\n## Why learn Java?\n- It runs on almost every computer: \"write once, run anywhere\"\n- Many companies and universities use it\n- It teaches clear, organised **object-oriented** programming\n- After Java, C# and Kotlin feel very familiar\n\n## How Java runs\nJava code is **compiled** into *bytecode*, and the **Java Virtual Machine (JVM)** runs that bytecode. In ECOCODE a real Java compiler on the internet runs your code, so the first run can take a few seconds.\n\n## Your first program\n```java\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, World!\");\n  }\n}\n```\n> In ECOCODE you can also write only the lines inside main – the editor adds the class and main for you.",
   "code": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, World!\");\n    System.out.println(\"Salom, Java!\");\n  }\n}",
   "ex": [
    [
     "Short form (the class is added for you)",
     "System.out.println(\"Java is fun\");\nSystem.out.println(2026);"
    ]
   ],
   "x": [
    "Which method prints a line of text?",
    "System.out.___(\"Hello\");",
    [
     "println"
    ]
   ],
   "xs": [
    [
     "A Java program starts running in the method…",
     "public static void ___(String[] args) { }",
     [
      "main"
     ]
    ]
   ],
   "q": [
    "What runs Java bytecode?",
    [
     "The web browser address bar",
     "The Java Virtual Machine (JVM)",
     "The computer keyboard driver"
    ],
    1
   ],
   "out": "Hello, World!\nSalom, Java!"
  },
  {
   "t": "Syntax and Output",
   "ch": "Java Basics",
   "b": "## The parts of a program\n```java\npublic class Main {                          // every program lives in a class\n  public static void main(String[] args) {   // the program starts here\n    System.out.println(\"Hi\");                // a statement\n  }\n}\n```\n- Every statement ends with a **semicolon** `;`\n- Code blocks are inside **curly braces** `{ }`\n- Java is **case-sensitive**: `System` and `system` are different\n\n## print and println\n- `System.out.println(x)` prints `x` and moves to a **new line**\n- `System.out.print(x)` prints `x` and stays on the **same line**\n\n```java\nSystem.out.print(\"A\");\nSystem.out.print(\"B\");\nSystem.out.println(\"C\");   // ABC\n```\n\n## Text and numbers\nText goes inside double quotes `\"...\"`. Numbers do not need quotes, and Java can calculate them:\n```java\nSystem.out.println(3 + 4);     // 7\nSystem.out.println(\"3 + 4\");   // 3 + 4\n```",
   "code": "System.out.print(\"Hello, \");\nSystem.out.println(\"Java!\");\nSystem.out.println(10 + 5);\nSystem.out.println(\"10 + 5\");",
   "ex": [
    [
     "Joining text and numbers with +",
     "System.out.println(\"Age: \" + 12);\nSystem.out.println(\"Sum: \" + (2 + 3));"
    ]
   ],
   "x": [
    "Print without moving to a new line.",
    "System.out.___(\"No new line\");",
    [
     "print"
    ]
   ],
   "xs": [
    [
     "What ends every Java statement?",
     "System.out.println(\"Hi\")___",
     [
      ";"
     ]
    ]
   ],
   "q": [
    "What does System.out.println(\"2 + 2\"); print?",
    [
     "4",
     "22",
     "2 + 2"
    ],
    2
   ],
   "out": "Hello, Java!\n15\n10 + 5"
  },
  {
   "t": "Comments",
   "ch": "Java Basics",
   "b": "**Comments** are notes for people. Java ignores them when it runs the program.\n\n## Single-line comments\nStart with `//`. Everything after it on that line is a comment:\n```java\n// This prints a greeting\nSystem.out.println(\"Hi\");  // a comment at the end of a line\n```\n\n## Multi-line comments\nStart with `/*` and end with `*/`:\n```java\n/* This program\n   shows comments */\n```\n\n## Why comment?\n- To explain **why** the code does something\n- To switch a line off while testing\n- To help classmates (and your future self) read the code\n\n> Good comments are short. Do not explain what is already obvious.",
   "code": "// Print my school\nSystem.out.println(\"Lyceum Adolat\");\n\n/* The next line is switched off:\nSystem.out.println(\"Hidden\");\n*/\nSystem.out.println(\"Done\"); // end of program",
   "ex": [
    [
     "Switching code off while testing",
     "System.out.println(\"Line 1\");\n// System.out.println(\"Line 2\");\nSystem.out.println(\"Line 3\");"
    ]
   ],
   "x": [
    "Start a single-line comment.",
    "___ This is a note",
    [
     "//"
    ]
   ],
   "xs": [
    [
     "End a multi-line comment.",
     "/* note ___",
     [
      "*/"
     ]
    ]
   ],
   "q": [
    "What does Java do with comments?",
    [
     "It ignores them when it runs",
     "It prints them on the screen",
     "It runs them as code"
    ],
    0
   ],
   "out": "Lyceum Adolat\nDone"
  },
  {
   "t": "Variables",
   "ch": "Java Basics",
   "b": "A **variable** is a named box that stores a value. In Java you must say the **type** of the box.\n\n## Creating variables\n```java\nString name = \"Ali\";\nint age = 13;\ndouble height = 1.52;\nboolean student = true;\n```\nThe pattern is: `type name = value;`\n\n## Changing a value\n```java\nint score = 10;\nscore = 15;       // now score is 15\n```\n\n## Constants with final\nIf a value must never change, write `final`:\n```java\nfinal int DAYS_IN_WEEK = 7;\n```\n\n## Naming rules\n- Names can contain letters, digits, `_` and `$`, but cannot start with a digit\n- Use **camelCase**: `myScore`, `studentName`\n- Names are case-sensitive: `age` and `Age` are different",
   "code": "String name = \"Malika\";\nint age = 14;\ndouble height = 1.58;\nboolean likesCode = true;\nSystem.out.println(name + \" is \" + age);\nSystem.out.println(\"Height: \" + height);\nSystem.out.println(\"Likes code: \" + likesCode);",
   "ex": [
    [
     "Changing a variable",
     "int lives = 3;\nSystem.out.println(\"Lives: \" + lives);\nlives = lives - 1;\nSystem.out.println(\"Lives: \" + lives);"
    ],
    [
     "A constant",
     "final double PI = 3.14159;\nint r = 2;\nSystem.out.println(PI * r * r);"
    ]
   ],
   "x": [
    "Create a whole-number variable.",
    "___ count = 5;",
    [
     "int"
    ]
   ],
   "xs": [
    [
     "Make a value that can never change.",
     "___ int MAX = 100;",
     [
      "final"
     ]
    ]
   ],
   "q": [
    "Which name follows the camelCase style?",
    [
     "Student_Name",
     "studentName",
     "studentname1st"
    ],
    1
   ],
   "out": "Malika is 14\nHeight: 1.58\nLikes code: true"
  },
  {
   "t": "Data Types",
   "ch": "Java Basics",
   "b": "Java has **primitive types** for simple values, and other types such as `String`.\n\n| Type | Stores | Example |\n|---|---|---|\n| int | whole numbers | 42 |\n| long | very big whole numbers | 9000000000L |\n| double | decimal numbers | 3.75 |\n| float | decimal numbers (less exact) | 2.5f |\n| char | one character | 'A' |\n| boolean | true or false | true |\n| String | text | \"Hello\" |\n\n## char and String\n- `char` uses **single** quotes: `'A'`\n- `String` uses **double** quotes: `\"A\"`\n\n## Why types matter\nA type tells Java how much memory to use and which operations are allowed. This line is an error, because text is not a number:\n```java\nint x = \"five\";   // error!\n```",
   "code": "int students = 25;\nlong population = 10000000L;\ndouble price = 4.75;\nchar grade = 'A';\nboolean open = true;\nString city = \"Dushanbe\";\nSystem.out.println(students + \" \" + population);\nSystem.out.println(price + \" \" + grade);\nSystem.out.println(open + \" \" + city);",
   "ex": [
    [
     "The size limits of int",
     "System.out.println(Integer.MAX_VALUE);\nSystem.out.println(Long.MAX_VALUE);"
    ]
   ],
   "x": [
    "Store one character.",
    "___ letter = 'B';",
    [
     "char"
    ]
   ],
   "xs": [
    [
     "Store true or false.",
     "___ isReady = false;",
     [
      "boolean"
     ]
    ]
   ],
   "q": [
    "Which value is a char?",
    [
     "\"A\"",
     "A1",
     "'A'"
    ],
    2
   ],
   "out": "25 10000000\n4.75 A\ntrue Dushanbe"
  },
  {
   "t": "Operators",
   "ch": "Strings and Math",
   "b": "## Arithmetic operators\n| Operator | Meaning | Example | Result |\n|---|---|---|---|\n| + | add | 7 + 2 | 9 |\n| - | subtract | 7 - 2 | 5 |\n| * | multiply | 7 * 2 | 14 |\n| / | divide | 7 / 2 | 3 |\n| % | remainder | 7 % 2 | 1 |\n\n## Integer division\nWhen both numbers are `int`, the result is an `int` – the decimal part is cut off: `7 / 2` is `3`. Use a `double` to keep it: `7.0 / 2` is `3.5`.\n\n## Shortcuts\n```java\nint x = 5;\nx += 3;   // x = x + 3  -> 8\nx *= 2;   // x = x * 2  -> 16\nx++;      // x = x + 1  -> 17\nx--;      // x = x - 1  -> 16\n```\n\n## Type casting\nChange a type by writing the new type in brackets:\n```java\ndouble d = 9.8;\nint n = (int) d;        // 9 (decimal part removed)\ndouble avg = (double) 7 / 2;   // 3.5\n```",
   "code": "int a = 17, b = 5;\nSystem.out.println(a + b);\nSystem.out.println(a - b);\nSystem.out.println(a * b);\nSystem.out.println(a / b);\nSystem.out.println(a % b);\nSystem.out.println((double) a / b);",
   "ex": [
    [
     "Shortcut operators",
     "int points = 10;\npoints += 5;\npoints *= 2;\npoints--;\nSystem.out.println(points);"
    ],
    [
     "Is a number even?",
     "int n = 14;\nSystem.out.println(n % 2 == 0);"
    ]
   ],
   "x": [
    "Get the remainder of 10 divided by 3.",
    "int r = 10 ___ 3;",
    [
     "%"
    ]
   ],
   "xs": [
    [
     "Add 1 to count.",
     "count___;",
     [
      "++"
     ]
    ]
   ],
   "q": [
    "What is 9 / 2 in Java when both are int?",
    [
     "4",
     "4.5",
     "5"
    ],
    0
   ],
   "out": "22\n12\n85\n3\n2\n3.4"
  },
  {
   "t": "Strings",
   "ch": "Strings and Math",
   "b": "A **String** is text. It is not a primitive type – it is an **object** with useful methods.\n\n## Joining strings\nUse `+` to join (concatenate) strings:\n```java\nString first = \"Ali\";\nString last = \"Karimov\";\nString full = first + \" \" + last;\n```\n\n## Length and characters\n```java\nString word = \"Java\";\nword.length();     // 4\nword.charAt(0);    // 'J'  (positions start at 0)\n```\n\n## Special characters\n| Code | Means |\n|---|---|\n| \\n | new line |\n| \\t | tab |\n| \\\" | a double quote |\n| \\\\ | a backslash |\n\n```java\nSystem.out.println(\"She said \\\"Hi\\\"\");\n```",
   "code": "String first = \"Firdavs\";\nString school = \"Adolat\";\nString text = first + \" studies at \" + school;\nSystem.out.println(text);\nSystem.out.println(\"Length: \" + text.length());\nSystem.out.println(\"First letter: \" + text.charAt(0));",
   "ex": [
    [
     "Escape characters",
     "System.out.println(\"Line 1\\nLine 2\");\nSystem.out.println(\"Name:\\tAli\");\nSystem.out.println(\"He said \\\"OK\\\"\");"
    ]
   ],
   "x": [
    "Get the number of characters.",
    "int n = word.___();",
    [
     "length"
    ]
   ],
   "xs": [
    [
     "Get the first character.",
     "char c = word.charAt(___);",
     [
      "0"
     ]
    ]
   ],
   "q": [
    "What does \"Code\".charAt(1) return?",
    [
     "'C'",
     "'o'",
     "'d'"
    ],
    1
   ],
   "out": "Firdavs studies at Adolat\nLength: 25\nFirst letter: F"
  },
  {
   "t": "String Methods",
   "ch": "Strings and Math",
   "b": "Strings have many ready-made methods:\n\n| Method | Example | Result |\n|---|---|---|\n| toUpperCase() | \"java\".toUpperCase() | \"JAVA\" |\n| toLowerCase() | \"JAVA\".toLowerCase() | \"java\" |\n| trim() | \"  hi  \".trim() | \"hi\" |\n| contains(x) | \"hello\".contains(\"ell\") | true |\n| indexOf(x) | \"hello\".indexOf(\"l\") | 2 |\n| substring(a, b) | \"hello\".substring(1, 4) | \"ell\" |\n| replace(a, b) | \"cat\".replace(\"c\", \"b\") | \"bat\" |\n| equals(x) | \"a\".equals(\"a\") | true |\n\n## Comparing strings\nAlways compare text with **equals**, not with `==`:\n```java\nString a = \"yes\";\nif (a.equals(\"yes\")) { ... }\na.equalsIgnoreCase(\"YES\");   // true\n```\n> `==` checks if two variables point to the same object, not if the text is the same.\n\n## String.format\nMake neat text with placeholders: `%s` text, `%d` whole number, `%.2f` decimal with 2 digits.\n```java\nString s = String.format(\"%s has %d points\", \"Ali\", 90);\n```",
   "code": "String city = \"  Dushanbe  \";\nString clean = city.trim();\nSystem.out.println(clean.toUpperCase());\nSystem.out.println(clean.toLowerCase());\nSystem.out.println(clean.contains(\"shan\"));\nSystem.out.println(clean.substring(0, 4));\nSystem.out.println(clean.replace(\"e\", \"E\"));",
   "ex": [
    [
     "equals and equalsIgnoreCase",
     "String answer = \"Paris\";\nSystem.out.println(answer.equals(\"paris\"));\nSystem.out.println(answer.equalsIgnoreCase(\"paris\"));"
    ],
    [
     "String.format",
     "double price = 3.5;\nSystem.out.println(String.format(\"Price: %.2f\", price));\nSystem.out.println(String.format(\"%s is %d years old\", \"Nilufar\", 13));"
    ]
   ],
   "x": [
    "Make all letters capital.",
    "String big = name.___();",
    [
     "toUpperCase"
    ]
   ],
   "xs": [
    [
     "Compare two strings correctly.",
     "if (a.___(b)) { }",
     [
      "equals"
     ]
    ]
   ],
   "q": [
    "Which is the right way to check if two strings have the same text?",
    [
     "a = b",
     "a.same(b)",
     "a.equals(b)"
    ],
    2
   ],
   "out": "DUSHANBE\ndushanbe\ntrue\nDush\nDushanbE"
  },
  {
   "t": "Math",
   "ch": "Strings and Math",
   "b": "The **Math** class has methods for calculations. You do not need to import it.\n\n| Method | Example | Result |\n|---|---|---|\n| Math.max(a, b) | Math.max(4, 9) | 9 |\n| Math.min(a, b) | Math.min(4, 9) | 4 |\n| Math.abs(x) | Math.abs(-7) | 7 |\n| Math.sqrt(x) | Math.sqrt(25) | 5.0 |\n| Math.pow(a, b) | Math.pow(2, 3) | 8.0 |\n| Math.round(x) | Math.round(4.6) | 5 |\n| Math.random() | Math.random() | 0.0 … 0.999 |\n\n## Random whole numbers\n`Math.random()` gives a decimal from 0 up to (not including) 1. To get a number from 1 to 6:\n```java\nint dice = (int) (Math.random() * 6) + 1;\n```\n\n## Rounding to 2 decimals\n```java\ndouble x = 3.14159;\ndouble r = Math.round(x * 100) / 100.0;   // 3.14\n```",
   "code": "System.out.println(Math.max(12, 30));\nSystem.out.println(Math.min(12, 30));\nSystem.out.println(Math.abs(-8));\nSystem.out.println(Math.sqrt(81));\nSystem.out.println(Math.pow(2, 10));\nSystem.out.println(Math.round(7.5));",
   "ex": [
    [
     "Area of a circle",
     "double r = 3;\ndouble area = Math.PI * r * r;\nSystem.out.println(Math.round(area * 100) / 100.0);"
    ],
    [
     "Roll a dice",
     "int dice = (int) (Math.random() * 6) + 1;\nSystem.out.println(\"You rolled \" + dice);"
    ]
   ],
   "x": [
    "Get the bigger of two numbers.",
    "int big = Math.___(a, b);",
    [
     "max"
    ]
   ],
   "xs": [
    [
     "Get the square root of 49.",
     "double s = Math.___(49);",
     [
      "sqrt"
     ]
    ]
   ],
   "q": [
    "What does Math.pow(3, 2) return?",
    [
     "9.0",
     "6.0",
     "5.0"
    ],
    0
   ],
   "out": "30\n12\n8\n9.0\n1024.0\n8"
  },
  {
   "t": "If and Else",
   "ch": "Conditions and Loops",
   "b": "## Comparison operators\n| Operator | Meaning |\n|---|---|\n| == | equal |\n| != | not equal |\n| > , < | greater, less |\n| >= , <= | greater or equal, less or equal |\n\n## if, else if, else\n```java\nint score = 75;\nif (score >= 90) {\n  System.out.println(\"Excellent\");\n} else if (score >= 60) {\n  System.out.println(\"Good\");\n} else {\n  System.out.println(\"Try again\");\n}\n```\nJava checks the conditions from top to bottom and runs the **first** block that is true.\n\n## Logical operators\n- `&&` – AND: both must be true\n- `||` – OR: at least one must be true\n- `!` – NOT: turns true into false\n\n## Short if (ternary)\n```java\nString result = (age >= 18) ? \"adult\" : \"child\";\n```",
   "code": "int temperature = 28;\nif (temperature > 30) {\n  System.out.println(\"Very hot\");\n} else if (temperature > 20) {\n  System.out.println(\"Warm\");\n} else {\n  System.out.println(\"Cold\");\n}",
   "ex": [
    [
     "AND and OR",
     "int age = 14;\nboolean hasTicket = true;\nif (age >= 12 && hasTicket) {\n  System.out.println(\"You can enter\");\n}\nif (age < 7 || age > 65) {\n  System.out.println(\"Free ticket\");\n} else {\n  System.out.println(\"Normal ticket\");\n}"
    ],
    [
     "Ternary operator",
     "int n = 7;\nString type = (n % 2 == 0) ? \"even\" : \"odd\";\nSystem.out.println(n + \" is \" + type);"
    ]
   ],
   "x": [
    "Run this block when nothing above was true.",
    "} ___ {",
    [
     "else"
    ]
   ],
   "xs": [
    [
     "Both conditions must be true.",
     "if (a > 0 ___ b > 0) { }",
     [
      "&&"
     ]
    ]
   ],
   "q": [
    "Which operator means \"not equal\"?",
    [
     "<>",
     "!=",
     "=!"
    ],
    1
   ],
   "out": "Warm"
  },
  {
   "t": "Switch",
   "ch": "Conditions and Loops",
   "b": "`switch` chooses one block from many, based on one value. It is neater than a long chain of `else if`.\n\n```java\nint day = 3;\nswitch (day) {\n  case 1:\n    System.out.println(\"Monday\");\n    break;\n  case 2:\n    System.out.println(\"Tuesday\");\n    break;\n  default:\n    System.out.println(\"Another day\");\n}\n```\n- `break` stops the switch. Without it, Java continues into the next case!\n- `default` runs when no case matches.\n\n## The new arrow switch\nModern Java has a shorter form without `break`:\n```java\nString name = switch (day) {\n  case 1 -> \"Monday\";\n  case 2 -> \"Tuesday\";\n  default -> \"Another day\";\n};\n```",
   "code": "String grade = \"B\";\nswitch (grade) {\n  case \"A\":\n    System.out.println(\"Excellent!\");\n    break;\n  case \"B\":\n    System.out.println(\"Well done\");\n    break;\n  case \"C\":\n    System.out.println(\"Good\");\n    break;\n  default:\n    System.out.println(\"Keep trying\");\n}",
   "ex": [
    [
     "Arrow switch with a result",
     "int month = 12;\nString season = switch (month) {\n  case 12, 1, 2 -> \"Winter\";\n  case 3, 4, 5 -> \"Spring\";\n  case 6, 7, 8 -> \"Summer\";\n  default -> \"Autumn\";\n};\nSystem.out.println(season);"
    ]
   ],
   "x": [
    "Stop the switch after a case.",
    "___;",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "This block runs when no case matches.",
     "___:",
     [
      "default"
     ]
    ]
   ],
   "q": [
    "What happens if you forget break in a classic switch case?",
    [
     "Java shows a compile error",
     "The program stops completely",
     "Java also runs the next case"
    ],
    2
   ],
   "out": "Well done"
  },
  {
   "t": "While Loops",
   "ch": "Conditions and Loops",
   "b": "A **loop** repeats code. A `while` loop repeats **as long as** its condition is true.\n\n```java\nint i = 1;\nwhile (i <= 5) {\n  System.out.println(i);\n  i++;\n}\n```\n> Do not forget to change the variable (`i++`). Otherwise the condition stays true forever – an **infinite loop**.\n\n## do … while\nA `do while` loop runs the block **at least once**, and checks the condition after:\n```java\nint n = 10;\ndo {\n  System.out.println(n);\n  n++;\n} while (n < 5);   // prints 10 once\n```",
   "code": "int count = 5;\nwhile (count > 0) {\n  System.out.println(\"Countdown: \" + count);\n  count--;\n}\nSystem.out.println(\"Go!\");",
   "ex": [
    [
     "Sum of numbers 1 to 100",
     "int i = 1, sum = 0;\nwhile (i <= 100) {\n  sum += i;\n  i++;\n}\nSystem.out.println(sum);"
    ],
    [
     "do while runs at least once",
     "int x = 50;\ndo {\n  System.out.println(\"x = \" + x);\n  x++;\n} while (x < 10);"
    ]
   ],
   "x": [
    "Repeat while the condition is true.",
    "___ (n < 10) { n++; }",
    [
     "while"
    ]
   ],
   "xs": [
    [
     "Finish a do-while loop.",
     "do { n++; } ___ (n < 5);",
     [
      "while"
     ]
    ]
   ],
   "q": [
    "How many times does a do-while loop run at least?",
    [
     "1",
     "0",
     "2"
    ],
    0
   ],
   "out": "Countdown: 5\nCountdown: 4\nCountdown: 3\nCountdown: 2\nCountdown: 1\nGo!"
  },
  {
   "t": "For Loops",
   "ch": "Conditions and Loops",
   "b": "When you know **how many times** to repeat, use a `for` loop:\n```java\nfor (int i = 1; i <= 5; i++) {\n  System.out.println(i);\n}\n```\nIt has three parts:\n1. `int i = 1` – start (runs once)\n2. `i <= 5` – condition (checked before every round)\n3. `i++` – step (runs after every round)\n\n## Counting in other steps\n```java\nfor (int i = 10; i >= 0; i -= 2) { ... }   // 10, 8, 6, 4, 2, 0\n```\n\n## Nested loops\nA loop inside a loop – good for tables and grids:\n```java\nfor (int r = 1; r <= 3; r++) {\n  for (int c = 1; c <= 3; c++) {\n    System.out.print(r * c + \" \");\n  }\n  System.out.println();\n}\n```",
   "code": "for (int i = 1; i <= 10; i++) {\n  System.out.println(\"7 x \" + i + \" = \" + (7 * i));\n}",
   "ex": [
    [
     "Even numbers from 10 down to 0",
     "for (int i = 10; i >= 0; i -= 2) {\n  System.out.print(i + \" \");\n}"
    ],
    [
     "A star triangle",
     "for (int row = 1; row <= 4; row++) {\n  for (int s = 1; s <= row; s++) {\n    System.out.print(\"*\");\n  }\n  System.out.println();\n}"
    ]
   ],
   "x": [
    "Write the keyword of a counting loop.",
    "___ (int i = 0; i < 5; i++) { }",
    [
     "for"
    ]
   ],
   "xs": [
    [
     "Increase i by 1 after every round.",
     "for (int i = 0; i < 3; ___) { }",
     [
      "i++",
      "++i",
      "i += 1",
      "i = i + 1"
     ]
    ]
   ],
   "q": [
    "How many times does for (int i = 0; i < 4; i++) repeat?",
    [
     "3",
     "4",
     "5"
    ],
    1
   ],
   "out": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
  },
  {
   "t": "Break and Continue",
   "ch": "Conditions and Loops",
   "b": "## break\n`break` stops the loop completely:\n```java\nfor (int i = 1; i <= 10; i++) {\n  if (i == 5) break;\n  System.out.println(i);   // 1 2 3 4\n}\n```\n\n## continue\n`continue` skips the rest of this round and goes to the next one:\n```java\nfor (int i = 1; i <= 5; i++) {\n  if (i == 3) continue;\n  System.out.println(i);   // 1 2 4 5\n}\n```\n\n## When to use them\n- `break` – when you already found what you were looking for\n- `continue` – when some values must be skipped",
   "code": "for (int i = 1; i <= 20; i++) {\n  if (i % 2 == 0) continue;\n  if (i > 11) break;\n  System.out.println(i);\n}",
   "ex": [
    [
     "Find the first number divisible by 7",
     "int n = 50;\nwhile (true) {\n  if (n % 7 == 0) {\n    System.out.println(\"Found: \" + n);\n    break;\n  }\n  n++;\n}"
    ]
   ],
   "x": [
    "Stop the loop immediately.",
    "if (found) ___;",
    [
     "break"
    ]
   ],
   "xs": [
    [
     "Skip to the next round of the loop.",
     "if (i == 2) ___;",
     [
      "continue"
     ]
    ]
   ],
   "q": [
    "What does continue do inside a loop?",
    [
     "Stops the whole program",
     "Restarts the loop from zero",
     "Skips to the next round"
    ],
    2
   ],
   "out": "1\n3\n5\n7\n9\n11"
  },
  {
   "t": "Arrays",
   "ch": "Arrays and Lists",
   "b": "An **array** stores many values of the same type in one variable.\n\n## Creating arrays\n```java\nString[] fruits = {\"apple\", \"pear\", \"grape\"};\nint[] marks = new int[5];   // 5 zeros\n```\n\n## Index\nEvery item has a position – an **index** – that starts at **0**:\n```java\nfruits[0]          // \"apple\"\nfruits[2]          // \"grape\"\nfruits[1] = \"kiwi\";  // change an item\nfruits.length      // 3 (no brackets!)\n```\n> The size of an array cannot change after it is created. Using `fruits[3]` here causes an `ArrayIndexOutOfBoundsException`.\n\n## Printing a whole array\n```java\nimport java.util.Arrays;\nSystem.out.println(Arrays.toString(fruits));   // [apple, kiwi, grape]\n```",
   "code": "import java.util.Arrays;\nString[] subjects = {\"Maths\", \"ICT\", \"English\"};\nSystem.out.println(subjects[0]);\nsubjects[2] = \"Physics\";\nSystem.out.println(subjects.length);\nSystem.out.println(Arrays.toString(subjects));",
   "ex": [
    [
     "An int array starts with zeros",
     "import java.util.Arrays;\nint[] marks = new int[4];\nmarks[0] = 9;\nmarks[3] = 7;\nSystem.out.println(Arrays.toString(marks));"
    ]
   ],
   "x": [
    "Get the first item of the array.",
    "String a = names[___];",
    [
     "0"
    ]
   ],
   "xs": [
    [
     "Get the number of items in an array.",
     "int n = names.___;",
     [
      "length"
     ]
    ]
   ],
   "q": [
    "What is the index of the last item in an array of 5 items?",
    [
     "4",
     "5",
     "1"
    ],
    0
   ],
   "out": "Maths\n3\n[Maths, ICT, Physics]"
  },
  {
   "t": "Looping Through Arrays",
   "ch": "Arrays and Lists",
   "b": "## A for loop with an index\n```java\nint[] marks = {8, 9, 6, 10};\nfor (int i = 0; i < marks.length; i++) {\n  System.out.println(i + \": \" + marks[i]);\n}\n```\n\n## The for-each loop\nWhen you do not need the index, the **for-each** loop is shorter:\n```java\nfor (int m : marks) {\n  System.out.println(m);\n}\n```\nRead it as: \"for each `m` in `marks`\".\n\n## Sum, average, maximum\n```java\nint sum = 0, max = marks[0];\nfor (int m : marks) {\n  sum += m;\n  if (m > max) max = m;\n}\ndouble avg = (double) sum / marks.length;\n```\n\n## Sorting\n```java\nimport java.util.Arrays;\nArrays.sort(marks);   // smallest to biggest\n```",
   "code": "int[] marks = {8, 9, 6, 10, 7};\nint sum = 0;\nint max = marks[0];\nfor (int m : marks) {\n  sum += m;\n  if (m > max) max = m;\n}\nSystem.out.println(\"Sum: \" + sum);\nSystem.out.println(\"Average: \" + (double) sum / marks.length);\nSystem.out.println(\"Max: \" + max);",
   "ex": [
    [
     "Numbered list with an index",
     "String[] days = {\"Mon\", \"Tue\", \"Wed\"};\nfor (int i = 0; i < days.length; i++) {\n  System.out.println((i + 1) + \". \" + days[i]);\n}"
    ],
    [
     "Sorting an array",
     "import java.util.Arrays;\nint[] n = {5, 2, 9, 1};\nArrays.sort(n);\nSystem.out.println(Arrays.toString(n));"
    ]
   ],
   "x": [
    "Complete the for-each loop.",
    "for (String s ___ names) { }",
    [
     ":"
    ]
   ],
   "xs": [
    [
     "Sort an array from small to big.",
     "Arrays.___(numbers);",
     [
      "sort"
     ]
    ]
   ],
   "q": [
    "Which loop is the simplest way to read every item when you do not need the index?",
    [
     "do-while",
     "for-each",
     "switch"
    ],
    1
   ],
   "out": "Sum: 40\nAverage: 8.0\nMax: 10"
  },
  {
   "t": "ArrayList",
   "ch": "Arrays and Lists",
   "b": "An **ArrayList** is like an array that can **grow and shrink**. It lives in `java.util`.\n\n```java\nimport java.util.ArrayList;\n\nArrayList<String> names = new ArrayList<>();\nnames.add(\"Ali\");          // add to the end\nnames.add(\"Sara\");\nnames.get(0);              // \"Ali\"\nnames.set(1, \"Zarina\");    // change an item\nnames.remove(0);           // remove by index\nnames.size();              // number of items\nnames.contains(\"Zarina\");  // true\n```\n\n## Numbers in a list\nAn ArrayList stores objects, so use the **wrapper** types: `Integer` instead of `int`, `Double` instead of `double`.\n```java\nArrayList<Integer> scores = new ArrayList<>();\nscores.add(95);\n```\n\n## Looping\n```java\nfor (String n : names) {\n  System.out.println(n);\n}\n```",
   "code": "import java.util.ArrayList;\nArrayList<String> classmates = new ArrayList<>();\nclassmates.add(\"Ali\");\nclassmates.add(\"Malika\");\nclassmates.add(\"Daler\");\nclassmates.remove(\"Ali\");\nclassmates.add(0, \"Sitora\");\nSystem.out.println(classmates);\nSystem.out.println(\"Count: \" + classmates.size());\nfor (String c : classmates) {\n  System.out.println(\"Hello, \" + c);\n}",
   "ex": [
    [
     "A list of numbers",
     "import java.util.ArrayList;\nArrayList<Integer> scores = new ArrayList<>();\nscores.add(70);\nscores.add(95);\nscores.add(88);\nint total = 0;\nfor (int s : scores) total += s;\nSystem.out.println(\"Total: \" + total);"
    ]
   ],
   "x": [
    "Add an item to the end of the list.",
    "list.___(\"Bread\");",
    [
     "add"
    ]
   ],
   "xs": [
    [
     "Get the number of items in an ArrayList.",
     "int n = list.___();",
     [
      "size"
     ]
    ]
   ],
   "q": [
    "Which type do you use for an ArrayList of whole numbers?",
    [
     "ArrayList<int>",
     "ArrayList<Number[]>",
     "ArrayList<Integer>"
    ],
    2
   ],
   "out": "[Sitora, Malika, Daler]\nCount: 3\nHello, Sitora\nHello, Malika\nHello, Daler"
  },
  {
   "t": "2D Arrays",
   "ch": "Arrays and Lists",
   "b": "A **2D array** is an array of arrays – like a table with rows and columns.\n\n```java\nint[][] grid = {\n  {1, 2, 3},\n  {4, 5, 6}\n};\ngrid[0][2]   // row 0, column 2 -> 3\ngrid[1][0]   // row 1, column 0 -> 4\ngrid.length      // 2 rows\ngrid[0].length   // 3 columns\n```\n\n## Looping through a table\nUse **nested** loops – one for rows, one for columns:\n```java\nfor (int r = 0; r < grid.length; r++) {\n  for (int c = 0; c < grid[r].length; c++) {\n    System.out.print(grid[r][c] + \" \");\n  }\n  System.out.println();\n}\n```\n2D arrays are used for game boards, seating plans, school timetables and pictures.",
   "code": "String[][] seats = {\n  {\"Ali\", \"Sara\", \"Daler\"},\n  {\"Nilufar\", \"Umed\", \"Zarina\"}\n};\nSystem.out.println(seats[1][2]);\nfor (int r = 0; r < seats.length; r++) {\n  for (int c = 0; c < seats[r].length; c++) {\n    System.out.print(seats[r][c] + \"\\t\");\n  }\n  System.out.println();\n}",
   "ex": [
    [
     "A tic-tac-toe board",
     "char[][] board = {\n  {'X', 'O', 'X'},\n  {' ', 'X', 'O'},\n  {'O', ' ', 'X'}\n};\nfor (char[] row : board) {\n  System.out.println(\"|\" + row[0] + \"|\" + row[1] + \"|\" + row[2] + \"|\");\n}"
    ]
   ],
   "x": [
    "Get the item in row 1, column 0.",
    "int x = grid[1][___];",
    [
     "0"
    ]
   ],
   "xs": [
    [
     "Get the number of rows.",
     "int rows = grid.___;",
     [
      "length"
     ]
    ]
   ],
   "q": [
    "In grid[2][5], what does 2 mean?",
    [
     "The row",
     "The column",
     "The size of the array"
    ],
    0
   ],
   "out": "Zarina\nAli\tSara\tDaler\t\nNilufar\tUmed\tZarina\t"
  },
  {
   "t": "Methods",
   "ch": "Methods",
   "b": "A **method** is a named block of code that does one job. You write it once and **call** it as many times as you need.\n\n```java\npublic class Main {\n  static void sayHello() {\n    System.out.println(\"Hello!\");\n  }\n\n  public static void main(String[] args) {\n    sayHello();\n    sayHello();\n  }\n}\n```\n- `static` – the method belongs to the class (you can call it from `main`)\n- `void` – the method does not return a value\n- `sayHello` – the name (use camelCase, often a verb)\n- Methods are written **inside the class but outside main**\n\n## Why methods?\n- No copy-pasting the same code\n- Big programs are split into small, clear parts\n- A bug is fixed in one place only",
   "code": "public class Main {\n  static void line() {\n    System.out.println(\"----------\");\n  }\n\n  static void greet() {\n    System.out.println(\"Welcome to ECOCODE\");\n  }\n\n  public static void main(String[] args) {\n    line();\n    greet();\n    line();\n  }\n}",
   "ex": [
    [
     "Calling a method in a loop",
     "public class Main {\n  static void star() {\n    System.out.print(\"* \");\n  }\n\n  public static void main(String[] args) {\n    for (int i = 0; i < 5; i++) star();\n    System.out.println();\n  }\n}"
    ]
   ],
   "x": [
    "This method does not return a value.",
    "static ___ show() { }",
    [
     "void"
    ]
   ],
   "xs": [
    [
     "Call the method named greet.",
     "___();",
     [
      "greet"
     ]
    ]
   ],
   "q": [
    "Where do you write a method in Java?",
    [
     "Inside main, before the first line",
     "Inside the class, outside main",
     "In a separate file only"
    ],
    1
   ],
   "out": "----------\nWelcome to ECOCODE\n----------"
  },
  {
   "t": "Parameters and Return",
   "ch": "Methods",
   "b": "## Parameters\n**Parameters** are inputs of a method. Each one has a type and a name:\n```java\nstatic void greet(String name, int age) {\n  System.out.println(name + \" is \" + age);\n}\ngreet(\"Ali\", 13);   // the values are called arguments\n```\n\n## Return values\nA method can give back a result with `return`. Write the result type instead of `void`:\n```java\nstatic int square(int n) {\n  return n * n;\n}\nint s = square(6);   // 36\n```\n`return` also ends the method immediately.\n\n## Boolean methods\nMethods that answer yes/no questions often start with `is`:\n```java\nstatic boolean isEven(int n) {\n  return n % 2 == 0;\n}\n```",
   "code": "public class Main {\n  static double average(int a, int b, int c) {\n    return (a + b + c) / 3.0;\n  }\n\n  static boolean passed(double avg) {\n    return avg >= 6;\n  }\n\n  public static void main(String[] args) {\n    double avg = average(7, 8, 9);\n    System.out.println(\"Average: \" + avg);\n    System.out.println(\"Passed: \" + passed(avg));\n  }\n}",
   "ex": [
    [
     "A method with an array parameter",
     "public class Main {\n  static int sum(int[] numbers) {\n    int total = 0;\n    for (int n : numbers) total += n;\n    return total;\n  }\n\n  public static void main(String[] args) {\n    int[] prices = {12, 30, 8};\n    System.out.println(\"Total: \" + sum(prices));\n  }\n}"
    ]
   ],
   "x": [
    "Give back the result of a method.",
    "___ a + b;",
    [
     "return"
    ]
   ],
   "xs": [
    [
     "This method returns a whole number.",
     "static ___ twice(int n) { return n * 2; }",
     [
      "int"
     ]
    ]
   ],
   "q": [
    "What are the values you pass when you call a method?",
    [
     "Returns",
     "Classes",
     "Arguments"
    ],
    2
   ],
   "out": "Average: 8.0\nPassed: true"
  },
  {
   "t": "Method Overloading",
   "ch": "Methods",
   "b": "**Overloading** means several methods with the **same name** but **different parameters**. Java chooses the right one by the arguments you give.\n\n```java\nstatic int add(int a, int b) {\n  return a + b;\n}\nstatic double add(double a, double b) {\n  return a + b;\n}\nstatic int add(int a, int b, int c) {\n  return a + b + c;\n}\n\nadd(2, 3);        // int version -> 5\nadd(2.5, 1.5);    // double version -> 4.0\nadd(1, 2, 3);     // three-int version -> 6\n```\n\nThe methods must differ in the **number** or the **types** of parameters. A different return type alone is not enough.\n\n`System.out.println` itself is overloaded: it works for `int`, `double`, `String`, `boolean` and more.",
   "code": "public class Main {\n  static String describe(int n) {\n    return \"whole number \" + n;\n  }\n\n  static String describe(double n) {\n    return \"decimal number \" + n;\n  }\n\n  static String describe(String s) {\n    return \"text \\\"\" + s + \"\\\"\";\n  }\n\n  public static void main(String[] args) {\n    System.out.println(describe(5));\n    System.out.println(describe(2.5));\n    System.out.println(describe(\"hi\"));\n  }\n}",
   "ex": [
    [
     "Area of a square and a rectangle",
     "public class Main {\n  static int area(int side) {\n    return side * side;\n  }\n\n  static int area(int width, int height) {\n    return width * height;\n  }\n\n  public static void main(String[] args) {\n    System.out.println(area(4));\n    System.out.println(area(3, 5));\n  }\n}"
    ]
   ],
   "x": [
    "Overloaded methods have the same ___ but different parameters.",
    "Same ___",
    [
     "name"
    ]
   ],
   "xs": [
    [
     "Which version runs for add(1.5, 2.0)? The one with parameters of type…",
     "___",
     [
      "double"
     ]
    ]
   ],
   "q": [
    "Which pair of methods is a correct overload?",
    [
     "int f(int a) and int f(int a, int b)",
     "int f(int a) and double f(int a)",
     "int f(int a) and int f(int b)"
    ],
    0
   ],
   "out": "whole number 5\ndecimal number 2.5\ntext \"hi\""
  },
  {
   "t": "Scope and Recursion",
   "ch": "Methods",
   "b": "## Scope\nA variable only exists inside the block `{ }` where it was created – its **scope**.\n```java\npublic static void main(String[] args) {\n  int x = 5;\n  if (x > 0) {\n    int y = 10;   // y exists only inside this if\n  }\n  // y does not exist here\n}\n```\nVariables of one method cannot be seen in another method. Pass them as **arguments** instead.\n\n## Recursion\nA **recursive** method calls itself. It always needs a **base case** that stops it:\n```java\nstatic int factorial(int n) {\n  if (n <= 1) return 1;          // base case\n  return n * factorial(n - 1);   // the method calls itself\n}\nfactorial(5);   // 5 * 4 * 3 * 2 * 1 = 120\n```\n> Without a base case the method calls itself forever and the program crashes with a `StackOverflowError`.",
   "code": "public class Main {\n  static int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n  }\n\n  public static void main(String[] args) {\n    for (int i = 1; i <= 6; i++) {\n      System.out.println(i + \"! = \" + factorial(i));\n    }\n  }\n}",
   "ex": [
    [
     "Countdown with recursion",
     "public class Main {\n  static void countdown(int n) {\n    if (n == 0) {\n      System.out.println(\"Liftoff!\");\n      return;\n    }\n    System.out.println(n);\n    countdown(n - 1);\n  }\n\n  public static void main(String[] args) {\n    countdown(3);\n  }\n}"
    ]
   ],
   "x": [
    "A recursive method always needs a ___ case.",
    "// stop with a ___ case",
    [
     "base"
    ]
   ],
   "xs": [
    [
     "Complete the recursive call.",
     "return n * factorial(n ___ 1);",
     [
      "-"
     ]
    ]
   ],
   "q": [
    "Where can a variable created inside an if block be used?",
    [
     "Everywhere in the class",
     "Only inside that if block",
     "In every method of the program"
    ],
    1
   ],
   "out": "1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120\n6! = 720"
  },
  {
   "t": "Classes and Objects",
   "ch": "Classes and Objects",
   "b": "Java is an **object-oriented** language. A **class** is a plan (a template). An **object** is a real thing made from that plan.\n\n- Class `Car` – the plan: every car has a colour and a speed\n- Objects – my red car, your blue car\n\n## Creating a class\n```java\nclass Student {\n  String name;    // fields (attributes)\n  int grade;\n\n  void introduce() {   // a method\n    System.out.println(\"I am \" + name);\n  }\n}\n```\n\n## Creating objects with new\n```java\nStudent s1 = new Student();\ns1.name = \"Ali\";\ns1.grade = 7;\ns1.introduce();\n```\nUse the **dot** `.` to reach the fields and methods of an object.\n\n> In one file, the class with `main` should come first. Other classes go after it.",
   "code": "public class Main {\n  public static void main(String[] args) {\n    Dog d1 = new Dog();\n    d1.name = \"Rex\";\n    d1.age = 3;\n    Dog d2 = new Dog();\n    d2.name = \"Bobik\";\n    d2.age = 5;\n    d1.bark();\n    d2.bark();\n  }\n}\n\nclass Dog {\n  String name;\n  int age;\n\n  void bark() {\n    System.out.println(name + \" (\" + age + \" years) says: Woof!\");\n  }\n}",
   "ex": [
    [
     "A method that uses the fields",
     "public class Main {\n  public static void main(String[] args) {\n    Rectangle r = new Rectangle();\n    r.width = 4;\n    r.height = 3;\n    System.out.println(\"Area: \" + r.area());\n  }\n}\n\nclass Rectangle {\n  int width;\n  int height;\n\n  int area() {\n    return width * height;\n  }\n}"
    ]
   ],
   "x": [
    "Create a new object of the class Book.",
    "Book b = ___ Book();",
    [
     "new"
    ]
   ],
   "xs": [
    [
     "Write the keyword that starts a class.",
     "___ Phone { }",
     [
      "class"
     ]
    ]
   ],
   "q": [
    "What is the difference between a class and an object?",
    [
     "An object is a plan, a class is made from it",
     "They are two names for the same thing",
     "A class is a plan, an object is made from it"
    ],
    2
   ],
   "out": "Rex (3 years) says: Woof!\nBobik (5 years) says: Woof!"
  },
  {
   "t": "Constructors",
   "ch": "Classes and Objects",
   "b": "A **constructor** is a special method that runs when you create an object with `new`. It sets the starting values.\n\n```java\nclass Student {\n  String name;\n  int grade;\n\n  Student(String name, int grade) {   // the constructor\n    this.name = name;\n    this.grade = grade;\n  }\n}\n\nStudent s = new Student(\"Ali\", 7);\n```\n- It has the **same name as the class**\n- It has **no return type** (not even `void`)\n- `this.name` means \"the field of this object\", `name` means the parameter\n\n## Several constructors\nConstructors can be overloaded too:\n```java\nStudent(String name) {\n  this(name, 1);   // calls the other constructor\n}\n```",
   "code": "public class Main {\n  public static void main(String[] args) {\n    Book b1 = new Book(\"The Little Prince\", 96);\n    Book b2 = new Book(\"Shahnameh\", 990);\n    b1.info();\n    b2.info();\n  }\n}\n\nclass Book {\n  String title;\n  int pages;\n\n  Book(String title, int pages) {\n    this.title = title;\n    this.pages = pages;\n  }\n\n  void info() {\n    System.out.println(title + \" - \" + pages + \" pages\");\n  }\n}",
   "ex": [
    [
     "Two constructors",
     "public class Main {\n  public static void main(String[] args) {\n    Player a = new Player(\"Ali\");\n    Player b = new Player(\"Sara\", 50);\n    System.out.println(a.name + \": \" + a.score);\n    System.out.println(b.name + \": \" + b.score);\n  }\n}\n\nclass Player {\n  String name;\n  int score;\n\n  Player(String name) {\n    this(name, 0);\n  }\n\n  Player(String name, int score) {\n    this.name = name;\n    this.score = score;\n  }\n}"
    ]
   ],
   "x": [
    "Refer to the field of the current object.",
    "___.name = name;",
    [
     "this"
    ]
   ],
   "xs": [
    [
     "A constructor has the same name as the…",
     "// same name as the ___",
     [
      "class"
     ]
    ]
   ],
   "q": [
    "What is the return type of a constructor?",
    [
     "It has no return type",
     "void",
     "The same type as its first field"
    ],
    0
   ],
   "out": "The Little Prince - 96 pages\nShahnameh - 990 pages"
  },
  {
   "t": "Encapsulation",
   "ch": "Classes and Objects",
   "b": "**Encapsulation** means hiding the data of an object and allowing changes only through methods. This protects the object from wrong values.\n\n## Access modifiers\n| Modifier | Who can use it |\n|---|---|\n| private | only this class |\n| (none) | classes in the same package |\n| protected | the package and subclasses |\n| public | everyone |\n\n## Getters and setters\nMake fields `private` and give **get** and **set** methods:\n```java\nclass Account {\n  private double balance;\n\n  public double getBalance() {\n    return balance;\n  }\n\n  public void deposit(double amount) {\n    if (amount > 0) balance += amount;   // checks the value\n  }\n}\n```\nNow nobody can write `acc.balance = -500;` – the class decides what is allowed.",
   "code": "public class Main {\n  public static void main(String[] args) {\n    Student s = new Student(\"Malika\");\n    s.setMark(9);\n    s.setMark(15);\n    System.out.println(s.getName() + \": \" + s.getMark());\n  }\n}\n\nclass Student {\n  private String name;\n  private int mark;\n\n  Student(String name) {\n    this.name = name;\n  }\n\n  public String getName() {\n    return name;\n  }\n\n  public int getMark() {\n    return mark;\n  }\n\n  public void setMark(int mark) {\n    if (mark >= 1 && mark <= 10) {\n      this.mark = mark;\n    } else {\n      System.out.println(\"Wrong mark: \" + mark);\n    }\n  }\n}",
   "ex": [
    [
     "A piggy bank that cannot go below zero",
     "public class Main {\n  public static void main(String[] args) {\n    PiggyBank p = new PiggyBank();\n    p.add(20);\n    p.take(5);\n    p.take(100);\n    System.out.println(\"Money: \" + p.getMoney());\n  }\n}\n\nclass PiggyBank {\n  private int money;\n\n  public void add(int x) {\n    if (x > 0) money += x;\n  }\n\n  public void take(int x) {\n    if (x <= money) money -= x;\n    else System.out.println(\"Not enough money\");\n  }\n\n  public int getMoney() {\n    return money;\n  }\n}"
    ]
   ],
   "x": [
    "Make a field visible only inside its class.",
    "___ int age;",
    [
     "private"
    ]
   ],
   "xs": [
    [
     "Complete the name of the getter for the field \"score\".",
     "public int ___() { return score; }",
     [
      "getScore"
     ]
    ]
   ],
   "q": [
    "Why do we make fields private?",
    [
     "So the program runs faster",
     "So the class controls how its data changes",
     "So the fields can be used from every class"
    ],
    1
   ],
   "out": "Wrong mark: 15\nMalika: 9"
  },
  {
   "t": "Inheritance",
   "ch": "Classes and Objects",
   "b": "**Inheritance** lets a class take the fields and methods of another class. Use the keyword `extends`.\n\n```java\nclass Animal {             // parent (superclass)\n  String name;\n  void eat() {\n    System.out.println(name + \" is eating\");\n  }\n}\n\nclass Cat extends Animal { // child (subclass)\n  void meow() {\n    System.out.println(name + \" says meow\");\n  }\n}\n```\nA `Cat` can `eat()` and `meow()`.\n\n## super\n- `super(...)` calls the constructor of the parent\n- `super.method()` calls the parent's version of a method\n\n## Overriding\nA child class can **override** (replace) a parent method. Write `@Override` above it:\n```java\n@Override\nvoid eat() {\n  System.out.println(name + \" eats fish\");\n}\n```",
   "code": "public class Main {\n  public static void main(String[] args) {\n    Teacher t = new Teacher(\"Firdavs\", \"ICT\");\n    t.hello();\n    t.teach();\n  }\n}\n\nclass Person {\n  String name;\n\n  Person(String name) {\n    this.name = name;\n  }\n\n  void hello() {\n    System.out.println(\"Hello, I am \" + name);\n  }\n}\n\nclass Teacher extends Person {\n  String subject;\n\n  Teacher(String name, String subject) {\n    super(name);\n    this.subject = subject;\n  }\n\n  void teach() {\n    System.out.println(name + \" teaches \" + subject);\n  }\n}",
   "ex": [
    [
     "Overriding a method",
     "public class Main {\n  public static void main(String[] args) {\n    Animal a = new Animal();\n    Dog d = new Dog();\n    a.sound();\n    d.sound();\n  }\n}\n\nclass Animal {\n  void sound() {\n    System.out.println(\"Some sound\");\n  }\n}\n\nclass Dog extends Animal {\n  @Override\n  void sound() {\n    System.out.println(\"Woof\");\n  }\n}"
    ]
   ],
   "x": [
    "Make Car a child class of Vehicle.",
    "class Car ___ Vehicle { }",
    [
     "extends"
    ]
   ],
   "xs": [
    [
     "Call the constructor of the parent class.",
     "___(name);",
     [
      "super"
     ]
    ]
   ],
   "q": [
    "What does @Override show?",
    [
     "A method can never be called again",
     "The class has no parent class at all",
     "A method replaces the parent's method"
    ],
    2
   ],
   "out": "Hello, I am Firdavs\nFirdavs teaches ICT"
  },
  {
   "t": "Polymorphism and Interfaces",
   "ch": "Classes and Objects",
   "b": "**Polymorphism** means \"many forms\": one variable of a parent type can hold objects of different child classes, and each object runs **its own** version of a method.\n\n```java\nAnimal[] zoo = { new Dog(), new Cat() };\nfor (Animal a : zoo) {\n  a.sound();   // Woof, then Meow\n}\n```\n\n## Interfaces\nAn **interface** lists methods that a class promises to have. A class **implements** it:\n```java\ninterface Shape {\n  double area();\n}\n\nclass Circle implements Shape {\n  double r;\n  Circle(double r) { this.r = r; }\n  public double area() { return Math.PI * r * r; }\n}\n```\nA class can extend only **one** class, but implement **many** interfaces.\n\n## Abstract classes\nAn `abstract` class cannot be created with `new`. It can have normal methods and `abstract` methods that children must write.",
   "code": "public class Main {\n  public static void main(String[] args) {\n    Shape[] shapes = { new Square(3), new Circle(2), new Square(5) };\n    for (Shape s : shapes) {\n      System.out.println(s.name() + \": \" + Math.round(s.area() * 100) / 100.0);\n    }\n  }\n}\n\ninterface Shape {\n  double area();\n  String name();\n}\n\nclass Square implements Shape {\n  double side;\n  Square(double side) { this.side = side; }\n  public double area() { return side * side; }\n  public String name() { return \"Square\"; }\n}\n\nclass Circle implements Shape {\n  double r;\n  Circle(double r) { this.r = r; }\n  public double area() { return Math.PI * r * r; }\n  public String name() { return \"Circle\"; }\n}",
   "ex": [
    [
     "An abstract class",
     "public class Main {\n  public static void main(String[] args) {\n    Animal[] animals = { new Cow(), new Sheep() };\n    for (Animal a : animals) a.speak();\n  }\n}\n\nabstract class Animal {\n  abstract String sound();\n\n  void speak() {\n    System.out.println(getClass().getSimpleName() + \": \" + sound());\n  }\n}\n\nclass Cow extends Animal {\n  String sound() { return \"Moo\"; }\n}\n\nclass Sheep extends Animal {\n  String sound() { return \"Baa\"; }\n}"
    ]
   ],
   "x": [
    "A class promises to have the methods of an interface.",
    "class Ball ___ Shape { }",
    [
     "implements"
    ]
   ],
   "xs": [
    [
     "Create an interface.",
     "___ Drawable { void draw(); }",
     [
      "interface"
     ]
    ]
   ],
   "q": [
    "How many interfaces can one class implement?",
    [
     "Many",
     "Only one",
     "None"
    ],
    0
   ],
   "out": "Square: 9.0\nCircle: 12.57\nSquare: 25.0"
  },
  {
   "t": "HashMap",
   "ch": "Advanced Java",
   "b": "A **HashMap** stores **key → value** pairs, like a dictionary: a word and its meaning, a name and a phone number.\n\n```java\nimport java.util.HashMap;\n\nHashMap<String, Integer> ages = new HashMap<>();\nages.put(\"Ali\", 13);         // add or change\nages.put(\"Sara\", 12);\nages.get(\"Ali\");             // 13\nages.containsKey(\"Sara\");    // true\nages.remove(\"Sara\");\nages.size();                 // 1\nages.getOrDefault(\"Tom\", 0); // 0 – Tom is not there\n```\nEvery key is **unique**: putting the same key again replaces the old value.\n\n## Looping through a map\n```java\nfor (String name : ages.keySet()) {\n  System.out.println(name + \" = \" + ages.get(name));\n}\n```\n> A HashMap does not keep the order. Use a `TreeMap` for keys in sorted order, or a `LinkedHashMap` to keep the order of adding.",
   "code": "import java.util.TreeMap;\nTreeMap<String, Integer> marks = new TreeMap<>();\nmarks.put(\"Ali\", 8);\nmarks.put(\"Zarina\", 10);\nmarks.put(\"Daler\", 7);\nmarks.put(\"Ali\", 9);\nfor (String name : marks.keySet()) {\n  System.out.println(name + \": \" + marks.get(name));\n}\nSystem.out.println(\"Students: \" + marks.size());",
   "ex": [
    [
     "Counting words",
     "import java.util.TreeMap;\nString text = \"a b a c b a\";\nTreeMap<String, Integer> count = new TreeMap<>();\nfor (String w : text.split(\" \")) {\n  count.put(w, count.getOrDefault(w, 0) + 1);\n}\nSystem.out.println(count);"
    ]
   ],
   "x": [
    "Add a key and a value to a map.",
    "map.___(\"apple\", 3);",
    [
     "put"
    ]
   ],
   "xs": [
    [
     "Read the value of a key.",
     "int n = map.___(\"apple\");",
     [
      "get"
     ]
    ]
   ],
   "q": [
    "What happens when you put a key that is already in the map?",
    [
     "The map gets two equal keys",
     "The old value is replaced",
     "Java shows a compile error"
    ],
    1
   ],
   "out": "Ali: 9\nDaler: 7\nZarina: 10\nStudents: 3"
  },
  {
   "t": "Exceptions",
   "ch": "Advanced Java",
   "b": "An **exception** is an error that happens while the program runs – for example dividing by zero or reading outside an array.\n\n## try and catch\nPut risky code in `try`. If an error happens, the `catch` block runs instead of crashing:\n```java\ntry {\n  int x = 10 / 0;\n} catch (ArithmeticException e) {\n  System.out.println(\"Error: \" + e.getMessage());\n}\n```\n\n## finally\n`finally` always runs – with or without an error.\n\n## Throwing your own exception\n```java\nstatic void setAge(int age) {\n  if (age < 0) {\n    throw new IllegalArgumentException(\"age cannot be negative\");\n  }\n}\n```\n\n| Exception | When |\n|---|---|\n| ArithmeticException | divide by zero |\n| ArrayIndexOutOfBoundsException | wrong array index |\n| NullPointerException | using an object that is null |\n| NumberFormatException | Integer.parseInt(\"abc\") |",
   "code": "int[] marks = {7, 8, 9};\ntry {\n  System.out.println(marks[1]);\n  System.out.println(marks[5]);\n  System.out.println(\"not printed\");\n} catch (ArrayIndexOutOfBoundsException e) {\n  System.out.println(\"Error: \" + e.getMessage());\n} finally {\n  System.out.println(\"Check finished\");\n}",
   "ex": [
    [
     "Throwing an exception",
     "public class Main {\n  static int divide(int a, int b) {\n    if (b == 0) throw new IllegalArgumentException(\"cannot divide by zero\");\n    return a / b;\n  }\n\n  public static void main(String[] args) {\n    try {\n      System.out.println(divide(10, 2));\n      System.out.println(divide(5, 0));\n    } catch (IllegalArgumentException e) {\n      System.out.println(\"Error: \" + e.getMessage());\n    }\n  }\n}"
    ],
    [
     "Turning text into a number",
     "try {\n  int n = Integer.parseInt(\"12a\");\n} catch (NumberFormatException e) {\n  System.out.println(\"Not a number!\");\n}"
    ]
   ],
   "x": [
    "Put the risky code in a ___ block.",
    "___ { int x = 5 / 0; }",
    [
     "try"
    ]
   ],
   "xs": [
    [
     "Create your own error.",
     "___ new IllegalArgumentException(\"bad value\");",
     [
      "throw"
     ]
    ]
   ],
   "q": [
    "When does the finally block run?",
    [
     "Only when there is an error",
     "Only when there is no error",
     "Always, with or without an error"
    ],
    2
   ],
   "out": "8\nError: Index 5 out of bounds for length 3\nCheck finished"
  },
  {
   "t": "Enums",
   "ch": "Advanced Java",
   "b": "An **enum** is a type with a fixed list of named values – for example days of the week, levels or traffic lights.\n\n```java\nenum Level {\n  EASY, MEDIUM, HARD\n}\n\nLevel l = Level.MEDIUM;\n```\n\n## Enums in a switch\n```java\nswitch (l) {\n  case EASY -> System.out.println(\"Relax\");\n  case HARD -> System.out.println(\"Concentrate!\");\n  default -> System.out.println(\"Okay\");\n}\n```\n\n## Useful methods\n- `Level.values()` – an array of all values\n- `l.name()` – the name as text: `\"MEDIUM\"`\n- `l.ordinal()` – the position: `1`\n\nEnums make code safer: a variable of type `Level` can never get a wrong value like `\"hardd\"`.",
   "code": "public class Main {\n  enum Light { RED, YELLOW, GREEN }\n\n  public static void main(String[] args) {\n    for (Light l : Light.values()) {\n      String action = switch (l) {\n        case RED -> \"Stop\";\n        case YELLOW -> \"Wait\";\n        case GREEN -> \"Go\";\n      };\n      System.out.println(l + \": \" + action);\n    }\n  }\n}",
   "ex": [
    [
     "name() and ordinal()",
     "public class Main {\n  enum Day { MON, TUE, WED, THU, FRI }\n\n  public static void main(String[] args) {\n    Day d = Day.WED;\n    System.out.println(d.name() + \" is day number \" + (d.ordinal() + 1));\n  }\n}"
    ]
   ],
   "x": [
    "Create a type with a fixed list of values.",
    "___ Color { RED, GREEN, BLUE }",
    [
     "enum"
    ]
   ],
   "xs": [
    [
     "Get an array of all values of the enum Size.",
     "Size[] all = Size.___();",
     [
      "values"
     ]
    ]
   ],
   "q": [
    "What does Level.EASY.ordinal() return if EASY is the first value?",
    [
     "0",
     "1",
     "\"EASY\""
    ],
    0
   ],
   "out": "RED: Stop\nYELLOW: Wait\nGREEN: Go"
  },
  {
   "t": "Lambdas and Sorting",
   "ch": "Advanced Java",
   "b": "A **lambda** is a short, nameless function: `(parameters) -> result`.\n\n```java\n(a, b) -> a + b\nx -> x * 2\n```\n\n## Sorting a list\n`list.sort` takes a lambda that compares two items. A negative result means \"a comes first\":\n```java\nArrayList<Integer> nums = new ArrayList<>(List.of(5, 2, 9));\nnums.sort((a, b) -> a - b);   // 2, 5, 9\nnums.sort((a, b) -> b - a);   // 9, 5, 2\n```\nFor objects, compare a field:\n```java\nplayers.sort((p, q) -> q.score - p.score);   // highest score first\n```\n\n## forEach and removeIf\n```java\nnums.forEach(n -> System.out.println(n));\nnums.removeIf(n -> n < 3);\n```\n\n## Streams\nStreams process a list step by step:\n```java\nint sum = nums.stream().filter(n -> n > 2).mapToInt(n -> n).sum();\n```",
   "code": "import java.util.*;\nArrayList<String> names = new ArrayList<>(List.of(\"Zarina\", \"Ali\", \"Malika\", \"Bek\"));\nnames.sort((a, b) -> a.compareTo(b));\nSystem.out.println(names);\nnames.sort((a, b) -> a.length() - b.length());\nSystem.out.println(names);\nnames.removeIf(n -> n.length() < 4);\nnames.forEach(n -> System.out.println(\"Hi, \" + n));",
   "ex": [
    [
     "Sorting objects by a field",
     "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    ArrayList<Player> list = new ArrayList<>();\n    list.add(new Player(\"Ali\", 70));\n    list.add(new Player(\"Sara\", 95));\n    list.add(new Player(\"Daler\", 80));\n    list.sort((p, q) -> q.score - p.score);\n    for (Player p : list) System.out.println(p.name + \" \" + p.score);\n  }\n}\n\nclass Player {\n  String name;\n  int score;\n  Player(String name, int score) { this.name = name; this.score = score; }\n}"
    ],
    [
     "A stream",
     "import java.util.*;\nList<Integer> marks = List.of(4, 9, 7, 10, 5);\nlong good = marks.stream().filter(m -> m >= 7).count();\nSystem.out.println(\"Good marks: \" + good);"
    ]
   ],
   "x": [
    "Complete the lambda arrow.",
    "nums.forEach(n ___ System.out.println(n));",
    [
     "->"
    ]
   ],
   "xs": [
    [
     "Sort numbers from big to small.",
     "nums.sort((a, b) -> ___ - a);",
     [
      "b"
     ]
    ]
   ],
   "q": [
    "In list.sort((a, b) -> a - b), which order do you get?",
    [
     "From big to small",
     "From small to big",
     "A random order"
    ],
    1
   ],
   "out": "[Ali, Bek, Malika, Zarina]\n[Ali, Bek, Malika, Zarina]\nHi, Malika\nHi, Zarina"
  }
 ]
});
