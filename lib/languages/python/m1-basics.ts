import { lesson, q, sec, type TrackModule } from "../types";

// Reference-page layout, the same as the C and Java courses: a short intro, "Key terms" first (each new word explained before it is used), one topic
// per section (sentences, bullets, a table, a syntax box, an example with its output, a note), then key points, common mistakes and questions.
// The shown output of every example is checked on the real runner by the verification script.
const P = String.raw;
const prog = (...lines: string[]) => `${lines.join("\n")}\n`;
const terms = (rows: string[][]) => ({ table: { headers: ["Term", "Meaning"], rows } });

export const basics: TrackModule = {
  key: "python-basics",
  title: "Getting started with Python",
  summary: "Set up Python and run a small program. Learn to store values, read input, do calculations and print results.",
  lessons: [
    lesson("what-is-python", "What is Python and where is it used?", 8, {
      summary: "Python is a popular programming language that is easy to read and write. In this lesson you learn what Python is, how a Python program runs, and where Python is used.",
      sections: [
        sec("What is Python?", [
          "Python is a general-purpose, high-level programming language. Guido van Rossum started it in the Netherlands in 1989 and released it in 1991.",
          "High-level means the code looks close to English, so you can focus on the problem and not on the computer. The name comes from the comedy show Monty Python's Flying Circus, not from the snake.",
        ], undefined, { note: { kind: "tip", text: "A program that needs many lines in C or Java often needs only a few lines in Python. That is why many colleges and companies start beginners with it." } }),
        sec("Key terms", ["These words come up in every lesson."], undefined, terms([
          ["Source code", "The text of a program, written by you in a file such as hello.py."],
          ["Interpreter", "The program that reads your code and runs it, one line at a time. The command python starts it."],
          ["Script", "A small program saved in a .py file."],
          ["REPL", "A prompt where you type one line and see the result at once. It is good for trying ideas."],
          ["Library", "Ready-made code that you can use in your own program."],
        ])),
        sec("How a Python program runs", ["You do not need a separate compile step. You write the code, and the interpreter runs it."], {
          title: "A Python program is only text",
          code: prog('print("I am a Python program.")'),
          output: "I am a Python program.\n",
          explanation: "This one line is a complete program. The print command shows the words on the screen.",
        }, {
          bullets: [
            "Step 1: you write the source code and save it in a file that ends with .py.",
            "Step 2: you start the interpreter with the file name, for example python hello.py.",
            "Step 3: the interpreter reads the file from the top, runs each line, and shows the output.",
          ],
          note: { kind: "note", text: "Because Python runs the code line by line, it shows an error only when it reaches the bad line. Lines before it have already run." },
        }),
        sec("Features of Python", ["These are the reasons Python is so popular."], undefined, {
          bullets: [
            "Easy to read: the code looks almost like English, and there are no curly braces.",
            "Interpreted: no separate compile step, so you see results quickly.",
            "Dynamically typed: you do not have to write the type of a variable.",
            "Large library: many jobs, such as dates, files and maths, are already done for you.",
            "Free and open source: you can download it and use it for any purpose.",
            "Works everywhere: Windows, macOS and Linux.",
          ],
        }),
        sec("History of Python", ["Python is more than thirty years old. These are the main dates."], undefined, {
          table: { headers: ["Year", "What happened"], rows: [
            ["1989", "Guido van Rossum starts working on Python."],
            ["1991", "The first public version is released."],
            ["2000", "Python 2.0 is released."],
            ["2008", "Python 3.0 is released. It fixes old design mistakes."],
            ["2020", "Python 2 is retired. Everyone uses Python 3 now."],
            ["Since 2019", "A new Python 3 version comes out every October."],
          ] },
        }),
        sec("Where is Python used?", ["Python is used almost everywhere, because it is quick to write and has libraries for many jobs."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Data science and AI", "NumPy, pandas, scikit-learn, TensorFlow and PyTorch."],
            ["Web backends", "Django, Flask and FastAPI."],
            ["Automation and scripting", "Renaming files, reading Excel sheets, sending emails."],
            ["Testing and DevOps", "Test tools and deployment scripts."],
            ["Education and research", "Many universities teach their first course in Python."],
          ] },
        }),
        sec("Why learn Python first?", ["Python lets you think about the problem, not about the syntax."], undefined, {
          bullets: [
            "You write working programs in the first hour.",
            "The same ideas (variables, loops, functions) carry over to every other language.",
            "Jobs in data, AI, automation and backends ask for Python.",
            "Many coding tests and interviews allow you to answer in Python.",
          ],
        }),
      ],
      takeaways: ["Python is an interpreted, high-level language, released in 1991 by Guido van Rossum.", "You write a .py file and the interpreter runs it line by line.", "Python is used in data science, AI, web backends and automation.", "Python 3 is the version to learn. Python 2 is retired."],
      mistakes: ["Thinking the name comes from the snake. It comes from Monty Python.", "Learning Python 2 from an old book. Always use Python 3.", "Thinking Python is only for beginners. Big companies use it in production."],
      check: [
        q("What reads and runs a Python program?", ["The compiler", "The interpreter", "The browser", "The keyboard"], 1, "The interpreter reads your code and runs it, one line at a time."),
        q("Which ending does a Python source file have?", [".py", ".python", ".java", ".exe"], 0, "Python files end in .py."),
        q("Who started Python?", ["Guido van Rossum", "Dennis Ritchie", "James Gosling", "Bjarne Stroustrup"], 0, "Guido van Rossum started Python. Dennis Ritchie made C, James Gosling made Java and Bjarne Stroustrup made C++."),
        q("Which one is a common use of Python?", ["Data science and AI", "Only drawing pictures", "Only writing documents", "Making the keyboard"], 0, "Python is the most popular language for data science and AI, and it is also used for web backends and automation."),
      ],
    }),
    lesson("python-vs-others", "Python compared with C and Java", 8, {
      summary: "Python, C and Java solve the same problems in different ways. In this lesson you compare them side by side and see the same small program in all three.",
      sections: [
        sec("Key terms", ["You need these words to read the comparison."], undefined, terms([
          ["Compiled", "The whole program is translated to machine code first, then it runs. C is compiled."],
          ["Interpreted", "The program is read and run line by line. Python is interpreted."],
          ["Static typing", "You write the type of each variable, and the compiler checks it. C and Java do this."],
          ["Dynamic typing", "You do not write the type. The value carries it. Python does this."],
          ["Indentation", "The spaces at the start of a line. Python uses them to group lines."],
        ])),
        sec("Why are there so many languages?", ["Each language is a trade."], undefined, {
          bullets: [
            "C gives you speed and full control, but you must manage everything yourself.",
            "Java gives you safety and the same program on every computer, with more rules to write.",
            "Python gives you the shortest and easiest code, and in return the program usually runs slower.",
            "For most jobs that is a good trade, because your time is more costly than the computer's time.",
          ],
        }),
        sec("Python, C and Java side by side", ["The table shows the differences you will notice first."], undefined, {
          table: { headers: ["Feature", "Python", "C", "Java"], rows: [
            ["Created by", "Guido van Rossum, 1991", "Dennis Ritchie, 1972", "James Gosling, 1995"],
            ["How it runs", "Interpreted", "Compiled to machine code", "Compiled to bytecode, run by the JVM"],
            ["Typing", "Dynamic", "Static", "Static"],
            ["Blocks of code", "Indentation", "Braces { }", "Braces { }"],
            ["Semicolons", "Not needed", "Needed", "Needed"],
            ["Make a variable", "x = 5", "int x = 5;", "int x = 5;"],
            ["Memory", "Handled for you", "You manage it", "Handled for you"],
            ["File ending", ".py", ".c", ".java"],
            ["Speed", "Slower", "Fastest", "Fast"],
            ["Lines for Hello", "1", "5", "5"],
          ] },
        }),
        sec("The same program in Python", ["Here is a program that prints one line, written in Python. Below it are the same programs in C and Java."], {
          title: "Printing in Python",
          code: prog('print("Written in Python.")'),
          output: "Written in Python.\n",
          explanation: "One line is the whole program. There is no class, no main and no semicolon.",
        }, {
          syntax: { label: "The same program in C, then in Java", code: '/* C */\n#include <stdio.h>\nint main(void) {\n    printf("Hi\\n");\n    return 0;\n}\n\n// Java\npublic class Main {\n    public static void main(String[] a) {\n        System.out.println("Hi");\n    }\n}' },
        }),
        sec("Which one should I learn first?", ["Any of them is a good start. Pick the one that matches your goal."], undefined, {
          bullets: [
            "Learn Python if you want data, AI, automation or the quickest way to start programming.",
            "Learn C if you want to understand memory and how a computer really works.",
            "Learn Java if you want Android, enterprise software, or if your college teaches it.",
            "Learning one makes the next one easier, because variables, loops and functions are the same ideas.",
          ],
          note: { kind: "tip", text: "Many students learn Python first and then C or Java. Python's short code lets you focus on the ideas." },
        }),
      ],
      takeaways: ["Python is interpreted and dynamically typed. C and Java are compiled and statically typed.", "Python uses indentation for blocks. C and Java use braces.", "Python code is shorter, and usually slower than C or Java.", "The basic ideas are the same in all three languages."],
      mistakes: ["Putting semicolons at the end of every Python line. They are not needed.", "Writing the type before a variable, as in int x = 5. Python only needs x = 5.", "Using braces for blocks in Python. Python uses indentation."],
      check: [
        q("How does Python group the lines of a block?", ["Braces", "Indentation", "begin and end", "Semicolons"], 1, "Indentation is part of Python's syntax."),
        q("Which language is usually the fastest at running?", ["Python", "C", "They are all the same", "HTML"], 1, "C is compiled straight to machine code, so it usually runs fastest."),
        q("Which line makes a variable in Python?", ["int x = 5;", "x = 5", "var x := 5", "let int x = 5"], 1, "Python needs no type and no semicolon."),
        q("What does dynamic typing mean?", ["You write the type of each variable", "The value carries the type, so you do not write it", "Variables cannot change", "Types are checked before the program runs"], 1, "In Python the value has the type, and the name can point to a different value later."),
      ],
    }),
    lesson("setup-python", "Install Python and an editor", 12, {
      summary: "You need Python and an editor to write programs on your own computer. In this lesson you install them, check that they work, and run your first program.",
      sections: [
        sec("What do you need?", [
          "Python is free. You need the interpreter, and a place to type your code.",
          "If you cannot install anything today, the code editors in this course run Python in your browser. Install later, but do it soon, because real projects run on your own computer.",
        ], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            ["Python", "Runs your programs.", "Python 3.12 or newer"],
            ["Editor", "The program where you type your code.", "VS Code, Notepad++"],
            ["IDE", "An editor with a Run button and helpers built in.", "PyCharm, Thonny, IDLE"],
            ["Terminal", "A window where you type commands.", "Command Prompt, PowerShell, Terminal"],
          ] },
        }),
        sec("Install on Windows", ["Follow these steps in order."], undefined, {
          bullets: [
            "Open python.org/downloads and download the latest Python 3 installer for Windows.",
            "Run the installer. On the first screen, turn on Add python.exe to PATH. This is the most important step.",
            "Click Install Now and wait until it says the setup was successful.",
            "Close every terminal and open a new one, then check the installation in the next section.",
          ],
          note: { kind: "warning", text: "If you forget to turn on Add python.exe to PATH, the python command will not be found. Run the installer again, choose Modify, and turn on the PATH option." },
        }),
        sec("Install on macOS and Linux", ["Open the terminal and use the command for your system."], undefined, {
          table: { headers: ["System", "How to install"], rows: [
            ["macOS", "Download the installer from python.org, or type: brew install python"],
            ["Ubuntu or Debian", "sudo apt install python3 python3-pip"],
            ["Fedora", "sudo dnf install python3 python3-pip"],
          ] },
          note: { kind: "note", text: "Most Linux systems already have Python 3. sudo means run the command as administrator. It asks for your password, and nothing appears while you type it. That is normal." },
        }),
        sec("Check the installation", ["Open a new terminal and type the command. It should print a version number."], undefined, {
          syntax: { label: "Windows", code: "python --version" },
          table: { headers: ["You see", "It means"], rows: [
            ["Python 3.12.x or a newer number", "Python is installed and ready."],
            ["'python' is not recognized (Windows)", "Python is not installed, or the PATH option was missed."],
            ["The Microsoft Store opens (Windows)", "Python is not installed. Install it from python.org."],
            ["python: command not found (macOS, Linux)", "Type python3 --version instead. On these systems the command is python3."],
          ] },
        }),
        sec("Pick an editor", ["You can write Python in any text editor, but a good editor helps you to find mistakes."], undefined, {
          bullets: [
            "IDLE: comes with Python, so you can start with nothing else to install.",
            "Thonny: made for beginners, and it shows each step of a program.",
            "VS Code with the Python extension: light and free, and many professionals use it.",
            "PyCharm Community Edition: a full Python IDE.",
          ],
          note: { kind: "tip", text: "Whatever you choose, learn the terminal command below at least once, so that you know what the Run button does." },
        }),
        sec("Run your first program", ["Save the line below in a file named hello.py. Then run it from the terminal."], {
          title: "Your first test program",
          code: prog('print("My Python works!")'),
          output: "My Python works!\n",
          explanation: "If you see My Python works! on the screen, your setup is complete. If Python prints an error, it names the file and the line number, so read that line first.",
        }, {
          bullets: [
            "Open the terminal and move to the folder of the file with the cd command.",
            "Run it with python hello.py. On macOS and Linux type python3 hello.py.",
            "To try single lines, type python alone. You get a >>> prompt (the REPL). Type exit() to leave.",
          ],
          syntax: { label: "Run the file", code: "python hello.py" },
          note: { kind: "tip", text: "In IDLE, Thonny, VS Code or PyCharm you can press the Run button. The editor runs this command for you." },
        }),
      ],
      takeaways: ["Install Python 3 from python.org, and turn on Add python.exe to PATH on Windows.", "Check the installation with python --version, or python3 --version on macOS and Linux.", "Run a program with python hello.py.", "The REPL (the >>> prompt) is a fast way to test one line."],
      mistakes: ["Forgetting to turn on the PATH option on Windows.", "Forgetting to open a new terminal after the installation.", "Naming your file the same as a library, such as random.py or math.py.", "Using python on macOS or Linux when the command is python3."],
      check: [
        q("Which command checks that Python is installed on Windows?", ["python --version", "install python", "run python", "python check"], 0, "python --version prints the version when Python is installed and on the PATH."),
        q("Which command runs the file hello.py?", ["python hello.py", "compile hello.py", "hello.py python", "java hello.py"], 0, "Give the python command the name of your file."),
        q("What is the REPL?", ["A prompt where you type one line and see the result at once", "A kind of file", "A compiler", "A library"], 0, "The REPL is the >>> prompt. It reads a line, runs it, and shows the result."),
        q("The Microsoft Store opens when you type python on Windows. What does this mean?", ["Python is installed", "Python is not installed yet", "Your file has an error", "The PATH is correct"], 1, "Windows opens the Store when it cannot find Python. Install it from python.org."),
      ],
    }),
    lesson("python-syntax", "Python syntax: the rules of writing Python", 12, {
      summary: "Syntax means the rules of writing code. In this lesson you learn the rules every Python program follows: statements, indentation, names, capital letters, comments, naming style, and how to read an error message.",
      sections: [
        sec("Key terms", ["Learn these words first. They are used in every lesson from here on."], undefined, terms([
          ["Syntax", "The rules of writing code, like grammar in English."],
          ["Statement", "One instruction. Most statements take one line."],
          ["Indentation", "The spaces at the start of a line. They show which lines belong together."],
          ["Block", "A group of indented lines, for example the lines inside an if."],
          ["Keyword", "A word with a fixed meaning in Python, such as if, for or class."],
          ["Identifier", "A name that you choose, for example for a variable."],
          ["Variable", "A name that refers to a value kept in memory."],
          ["print", "A ready-made command that shows text on the screen. The next lessons explain it fully."],
        ])),
        sec("Statements", [
          "A Python program is a list of statements. Write one statement on each line, and Python runs them from the top to the bottom. You do not need a semicolon at the end.",
        ], {
          title: "Two statements",
          code: prog('print("Line one")', 'print("Line two")'),
          output: "Line one\nLine two\n",
          explanation: "There are two statements, one on each line. The output is two lines.",
        }, { note: { kind: "tip", text: "You can put two statements on one line with a semicolon, but this is bad style. Keep one statement on each line." } }),
        sec("Indentation is syntax", [
          "In C and Java, braces { } group lines. Python uses indentation instead. After a line that ends with a colon, the next lines are indented by four spaces. Those lines form a block.",
        ], {
          title: "A block",
          code: prog("age = 20", "if age >= 18:", '    print("adult")', '    print("can vote")', 'print("done")'),
          output: "adult\ncan vote\ndone\n",
          explanation: "The two indented lines belong to the if, so they run only when the condition is true. The last line is not indented, so it always runs.",
        }, {
          syntax: { label: "The pattern", code: "line that ends with a colon:\n    indented line\n    indented line" },
          note: { kind: "warning", text: "Wrong or mixed indentation is a syntax error: IndentationError. Use four spaces for each level, and never mix tabs and spaces." },
        }),
        sec("Names and keywords", ["A name can use letters, digits and the underscore _. These rules decide whether a name is allowed."], undefined, {
          table: { headers: ["Rule", "Allowed", "Not allowed"], rows: [
            ["Letters, digits and _ only", "total_marks", "total-marks"],
            ["Does not start with a digit", "marks2", "2marks"],
            ["No spaces", "total_marks", "total marks"],
            ["Is not a keyword", "count", "class"],
          ] },
          note: { kind: "tip", text: "Choose names that say what the value means, like total_marks and not tm." },
        }),
        sec("Python is case sensitive", ["Capital and small letters are different. So marks and Marks are two different names, and print is not the same as Print."], {
          title: "marks and Marks are different",
          code: prog("marks = 80", "Marks = 90", "print(marks, Marks)"),
          output: "80 90\n",
          explanation: "marks and Marks are two different names. marks refers to 80 and Marks refers to 90. print shows both values with a space between them.",
        }, { note: { kind: "warning", text: "Writing Print(\"Hi\") with a capital P is a mistake. Python reports NameError: name 'Print' is not defined." } }),
        sec("Naming style", ["Python accepts any valid name, but programmers follow the PEP 8 style guide, so everyone can read each other's code."], undefined, {
          table: { headers: ["Kind of name", "Style", "Example"], rows: [
            ["Variable and function", "Small letters with underscores", "total_marks"],
            ["Class", "Each word starts with a capital letter", "StudentMarks"],
            ["Constant", "All capitals with underscores", "MAX_MARKS"],
            ["Module (file name)", "Small letters", "report_tools.py"],
          ] },
        }),
        sec("Comments", ["A comment is a note for people. Python skips it."], {
          title: "Comments are ignored",
          code: prog("# show the message", 'print("Comments are ignored.")', "# print(\"This line is skipped.\")"),
          output: "Comments are ignored.\n",
          explanation: "A line that starts with # is a comment. The second print is inside a comment, so it does not run.",
        }, {
          syntax: { label: "Comments", code: "# a comment on one line\nprint(\"hi\")  # a comment after code" },
          note: { kind: "tip", text: "Write comments that explain why you did something. Do not repeat what the code already says." },
        }),
        sec("Reading an error message", ["When Python finds a mistake, it stops and prints a message. Here is an example, and what each part means."], undefined, {
          syntax: { label: "Example message", code: "  File \"main.py\", line 3\n    print(\"Hi\"\n         ^\nSyntaxError: '(' was never closed" },
          table: { headers: ["Part", "Meaning"], rows: [
            ["File \"main.py\", line 3", "The file and the line where Python noticed the problem."],
            ["The line and the ^ sign", "The code, with an arrow near the problem."],
            ["SyntaxError: '(' was never closed", "The kind of error and the reason."],
          ] },
          note: { kind: "tip", text: "Read the last line of the message first. It names the error. Then look at the line number, and at the line above it." },
        }),
      ],
      takeaways: ["Write one statement on each line. No semicolons are needed.", "Indentation (four spaces) after a colon makes a block.", "Names use letters, digits and underscores, never start with a digit, and are never keywords.", "Python is case sensitive: marks and Marks are different.", "Follow PEP 8: total_marks for variables, StudentMarks for classes."],
      mistakes: ["Forgetting the colon at the end of an if or for line.", "Wrong or mixed indentation inside a block.", "Writing Print or True as print or true. Python is case sensitive.", "Starting a variable name with a digit, such as 1mark, or putting a space in it."],
      check: [
        q("How does Python mark the body of an if statement?", ["Braces", "Indentation after a colon", "begin and end", "Semicolons"], 1, "Indentation is part of Python's syntax."),
        q("How do you start a comment in Python?", ["//", "#", "--", "/*"], 1, "Everything after # on the line is ignored."),
        q("Which of these is a valid variable name?", ["total_marks", "2marks", "class", "total marks"], 0, "A name cannot start with a digit, cannot contain a space, and cannot be a keyword such as class."),
        q("Are marks and Marks the same variable in Python?", ["Yes, capital letters do not matter", "No, Python is case sensitive", "Yes, but only inside an if", "Only if both hold numbers"], 1, "Python treats capital and small letters as different, so these are two separate names."),
      ],
    }),
    lesson("running-python", "Structure of a Python program and running it", 10, {
      summary: "A Python program is a list of statements that run from the top to the bottom. In this lesson you learn how to print values, how to control the output, how to write special characters, and the different ways to run Python.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Script", "A program saved in a .py file."],
          ["Function", "A named group of statements that does one job. print is a function."],
          ["Argument", "A value that you put inside the brackets of a function."],
          ["String", "Text, written inside quotes."],
          ["Escape sequence", "A backslash and a letter that stands for a special character, such as \\n for a new line."],
        ])),
        sec("The parts of a Python program", ["Python has no required main function and no required header. A program is just statements, and they run in order."], {
          title: "Hello, Python",
          code: prog("# my first program", 'print("Hello, Python")'),
          output: "Hello, Python\n",
          explanation: "The first line is a comment, so Python skips it. The second line calls print with one argument, the text Hello, Python.",
        }, {
          table: { headers: ["Part", "Example", "What it does"], rows: [
            ["Comment", "# my first program", "A note for people. Python skips it."],
            ["Function call", "print(\"Hello\")", "Runs a function with a value in brackets."],
            ["Variable", "age = 19", "Stores a value under a name."],
            ["Block", "if age >= 18:", "A line with a colon, then indented lines."],
          ] },
          note: { kind: "note", text: "Compare this with C or Java. There, even Hello needs a main function and several other lines." },
        }),
        sec("Order of running", ["Python reads the file from the top."], {
          title: "From top to bottom",
          code: prog('print("first")', 'print("second")', 'print("third")'),
          output: "first\nsecond\nthird\n",
          explanation: "The output follows the order of the lines. Later modules show how if, loops and functions change this order.",
        }, {
          note: {"kind":"note","text":"It runs the first line, then the second, and so on, to the end."},
        }),
        sec("Printing several values", ["print can take many values, separated by commas. By default it puts a space between them and ends with a new line. The options sep and end change that."], {
          title: "sep and end",
          code: prog('print("Java", "is", "fun")', 'print(1, 2, 3, sep="-")', 'print("A", end="")', 'print("B")'),
          output: "Java is fun\n1-2-3\nAB\n",
          explanation: "The first line puts a space between the three words. sep=\"-\" puts a dash between the numbers instead. end=\"\" stops print from starting a new line, so B follows A on the same line.",
        }, {
          table: { headers: ["Option", "Default", "What it controls"], rows: [
            ["sep", "A space", "What goes between the values."],
            ["end", "A new line", "What is printed after the last value."],
          ] },
        }),
        sec("Text and quotes", ["Write text inside single quotes or double quotes. Both are the same. Use the other kind of quote when the text itself has a quote."], {
          title: "Quotes and escape sequences",
          code: prog('print(\'She said "Hello"\')', 'print("It\'s fine")', 'print("Name:\\tAsha")', 'print("Line 1\\nLine 2")'),
          output: 'She said "Hello"\nIt\'s fine\nName:\tAsha\nLine 1\nLine 2\n',
          explanation: "The first line uses single quotes so that the double quotes inside are plain text. The second does the opposite. \\t makes a tab, and \\n starts a new line.",
        }, {
          table: { headers: ["Sequence", "Meaning"], rows: [
            ["\\n", "New line"],
            ["\\t", "Tab, a wide space"],
            ["\\\\", "A backslash"],
            ["\\\"", "A double quote"],
            ["\\'", "A single quote"],
          ] },
        }),
        sec("Ways to run Python", ["There are three common ways to run Python code."], undefined, {
          table: { headers: ["Way", "Command", "Use it to"], rows: [
            ["Run a file", "python hello.py", "Run a complete program."],
            ["The REPL", "python", "Try a line and see the result at once."],
            ["One line", "python -c \"print(1 + 2)\"", "Run a very short piece of code."],
          ] },
          note: { kind: "tip", text: "On macOS and Linux, write python3 instead of python. If a program has an error, Python tells you the file name and the line number." },
        }),
      ],
      takeaways: ["A Python program is a list of statements that run from the top to the bottom.", "print shows values. sep and end control the output.", "Use single or double quotes for text, and escape sequences such as \\n and \\t for special characters.", "Run a program with python hello.py. Use the REPL to try one line."],
      mistakes: ["Forgetting the brackets in print(\"Hello\").", "Mixing the kinds of quotes, as in print(\"Hello').", "Forgetting that \\n needs a backslash, not a forward slash.", "Naming your file the same as a library that you import, such as random.py."],
      check: [
        q("In which order does Python run the lines of a file?", ["From the bottom to the top", "From the top to the bottom", "In alphabetical order", "In a random order"], 1, "Python reads the file from the top and runs each line in turn."),
        q("What does print(1, 2, 3, sep=\"-\") show?", ["1 2 3", "1-2-3", "123", "1,2,3"], 1, "sep replaces the default space between the values."),
        q("What does end=\"\" do in print?", ["Stops the program", "Stops print from starting a new line", "Prints the word end", "Deletes the output"], 1, "end sets what is printed at the end, and an empty text means no new line."),
        q("Which line prints Hello on the screen?", ["print(\"Hello\")", "echo Hello", "printf(\"Hello\");", "System.out.println(\"Hello\")"], 0, "In Python, print with the text in brackets and quotes is the whole statement."),
      ],
    }),
    lesson("variables-types", "Variables, data types and constants", 12, {
      summary: "A variable is a name that refers to a value kept in memory. In this lesson you learn the data types of Python, how to create variables, how types change, how to convert them, and why 7 // 2 gives 3.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Variable", "A name that refers to a value kept in memory."],
          ["Assign", "Give a name a value, using the = sign."],
          ["Data type", "The kind of value, such as a whole number or text."],
          ["type()", "A function that tells you the type of a value."],
          ["Convert", "Change a value from one type to another, for example text to a number."],
          ["None", "A special value that means there is no value."],
        ])),
        sec("Data types in Python", ["Python has built-in types for the common kinds of value. You do not write the type. The value carries it."], undefined, {
          table: { headers: ["Type", "Holds", "Example"], rows: [
            ["int", "A whole number of any size", "age = 19"],
            ["float", "A decimal number", "price = 49.5"],
            ["str", "Text", "name = \"Asha\""],
            ["bool", "True or False", "passed = True"],
            ["NoneType", "No value", "result = None"],
          ] },
          note: { kind: "note", text: "Collections, such as list, tuple, set and dict, hold many values. They have their own lessons." },
        }),
        sec("Creating variables", ["To make a variable, write a name, an equals sign and a value. The single = puts the value on the right into the name on the left."], {
          title: "Adding marks",
          code: prog("marks = 72", "bonus = 5", "total = marks + bonus", 'print("Total marks:", total)'),
          output: "Total marks: 77\n",
          explanation: "total is created from two other variables. 72 + 5 is 77. print shows the text and the number with a space between them.",
        }, {
          syntax: { code: "name = value" },
          note: { kind: "tip", text: "You can assign several names in one line: a, b = 1, 2 gives a the value 1 and b the value 2." },
        }),
        sec("Types can change", ["A Python name can refer to a different type later. This is called dynamic typing. Use type() to see what a value is."], {
          title: "type() and big integers",
          code: prog("x = 5", "price = 19.99", 'name = "Asha"', "ok = True", "print(type(x).__name__, type(price).__name__, type(name).__name__, type(ok).__name__)", 'x = "five"', "print(type(x).__name__)", "print(2 ** 100)"),
          output: "int float str bool\nstr\n1267650600228229401496703205376\n",
          explanation: "Each value reports its own type. After x = \"five\", the name x refers to text, so its type is now str. Python integers have no size limit, so 2 ** 100 works.",
        }, { note: { kind: "note", text: "In Java and C, an int variable can only ever hold an int. In Python, the name is free, and only the value has a type." } }),
        sec("Constants", ["Python has no keyword for a constant. By agreement, programmers write a constant name in capital letters and do not change it."], {
          title: "A constant by agreement",
          code: prog("PI = 3.14159", "radius = 5", "print(round(PI * radius * radius, 2))"),
          output: "78.54\n",
          explanation: "PI is written in capitals to tell readers not to change it. 3.14159 times 5 times 5 is 78.53975, and round(..., 2) keeps two digits after the point.",
        }, { note: { kind: "tip", text: "Python will not stop you from changing PI, so the capital letters are a promise to other programmers, and to your future self." } }),
        sec("Converting between types", ["int(), float() and str() change a value from one type to another. Converting text that is not a number gives a ValueError."], {
          title: "int, float and str",
          code: prog('print(int("42") + 1)', 'print(float("3.5") * 2)', 'print("Age: " + str(19))', "print(int(3.9))"),
          output: "43\n7.0\nAge: 19\n3\n",
          explanation: "int(\"42\") turns the text into the number 42. str(19) turns a number into text, so it can be joined with other text. int(3.9) drops the .9 and gives 3.",
        }, { note: { kind: "warning", text: "\"40\" + 2 is an error, because Python will not add text and a number. Convert first: int(\"40\") + 2." } }),
        sec("Division", ["Python has three division operators. / always gives a decimal number. // gives the whole part, and % gives the remainder."], {
          title: "Three kinds of division",
          code: prog("print(7 / 2, 7 // 2, 7 % 2)", "print(-7 // 2)"),
          output: "3.5 3 1\n-4\n",
          explanation: "7 / 2 keeps the fraction. 7 // 2 is the whole part, 3, and 7 % 2 is the remainder, 1. For -7 // 2, Python rounds down to -4, which is the next lower whole number.",
        }, {
          note: {"kind":"tip","text":"Compare -7 // 2 with int(-7 / 2). Floor division rounds down to -4 while int truncates to -3."},
        }),
        sec("Decimal numbers are not exact", ["A computer stores decimal numbers in binary, so some of them are only very close to the real value."], {
          title: "0.1 + 0.2",
          code: prog("print(0.1 + 0.2)", "print(abs(0.1 + 0.2 - 0.3) < 1e-9)"),
          output: "0.30000000000000004\nTrue\n",
          explanation: "0.1 + 0.2 is very slightly more than 0.3. To compare decimal numbers, check that the difference is tiny. abs gives the size of a number without its sign, and 1e-9 means 0.000000001.",
        }, {
          note: {"kind":"note","text":"This is true in every language."},
        }),
      ],
      takeaways: ["Python has int, float, str, bool and None as its basic types, and collections for many values.", "You do not write the type. The value carries it, and a name can later refer to another type.", "Write constants in CAPITAL letters, by agreement.", "Use int(), float() and str() to convert. / gives a decimal, and // gives the whole part."],
      mistakes: ["Adding a string and a number without converting, as in \"40\" + 2.", "Comparing decimal numbers with ==.", "Expecting // to move toward zero for negative numbers. It rounds down.", "Writing true or none in small letters. They are True and None."],
      check: [
        q("What is 7 // 2 in Python?", ["3.5", "3", "4", "2"], 1, "Floor division gives the whole part of the answer."),
        q("What does 7 / 2 give?", ["3", "3.5", "4", "An error"], 1, "/ always produces a decimal number (float)."),
        q("What happens with int(\"abc\")?", ["Returns 0", "Raises ValueError", "Returns None", "Returns 'abc'"], 1, "The text is not a valid whole number."),
        q("After x = 5 and then x = \"five\", what is the type of x?", ["int", "str", "An error happens", "float"], 1, "A name can refer to a new value of a different type. The type belongs to the value."),
      ],
    }),
    lesson("input-output", "Input and output with input() and f-strings", 12, {
      summary: "input() reads a line that the user types, and print writes output. In this lesson you read text and numbers from the user, and use f-strings to put values into sentences.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Input", "Data that goes into a program, for example typed on the keyboard."],
          ["Output", "Data that comes out of a program, for example text on the screen."],
          ["input()", "A function that reads one line of text from the user."],
          ["split()", "A string method that cuts a line into pieces, at each space."],
          ["f-string", "Text with an f in front of the quotes. Values in { } are filled in."],
        ])),
        sec("Reading text", ["input() waits for the user to type a line and press Enter. It always gives back text (a str), even if the user types digits."], {
          title: "A name",
          code: prog("name = input()", 'print("Hello,", name)'),
          input: "Asha\n",
          output: "Hello, Asha\n",
          explanation: "The user types Asha. input() gives back the text Asha, and name refers to it.",
        }, { note: { kind: "tip", text: "You can show a question first: input(\"Your name: \"). The text inside the brackets is printed before the program waits." } }),
        sec("Reading numbers", ["Because input() gives text, convert it with int() or float() before you calculate with it."], {
          title: "Sum of two numbers",
          code: prog("a = int(input())", "b = int(input())", "print(a + b)"),
          input: "3\n4\n",
          output: "7\n",
          explanation: "Each input() reads one line. int() turns the text into a number, so a + b adds them. Without int(), \"3\" + \"4\" would join the texts into 34.",
        }, { note: { kind: "warning", text: "If the user types something that is not a number, int() stops the program with a ValueError." } }),
        sec("Several numbers on one line", ["Often the user types many numbers on one line, with spaces between them. Split the line, and convert each piece."], {
          title: "split and map",
          code: prog("a, b = map(int, input().split())", "print(a + b)"),
          input: "3 4\n",
          output: "7\n",
          explanation: "input() reads the line 3 4. split() cuts it into the pieces 3 and 4. map(int, ...) turns each piece into a number, and a, b = ... gives one to each name.",
        }, {
          bullets: [
            "input() reads the whole line as one text.",
            "split() cuts the text at the spaces into a list of pieces.",
            "map(int, pieces) applies int to every piece.",
            "a, b = ... puts the first piece in a and the second in b.",
          ],
        }),
        sec("Formatting with f-strings", ["Put an f before the opening quote, and write names or calculations inside braces { }. Python fills in their values."], {
          title: "f-strings",
          code: prog('name = "Ravi"', "cgpa = 8.456", 'print(f"{name} scored {cgpa:.2f}")', 'print(f"[{42:5d}] [{42:<5d}] [{42:05d}]")'),
          output: "Ravi scored 8.46\n[   42] [42   ] [00042]\n",
          explanation: "{cgpa:.2f} rounds to two digits after the point. {42:5d} uses 5 places and pushes the number to the right. :<5d pushes it to the left, and :05d fills the empty places with zeros.",
        }, {
          syntax: { label: "Pattern", code: 'f"text {value:format} text"' },
          table: { headers: ["Format", "Meaning", "Example (for 3.14159 or 42)"], rows: [
            [":.2f", "Two digits after the decimal point", "3.14"],
            [":5d", "A whole number in 5 places, to the right", "   42"],
            [":<5d", "The same, pushed to the left", "42   "],
            [":05d", "Filled with zeros", "00042"],
            [":,", "Commas between thousands", "1,234,567"],
          ] },
          note: { kind: "tip", text: "f-strings are the clearest way to build a sentence from values. Prefer them to joining text with +." },
        }),
      ],
      takeaways: ["input() always gives back text. Convert it with int() or float().", "Use map(int, input().split()) to read several numbers from one line.", "f-strings put values straight into text. :.2f keeps two decimals.", "input(\"question\") shows a question before it waits."],
      mistakes: ["Adding two input() values without converting, which joins the texts.", "Forgetting the f before the quotes, so {name} is printed as it is.", "Using int() on text that is not a whole number, such as 3.5.", "Writing a, b = input().split() and then calculating with a and b, which are still text."],
      check: [
        q("What type does input() return?", ["int", "str", "float", "It depends on the text"], 1, "It always returns text, even if the user types digits."),
        q("What does f\"{3.14159:.2f}\" produce?", ["3.14159", "3.14", "3.1", "3"], 1, ".2f keeps two digits after the decimal point."),
        q("What does input().split() give for the line 3 4?", ["The number 7", "The pieces \"3\" and \"4\"", "The text 3 4 only", "An error"], 1, "split cuts the line at the spaces. The pieces are still text."),
        q("What is \"3\" + \"4\" in Python?", ["7", "34", "An error", "3 4"], 1, "+ joins two texts, so the result is the text 34."),
      ],
    }),
    lesson("operators", "Operators and expressions", 12, {
      summary: "Operators are symbols (and a few words) that work on values. In this lesson you learn the arithmetic, comparison, logical and assignment operators, how + and * work with text, and the order in which Python works out an expression.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Operator", "A symbol or word that does something with values, such as + or and."],
          ["Operand", "A value that an operator works on. In 2 + 3, the operands are 2 and 3."],
          ["Expression", "A piece of code that gives a value, such as 2 + 3 * 4."],
          ["bool", "A type with only two values: True and False. Comparisons give a bool."],
          ["list", "A row of values in square brackets, such as [1, 2]. A later module explains it."],
        ])),
        sec("Arithmetic operators", ["Arithmetic operators do the maths. Python has two extras that C does not have: ** for a power and // for floor division."], {
          title: "Division, remainder and order",
          code: prog("total = 47", "print(total // 10, total % 10)", "print(2 + 3 * 4)", "print(2 ** 10)"),
          output: "4 7\n14\n1024\n",
          explanation: "47 // 10 gives 4, and the remainder is 7. In the second line, 3 * 4 is worked out first, so the answer is 14, not 20. 2 ** 10 is 2 multiplied by itself ten times.",
        }, {
          table: { headers: ["Operator", "Name", "Example", "Result"], rows: [
            ["+", "Addition", "7 + 2", "9"],
            ["-", "Subtraction", "7 - 2", "5"],
            ["*", "Multiplication", "7 * 2", "14"],
            ["/", "Division (decimal)", "7 / 2", "3.5"],
            ["//", "Floor division", "7 // 2", "3"],
            ["%", "Remainder", "7 % 2", "1"],
            ["**", "Power", "2 ** 3", "8"],
          ] },
          note: { kind: "warning", text: "^ is not the power operator in Python. 2 ^ 3 is a different operation. Use ** for a power." },
        }),
        sec("Comparison operators", ["Comparison operators compare two values. The result is a bool: True or False, with a capital first letter. You can also chain them, as in 0 < x < 10."], {
          title: "True and False",
          code: prog("marks = 62", "print(marks >= 50)", "print(marks > 80)", "print(0 < marks < 100)"),
          output: "True\nFalse\nTrue\n",
          explanation: "62 is at least 50, so the first line prints True. 62 is not above 80, so the second prints False. The third checks that 62 is between 0 and 100.",
        }, {
          table: { headers: ["Operator", "Meaning", "Example", "Result"], rows: [
            ["==", "Equal to", "5 == 5", "True"],
            ["!=", "Not equal to", "5 != 5", "False"],
            [">", "Greater than", "7 > 3", "True"],
            ["<", "Less than", "7 < 3", "False"],
            [">=", "Greater than or equal to", "5 >= 5", "True"],
            ["<=", "Less than or equal to", "7 <= 3", "False"],
          ] },
          note: { kind: "warning", text: "A single = stores a value. Use == to compare. Writing if x = 5 is a syntax error." },
        }),
        sec("Logical operators", ["Python uses words for logic: and, or and not. Many values count as False when used in a condition: 0, 0.0, an empty text, an empty list and None. Everything else counts as True."], {
          title: "Combining conditions",
          code: prog("marks = 62", "print(marks >= 50 and marks < 80)", "print(marks < 40 or marks > 90)", "print(not marks > 80)", 'print(bool(0), bool(""), bool([]), bool("0"))'),
          output: "True\nFalse\nTrue\nFalse False False True\n",
          explanation: "62 is between 50 and 80, so the and line is True. It is neither below 40 nor above 90, so the or line is False. not turns False into True. The last line shows that 0, an empty text and an empty list are False, while the text \"0\" is True.",
        }, {
          table: { headers: ["Operator", "Meaning", "Example"], rows: [
            ["and", "True when both sides are True", "a > 1 and b > 1"],
            ["or", "True when at least one side is True", "a > 1 or b > 1"],
            ["not", "Turns True into False and False into True", "not a > 1"],
          ] },
          note: { kind: "note", text: "In a and b, if a is False, Python does not even check b. This is called short-circuiting." },
        }),
        sec("Assignment shortcuts", ["Assignment operators store a value in a name. The shortcuts change a variable in place."], {
          title: "+= and friends",
          code: prog("x = 5", "x += 3", "x *= 2", "x -= 1", "print(x)"),
          output: "15\n",
          explanation: "x starts at 5. After x += 3 it is 8. After x *= 2 it is 16. After x -= 1 it is 15.",
        }, {
          table: { headers: ["Operator", "Example", "Same as"], rows: [
            ["=", "x = 5", "Store 5 in x"],
            ["+=", "x += 3", "x = x + 3"],
            ["-=", "x -= 3", "x = x - 3"],
            ["*=", "x *= 3", "x = x * 3"],
            ["/=", "x /= 3", "x = x / 3"],
            ["//=", "x //= 3", "x = x // 3"],
            ["%=", "x %= 3", "x = x % 3"],
          ] },
          note: { kind: "warning", text: "Python has no ++ or --. Write x += 1 to add one." },
        }),
        sec("+ and * with text", ["With numbers, + adds. With text, + joins the pieces and * repeats the text. Python will not join text and a number without a conversion."], {
          title: "Joining and repeating",
          code: prog('print("Total: " + str(5) + str(3))', 'print("Total: " + str(5 + 3))', 'print("-" * 10)', 'print("ab" * 3)'),
          output: "Total: 53\nTotal: 8\n----------\nababab\n",
          explanation: "In the first line the numbers are turned into text, then joined: 53. In the second line 5 + 3 is worked out first, so the answer is 8. \"-\" * 10 repeats a dash ten times.",
        }, { note: { kind: "tip", text: "To put numbers in a sentence, an f-string is easier: f\"Total: {5 + 3}\"." } }),
        sec("== versus is", ["== asks whether two values are equal. is asks whether they are the very same object in memory."], {
          title: "Equal but not identical",
          code: prog("a = [1, 2]", "b = [1, 2]", "print(a == b, a is b, a is not None)"),
          output: "True False True\n",
          explanation: "The two lists hold equal values, so == is True. They are two separate objects, so is is False. a is not None is True because a refers to a list.",
        }, {
          note: {"kind":"note","text":"Use == for values, and use is only to compare with None."},
        }),
        sec("Order of operators and the conditional expression", ["Python works out some operators before others, like in maths. The table goes from first to last. A conditional expression picks one of two values."], {
          title: "The larger of two numbers",
          code: prog("a = 12", "b = 7", "bigger = a if a > b else b", "print(bigger)"),
          output: "12\n",
          explanation: "12 > 7 is True, so the value before if is chosen. bigger becomes 12.",
        }, {
          syntax: { label: "Conditional expression", code: "value_if_true if condition else value_if_false" },
          table: { headers: ["Order", "Operators", "Meaning"], rows: [
            ["1", "( )", "Brackets first"],
            ["2", "**", "Power"],
            ["3", "* / // %", "Multiply, divide, remainder"],
            ["4", "+ -", "Add, subtract"],
            ["5", "< <= > >= == != is", "Comparisons"],
            ["6", "not", "NOT"],
            ["7", "and", "AND"],
            ["8", "or", "OR"],
            ["9", "= += -= and so on", "Assignment, last"],
          ] },
          note: { kind: "tip", text: "When you are not sure about the order, use brackets. They cost nothing and make your meaning clear." },
        }),
      ],
      takeaways: ["// gives the whole part, % the remainder and ** a power.", "Comparisons give True or False, and can be chained: 0 < x < 10.", "Logic uses the words and, or and not. 0, empty values and None count as False.", "Use x += 1, because Python has no ++.", "Use == for values and is only to compare with None."],
      mistakes: ["Writing x++ or x--. They are not Python.", "Using ^ for a power. Use **.", "Using is to compare numbers or text. Use ==.", "Joining text and a number with +, as in \"Total: \" + 5. Convert with str(), or use an f-string."],
      check: [
        q("What does 17 % 5 give?", ["3", "2", "3.4", "0"], 1, "17 is 3 times 5, plus 2 left over. The remainder is 2."),
        q("What does 0 < x < 10 mean?", ["A syntax error", "x is greater than 0 and less than 10", "x equals 0 or 10", "x is 0"], 1, "Chained comparisons check each pair, so both parts must be true."),
        q("Which of these counts as False?", ["[0]", "\"0\"", "[]", "-1"], 2, "An empty list is False. A list or text with something inside is True."),
        q("When should you use is?", ["Comparing numbers", "Checking x is None", "Comparing text", "Comparing lists"], 1, "is checks identity, which is right for the single None object."),
      ],
    }),
  ],
};
