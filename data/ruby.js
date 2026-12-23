ECO.course("ruby", {
 "name": "Ruby",
 "icon": "💎",
 "run": "ruby",
 "full": true,
 "desc": [
  "Learn Ruby from the first puts to blocks, hashes, classes and modules – and build a real homework tracker.",
  "Изучите Ruby: от первого puts до блоков, хешей, классов и модулей – и создайте настоящий трекер домашних заданий.",
  "Ruby-ро аз аввалин puts то блокҳо, хешҳо, синфҳо ва модулҳо омӯзед ва трекери воқеии вазифаҳои хонагӣ созед."
 ],
 "lessons": [
  {
   "t": "Ruby Introduction",
   "ch": "Ruby Basics",
   "b": "**Ruby** is a friendly language made to be easy to read and fun to write. Its creator, Yukihiro \"Matz\" Matsumoto, wanted programmers to be happy. Ruby is famous for **Ruby on Rails**, which runs sites like GitHub, Shopify and Airbnb.\n\n## Why learn Ruby?\n- Very short and clear code – it reads almost like English\n- Everything is an **object**, even numbers\n- Great for websites, scripts and automation\n\n## Your first program\n```ruby\nputs \"Hello, World!\"\n```\nThat is all – no class, no main, no semicolons.\n\n## How Ruby runs\nRuby is an **interpreted** language: the Ruby program reads your code line by line and runs it. In ECOCODE your code runs on a real Ruby on the internet.",
   "code": "puts \"Hello, World!\"\nputs \"Salom, Ruby!\"\nputs 7 * 6",
   "ex": [
    [
     "Everything is an object",
     "puts 5.even?\nputs \"ruby\".upcase\nputs 3.times.to_a.inspect"
    ]
   ],
   "x": [
    "Which method prints a line?",
    "___ \"Hello\"",
    [
     "puts"
    ]
   ],
   "xs": [
    [
     "Which famous web framework is written in Ruby?",
     "# Ruby on ___",
     [
      "Rails"
     ]
    ]
   ],
   "q": [
    "In Ruby, what is the number 5?",
    [
     "A keyword that cannot be changed",
     "An object with its own methods",
     "A string written without quotes"
    ],
    1
   ],
   "out": "Hello, World!\nSalom, Ruby!\n42"
  },
  {
   "t": "Syntax and Output",
   "ch": "Ruby Basics",
   "b": "## Three ways to print\n| Method | Does |\n|---|---|\n| puts | prints and adds a new line |\n| print | prints without a new line |\n| p | prints the value as Ruby sees it (good for testing) |\n\n```ruby\nprint \"A\"\nprint \"B\\n\"\nputs \"C\"\np \"C\"        # \"C\" – with quotes\n```\n\n## Rules\n- No semicolons needed – one statement per line\n- Brackets are often optional: `puts(\"Hi\")` and `puts \"Hi\"` are the same\n- Ruby is case-sensitive\n- Names use **snake_case**: `first_name`, `total_price`\n\n## Blocks of code\nRuby uses the word `end` to close blocks (instead of `{ }`):\n```ruby\nif 5 > 3\n  puts \"Yes\"\nend\n```",
   "code": "print \"Hello, \"\nprint \"Ruby!\\n\"\nputs \"Sum: #{10 + 5}\"\np \"text\"\np 3.5\np [1, 2, 3]",
   "ex": [
    [
     "puts with many values",
     "puts \"one\", \"two\", \"three\""
    ]
   ],
   "x": [
    "Print without a new line.",
    "___ \"Same line\"",
    [
     "print"
    ]
   ],
   "xs": [
    [
     "Close an if block in Ruby.",
     "if x > 0\n  puts x\n___",
     [
      "end"
     ]
    ]
   ],
   "q": [
    "Which naming style does Ruby use for variables?",
    [
     "camelCase",
     "UPPERCASE",
     "snake_case"
    ],
    2
   ],
   "out": "Hello, Ruby!\nSum: 15\n\"text\"\n3.5\n[1, 2, 3]"
  },
  {
   "t": "Comments",
   "ch": "Ruby Basics",
   "b": "Comments are notes for people. Ruby skips them.\n\n## Single-line comments\nStart with `#`:\n```ruby\n# This shows a greeting\nputs \"Hi\"   # comment at the end of a line\n```\n\n## Multi-line comments\nPut text between `=begin` and `=end` (each at the start of a line):\n```ruby\n=begin\nThis is a long\ncomment\n=end\n```\nMost Ruby programmers simply use several `#` lines.\n\n> Ruby code is often so readable that it needs few comments. Write comments that explain **why**, not what.",
   "code": "# Show the school name\nputs \"Lyceum Adolat\"\n# puts \"This line is switched off\"\n=begin\nMany lines\nof notes\n=end\nputs \"Done\" # end of program",
   "ex": [
    [
     "Explaining why",
     "price = 100\n# 10% off because it is a school holiday\nputs price * 0.9"
    ]
   ],
   "x": [
    "Start a single-line comment.",
    "___ note",
    [
     "#"
    ]
   ],
   "xs": [
    [
     "Start a multi-line comment.",
     "___\nlong note\n=end",
     [
      "=begin"
     ]
    ]
   ],
   "q": [
    "Which symbol starts a comment in Ruby?",
    [
     "#",
     "//",
     "--"
    ],
    0
   ],
   "out": "Lyceum Adolat\nDone"
  },
  {
   "t": "Variables",
   "ch": "Ruby Basics",
   "b": "A variable is a name for a value. Ruby needs no type and no special symbol:\n```ruby\nname = \"Ali\"\nage = 13\nheight = 1.55\nstudent = true\n```\n\n## String interpolation\nPut a value inside a string with `#{ }` (double quotes only):\n```ruby\nputs \"#{name} is #{age} years old\"\nputs \"Next year: #{age + 1}\"\n```\n\n## Changing values\n```ruby\nscore = 10\nscore += 5     # 15\nscore -= 2     # 13\n```\n> Ruby has no `++`. Write `x += 1`.\n\n## Constants\nNames that start with a **capital letter** are constants:\n```ruby\nSCHOOL = \"Adolat\"\n```\nRuby warns you if you change a constant.",
   "code": "name = \"Malika\"\nage = 14\ncity = \"Dushanbe\"\nputs \"#{name} is #{age} and lives in #{city}\"\nage += 1\nputs \"Next year #{name} will be #{age}\"\nSCHOOL = \"Adolat\"\nputs \"School: #{SCHOOL}\"",
   "ex": [
    [
     "Single quotes do not interpolate",
     "food = \"plov\"\nputs \"I like #{food}\"\nputs 'I like #{food}'"
    ]
   ],
   "x": [
    "Put the value of name inside a string.",
    "puts \"Hi, ___name}\"",
    [
     "#{"
    ]
   ],
   "xs": [
    [
     "Add 1 to count (Ruby has no ++).",
     "count ___ 1",
     [
      "+="
     ]
    ]
   ],
   "q": [
    "What makes a Ruby name a constant?",
    [
     "It starts with a dollar sign",
     "It starts with a capital letter",
     "It ends with an exclamation mark"
    ],
    1
   ],
   "out": "Malika is 14 and lives in Dushanbe\nNext year Malika will be 15\nSchool: Adolat"
  },
  {
   "t": "Data Types",
   "ch": "Ruby Basics",
   "b": "| Type | Example |\n|---|---|\n| Integer | 42 |\n| Float | 3.14 |\n| String | \"Hello\" |\n| Symbol | :name |\n| true / false | true |\n| nil | nil (nothing) |\n| Array | [1, 2, 3] |\n| Hash | { name: \"Ali\" } |\n| Range | 1..10 |\n\n## Checking types\n```ruby\n42.class        # Integer\n\"hi\".class      # String\nnil.nil?        # true\n```\n\n## Converting\n| Method | Example | Result |\n|---|---|---|\n| to_i | \"42\".to_i | 42 |\n| to_f | \"2.5\".to_f | 2.5 |\n| to_s | 42.to_s | \"42\" |\n| to_a | (1..3).to_a | [1, 2, 3] |\n| to_sym | \"name\".to_sym | :name |\n\nRuby does not change types automatically: `\"5\" + 3` is an error. Convert first: `\"5\".to_i + 3`.",
   "code": "p 42.class\np 3.14.class\np \"hi\".class\np :name.class\np nil.class\np (1..5).class\nputs \"5\".to_i + 3\nputs 5.to_s + \"3\"",
   "ex": [
    [
     "nil means nothing",
     "x = nil\np x.nil?\np x.to_s\np x.to_a"
    ]
   ],
   "x": [
    "Turn text into a whole number.",
    "n = \"12\".___",
    [
     "to_i"
    ]
   ],
   "xs": [
    [
     "Find out the type of a value.",
     "p 3.___",
     [
      "class"
     ]
    ]
   ],
   "q": [
    "What happens with \"5\" + 3 in Ruby?",
    [
     "The number 8",
     "The text \"53\"",
     "A TypeError"
    ],
    2
   ],
   "out": "Integer\nFloat\nString\nSymbol\nNilClass\nRange\n8\n53"
  },
  {
   "t": "Strings",
   "ch": "Strings and Numbers",
   "b": "## Making strings\n```ruby\na = \"double quotes – #{1 + 1} and \\n work\"\nb = 'single quotes – shown as written'\n```\n\n## Joining\n```ruby\nfirst = \"Ali\"\nfull = first + \" \" + \"Karimov\"\nfull << \"!\"        # adds to the end\n\"ha\" * 3           # \"hahaha\"\n```\n\n## Length and characters\n```ruby\nword = \"Ruby\"\nword.length    # 4\nword[0]        # \"R\"\nword[-1]       # \"y\"  (counted from the end)\nword[1, 2]     # \"ub\" (start 1, two characters)\nword[0..1]     # \"Ru\" (a range)\n```\n\n## Multi-line text\n```ruby\ntext = <<~TXT\n  Dear Ali,\n  welcome!\nTXT\n```",
   "code": "first = \"Firdavs\"\nschool = \"Adolat\"\ntext = first + \" studies at \" + school\ntext << \".\"\nputs text\nputs \"Length: #{text.length}\"\nputs \"First letter: #{text[0]}\"\nputs \"Last letter: #{text[-1]}\"\nputs \"First word: #{text[0, 7]}\"\nputs \"=\" * 20",
   "ex": [
    [
     "A heredoc",
     "name = \"Sitora\"\nputs <<~TXT\n  Hello, #{name}!\n  Your lesson starts at 9:00.\nTXT"
    ]
   ],
   "x": [
    "Get the number of characters.",
    "n = word.___",
    [
     "length",
     "size"
    ]
   ],
   "xs": [
    [
     "Get the last character.",
     "c = word[___]",
     [
      "-1"
     ]
    ]
   ],
   "q": [
    "What does \"ab\" * 3 return?",
    [
     "\"ababab\"",
     "\"ab3\"",
     "An error"
    ],
    0
   ],
   "out": "Firdavs studies at Adolat.\nLength: 26\nFirst letter: F\nLast letter: .\nFirst word: Firdavs\n===================="
  },
  {
   "t": "String Methods",
   "ch": "Strings and Numbers",
   "b": "| Method | Example | Result |\n|---|---|---|\n| upcase / downcase | \"Ruby\".upcase | \"RUBY\" |\n| capitalize | \"ali\".capitalize | \"Ali\" |\n| reverse | \"abc\".reverse | \"cba\" |\n| strip | \"  hi  \".strip | \"hi\" |\n| include? | \"hello\".include?(\"ell\") | true |\n| start_with? | \"hello\".start_with?(\"he\") | true |\n| sub / gsub | \"cat\".gsub(\"c\", \"b\") | \"bat\" |\n| split | \"a,b\".split(\",\") | [\"a\", \"b\"] |\n| center | \"hi\".center(6, \"*\") | \"**hi**\" |\n| count | \"banana\".count(\"a\") | 3 |\n\n## Methods ending in ? and !\n- Methods ending in **?** answer yes or no: `empty?`, `include?`\n- Methods ending in **!** change the object itself:\n```ruby\nname = \"ali\"\nname.capitalize    # returns \"Ali\", name stays \"ali\"\nname.capitalize!   # now name is \"Ali\"\n```\n\n## Formatting numbers\n```ruby\nformat(\"%.2f\", 3.14159)       # \"3.14\"\nformat(\"%s has %d\", \"Ali\", 9) # \"Ali has 9\"\n```",
   "code": "city = \"  dushanbe  \"\nclean = city.strip\nputs clean.capitalize\nputs clean.upcase\nputs clean.reverse\nputs clean.include?(\"shan\")\nputs clean.gsub(\"a\", \"A\")\nputs clean.center(16, \"*\")\nputs clean.count(\"a\")",
   "ex": [
    [
     "? and ! methods",
     "word = \"hello\"\np word.empty?\np word.start_with?(\"he\")\nword.upcase!\np word"
    ],
    [
     "format",
     "price = 1250.5\nputs format(\"Price: %.2f\", price)\nputs format(\"%s is %d years old\", \"Nilufar\", 13)"
    ]
   ],
   "x": [
    "Make all letters capital.",
    "puts name.___",
    [
     "upcase"
    ]
   ],
   "xs": [
    [
     "Replace every \"a\" with \"o\".",
     "puts text.___(\"a\", \"o\")",
     [
      "gsub"
     ]
    ]
   ],
   "q": [
    "What do methods that end with ! usually do?",
    [
     "Print a warning message",
     "Change the object itself",
     "Return true or false"
    ],
    1
   ],
   "out": "Dushanbe\nDUSHANBE\nebnahsud\ntrue\ndushAnbe\n****dushanbe****\n1"
  },
  {
   "t": "Numbers and Math",
   "ch": "Strings and Numbers",
   "b": "## Operators\n| Operator | Example | Result |\n|---|---|---|\n| + - * | 7 * 2 | 14 |\n| / | 7 / 2 | 3 (both Integer) |\n| / | 7.0 / 2 | 3.5 |\n| % | 7 % 2 | 1 |\n| ** | 2 ** 10 | 1024 |\n\nLike Java, dividing two Integers gives an Integer. Use a Float or `fdiv`: `7.fdiv(2)` → `3.5`.\n\n## Number methods\n```ruby\n-7.abs          # 7\n3.7.round       # 4\n3.14159.round(2)  # 3.14\n3.7.floor       # 3\n10.even?        # true\n[4, 9, 2].max   # 9\nrand(1..6)      # a dice\n```\n\n## Math module\n```ruby\nMath.sqrt(81)   # 9.0\nMath::PI        # 3.14159…\n```\n\n## Big numbers\nRuby Integers can be as big as you want: `2 ** 100` works! You can also write `1_000_000` for one million.",
   "code": "a = 17\nb = 5\nputs a + b\nputs a / b\nputs a % b\nputs a.fdiv(b)\nputs a ** 2\nputs (10.0 / 3).round(2)\nputs Math.sqrt(81)\nputs 2 ** 100",
   "ex": [
    [
     "Area of a circle",
     "r = 3\narea = Math::PI * r ** 2\nputs \"Area: #{area.round(2)}\""
    ],
    [
     "Roll a dice",
     "dice = rand(1..6)\nputs \"You rolled #{dice}\""
    ]
   ],
   "x": [
    "Round 3.14159 to 2 decimals.",
    "puts 3.14159.___(2)",
    [
     "round"
    ]
   ],
   "xs": [
    [
     "Is 10 an even number?",
     "p 10.___",
     [
      "even?"
     ]
    ]
   ],
   "q": [
    "What is 9 / 2 in Ruby?",
    [
     "4.5",
     "5",
     "4"
    ],
    2
   ],
   "out": "22\n3\n2\n3.4\n289\n3.33\n9.0\n1267650600228229401496703205376"
  },
  {
   "t": "Symbols and Ranges",
   "ch": "Strings and Numbers",
   "b": "## Symbols\nA **symbol** looks like `:name`. It is a fixed name – like a label. Symbols are faster than strings and are used as **keys** in hashes:\n```ruby\nstatus = :open\nstudent = { name: \"Ali\", grade: 7 }   # keys :name and :grade\n```\nTwo symbols with the same name are always the same object.\n\n## Ranges\nA **range** is a sequence from a start to an end:\n```ruby\n1..5      # 1, 2, 3, 4, 5  (end included)\n1...5     # 1, 2, 3, 4     (end not included)\n\"a\"..\"e\"  # \"a\", \"b\", \"c\", \"d\", \"e\"\n```\nUseful methods:\n```ruby\n(1..10).to_a        # an array\n(1..10).sum         # 55\n(1..10).include?(5) # true\n(1..10).step(2).to_a  # [1, 3, 5, 7, 9]\n```",
   "code": "p (1..5).to_a\np (1...5).to_a\np (\"a\"..\"e\").to_a\nputs (1..100).sum\nputs (1..10).include?(11)\np (0..20).step(5).to_a\nstatus = :open\np status\np status == :open",
   "ex": [
    [
     "Symbols and strings",
     "p :ruby.to_s\np \"ruby\".to_sym\np :a.object_id == :a.object_id"
    ]
   ],
   "x": [
    "A range from 1 to 10, with 10 included.",
    "r = 1___10",
    [
     ".."
    ]
   ],
   "xs": [
    [
     "Write the symbol for name.",
     "key = ___name",
     [
      ":"
     ]
    ]
   ],
   "q": [
    "Which numbers are in 1...4?",
    [
     "1, 2, 3",
     "1, 2, 3, 4",
     "2, 3, 4"
    ],
    0
   ],
   "out": "[1, 2, 3, 4, 5]\n[1, 2, 3, 4]\n[\"a\", \"b\", \"c\", \"d\", \"e\"]\n5050\nfalse\n[0, 5, 10, 15, 20]\n:open\ntrue"
  },
  {
   "t": "If, Elsif and Unless",
   "ch": "Conditions and Loops",
   "b": "```ruby\nmark = 8\nif mark >= 9\n  puts \"Excellent\"\nelsif mark >= 6\n  puts \"Good\"\nelse\n  puts \"Try again\"\nend\n```\nNo brackets and no braces are needed – the block ends with `end`. Note: `elsif` (not `else if`).\n\n## unless\n`unless` means \"if not\":\n```ruby\nunless raining\n  puts \"Let's play football\"\nend\n```\n\n## One-line forms\n```ruby\nputs \"Adult\" if age >= 18\nputs \"Free entry\" unless age > 6\n```\n\n## Logical operators\n`&&` (and), `||` (or), `!` (not). Ruby also has `and`, `or`, `not`.\n\n## Ternary\n```ruby\ntype = n.even? ? \"even\" : \"odd\"\n```",
   "code": "temperature = 24\nif temperature > 30\n  puts \"Very hot\"\nelsif temperature > 20\n  puts \"Warm\"\nelse\n  puts \"Cold\"\nend\nage = 15\nputs \"You can vote\" if age >= 18\nputs \"Not adult yet\" unless age >= 18",
   "ex": [
    [
     "AND, OR and ternary",
     "age = 13\nticket = true\nputs \"Welcome!\" if age >= 12 && ticket\nn = 7\nputs n.even? ? \"even\" : \"odd\""
    ]
   ],
   "x": [
    "Ruby's word for \"else if\".",
    "___ x > 5",
    [
     "elsif"
    ]
   ],
   "xs": [
    [
     "Run the code only when the condition is false.",
     "___ raining",
     [
      "unless"
     ]
    ]
   ],
   "q": [
    "Which line is correct Ruby?",
    [
     "puts \"Hi\" when ready",
     "puts \"Hi\" if ready",
     "if ready: puts \"Hi\""
    ],
    1
   ],
   "out": "Warm\nNot adult yet"
  },
  {
   "t": "Case and When",
   "ch": "Conditions and Loops",
   "b": "`case` chooses one branch from many:\n```ruby\ncase day\nwhen 1\n  puts \"Monday\"\nwhen 2\n  puts \"Tuesday\"\nwhen 6, 7\n  puts \"Weekend\"\nelse\n  puts \"Another day\"\nend\n```\nNo `break` is needed – Ruby runs only one `when`.\n\n## Ranges and classes in when\n```ruby\ncase mark\nwhen 9..10 then \"Excellent\"\nwhen 6..8  then \"Good\"\nelse \"Try again\"\nend\n```\n\n## case returns a value\n```ruby\nseason = case month\n         when 12, 1, 2 then \"Winter\"\n         when 3..5 then \"Spring\"\n         else \"Summer or Autumn\"\n         end\n```",
   "code": "grade = \"B\"\ncase grade\nwhen \"A\"\n  puts \"Excellent!\"\nwhen \"B\"\n  puts \"Well done\"\nelse\n  puts \"Keep trying\"\nend\nmark = 7\nresult = case mark\n         when 9..10 then \"Excellent\"\n         when 6..8 then \"Good\"\n         else \"Try again\"\n         end\nputs result",
   "ex": [
    [
     "Checking the type of a value",
     "[42, \"hi\", 3.5, nil].each do |x|\n  kind = case x\n         when Integer then \"whole number\"\n         when Float then \"decimal\"\n         when String then \"text\"\n         else \"nothing\"\n         end\n  puts \"#{x.inspect} is #{kind}\"\nend"
    ]
   ],
   "x": [
    "Write a branch of a case.",
    "___ 1 then \"one\"",
    [
     "when"
    ]
   ],
   "xs": [
    [
     "Match marks from 9 to 10.",
     "when 9___10 then \"top\"",
     [
      ".."
     ]
    ]
   ],
   "q": [
    "Does Ruby's case need break?",
    [
     "Yes, after every when",
     "Only after the else branch",
     "No, only one when runs"
    ],
    2
   ],
   "out": "Well done\nGood"
  },
  {
   "t": "Loops",
   "ch": "Conditions and Loops",
   "b": "## while and until\n```ruby\ni = 1\nwhile i <= 5\n  puts i\n  i += 1\nend\n```\n`until` repeats **until** the condition becomes true:\n```ruby\nn = 5\nuntil n == 0\n  puts n\n  n -= 1\nend\n```\n\n## loop with break\n```ruby\nloop do\n  n += 1\n  break if n > 10\nend\n```\n\n## next\n`next` skips to the next round (like `continue` in other languages):\n```ruby\nnext if i.odd?\n```",
   "code": "count = 5\nwhile count > 0\n  puts \"Countdown: #{count}\"\n  count -= 1\nend\nputs \"Go!\"\nn = 0\nuntil n >= 3\n  n += 1\n  puts \"Round #{n}\"\nend",
   "ex": [
    [
     "loop, next and break",
     "n = 0\nloop do\n  n += 1\n  next if n.even?\n  break if n > 9\n  print n, \" \"\nend\nputs"
    ]
   ],
   "x": [
    "Repeat until the condition is true.",
    "___ n == 0",
    [
     "until"
    ]
   ],
   "xs": [
    [
     "Skip to the next round.",
     "___ if i == 3",
     [
      "next"
     ]
    ]
   ],
   "q": [
    "Which keyword is like \"continue\" in Java?",
    [
     "next",
     "skip",
     "redo"
    ],
    0
   ],
   "out": "Countdown: 5\nCountdown: 4\nCountdown: 3\nCountdown: 2\nCountdown: 1\nGo!\nRound 1\nRound 2\nRound 3"
  },
  {
   "t": "Iterators",
   "ch": "Conditions and Loops",
   "b": "Ruby programmers rarely write `for` loops. They use **iterators** – methods that repeat a **block**.\n\n## times, upto, step\n```ruby\n3.times { puts \"Hi\" }\n1.upto(5) { |i| print i }      # 12345\n10.downto(7) { |i| print i }   # 10987\n0.step(20, 5) { |i| print i, \" \" }\n```\n\n## each\n```ruby\n(1..3).each do |i|\n  puts \"Line #{i}\"\nend\n```\n- `{ |i| ... }` – a short block on one line\n- `do |i| ... end` – a block on many lines\n- `|i|` is the **block parameter**: the current value\n\n## each_with_index\n```ruby\n[\"a\", \"b\"].each_with_index do |item, index|\n  puts \"#{index}: #{item}\"\nend\n```",
   "code": "3.times { puts \"Ruby!\" }\n1.upto(10) do |i|\n  puts \"7 x #{i} = #{7 * i}\"\nend",
   "ex": [
    [
     "A star triangle",
     "1.upto(4) { |row| puts \"*\" * row }"
    ],
    [
     "each_with_index",
     "subjects = [\"Maths\", \"ICT\", \"English\"]\nsubjects.each_with_index do |s, i|\n  puts \"#{i + 1}. #{s}\"\nend"
    ]
   ],
   "x": [
    "Repeat a block 5 times.",
    "5.___ { puts \"Hi\" }",
    [
     "times"
    ]
   ],
   "xs": [
    [
     "Write the block parameter for the current number.",
     "(1..3).each do ___",
     [
      "|i|",
      "|n|",
      "|x|"
     ]
    ]
   ],
   "q": [
    "What does 1.upto(3) { |i| print i } print?",
    [
     "321",
     "123",
     "012"
    ],
    1
   ],
   "out": "Ruby!\nRuby!\nRuby!\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
  },
  {
   "t": "Arrays",
   "ch": "Arrays and Hashes",
   "b": "An **array** is an ordered list:\n```ruby\ncolors = [\"red\", \"green\", \"blue\"]\ncolors[0]        # \"red\"\ncolors[-1]       # \"blue\"\ncolors << \"white\"   # add to the end\ncolors.push(\"pink\") # also adds\ncolors.pop          # removes the last item\ncolors.length       # number of items\n```\n\n## Useful methods\n| Method | Example | Result |\n|---|---|---|\n| first / last | [5, 8, 2].first | 5 |\n| include? | [5, 8].include?(8) | true |\n| sort | [5, 8, 2].sort | [2, 5, 8] |\n| reverse | [1, 2].reverse | [2, 1] |\n| sum / max / min | [5, 8, 2].sum | 15 |\n| join | [\"a\", \"b\"].join(\"-\") | \"a-b\" |\n| uniq | [1, 1, 2].uniq | [1, 2] |\n| delete | list.delete(\"x\") | removes \"x\" |\n\n## Words array shortcut\n```ruby\ndays = %w[Mon Tue Wed]   # [\"Mon\", \"Tue\", \"Wed\"]\n```",
   "code": "subjects = [\"Maths\", \"ICT\", \"English\"]\nsubjects << \"Physics\"\nsubjects[0] = \"Algebra\"\nputs subjects.length\nputs subjects.first\nputs subjects.last\nputs subjects.join(\", \")\np subjects.sort\np subjects.include?(\"ICT\")",
   "ex": [
    [
     "Numbers in an array",
     "marks = [7, 10, 6, 9, 8]\nputs \"Sum: #{marks.sum}\"\nputs \"Max: #{marks.max}\"\nputs \"Average: #{marks.sum.fdiv(marks.length)}\"\np marks.sort.reverse"
    ]
   ],
   "x": [
    "Add an item to the end of an array.",
    "list ___ \"new\"",
    [
     "<<",
     ".push"
    ]
   ],
   "xs": [
    [
     "Join all items with a comma.",
     "puts names.___(\", \")",
     [
      "join"
     ]
    ]
   ],
   "q": [
    "What does [3, 1, 2].sort.first return?",
    [
     "3",
     "2",
     "1"
    ],
    2
   ],
   "out": "4\nAlgebra\nPhysics\nAlgebra, ICT, English, Physics\n[\"Algebra\", \"English\", \"ICT\", \"Physics\"]\ntrue"
  },
  {
   "t": "Map, Select and Sort",
   "ch": "Arrays and Hashes",
   "b": "These iterators make Ruby very powerful:\n\n| Method | Does | Example |\n|---|---|---|\n| map | changes every item | [1, 2].map { \\|x\\| x * 10 } → [10, 20] |\n| select | keeps items that pass | [1, 2, 3].select(&:odd?) → [1, 3] |\n| reject | removes items that pass | [1, 2, 3].reject(&:odd?) → [2] |\n| find | the first item that passes | [4, 9, 12].find { \\|x\\| x > 5 } → 9 |\n| count | how many pass | [4, 9, 12].count(&:even?) → 2 |\n| sort_by | sorts by a rule | words.sort_by(&:length) |\n| sum | adds | [1, 2].sum → 3 |\n\n`&:odd?` is a shortcut for `{ |x| x.odd? }`.\n\n## Chaining\nMethods can be joined one after another:\n```ruby\nmarks.select { |m| m >= 7 }.map { |m| m * 10 }.sum\n```",
   "code": "prices = [120, 45, 300, 80]\np prices.map { |p| p * 2 }\np prices.select { |p| p < 100 }\np prices.reject { |p| p < 100 }\np prices.find { |p| p > 100 }\np prices.count { |p| p > 50 }\np prices.sort_by { |p| -p }",
   "ex": [
    [
     "Sorting words by length",
     "words = %w[banana kiwi apple fig]\np words.sort_by(&:length)\np words.map(&:upcase)\np words.max_by(&:length)"
    ]
   ],
   "x": [
    "Change every item of an array.",
    "doubled = nums.___ { |n| n * 2 }",
    [
     "map"
    ]
   ],
   "xs": [
    [
     "Keep only the items that pass a test.",
     "big = nums.___ { |n| n > 10 }",
     [
      "select",
      "filter"
     ]
    ]
   ],
   "q": [
    "What does [1, 2, 3, 4].select(&:even?) return?",
    [
     "[2, 4]",
     "[1, 3]",
     "2"
    ],
    0
   ],
   "out": "[240, 90, 600, 160]\n[45, 80]\n[120, 300]\n120\n3\n[300, 120, 80, 45]"
  },
  {
   "t": "Hashes",
   "ch": "Arrays and Hashes",
   "b": "A **hash** stores **key → value** pairs:\n```ruby\nstudent = { name: \"Ali\", age: 13, city: \"Dushanbe\" }\nstudent[:name]          # \"Ali\"\nstudent[:age] = 14      # change\nstudent[:grade] = \"7A\"  # add\nstudent.delete(:city)   # remove\nstudent.key?(:age)      # true\nstudent.length          # 3\n```\nKeys are usually **symbols** (`name:`). With string keys you write the arrow:\n```ruby\nmarks = { \"Ali\" => 8, \"Sara\" => 10 }\n```\n\n## Default values\n```ruby\ncount = Hash.new(0)   # a missing key gives 0\ncount[\"apple\"] += 1\n```\n\n## keys, values\n```ruby\nmarks.keys     # [\"Ali\", \"Sara\"]\nmarks.values   # [8, 10]\n```",
   "code": "marks = { \"Ali\" => 8, \"Zarina\" => 10, \"Daler\" => 7 }\nmarks[\"Sitora\"] = 9\nmarks[\"Ali\"] = 9\nputs marks[\"Zarina\"]\np marks.keys\np marks.values\nputs \"Students: #{marks.length}\"\nputs marks.key?(\"Daler\")\np marks",
   "ex": [
    [
     "Counting words with a default value",
     "text = \"a b a c b a\"\ncount = Hash.new(0)\ntext.split.each { |w| count[w] += 1 }\np count"
    ]
   ],
   "x": [
    "Read the value of the key :name.",
    "puts student[___]",
    [
     ":name"
    ]
   ],
   "xs": [
    [
     "Make a hash where missing keys give 0.",
     "h = Hash.new(___)",
     [
      "0"
     ]
    ]
   ],
   "q": [
    "In { name: \"Ali\" }, what is the key?",
    [
     "The string \"Ali\"",
     "The symbol :name",
     "The number 0"
    ],
    1
   ],
   "out": "10\n[\"Ali\", \"Zarina\", \"Daler\", \"Sitora\"]\n[9, 10, 7, 9]\nStudents: 4\ntrue\n{\"Ali\" => 9, \"Zarina\" => 10, \"Daler\" => 7, \"Sitora\" => 9}"
  },
  {
   "t": "Working with Hashes",
   "ch": "Arrays and Hashes",
   "b": "## Looping\n```ruby\nmarks.each do |name, mark|\n  puts \"#{name}: #{mark}\"\nend\n```\n\n## Iterators on hashes\n| Method | Example |\n|---|---|\n| select | marks.select { \\|n, m\\| m >= 9 } |\n| sort_by | marks.sort_by { \\|n, m\\| -m } |\n| max_by | marks.max_by { \\|n, m\\| m } |\n| sum | marks.sum { \\|n, m\\| m } |\n| map | marks.map { \\|n, m\\| \"#{n}=#{m}\" } |\n| to_h | turns pairs back into a hash |\n\n`sort_by` on a hash returns an **array of pairs**: `[[\"Sara\", 10], [\"Ali\", 8]]`.\n\n## Arrays of hashes\nData about many things is often an array of hashes:\n```ruby\nstudents = [\n  { name: \"Ali\", mark: 8 },\n  { name: \"Sara\", mark: 10 }\n]\nstudents.each { |s| puts s[:name] }\n```",
   "code": "points = { \"Ali\" => 30, \"Malika\" => 50, \"Daler\" => 40 }\npoints.sort_by { |name, p| -p }.each_with_index do |(name, p), i|\n  puts \"#{i + 1}. #{name} - #{p}\"\nend\nbest = points.max_by { |name, p| p }\nputs \"Winner: #{best[0]}\"\nputs \"Total: #{points.sum { |name, p| p }}\"\np points.select { |name, p| p >= 40 }",
   "ex": [
    [
     "An array of hashes",
     "students = [\n  { name: \"Ali\", class: \"7A\", mark: 8 },\n  { name: \"Sara\", class: \"7B\", mark: 10 },\n  { name: \"Umed\", class: \"7A\", mark: 6 }\n]\nstudents.each { |s| puts \"#{s[:name].ljust(6)} #{s[:class]} #{s[:mark]}\" }\np students.group_by { |s| s[:class] }.transform_values(&:count)"
    ]
   ],
   "x": [
    "Complete the loop over keys and values.",
    "marks.each do |name, ___|",
    [
     "mark",
     "value",
     "m",
     "v"
    ]
   ],
   "xs": [
    [
     "Find the pair with the biggest value.",
     "best = marks.___ { |n, m| m }",
     [
      "max_by"
     ]
    ]
   ],
   "q": [
    "What does sort_by return when used on a hash?",
    [
     "A new hash sorted by its keys",
     "Only the keys, sorted by value",
     "An array of [key, value] pairs"
    ],
    2
   ],
   "out": "1. Malika - 50\n2. Daler - 40\n3. Ali - 30\nWinner: Malika\nTotal: 120\n{\"Malika\" => 50, \"Daler\" => 40}"
  },
  {
   "t": "Methods",
   "ch": "Methods and Blocks",
   "b": "A **method** is a named piece of code. Create it with `def … end`:\n```ruby\ndef say_hello\n  puts \"Hello!\"\nend\n\nsay_hello\nsay_hello\n```\n\n## Parameters and return\n```ruby\ndef square(n)\n  n * n\nend\nputs square(6)   # 36\n```\nRuby returns the value of the **last line** automatically. You can still write `return` to leave early.\n\n## Question methods\nNames may end with `?` when the method answers yes or no:\n```ruby\ndef adult?(age)\n  age >= 18\nend\n```",
   "code": "def line\n  puts \"-\" * 20\nend\n\ndef greet(name)\n  \"Welcome, #{name}!\"\nend\n\nline\nputs greet(\"Malika\")\nputs greet(\"Daler\")\nline",
   "ex": [
    [
     "A question method",
     "def even?(n)\n  n % 2 == 0\nend\n\n(1..6).each { |i| puts \"#{i} #{even?(i) ? 'even' : 'odd'}\" }"
    ]
   ],
   "x": [
    "Start a method definition.",
    "___ hello\n  puts \"Hi\"\nend",
    [
     "def"
    ]
   ],
   "xs": [
    [
     "Which value does this method return? (the last line is returned)",
     "def five\n  ___\nend",
     [
      "5"
     ]
    ]
   ],
   "q": [
    "What does a Ruby method return when there is no return?",
    [
     "The value of its last line",
     "Always nil, like an empty method",
     "Always true if there is no error"
    ],
    0
   ],
   "out": "--------------------\nWelcome, Malika!\nWelcome, Daler!\n--------------------"
  },
  {
   "t": "Parameters",
   "ch": "Methods and Blocks",
   "b": "## Default values\n```ruby\ndef greet(name = \"Guest\")\n  \"Hello, #{name}\"\nend\ngreet          # Hello, Guest\n```\n\n## Keyword arguments\nName the arguments when you call the method – very clear to read:\n```ruby\ndef order(item:, count: 1)\n  \"#{count} x #{item}\"\nend\norder(item: \"Tea\", count: 2)\norder(item: \"Bread\")\n```\nA keyword without a default (like `item:`) is **required**.\n\n## Any number of arguments\n```ruby\ndef total(*prices)\n  prices.sum\nend\ntotal(4, 5, 6)   # 15\n```\n\n## Returning many values\n```ruby\ndef min_max(list)\n  [list.min, list.max]\nend\nlow, high = min_max([4, 9, 2])\n```",
   "code": "def average(marks)\n  marks.sum.fdiv(marks.length)\nend\n\ndef result(avg, pass: 6)\n  avg >= pass ? \"Passed\" : \"Failed\"\nend\n\navg = average([7, 8, 9, 6])\nputs \"Average: #{avg}\"\nputs result(avg)\nputs result(avg, pass: 9)",
   "ex": [
    [
     "Many arguments and many results",
     "def total(*prices)\n  prices.sum\nend\n\ndef min_max(list)\n  [list.min, list.max]\nend\n\nputs total(12, 30, 8)\nlow, high = min_max([4, 9, 2])\nputs \"Low #{low}, high #{high}\""
    ]
   ],
   "x": [
    "Give a parameter a default value.",
    "def hi(name ___ \"Guest\")",
    [
     "="
    ]
   ],
   "xs": [
    [
     "Accept any number of arguments.",
     "def sum(___numbers)",
     [
      "*"
     ]
    ]
   ],
   "q": [
    "How do you call def order(item:, count: 1)?",
    [
     "order(\"Tea\", 1, item)",
     "order(item: \"Tea\")",
     "order(:item => count)"
    ],
    1
   ],
   "out": "Average: 7.5\nPassed\nFailed"
  },
  {
   "t": "Blocks and Yield",
   "ch": "Methods and Blocks",
   "b": "A **block** is code between `{ }` or `do … end` that you give to a method. You have used blocks with `each`, `map` and `times`.\n\n## yield\nYour own method can run the block it receives with `yield`:\n```ruby\ndef twice\n  yield\n  yield\nend\n\ntwice { puts \"Hi\" }   # Hi Hi\n```\n`yield` can pass values to the block:\n```ruby\ndef each_mark\n  yield 8\n  yield 10\nend\neach_mark { |m| puts m * 10 }\n```\n\n## block_given?\n```ruby\ndef greet\n  if block_given?\n    yield\n  else\n    puts \"Hello\"\n  end\nend\n```",
   "code": "def repeat(n)\n  i = 1\n  while i <= n\n    yield i\n    i += 1\n  end\nend\n\nrepeat(3) { |i| puts \"Round #{i}\" }\nrepeat(2) do |i|\n  puts \"Square of #{i}: #{i * i}\"\nend",
   "ex": [
    [
     "A method with an optional block",
     "def show(text)\n  if block_given?\n    puts yield(text)\n  else\n    puts text\n  end\nend\n\nshow(\"hello\")\nshow(\"hello\") { |t| t.upcase }"
    ]
   ],
   "x": [
    "Run the block given to the method.",
    "def go\n  ___\nend",
    [
     "yield"
    ]
   ],
   "xs": [
    [
     "Check if the method got a block.",
     "if ___",
     [
      "block_given?"
     ]
    ]
   ],
   "q": [
    "What does yield do?",
    [
     "Stops the whole program at once",
     "Returns nil from the method",
     "Runs the block given to the method"
    ],
    2
   ],
   "out": "Round 1\nRound 2\nRound 3\nSquare of 1: 1\nSquare of 2: 4"
  },
  {
   "t": "Procs and Lambdas",
   "ch": "Methods and Blocks",
   "b": "A block cannot be stored in a variable – but a **lambda** or a **proc** can. They are blocks saved as objects.\n\n## Lambdas\n```ruby\nsquare = ->(x) { x * x }\nsquare.call(5)   # 25\nsquare.(5)       # 25 – short form\n```\n\n## Procs\n```ruby\ngreet = Proc.new { |name| \"Hi, #{name}\" }\ngreet.call(\"Ali\")\n```\nThe main difference: a lambda checks the number of arguments, a proc does not.\n\n## Passing them to methods\nUse `&` to turn a lambda into a block:\n```ruby\ndouble = ->(x) { x * 2 }\n[1, 2, 3].map(&double)   # [2, 4, 6]\n```",
   "code": "square = ->(x) { x * x }\nadd = ->(a, b) { a + b }\nputs square.call(6)\nputs add.(2, 3)\ndouble = ->(x) { x * 2 }\np [1, 2, 3].map(&double)\ngreet = Proc.new { |name| \"Hi, #{name}\" }\nputs greet.call(\"Ali\")",
   "ex": [
    [
     "A hash of lambdas – a tiny calculator",
     "ops = {\n  \"+\" => ->(a, b) { a + b },\n  \"-\" => ->(a, b) { a - b },\n  \"*\" => ->(a, b) { a * b }\n}\nops.each { |sign, f| puts \"6 #{sign} 3 = #{f.call(6, 3)}\" }"
    ]
   ],
   "x": [
    "Write a lambda with the arrow syntax.",
    "sq = ___(x) { x * x }",
    [
     "->"
    ]
   ],
   "xs": [
    [
     "Run a lambda.",
     "puts sq.___(4)",
     [
      "call"
     ]
    ]
   ],
   "q": [
    "What is the difference between a lambda and a proc?",
    [
     "A lambda checks the number of arguments",
     "A proc cannot take any arguments",
     "A lambda can only be used once"
    ],
    0
   ],
   "out": "36\n5\n[2, 4, 6]\nHi, Ali"
  },
  {
   "t": "Classes and Objects",
   "ch": "Classes and Objects",
   "b": "A **class** is a plan. An **object** is made from it with `new`.\n\n```ruby\nclass Student\n  def initialize(name, grade)\n    @name = name\n    @grade = grade\n  end\n\n  def introduce\n    \"I am #{@name} from grade #{@grade}\"\n  end\nend\n\ns = Student.new(\"Ali\", 7)\nputs s.introduce\n```\n- `initialize` runs when you call `new` – it is the **constructor**\n- Variables with `@` are **instance variables**: every object has its own copy\n- Class names use **CamelCase**: `Student`, `MenuItem`",
   "code": "class Dog\n  def initialize(name, age)\n    @name = name\n    @age = age\n  end\n\n  def bark\n    \"#{@name} (#{@age} years) says: Woof!\"\n  end\nend\n\nd1 = Dog.new(\"Rex\", 3)\nd2 = Dog.new(\"Bobik\", 5)\nputs d1.bark\nputs d2.bark",
   "ex": [
    [
     "A method that calculates",
     "class Rectangle\n  def initialize(width, height)\n    @width = width\n    @height = height\n  end\n\n  def area\n    @width * @height\n  end\nend\n\nputs Rectangle.new(4, 3).area"
    ]
   ],
   "x": [
    "The constructor method in Ruby is called…",
    "def ___(name)",
    [
     "initialize"
    ]
   ],
   "xs": [
    [
     "Create a new object.",
     "b = Book.___(\"Shahnameh\")",
     [
      "new"
     ]
    ]
   ],
   "q": [
    "Which variable belongs to one object?",
    [
     "name",
     "@name",
     "NAME"
    ],
    1
   ],
   "out": "Rex (3 years) says: Woof!\nBobik (5 years) says: Woof!"
  },
  {
   "t": "Attributes and to_s",
   "ch": "Classes and Objects",
   "b": "Instance variables are **private** – you cannot read `s.@name`. Ruby creates getters and setters for you:\n\n| Line | Gives you |\n|---|---|\n| attr_reader :name | reading: s.name |\n| attr_writer :name | writing: s.name = \"Ali\" |\n| attr_accessor :name | both |\n\n```ruby\nclass Student\n  attr_reader :name\n  attr_accessor :mark\n\n  def initialize(name)\n    @name = name\n    @mark = 0\n  end\nend\n```\n\n## Your own setter with a check\n```ruby\ndef mark=(value)\n  @mark = value if value.between?(1, 10)\nend\n```\n\n## to_s\n`to_s` decides how `puts` shows the object:\n```ruby\ndef to_s\n  \"#{@name}: #{@mark}\"\nend\n```",
   "code": "class Student\n  attr_reader :name, :mark\n\n  def initialize(name)\n    @name = name\n    @mark = 0\n  end\n\n  def mark=(value)\n    if value.between?(1, 10)\n      @mark = value\n    else\n      puts \"Wrong mark: #{value}\"\n    end\n  end\n\n  def to_s\n    \"#{@name}: #{@mark}\"\n  end\nend\n\ns = Student.new(\"Malika\")\ns.mark = 9\ns.mark = 15\nputs s\nputs s.name",
   "ex": [
    [
     "attr_accessor",
     "class Box\n  attr_accessor :items\n\n  def initialize\n    @items = 0\n  end\nend\n\nb = Box.new\nb.items += 5\nputs b.items"
    ]
   ],
   "x": [
    "Create a getter and a setter for :score.",
    "attr____ :score",
    [
     "accessor"
    ]
   ],
   "xs": [
    [
     "Which method does puts use to show an object?",
     "def ___",
     [
      "to_s"
     ]
    ]
   ],
   "q": [
    "What does attr_reader :name create?",
    [
     "A method to change @name",
     "A new class called Name",
     "A method to read @name"
    ],
    2
   ],
   "out": "Wrong mark: 15\nMalika: 9\nMalika"
  },
  {
   "t": "Inheritance",
   "ch": "Classes and Objects",
   "b": "A class can **inherit** from another with `<`:\n```ruby\nclass Animal\n  def initialize(name)\n    @name = name\n  end\n\n  def eat\n    \"#{@name} is eating\"\n  end\nend\n\nclass Cat < Animal\n  def meow\n    \"#{@name} says meow\"\n  end\nend\n```\n\n## super\nA child can override a method and call the parent's version with `super`:\n```ruby\nclass Cat < Animal\n  def eat\n    super + \" fish\"\n  end\nend\n```\nIn `initialize`, `super(name)` calls the parent's constructor.\n\n## Checking classes\n```ruby\nc = Cat.new(\"Tom\")\nc.is_a?(Animal)    # true\nCat.superclass     # Animal\n```",
   "code": "class Person\n  def initialize(name)\n    @name = name\n  end\n\n  def hello\n    \"Hello, I am #{@name}\"\n  end\nend\n\nclass Teacher < Person\n  def initialize(name, subject)\n    super(name)\n    @subject = subject\n  end\n\n  def hello\n    super + \" and I teach #{@subject}\"\n  end\nend\n\nputs Teacher.new(\"Firdavs\", \"ICT\").hello\nputs Teacher.superclass",
   "ex": [
    [
     "Many children, one method name",
     "class Animal\n  def sound = \"...\"\nend\n\nclass Dog < Animal\n  def sound = \"Woof\"\nend\n\nclass Cow < Animal\n  def sound = \"Moo\"\nend\n\n[Dog.new, Cow.new].each { |a| puts \"#{a.class}: #{a.sound}\" }"
    ]
   ],
   "x": [
    "Make Car a child of Vehicle.",
    "class Car ___ Vehicle",
    [
     "<"
    ]
   ],
   "xs": [
    [
     "Call the parent's version of a method.",
     "def info\n  ___ + \"!\"\nend",
     [
      "super"
     ]
    ]
   ],
   "q": [
    "What does Cat.new(\"Tom\").is_a?(Animal) return when Cat < Animal?",
    [
     "true",
     "false",
     "nil"
    ],
    0
   ],
   "out": "Hello, I am Firdavs and I teach ICT\nPerson"
  },
  {
   "t": "Modules and Mixins",
   "ch": "Classes and Objects",
   "b": "A **module** is a box of methods and constants. It has two uses.\n\n## 1. Namespaces\n```ruby\nmodule School\n  NAME = \"Adolat\"\n  def self.motto\n    \"Learn every day\"\n  end\nend\nputs School::NAME\nputs School.motto\n```\n\n## 2. Mixins\nA class can only inherit from one class, but it can **include** many modules:\n```ruby\nmodule Greetable\n  def greet\n    \"Hi, I am #{name}\"\n  end\nend\n\nclass Student\n  include Greetable\n  attr_reader :name\n  def initialize(name) = @name = name\nend\n```\n\n## Comparable\nRuby's own module `Comparable` gives `<`, `>`, `==`, `between?` and `clamp` if you write one method, `<=>`.",
   "code": "module Greetable\n  def greet\n    \"Hi, I am #{name}\"\n  end\nend\n\nclass Student\n  include Greetable\n  attr_reader :name\n\n  def initialize(name)\n    @name = name\n  end\nend\n\nclass Teacher\n  include Greetable\n  attr_reader :name\n\n  def initialize(name)\n    @name = name\n  end\nend\n\nputs Student.new(\"Sara\").greet\nputs Teacher.new(\"Firdavs\").greet",
   "ex": [
    [
     "Comparable",
     "class Player\n  include Comparable\n  attr_reader :name, :score\n\n  def initialize(name, score)\n    @name = name\n    @score = score\n  end\n\n  def <=>(other)\n    score <=> other.score\n  end\nend\n\na = Player.new(\"Ali\", 70)\nb = Player.new(\"Sara\", 95)\nputs a < b\nputs [a, b].max.name"
    ]
   ],
   "x": [
    "Add the methods of a module to a class.",
    "___ Greetable",
    [
     "include"
    ]
   ],
   "xs": [
    [
     "Create a module.",
     "___ Helpers",
     [
      "module"
     ]
    ]
   ],
   "q": [
    "How many modules can a class include?",
    [
     "Only one",
     "Many",
     "None"
    ],
    1
   ],
   "out": "Hi, I am Sara\nHi, I am Firdavs"
  },
  {
   "t": "Exceptions",
   "ch": "Advanced Ruby",
   "b": "An **exception** is an error while the program runs. Catch it with `begin … rescue`:\n```ruby\nbegin\n  result = 10 / 0\nrescue ZeroDivisionError => e\n  puts \"Error: #{e.message}\"\nensure\n  puts \"Done\"\nend\n```\n- `rescue` – runs when there is an error\n- `ensure` – always runs\n- `e.message` – the text of the error\n\n## raise\nCreate your own error with `raise`:\n```ruby\ndef set_age(age)\n  raise ArgumentError, \"age cannot be negative\" if age < 0\n  age\nend\n```\n\n## Common errors\n| Error | When |\n|---|---|\n| ZeroDivisionError | dividing an Integer by 0 |\n| NoMethodError | calling a method that does not exist, often on nil |\n| ArgumentError | a wrong argument |\n| TypeError | \"5\" + 3 |",
   "code": "def divide(a, b)\n  raise ArgumentError, \"cannot divide by zero\" if b == 0\n  a / b\nend\n\nbegin\n  puts divide(10, 2)\n  puts divide(5, 0)\n  puts \"not printed\"\nrescue ArgumentError => e\n  puts \"Error: #{e.message}\"\nensure\n  puts \"Check finished\"\nend",
   "ex": [
    [
     "Integer() raises an error for bad text",
     "[\"42\", \"4x2\"].each do |text|\n  begin\n    puts Integer(text) * 2\n  rescue ArgumentError => e\n    puts \"Error: #{e.message}\"\n  end\nend"
    ]
   ],
   "x": [
    "Catch the error.",
    "begin\n  risky\n___ => e\nend",
    [
     "rescue"
    ]
   ],
   "xs": [
    [
     "Create your own error.",
     "___ ArgumentError, \"bad value\"",
     [
      "raise"
     ]
    ]
   ],
   "q": [
    "When does the ensure part run?",
    [
     "Only when there is an error",
     "Only when there is no error",
     "Always, with or without an error"
    ],
    2
   ],
   "out": "5\nError: cannot divide by zero\nCheck finished"
  },
  {
   "t": "Enumerable Power",
   "ch": "Advanced Ruby",
   "b": "Arrays, hashes and ranges share many methods from the **Enumerable** module. Here are some powerful ones:\n\n| Method | Example | Result |\n|---|---|---|\n| reduce | [1, 2, 3].reduce(:+) | 6 |\n| group_by | %w[a bb cc].group_by(&:size) | {1 => [\"a\"], 2 => [\"bb\", \"cc\"]} |\n| partition | (1..6).partition(&:even?) | [[2, 4, 6], [1, 3, 5]] |\n| tally | %w[a b a].tally | {\"a\" => 2, \"b\" => 1} |\n| each_slice | (1..6).each_slice(2).to_a | [[1, 2], [3, 4], [5, 6]] |\n| zip | [1, 2].zip([\"a\", \"b\"]) | [[1, \"a\"], [2, \"b\"]] |\n| any? / all? | [4, 7].any?(&:odd?) | true |\n| min_by / max_by | words.max_by(&:size) | the longest word |\n\n## reduce\n`reduce` combines all items into one value:\n```ruby\n(1..5).reduce(1) { |product, n| product * n }   # 120\n```",
   "code": "marks = [7, 10, 6, 9, 8, 10]\nputs marks.reduce(:+)\np marks.tally\np marks.partition { |m| m >= 8 }\np marks.each_slice(2).to_a\np marks.any? { |m| m < 5 }\np marks.all? { |m| m >= 6 }\nnames = %w[Ali Sara Umed]\np names.zip([8, 10, 6]).to_h",
   "ex": [
    [
     "group_by",
     "words = %w[apple avocado banana blueberry cherry]\np words.group_by { |w| w[0] }"
    ]
   ],
   "x": [
    "Combine all numbers into their sum.",
    "total = nums.___(:+)",
    [
     "reduce",
     "inject"
    ]
   ],
   "xs": [
    [
     "Count how often each item appears.",
     "p votes.___",
     [
      "tally"
     ]
    ]
   ],
   "q": [
    "What does [1, 2, 3, 4].partition(&:odd?) return?",
    [
     "[[1, 3], [2, 4]]",
     "[1, 3]",
     "[[1, 2], [3, 4]]"
    ],
    0
   ],
   "out": "50\n{7 => 1, 10 => 2, 6 => 1, 9 => 1, 8 => 1}\n[[10, 9, 8, 10], [7, 6]]\n[[7, 10], [6, 9], [8, 10]]\nfalse\ntrue\n{\"Ali\" => 8, \"Sara\" => 10, \"Umed\" => 6}"
  },
  {
   "t": "Struct and JSON",
   "ch": "Advanced Ruby",
   "b": "## Struct\nA **Struct** makes a simple class with attributes in one line:\n```ruby\nPoint = Struct.new(:x, :y)\np = Point.new(3, 4)\nputs p.x\n```\nYou can add methods in a block:\n```ruby\nItem = Struct.new(:name, :price) do\n  def label = \"#{name} (#{price})\"\nend\n```\n\n## JSON\nRuby reads and writes JSON with the `json` library:\n```ruby\nrequire \"json\"\ndata = { name: \"Ali\", marks: [8, 9] }\ntext = data.to_json              # '{\"name\":\"Ali\",\"marks\":[8,9]}'\nback = JSON.parse(text)          # a hash with string keys\nputs JSON.pretty_generate(data)\n```\n\n## Files\n```ruby\nFile.write(\"list.txt\", \"bread\\nmilk\")\nFile.readlines(\"list.txt\", chomp: true)   # [\"bread\", \"milk\"]\n```",
   "code": "require \"json\"\nItem = Struct.new(:name, :price) do\n  def label = \"#{name} (#{price})\"\nend\n\nitems = [Item.new(\"Tea\", 6), Item.new(\"Samsa\", 8)]\nitems.each { |i| puts i.label }\ndata = items.map(&:to_h)\ntext = data.to_json\nputs text\nback = JSON.parse(text)\nputs back[1][\"name\"]",
   "ex": [
    [
     "Saving and loading a file",
     "File.write(\"list.txt\", \"bread\\nmilk\")\nlist = File.readlines(\"list.txt\", chomp: true)\nlist << \"eggs\"\nputs list.join(\", \")"
    ]
   ],
   "x": [
    "Load the JSON library.",
    "___ \"json\"",
    [
     "require"
    ]
   ],
   "xs": [
    [
     "Turn JSON text into a hash.",
     "data = JSON.___(text)",
     [
      "parse"
     ]
    ]
   ],
   "q": [
    "What does Struct.new(:x, :y) create?",
    [
     "An array with exactly two items",
     "A new class with x and y attributes",
     "A JSON object with x and y"
    ],
    1
   ],
   "out": "Tea (6)\nSamsa (8)\n[{\"name\":\"Tea\",\"price\":6},{\"name\":\"Samsa\",\"price\":8}]\nSamsa"
  }
 ]
});
