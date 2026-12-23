import { lesson, q, sec, type TrackModule } from "../types";
import { prog, terms } from "../lesson-kit";

// Reference-page layout, the same as C, Java and Python: Key terms first, one topic per section, an example with its output, then key points,
// mistakes and questions. Every example's output is checked on the real runner (scripts/verify-lessons.mts --track javascript --module js-basics).
export const jsBasics: TrackModule = {
  key: "js-basics",
  title: "JavaScript basics",
  summary: "What JavaScript is and how it differs from Java, how to install Node.js and an editor, the syntax rules, how a program is run; variables, types and decisions.",
  lessons: [
    lesson("what-is-js", "What is JavaScript and where is it used?", 8, {
      summary: "JavaScript is the programming language of the web browser. In this lesson you learn what JavaScript is, how it runs, and where it is used.",
      sections: [
        sec("What is JavaScript?", [
          "JavaScript is a programming language that every web browser understands. Brendan Eich created it at Netscape in 1995, in only ten days.",
          "It was first made to make web pages react to clicks and typing, without asking the server every time. Today it also runs outside the browser, on servers, thanks to Node.js.",
        ], undefined, { note: { kind: "tip", text: "JavaScript and Java share part of a name for marketing reasons from 1995. They are different languages, made by different people, with different rules." } }),
        sec("Key terms", ["These words come up in every lesson."], undefined, terms([
          ["Browser", "The program that shows web pages, such as Chrome or Firefox. It can run JavaScript."],
          ["Engine", "The part of the browser that reads and runs JavaScript. Chrome's is called V8."],
          ["Node.js", "A program that runs JavaScript outside a browser, for example on your own computer or a server."],
          ["Script", "A piece of JavaScript code, often in a file ending with .js."],
          ["DOM", "The Document Object Model: the browser's picture of the page, which JavaScript can read and change."],
        ])),
        sec("How JavaScript runs", ["There is no separate compile step that you run by hand. The engine reads the code and runs it."], {
          title: "A JavaScript program is only text",
          code: prog('console.log("I am a JavaScript program.");'),
          output: "I am a JavaScript program.\n",
          explanation: "This one line is a complete program. console.log shows the words, either in the browser's developer console or in a terminal, with Node.js.",
        }, {
          bullets: [
            "In a browser, a <script> tag in an HTML page loads a JavaScript file, and the browser's engine runs it.",
            "With Node.js, you save the code in a .js file and run it with the node command, with no browser at all.",
            "Either way, the engine reads the code and runs it. There is no separate file like C's .exe or Java's .class that you run afterward.",
          ],
        }),
        sec("Features of JavaScript", ["These are the reasons JavaScript is used almost everywhere on the web."], undefined, {
          bullets: [
            "Runs in every browser, with no install needed by the visitor.",
            "Dynamically typed: you do not write the type of a variable.",
            "Event-driven: code reacts to clicks, typing and other events.",
            "Now also runs outside the browser, with Node.js, for servers and tools.",
            "A huge ecosystem of ready-made packages through npm.",
          ],
        }),
        sec("Where is JavaScript used?", ["JavaScript began in the browser, and it has since spread to many other places."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Web pages", "Menus, forms, animations and anything that reacts without reloading the page."],
            ["Web apps", "React, Vue and Angular build whole apps in the browser."],
            ["Servers", "Node.js runs JavaScript on the server, often with Express."],
            ["Mobile apps", "React Native builds phone apps from JavaScript."],
            ["Tools", "Many code editors and build tools, such as VS Code, are themselves written in JavaScript."],
          ] },
        }),
        sec("Why learn JavaScript?", ["JavaScript is the only language that every browser runs natively, which makes it a safe first or second language to learn."], undefined, {
          bullets: [
            "It is needed for almost any web page that does more than show text.",
            "The same language now covers the browser, the server and even mobile apps.",
            "Companies hiring for web development ask for JavaScript constantly.",
          ],
        }),
      ],
      takeaways: ["JavaScript runs in every web browser and, with Node.js, outside it too.", "It was created by Brendan Eich at Netscape in 1995.", "There is no separate compile step you run by hand. The engine reads and runs the code.", "JavaScript is used for web pages, web apps, servers and even mobile apps."],
      mistakes: ["Thinking JavaScript and Java are the same language because of the name.", "Thinking JavaScript only runs inside a browser. Node.js runs it anywhere.", "Expecting a .exe or .class file, as C or Java make. JavaScript has no such extra step."],
      check: [
        q("Who created JavaScript?", ["Brendan Eich", "James Gosling", "Dennis Ritchie", "Guido van Rossum"], 0, "Brendan Eich created JavaScript at Netscape in 1995."),
        q("What runs JavaScript outside a browser?", ["HTML", "CSS", "Node.js", "SQL"], 2, "Node.js lets JavaScript run on a server or your own computer, with no browser."),
        q("Are JavaScript and Java the same language?", ["Yes, JavaScript is a small version of Java", "No, they are different languages with similar names", "Yes, but JavaScript is newer", "No, JavaScript came first"], 1, "They share part of a name for historical reasons, but they are unrelated languages."),
        q("Which of these is a common use of JavaScript?", ["Making a web page react to a click", "Only storing files on disk", "Only designing a logo", "Only sending email"], 0, "JavaScript is built to react to events such as clicks and typing."),
      ],
    }),
    lesson("js-vs-java", "JavaScript compared with Java", 8, {
      summary: "JavaScript and Java share part of a name, but they are different languages. In this lesson you compare them side by side and see the same small program in both.",
      sections: [
        sec("Key terms", ["You need these words to read the comparison."], undefined, terms([
          ["Dynamically typed", "The value carries the type, and you do not write it. JavaScript works this way."],
          ["Statically typed", "You write the type, and the compiler checks it before the program runs. Java works this way."],
          ["Interpreted", "The code is read and run directly, with no separate compiled file. JavaScript works this way in practice."],
        ])),
        sec("Why the similar name?", ["In 1995, Netscape named its new language JavaScript partly to ride on the popularity of Java, which was new at the time. The two languages are not related: different creators, different rules, different uses."], undefined, { note: { kind: "tip", text: "A common saying: JavaScript is to Java what a car is to a carpet. The names sound alike, but that is nearly all they share." } }),
        sec("JavaScript side by side with Java", ["The table shows the differences you will notice first."], undefined, {
          table: { headers: ["Feature", "Java", "JavaScript"], rows: [
            ["Created by", "James Gosling, 1995", "Brendan Eich, 1995"],
            ["Typing", "Static: every variable has a fixed type", "Dynamic: the value carries the type"],
            ["Runs on", "The JVM, after compiling to bytecode", "A browser's engine, or Node.js, with no separate compiled file"],
            ["Where code lives", "Always inside a class", "Can be written directly, with no class needed"],
            ["Declaring a variable", "int age = 20;", "let age = 20;"],
            ["Printing", "System.out.println(x);", "console.log(x);"],
            ["Used mainly for", "Backends, Android, enterprise software", "Web pages, web apps, and servers with Node.js"],
          ] },
        }),
        sec("The same program in both", ["Here is a program that prints one line, written in JavaScript. Below it is the same program in Java."], {
          title: "Printing in JavaScript",
          code: prog('console.log("Written in JavaScript, not Java.");'),
          output: "Written in JavaScript, not Java.\n",
          explanation: "One line is the whole program, with no class and no compiling step to run by hand.",
        }, { syntax: { label: "The same program in Java", code: prog("public class Main {", "    public static void main(String[] args) {", '        System.out.println("Written in JavaScript, not Java.");', "    }", "}").trimEnd() } }),
        sec("Which one should I learn first?", ["Both are useful, and many people learn both."], undefined, {
          bullets: [
            "Learn JavaScript if you want to build web pages or web apps, which is where it is needed everywhere.",
            "Learn Java if you want Android apps, enterprise backends, or if your college teaches it.",
            "The two are different enough that learning one does not teach you the other, but ideas such as variables, loops and functions carry over.",
          ],
        }),
      ],
      takeaways: ["JavaScript and JavaScript's name come from 1995 marketing. The languages are unrelated.", "JavaScript is dynamically typed. Java is statically typed.", "JavaScript needs no class and no separate compile step. Java needs both.", "JavaScript runs in browsers and with Node.js. Java runs on the JVM."],
      mistakes: ["Assuming that knowing Java means you already know JavaScript.", "Expecting JavaScript code to need a class, the way Java does.", "Confusing Java's int, double and so on with JavaScript, which has only one number type."],
      check: [
        q("Is JavaScript a smaller version of Java?", ["Yes", "No, they are unrelated languages with similar names", "Yes, but only in the browser", "No, Java came from JavaScript"], 1, "They share part of a name from 1995, but they are different languages."),
        q("Which is true of JavaScript, but not Java?", ["Code can run with no class around it", "It has a main method", "It is compiled to bytecode", "Every variable has a fixed type"], 0, "JavaScript code can be written directly, with no class required."),
        q("Which keyword declares a variable in JavaScript?", ["int", "let", "var only", "dim"], 1, "let (and const) are the usual ways. var is older."),
        q("What kind of typing does JavaScript use?", ["Static typing, like Java", "Dynamic typing: the value carries the type", "No typing at all, values have no type", "Only numbers have a type"], 1, "A JavaScript value carries its own type, and a name can later hold a different type of value."),
      ],
    }),
    lesson("setup-js", "Install Node.js and an editor", 12, {
      summary: "You need an editor, and a way to run JavaScript. In this lesson you install Node.js, check that it works, and run your first script.",
      sections: [
        sec("What do you need?", [
          "A JavaScript file can run two ways: inside a browser, or with Node.js from a terminal. This course uses Node.js so you can run and test code directly.",
        ], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            ["Browser", "Runs JavaScript inside a web page, and has a developer console to try code.", "Chrome, Firefox, Edge"],
            ["Node.js", "Runs JavaScript from the terminal, with no browser.", "Node.js 20 or newer"],
            ["Editor", "The program where you type your code.", "VS Code"],
          ] },
        }),
        sec("Try it with no install", ["Open any browser, press F12 (or right-click a page and choose Inspect), and go to the Console tab. Type console.log(2 + 2) and press Enter. You will see 4."], undefined, { note: { kind: "tip", text: "The browser console is a quick way to try one line of JavaScript, with nothing to install." } }),
        sec("Install Node.js on Windows, macOS and Linux", ["Node.js installs the same way on every system."], undefined, {
          bullets: [
            "Open nodejs.org and download the LTS (long-term-support) version for your system.",
            "Windows: run the .msi installer and keep the default options.",
            "macOS: run the .pkg installer, or type brew install node if you use Homebrew.",
            "Linux (Ubuntu or Debian): sudo apt install nodejs npm",
          ],
        }),
        sec("Check the installation", ["Open a new terminal and type the commands below. Each should print a version number."], undefined, {
          syntax: { code: "node --version\nnpm --version" },
          table: { headers: ["You see", "It means"], rows: [
            ["A version number, such as v20.11.0", "Node.js is installed and ready."],
            ["'node' is not recognized (Windows)", "Node.js is not installed, or you have not opened a new terminal since installing it."],
            ["node: command not found (macOS, Linux)", "Node.js is not installed."],
          ] },
          note: { kind: "note", text: "npm, the Node Package Manager, installs with Node.js automatically. It installs ready-made packages for your projects." },
        }),
        sec("Pick an editor", ["Any text editor can write JavaScript, but a good editor catches mistakes as you type."], undefined, {
          bullets: [
            "VS Code: free, light, and the most common choice for JavaScript.",
            "VS Code's own integrated terminal lets you run node without switching windows.",
          ],
        }),
        sec("Run your first script", ["Save the line below in a file named hello.js. Then run it with Node.js."], {
          title: "Your first test script",
          code: prog('console.log("My Node.js works!");'),
          output: "My Node.js works!\n",
          explanation: "If you see this line, your setup is complete. If Node.js finds an error, it names the file and the line number.",
        }, {
          bullets: [
            "Open the terminal and move to the folder of the file with the cd command.",
            "Run it with node hello.js.",
          ],
          syntax: { label: "Run the file", code: "node hello.js" },
        }),
      ],
      takeaways: ["Install Node.js from nodejs.org. It brings npm with it.", "Check the install with node --version and npm --version.", "Run a script with node hello.js.", "The browser's developer console (F12) is a quick way to try one line, with no install."],
      mistakes: ["Forgetting to open a new terminal after installing Node.js.", "Trying to run node file.js from the wrong folder.", "Confusing the browser console with a terminal running Node.js. They are two separate places to run JavaScript."],
      check: [
        q("Which command checks that Node.js is installed?", ["node --version", "install node", "run node", "node check"], 0, "node --version prints the version when Node.js is installed and on the PATH."),
        q("Which command runs the file hello.js with Node.js?", ["node hello.js", "run hello.js", "js hello.js", "node compile hello.js"], 0, "Give the node command the file name."),
        q("What installs automatically with Node.js?", ["npm, the package manager", "A browser", "Visual Studio Code", "Java"], 0, "npm comes bundled with the Node.js installer."),
        q("Where can you try one line of JavaScript with no install?", ["A browser's developer console", "Notepad", "A PDF reader", "A spreadsheet"], 0, "Press F12 in a browser and use its Console tab."),
      ],
    }),
    lesson("js-syntax", "JavaScript syntax: the rules of writing JavaScript", 12, {
      summary: "Syntax means the rules of writing code. In this lesson you learn statements, blocks, names, case sensitivity, comments, and how to read an error message.",
      sections: [
        sec("Key terms", ["Learn these words first. They are used in every lesson from here on."], undefined, terms([
          ["Statement", "One instruction. A semicolon is often added at the end, though JavaScript can sometimes add it for you."],
          ["Block", "A group of statements inside braces { }."],
          ["Keyword", "A word with a fixed meaning in JavaScript, such as let, if or function."],
          ["Identifier", "A name that you choose, for example for a variable."],
          ["console.log", "A ready-made command that prints a value. The next lessons explain it fully."],
        ])),
        sec("Statements and semicolons", ["A statement is one instruction. JavaScript lets you leave the semicolon off in many cases, because it tries to add one for you at the end of a line. This can go wrong, so write the semicolon yourself."], {
          title: "Statements",
          code: prog('console.log("Line one");', 'console.log("Line two");'),
          output: "Line one\nLine two\n",
          explanation: "Two statements run, each ending with a semicolon.",
        }, { note: { kind: "warning", text: "Automatic semicolon insertion can silently break a line that starts with (, [ or a template literal on the next line. Always write your own semicolons." } }),
        sec("Blocks", ["Braces { } group statements into a block, for example the body of an if or a function."], {
          title: "A block",
          code: prog("const age = 20;", "if (age >= 18) {", '  console.log("adult");', '  console.log("can vote");', "}", 'console.log("done");'),
          output: "adult\ncan vote\ndone\n",
          explanation: "The two indented lines inside the braces run only when the condition is true. The last line is outside the block, so it always runs.",
        }),
        sec("Names and keywords", ["A name can use letters, digits, the underscore _ and the dollar sign $. These rules decide whether a name is allowed."], undefined, {
          table: { headers: ["Rule", "Allowed", "Not allowed"], rows: [
            ["Letters, digits, _ and $ only", "total_marks", "total-marks"],
            ["Does not start with a digit", "marks2", "2marks"],
            ["No spaces", "totalMarks", "total marks"],
            ["Is not a keyword", "count", "let"],
          ] },
          note: { kind: "tip", text: "The usual style is camelCase: totalMarks, not total_marks." },
        }),
        sec("JavaScript is case sensitive", ["Capital and small letters are different. marks and Marks are two different names, and Console.log is not the same as console.log."], {
          title: "marks and Marks are different",
          code: prog("let marks = 80;", "let Marks = 90;", "console.log(marks, Marks);"),
          output: "80 90\n",
          explanation: "marks and Marks are two different variables. marks holds 80 and Marks holds 90.",
        }, { note: { kind: "warning", text: "Writing Console.log with a capital C is a mistake. JavaScript reports: Console is not defined." } }),
        sec("Comments", ["A comment is a note for people, and JavaScript skips it."], {
          title: "Comments are ignored",
          code: prog("// show the message", 'console.log("Comments are ignored.");', "/* console.log(\"This line is skipped.\"); */"),
          output: "Comments are ignored.\n",
          explanation: "A line that starts with // is a comment, and text inside /* ... */ is skipped too, so the second console.log never runs.",
        }, { syntax: { code: "// a comment on one line\n/* a comment on\n   many lines */" } }),
        sec("Reading an error message", ["When JavaScript finds a mistake, it stops and prints a message that names the kind of error, the file and the line."], undefined, {
          syntax: { label: "Example message", code: "/path/to/hello.js:3\nconsole.log(\"Hi\")\n^\n\nSyntaxError: missing ) after argument list" },
          note: { kind: "tip", text: "Read the last useful line, SyntaxError here, first. Then look at the line number it names." },
        }),
      ],
      takeaways: ["Write a semicolon at the end of each statement, even though JavaScript sometimes adds one for you.", "Braces { } group statements into a block.", "Names use letters, digits, _ and $, and are never keywords.", "JavaScript is case sensitive: marks and Marks are different."],
      mistakes: ["Relying on automatic semicolons and being surprised when a line breaks.", "Writing Console.log with a capital C.", "Starting a variable name with a digit, or using a keyword such as let as a name."],
      check: [
        q("Which braces group statements into a block in JavaScript?", ["( )", "{ }", "[ ]", "< >"], 1, "Curly braces group statements into a block, as in if (x) { ... }."),
        q("Which of these is a valid variable name?", ["totalMarks", "2marks", "let", "total marks"], 0, "A name cannot start with a digit, cannot contain a space, and cannot be a keyword such as let."),
        q("Are marks and Marks the same variable in JavaScript?", ["Yes, capital letters do not matter", "No, JavaScript is case sensitive", "Yes, but only inside a function", "Only if both are numbers"], 1, "JavaScript treats capital and small letters as different, so these are two separate names."),
        q("Why should you write your own semicolons, instead of relying on JavaScript?", ["Semicolons are required for comments", "Automatic semicolon insertion can break some lines unexpectedly", "JavaScript never adds them", "It makes the code run faster"], 1, "Automatic insertion has edge cases that silently change what the code means."),
      ],
    }),
    lesson("running-js", "Running JavaScript", 10, {
      summary: "Run your first JavaScript program in a browser or with Node.js. Print a message and a calculation, then see how the order of the lines affects the result.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Script", "A piece of JavaScript code, often saved in a file ending with .js."],
          ["console.log", "A ready-made command that prints a value to the console or terminal."],
          ["Expression", "A piece of code that gives a value, such as 2 + 3."],
        ])),
        sec("Where it runs", ["JavaScript can run in a browser or on a computer with Node.js."], {
          title: "Hello, JavaScript",
          code: prog('console.log("Hello, JavaScript");', 'console.log(2 + 3, "is five");'),
          output: "Hello, JavaScript\n5 is five\n",
          explanation: "Each console.log writes one line.",
        }, {
          table: {"headers":["Expression","Result"],"rows":[["2 + 3","5"],["\"2\" + \"3\"","\"23\""],["Number(\"2\") + 3","5"]]},
          note: {"kind":"tip","text":"Compare console.log(2 + 3) with console.log(\"2\" + \"3\"). Which one prints 23?"},
          syntax: {"label":"Terminal","code":"node file.js"},
          bullets: [
            "In a browser, open the developer console and enter the example.",
            "With Node.js, save the example as file.js and run the command below.",
            "Use console.log() to display text or the result of an expression.",
          ],
        }),
        sec("Comments and order", ["// starts a one-line comment and /* ... */ spans lines."], {
          title: "Top to bottom",
          code: prog("// the code below runs in order", "const year = 2026;", 'console.log("Year:", year);'),
          output: "Year: 2026\n",
          explanation: "year is created first and then read.",
        }, {
          syntax: {"label":"Syntax","code":"// Explain a decision on one line\n/* A longer comment */"},
          note: {"kind":"note","text":"JavaScript runs top to bottom, one statement after another, so a value must exist before the line that uses it."},
        }),
      ],
      takeaways: ["JavaScript runs in browsers and in Node.js.", "console.log prints values for you to see.", "Code runs top to bottom."],
      mistakes: ["Using a variable before the line that creates it.", "Mixing up the browser console with the terminal.", "Forgetting the quotes around text."],
      check: [
        q("Which tool runs JavaScript outside the browser?", ["Node.js", "HTML", "CSS", "SQL"], 0, "Node.js runs JavaScript on the server and the command line."),
        q("What does console.log do?", ["Saves a file", "Prints a value", "Stops the program", "Creates a variable"], 1, "It writes to the console."),
        q("How does a one-line comment start?", ["#", "//", "--", "<!--"], 1, "// starts a comment."),
      ],
    }),
    lesson("variables-types-js", "Variables and types", 12, {
      summary: "Use const for values that do not change and let for values that do. JavaScript values have types, and a few of its type rules surprise beginners.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Variable", "A name that refers to a value."],
          ["const", "Declares a name that cannot be made to refer to a different value."],
          ["let", "Declares a name that can be reassigned."],
          ["typeof", "An operator that gives the type of a value, as text."],
        ])),
        sec("const and let", ["const creates a name that cannot be pointed at a new value, and let allows reassignment."], {
          title: "Types",
          code: prog('const name = "Asha";', "let score = 80;", "score = score + 5;", "console.log(name, score);", "console.log(typeof name, typeof score, typeof true, typeof undefined);"),
          output: "Asha 85\nstring number boolean undefined\n",
          explanation: "score can change because it is declared with let.",
        }, {
          syntax: {"label":"Syntax","code":"const price = 10;\nlet quantity = 2;\nquantity += 1;"},
          bullets: [
            "Prefer const and use let only when the value must change.",
            "Avoid the older var, which has confusing scope rules.",
            "The main types are number (integers and decimals share one type), string, boolean, undefined (no value yet), null (deliberately empty), object and symbol. typeof tells you the type of a value.",
          ],
        }),
        sec("Equality and conversion", ["Use === and !==, which compare value and type. == converts types first and gives odd results, such as 0 == \"\" being true."], {
          title: "Strict equality",
          code: prog('console.log(5 === "5", 5 == "5");', 'console.log(Number("42") + 1, Number("abc"));', "console.log(0.1 + 0.2 === 0.3);"),
          output: "false true\n43 NaN\nfalse\n",
          explanation: "=== says false for number versus string while == says true. Number(\"abc\") is NaN.",
        }, {
          syntax: {"label":"Syntax","code":"Number(\"5\") === 5"},
          bullets: [
            "Number(\"42\") converts text to a number and gives NaN when it cannot.",
            "NaN is never equal to anything, even itself; test with Number.isNaN.",
          ],
        }),
      ],
      takeaways: ["Prefer const, use let when a value must change.", "Compare with === and !==.", "Decimal numbers are approximate, so 0.1 + 0.2 is not exactly 0.3."],
      mistakes: ["Using var out of habit.", "Using == and being surprised by conversion.", "Comparing decimals with ===."],
      check: [
        q("Which keyword declares a value that is never reassigned?", ["let", "var", "const", "static"], 2, "const prevents reassignment."),
        q("What does typeof undefined return?", ["null", "\"undefined\"", "\"object\"", "0"], 1, "typeof returns the string \"undefined\"."),
        q("Which operator compares value and type?", ["=", "==", "===", "=>"], 2, "=== is strict equality."),
      ],
    }),
    lesson("operators-conditions-js", "Operators and decisions", 12, {
      summary: "Operators calculate and compare. if, else and the ternary operator choose what to run. JavaScript also treats some values as false, which matters when you write conditions.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Operator", "A symbol that works on values, such as + or ===."],
          ["Condition", "A question with the answer true or false."],
          ["Truthy, falsy", "Values that count as true or false in a condition."],
          ["Ternary operator", "condition ? a : b, which picks one of two values in one expression."],
        ])),
        sec("Branching", ["if runs a block when a condition is true, else if checks another condition and else is the fallback."], {
          title: "Grade a score",
          code: prog("const marks = 72;", "let grade;", "if (marks >= 80) {", '  grade = "A";', "} else if (marks >= 60) {", '  grade = "B";', "} else {", '  grade = "C";', "}", "console.log(grade);", 'console.log(marks >= 40 ? "pass" : "fail");'),
          output: "B\npass\n",
          explanation: "72 is not 80 or more but is 60 or more, so the grade is B, and the ternary prints pass.",
        }, {
          table: {
            caption: "Trace a pass rule with a cutoff of 50",
            headers: ["Score","score >= 50","Branch taken"],
            rows: [
              ["49","False","else → Try again"],
              ["50","True","if → Pass"],
              ["51","True","if → Pass"],
            ],
          },
          syntax: {"label":"Syntax","code":"if (score >= 50) { console.log(\"Pass\"); }"},
          bullets: [
            "Combine conditions with && (and), || (or) and ! (not).",
            "The ternary condition ? a : b picks one of two values in a single expression.",
          ],
        }),
        sec("Truthy and falsy", ["In a condition, these values count as false: false, 0, \"\" (empty string), null, undefined and NaN."], {
          title: "Defaults",
          code: prog("const count = 0;", "console.log(count || 10);", "console.log(count ?? 10);", 'console.log("" ? "yes" : "no", "0" ? "yes" : "no");'),
          output: "10\n0\nno yes\n",
          explanation: "|| replaces the legitimate 0 while ?? keeps it. The empty string is falsy but the text \"0\" is truthy.",
        }, {
          syntax: {"label":"Syntax","code":"Boolean(0)     // false\nBoolean(\"0\")   // true"},
          note: {"kind":"note","text":"Everything else counts as true, including \"0\" and empty arrays. || and ?? give default values: name || \"guest\" uses the fallback for any falsy name, while ?? only for null or undefined."},
        }),
      ],
      takeaways: ["Use if, else if and else to choose a path.", "Falsy values: false, 0, empty string, null, undefined, NaN.", "?? only replaces null and undefined."],
      mistakes: ["Using || for a default when 0 or an empty string is valid.", "Using = instead of === in a condition.", "Assuming an empty array is falsy."],
      check: [
        q("Which value is falsy?", ["\"0\"", "[]", "0", "\"false\""], 2, "The number 0 is falsy."),
        q("What does a ?? b do?", ["Uses b when a is falsy", "Uses b when a is null or undefined", "Compares a and b", "Adds a and b"], 1, "?? checks only for null and undefined."),
        q("What does the ternary a ? b : c return when a is true?", ["a", "b", "c", "an error"], 1, "It returns the value after the question mark."),
      ],
    }),
  ],
};

export const jsFunctions: TrackModule = {
  key: "js-functions",
  title: "Loops and functions",
  summary: "Repeat work, package it in functions and understand scope and closures.",
  lessons: [
    lesson("loops-js", "Loops", 10, {
      summary: "Loops repeat work. Use for when you know how many times, while when you do not, and for...of to go through the items of a list.",
      sections: [
        sec("for, while and for...of", [
          "A classic for loop has a start, a condition and a step. while repeats as long as its condition holds, so something inside must eventually make it false. for...of gives each item of an array directly and is the clearest way to visit every element. break leaves a loop early and continue skips to the next round.",
        ], {
          title: "Three loops",
          code: 'for (let i = 1; i <= 3; i++) console.log("round", i);\nlet n = 3;\nwhile (n > 0) { n--; }\nconsole.log("n is", n);\nfor (const city of ["Hyderabad", "Pune", "Chennai"]) {\n  if (city === "Pune") continue;\n  console.log(city);\n}\n',
          explanation: "The for loop prints rounds 1 to 3, the while loop counts n down to 0, and for...of skips Pune. Output: round 1, round 2, round 3, n is 0, Hyderabad, Chennai.",
        }, {
          table: {
            caption: "Trace a loop that starts at 0 and repeats while i < 3",
            headers: ["i","Condition","Next step"],
            rows: [
              ["0","True","Run the body and increase i to 1."],
              ["1","True","Run the body and increase i to 2."],
              ["2","True","Run the body and increase i to 3."],
              ["3","False","Stop. The body ran three times."],
            ],
          },
          syntax: {"label":"Syntax","code":"for (const item of items) console.log(item);"},
        }),
        sec("Looping over objects and counting", ["Use Object.keys, Object.values or Object.entries to get arrays you can loop over with for...of."], undefined, {
          syntax: {"label":"Syntax","code":"for (const key of Object.keys(user)) console.log(key);"},
          bullets: [
            "A common pattern is a counter or an accumulator that is updated each round, such as a running total.",
            "Prefer array methods such as map and filter for transforming lists, which the data module covers next, and keep loops for work with side effects.",
          ],
        }),
      ],
      takeaways: ["Use for...of to visit every item.", "A while loop must change something so it can end.", "break leaves the loop, continue skips a round."],
      mistakes: ["Forgetting to change the variable in a while loop and looping forever.", "Using <= and running one round too many.", "Using for...in on arrays, which gives indexes as strings."],
      check: [
        q("Which loop visits each item of an array most directly?", ["for...of", "while", "do...never", "for...off"], 0, "for...of gives each element."),
        q("What does continue do?", ["Leaves the loop", "Skips to the next round", "Restarts the program", "Pauses"], 1, "continue jumps to the next iteration."),
        q("How many times does for (let i = 0; i < 3; i++) run?", ["2", "3", "4", "Forever"], 1, "i takes the values 0, 1 and 2."),
      ],
    }),
    lesson("functions-js", "Functions and arrow functions", 14, {
      summary: "A function packages code you can run many times with different inputs. JavaScript functions are values: you can store them, pass them to other functions and return them.",
      sections: [
        sec("Declaring and calling", ["function add(a, b) { return a + b; } declares a function. return sends a value back; without it the result is undefined."], {
          title: "Three ways",
          code: 'function greet(name = "friend") {\n  return "Hello, " + name;\n}\nconst square = (x) => x * x;\nconsole.log(greet("Asha"), greet());\nconsole.log(square(7));\n',
          explanation: "The default is used when greet() gets no argument. Output: Hello, Asha Hello, friend, then 49.",
        }, {
          syntax: {"label":"Syntax","code":"function square(n) { return n * n; }\nsquare(4);"},
          bullets: [
            "Default parameters supply a value when the caller leaves an argument out.",
            "An arrow function is a shorter form: const add = (a, b) => a + b.",
          ],
        }),
        sec("Functions as values", ["Because a function is a value, you can pass it to another function."], {
          title: "Passing a function",
          code: 'function twice(fn, value) {\n  return fn(fn(value));\n}\nconsole.log(twice((n) => n + 3, 10));\nconsole.log(twice((s) => s + "!", "hi"));\n',
          explanation: "twice applies whatever function it is given two times. Output: 16, then hi!!.",
        }, {
          syntax: {"label":"Syntax","code":"const double = n => n * 2;"},
          bullets: [
            "A function that takes or returns a function is called higher-order.",
            "This is how array methods such as map and filter work, which the next module uses all the time.",
          ],
        }),
      ],
      takeaways: ["return sends a value back; no return gives undefined.", "Arrow functions are a short form of function expressions.", "Functions are values you can pass around."],
      mistakes: ["Forgetting return and getting undefined.", "Calling a function without parentheses and getting the function itself.", "Putting return on one line and the value on the next."],
      check: [
        q("What does a function without a return statement give back?", ["0", "null", "undefined", "An error"], 2, "The result is undefined."),
        q("Which is an arrow function?", ["function f() {}", "const f = () => 1", "f => function", "def f(): 1"], 1, "The => symbol makes an arrow function."),
        q("What is a higher-order function?", ["A very long function", "One that takes or returns a function", "One that never returns", "A function with many parameters"], 1, "It works with other functions as values."),
      ],
    }),
    lesson("scope-closures", "Scope and closures", 12, {
      summary: "Scope decides where a name can be used. A closure is a function that keeps access to the variables around it, even after the outer function has finished.",
      sections: [
        sec("Block and function scope", ["let and const live only inside the block (the braces) where they are declared."], {
          title: "Block scope",
          code: 'const outer = "visible everywhere";\nif (true) {\n  const inner = "only in this block";\n  console.log(outer, inner);\n}\nconsole.log(typeof inner);\n',
          explanation: "inner does not exist outside the braces, so typeof inner is \"undefined\". Output: visible everywhere only in this block, then undefined.",
        }, {
          syntax: {"label":"Syntax","code":"if (true) { let local = 1; }"},
          bullets: [
            "A name declared inside a function is invisible outside it.",
            "An inner scope can read names from the scopes around it, but not the other way round.",
          ],
        }),
        sec("Closures", ["When a function is created inside another, it remembers the outer function's variables."], {
          title: "A private counter",
          code: 'function makeCounter() {\n  let count = 0;\n  return () => {\n    count++;\n    return count;\n  };\n}\nconst a = makeCounter();\nconst b = makeCounter();\nconsole.log(a(), a(), a(), b());\n',
          explanation: "Each counter has its own count that persists between calls. Output: 1 2 3 1.",
        }, {
          syntax: {"label":"Syntax","code":"const add = x => y => x + y;\nadd(2)(3); // 5"},
          note: {"kind":"note","text":"That lets you build a counter whose count is private: nothing outside can change it except through the functions you return."},
        }),
      ],
      takeaways: ["let and const are scoped to their block.", "Inner scopes can read outer names.", "A closure keeps its outer variables alive."],
      mistakes: ["Using a block variable outside its braces.", "Expecting two counters to share one count.", "Using var and leaking names out of blocks."],
      check: [
        q("Where is a const declared inside an if block visible?", ["Anywhere in the file", "Only inside that block", "In the next function", "Globally"], 1, "const is block scoped."),
        q("What is a closure?", ["A closed file", "A function that remembers variables from where it was created", "A loop that ends", "A private class"], 1, "It keeps its surrounding scope."),
        q("In the counter example, how many separate counts exist after makeCounter() runs twice?", ["One", "Two", "Zero", "Three"], 1, "Each call creates its own count."),
      ],
    }),
  ],
};

export const jsData: TrackModule = {
  key: "js-data",
  title: "Working with data",
  summary: "Arrays and their methods, objects, destructuring, strings and JSON.",
  lessons: [
    lesson("arrays-js", "Arrays and array methods", 14, {
      summary: "Arrays hold ordered lists. map, filter and reduce transform lists without loops and are used in almost every JavaScript codebase and interview.",
      sections: [
        sec("Basics", ["An array is written with square brackets and indexed from 0. push adds to the end, pop removes from the end, length is the size, includes checks membership and slice copies a part."], {
          title: "Array basics",
          code: 'const skills = ["HTML", "CSS"];\nskills.push("JavaScript");\nconsole.log(skills.length, skills[0], skills.includes("CSS"));\nconsole.log(skills.slice(1));\n',
          explanation: "push grows the array to three items. Output: 3 HTML true, then [ \'CSS\', \'JavaScript\' ].",
        }, {
          table: {
            caption: "Read an array containing 12, 25 and 40",
            headers: ["Index","Value","Position"],
            rows: [
              ["0","12","First"],
              ["1","25","Second"],
              ["2","40","Last. The length is 3, but the last index is 2."],
            ],
          },
          syntax: {"label":"Syntax","code":"const colors = [\"red\", \"blue\"];\ncolors[0]; // \"red\""},
          note: {"kind":"note","text":"Arrays are objects, so a const array can still be changed; const only stops reassigning the name."},
        }),
        sec("map, filter and reduce", ["map builds a new array by applying a function to each item. filter keeps only the items for which a function returns true. reduce folds the array into one value."], {
          title: "Transform a list",
          code: 'const marks = [45, 82, 67, 91, 38];\nconst passed = marks.filter((m) => m >= 40);\nconst boosted = passed.map((m) => m + 5);\nconst total = marks.reduce((sum, m) => sum + m, 0);\nconsole.log(passed);\nconsole.log(boosted);\nconsole.log(total, total / marks.length);\n',
          explanation: "filter drops 38, map adds 5 to each remaining mark and reduce adds all five marks. Output: [ 45, 82, 67, 91 ], [ 50, 87, 72, 96 ], then 323 64.6.",
        }, {
          syntax: {"label":"Syntax","code":"[1, 2, 3].map(n => n * 2); // [2, 4, 6]"},
          note: {"kind":"note","text":"None of them change the original array."},
        }),
      ],
      takeaways: ["Indexes start at 0.", "map transforms, filter selects, reduce combines.", "These methods return new values and leave the array alone."],
      mistakes: ["Forgetting the starting value of reduce.", "Using map when you only need a loop with side effects.", "Expecting sort() to sort numbers numerically by default."],
      check: [
        q("Which method keeps only items that pass a test?", ["map", "filter", "reduce", "push"], 1, "filter selects items."),
        q("What does [1, 2, 3].map((n) => n * 2) return?", ["[1, 2, 3]", "[2, 4, 6]", "12", "[2, 3, 4]"], 1, "map applies the function to each item."),
        q("Can you push to a const array?", ["No", "Yes, const only prevents reassigning the name", "Only on Tuesdays", "Only with let"], 1, "The array itself can change."),
      ],
    }),
    lesson("objects-js", "Objects and destructuring", 14, {
      summary: "Objects group related values under names. Destructuring and the spread operator make it easy to take objects apart and build new ones.",
      sections: [
        sec("Objects", ["An object is a set of key: value pairs written in braces."], {
          title: "A student object",
          code: 'const student = { name: "Ravi", year: 3, skills: ["CSS", "JS"] };\nstudent.year = 4;\nstudent.college = "JNTU";\nconsole.log(student.name, student.year, student["college"]);\nconsole.log(Object.keys(student));\n',
          explanation: "Objects can be changed after creation, even when declared with const. Output: Ravi 4 JNTU, then [ \'name\', \'year\', \'skills\', \'college\' ].",
        }, {
          syntax: {"label":"Syntax","code":"const user = { name: \"Mira\" };\nuser.name;"},
          bullets: [
            "Read a value with dot notation (student.name) or brackets (student[\"name\"]).",
            "Add or change values by assigning, check a key with the in operator and list keys with Object.keys.",
            "A method is a function stored on an object.",
          ],
        }),
        sec("Destructuring and spread", ["Destructuring pulls values out into variables: const { name, year } = student."], {
          title: "Take apart and copy",
          code: 'const student = { name: "Ravi", year: 3 };\nconst { name, year } = student;\nconst promoted = { ...student, year: year + 1 };\nconsole.log(name, year);\nconsole.log(promoted, student);\n',
          explanation: "promoted is a new object with year changed, and student is untouched. Output: Ravi 3, then { name: \'Ravi\', year: 4 } { name: \'Ravi\', year: 3 }.",
        }, {
          syntax: {"label":"Syntax","code":"const { name } = user;\nconst copy = { ...user };"},
          note: {"kind":"note","text":"Spread (...) copies properties into a new object or array, which is the safe way to change data without modifying the original."},
        }),
      ],
      takeaways: ["Objects are key-value pairs.", "Destructuring pulls out values by name.", "Spread copies without changing the original."],
      mistakes: ["Reading a key that does not exist and getting undefined.", "Mutating an object that other code also uses.", "Forgetting that a copy with spread is shallow."],
      check: [
        q("How do you read the key name from an object called student?", ["student.name", "student->name", "student:name", "name(student)"], 0, "Dot notation reads a property."),
        q("What does const { a } = obj do?", ["Creates a copy of obj", "Declares a with the value of obj.a", "Deletes a", "Compares a with obj"], 1, "It pulls the property into a variable."),
        q("What does { ...obj, x: 1 } produce?", ["A changed obj", "A new object with obj's properties and x set to 1", "An error", "An array"], 1, "Spread copies, then x overrides."),
      ],
    }),
    lesson("strings-json", "Strings, template literals and JSON", 12, {
      summary: "Strings have many handy methods, template literals make building text easy and JSON is how programs exchange data over the web.",
      sections: [
        sec("Strings and templates", ["Common methods are toUpperCase, trim, split, includes, slice and replace."], {
          title: "Build text",
          code: 'const name = "  asha  ";\nconst clean = name.trim();\nconst title = clean[0].toUpperCase() + clean.slice(1);\nconsole.log(`Hello, ${title}! You have ${2 + 3} new jobs.`);\nconsole.log("a,b,c".split(","));\n',
          explanation: "trim removes the spaces, the first letter is capitalised and the template inserts values. Output: Hello, Asha! You have 5 new jobs., then [ \'a\', \'b\', \'c\' ].",
        }, {
          syntax: {"label":"Syntax","code":"const name = \"Mira\";\nconst greeting = `Hello, ${name}!`;"},
          note: {"kind":"note","text":"A template literal uses backticks and ${ } to embed values and can span lines, so you rarely need string concatenation."},
        }),
        sec("JSON", ["JSON is text that looks like a JavaScript object, with keys always in double quotes."], {
          title: "Round trip",
          code: 'const job = { role: "Frontend", openings: 3, remote: false };\nconst text = JSON.stringify(job);\nconsole.log(text);\nconsole.log(JSON.parse(text).role);\ntry {\n  JSON.parse("{bad json}");\n} catch (e) {\n  console.log("could not parse");\n}\n',
          explanation: "stringify makes text and parse reads it back; the bad text throws and is caught. Output: {\"role\":\"Frontend\",\"openings\":3,\"remote\":false}, then Frontend, then could not parse.",
        }, {
          syntax: {"label":"Syntax","code":"const text = JSON.stringify({ id: 1 });\nJSON.parse(text).id;"},
          bullets: [
            "JSON.stringify turns a value into JSON text and JSON.parse turns JSON text back into a value.",
            "Parsing bad text throws an error, so wrap data from outside in try and catch.",
          ],
        }),
      ],
      takeaways: ["Template literals use backticks and ${ }.", "JSON.stringify and JSON.parse convert both ways.", "Always guard JSON.parse for outside data."],
      mistakes: ["Using single quotes inside JSON keys.", "Parsing without try and catch.", "Expecting string methods to change the original string; strings never change."],
      check: [
        q("Which quotes make a template literal?", ["Single quotes", "Double quotes", "Backticks", "Parentheses"], 2, "Backticks allow ${ } and multiple lines."),
        q("What does JSON.stringify do?", ["Parses text", "Turns a value into JSON text", "Deletes keys", "Sorts keys"], 1, "It converts to a JSON string."),
        q("What happens when JSON.parse gets invalid text?", ["Returns null", "Returns an empty object", "Throws an error", "Fixes it"], 2, "It throws a SyntaxError."),
      ],
    }),
  ],
};
