import { lesson, q, sec, type TrackModule } from "../types";
import { prog, terms } from "../lesson-kit";

// Reference-page layout, the same as C, Java and Python: Key terms first, one topic per section, an example with its output, then key points,
// mistakes and questions. Every example's output is checked on the real runner (scripts/verify-lessons.mts --track csharp --module cs-basics).
export const csBasics: TrackModule = {
  key: "cs-basics",
  title: "C# basics",
  summary: "What C# is and how it differs from Java, how to install the .NET SDK and an editor, the syntax rules, how a program is written and run; types, variables, decisions and loops.",
  lessons: [
    lesson("what-is-csharp", "What is C# and where is it used?", 8, {
      summary: "C# is Microsoft's general-purpose programming language, built for the .NET platform. In this lesson you learn what C# is, how a program runs, and where C# is used.",
      sections: [
        sec("What is C#?", [
          "C# (said C sharp) is a general-purpose, object-oriented programming language. Microsoft released it in 2000, with Anders Hejlsberg as its lead designer, as part of the .NET platform.",
          "C# was designed to be safer and simpler than C++, while staying fast through .NET.",
        ], undefined, { note: { kind: "tip", text: "The name comes from music: a sharp sign (♯) raises a note. C# is meant to be one step up from C." } }),
        sec("Key terms", ["These words come up in every lesson."], undefined, terms([
          ["Source code", "The text of a program, written by you in a file such as Program.cs."],
          [".NET", "Microsoft's platform for running C# (and a few other languages) on Windows, macOS and Linux."],
          ["SDK", "Software Development Kit: the tools that let you build and run .NET programs, including the C# compiler."],
          ["Intermediate language (IL)", "The code the C# compiler produces. The .NET runtime turns it into machine code as the program runs."],
          ["Console", "A text window where a program prints output and can read input."],
        ])),
        sec("How a C# program runs", ["C# is compiled to an in-between form, and the .NET runtime turns that into the instructions your computer runs."], {
          title: "A C# program is only text",
          code: prog('Console.WriteLine("I am a C# program.");'),
          output: "I am a C# program.\n",
          explanation: "This one line is a complete program with modern C#. Console.WriteLine shows the words on the screen.",
        }, { bullets: [
          "Step 1: you write the source code and save it in a file that ends with .cs.",
          "Step 2: the dotnet build command compiles it to intermediate language.",
          "Step 3: dotnet run starts the .NET runtime, which turns the intermediate language into machine instructions and runs them.",
        ] }),
        sec("Features of C#", ["These are the reasons C# is popular, especially in companies that use Microsoft tools."], undefined, {
          bullets: [
            "Object-oriented, with classes, interfaces and inheritance.",
            "Statically typed, so the compiler catches many mistakes before the program runs.",
            "Automatic memory cleaning, so you rarely manage memory by hand.",
            "Cross-platform since .NET Core: the same code runs on Windows, macOS and Linux.",
            "A large standard library, and LINQ for working with collections.",
          ],
        }),
        sec("Where is C# used?", ["C# is used widely in enterprise software and games."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Business software", "ASP.NET web applications and APIs in banks, insurance and retail."],
            ["Games", "The Unity game engine uses C# for the logic of games."],
            ["Windows desktop apps", "Many Windows applications are written in C#."],
            ["Cloud services", "Azure services are often built with C# and .NET."],
          ] },
        }),
        sec("Why learn C#?", ["C# is asked for by many large companies, and it is also the language of one of the most popular game engines."], undefined, {
          bullets: [
            "If you want to build games with Unity, you need C#.",
            "Many Indian IT services companies and product companies hire .NET developers in large numbers.",
            "It is close enough to Java that the two are easy to learn together.",
          ],
        }),
      ],
      takeaways: ["C# is Microsoft's object-oriented language, released in 2000 for the .NET platform.", "C# compiles to an intermediate language, which the .NET runtime turns into machine instructions.", "Since .NET Core, the same C# code runs on Windows, macOS and Linux.", "C# is used in enterprise software, Windows apps, and games made with Unity."],
      mistakes: ["Thinking C# only runs on Windows. Modern .NET runs on macOS and Linux too.", "Confusing C# with C or C++ because of the name. They are different languages.", "Thinking the # in C# is pronounced hash. It is read as sharp."],
      check: [
        q("Who led the design of C#?", ["Anders Hejlsberg", "James Gosling", "Dennis Ritchie", "Bjarne Stroustrup"], 0, "Anders Hejlsberg led the design of C# at Microsoft."),
        q("What does the .NET runtime do with a compiled C# program?", ["Deletes it", "Turns its intermediate language into machine instructions and runs them", "Rewrites it in Java", "Nothing, it runs the source code directly"], 1, "The compiler makes intermediate language, and the runtime turns that into machine instructions."),
        q("Does modern C# run only on Windows?", ["Yes, always", "No, .NET also runs on macOS and Linux", "Only in a browser", "Only on phones"], 1, ".NET Core made C# cross-platform."),
        q("Which popular game engine uses C# for game logic?", ["Unity", "Unreal Engine", "Godot only", "None"], 0, "Unity scripts are written in C#."),
      ],
    }),
    lesson("csharp-vs-java", "C# compared with Java", 8, {
      summary: "C# and Java look alike, because both were designed around the same time with similar goals. In this lesson you compare them side by side and see the same small program in both.",
      sections: [
        sec("Key terms", ["You need these words to read the comparison."], undefined, terms([
          ["Runtime", "The program that runs your compiled code. .NET's is the CLR, and Java's is the JVM."],
          ["Property", "A C# feature that looks like a field but runs code when read or set. Java uses separate getter and setter methods instead."],
          ["Namespace", "A named group of types in C#, similar to a Java package."],
        ])),
        sec("Why do they look so similar?", ["C# was released in 2000, a few years after Java, and both aim to be safer than C++: both are statically typed, both clean up memory for you, and both compile to an intermediate form that a runtime executes."], undefined, { note: { kind: "tip", text: "If you already know Java, most of C#'s syntax for variables, loops and classes will look familiar from the first lesson." } }),
        sec("C# side by side with Java", ["The table shows the differences you will notice first."], undefined, {
          table: { headers: ["Feature", "Java", "C#"], rows: [
            ["Created by", "James Gosling, Sun Microsystems, 1995", "Anders Hejlsberg, Microsoft, 2000"],
            ["Runtime", "JVM (Java Virtual Machine)", "CLR (Common Language Runtime)"],
            ["File ending", ".java", ".cs"],
            ["Printing", "System.out.println(x);", "Console.WriteLine(x);"],
            ["String formatting", "String.format(...) or printf", "$\"text {value}\" (interpolated strings)"],
            ["Properties", "get/set methods you write yourself", "Built-in get; set; syntax"],
            ["Nullable value types", "No, until recent versions added some help", "int? built into the language from the start"],
            ["Operator overloading", "No", "Yes"],
          ] },
        }),
        sec("The same program in both", ["Here is a program that prints one line, written in C#. Below it is the same program in Java."], {
          title: "Printing in C#",
          code: prog('Console.WriteLine("Written in C#, not Java.");'),
          output: "Written in C#, not Java.\n",
          explanation: "Modern C# lets you write top-level statements with no class or Main method needed for a small program.",
        }, { syntax: { label: "The same program in Java", code: prog("public class Main {", "    public static void main(String[] args) {", '        System.out.println("Written in C#, not Java.");', "    }", "}").trimEnd() } }),
        sec("Which one should I learn first?", ["Both are strong, modern languages, and the choice often depends on what you want to build."], undefined, {
          bullets: [
            "Learn C# if you want Windows software, enterprise .NET systems, or games with Unity.",
            "Learn Java if you want Android apps, or your college teaches it first.",
            "Switching between them later is easier than learning either from nothing, because the core ideas match closely.",
          ],
        }),
      ],
      takeaways: ["C# and Java are both statically typed, object-oriented languages that compile to an intermediate form.", "C# runs on the CLR, and Java runs on the JVM.", "C# has built-in properties and string interpolation that Java handles differently.", "C# files end in .cs, and modern C# can skip the class and Main method for small programs."],
      mistakes: ["Assuming Java code compiles as C#, or the reverse. The syntax is similar but not identical.", "Writing System.out.println in C#. The right call is Console.WriteLine.", "Forgetting that a C# int? can hold null, while a plain Java int never can."],
      check: [
        q("Which runtime executes compiled C# code?", ["JVM", "CLR", "Node.js", "Python interpreter"], 1, "The Common Language Runtime (CLR) executes .NET programs, including C#."),
        q("Which line prints a value in C#?", ["System.out.println(x);", "Console.WriteLine(x);", "print(x)", "printf(\"%d\", x);"], 1, "Console.WriteLine is C#'s printing command."),
        q("Which company created C#?", ["Microsoft", "Sun Microsystems", "Oracle", "Google"], 0, "Microsoft created C# as part of the .NET platform."),
        q("What does int? mean in C#?", ["An invalid type", "An int that can also be null", "A comment", "A constant"], 1, "The ? after a value type allows it to hold null."),
      ],
    }),
    lesson("setup-csharp", "Install the .NET SDK and an editor", 12, {
      summary: "You need the .NET SDK and an editor to write C# on your own computer. In this lesson you install them, check that they work, and run your first program.",
      sections: [
        sec("What do you need?", ["The .NET SDK is free, and it includes the C# compiler and the dotnet command."], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            [".NET SDK", "Compiles and runs C#.", ".NET 8 or newer (an LTS version)"],
            ["Editor", "The program where you type your code.", "VS Code"],
            ["IDE", "An editor with a compiler and a Run button built in.", "Visual Studio, Visual Studio Code with the C# extension, Rider"],
          ] },
        }),
        sec("Install on Windows, macOS and Linux", ["The .NET SDK installs the same way on every system."], undefined, {
          bullets: [
            "Open dotnet.microsoft.com/download and download the SDK installer (not just the runtime) for your system.",
            "Windows: run the .exe installer and keep the default options.",
            "macOS: run the .pkg installer, or type brew install dotnet if you use Homebrew.",
            "Linux (Ubuntu or Debian): follow the apt instructions on the download page for your version.",
          ],
          note: { kind: "warning", text: "Download the SDK, not only the Runtime. The Runtime can run programs but cannot compile your own." },
        }),
        sec("Check the installation", ["Open a new terminal and type the command below. A version number means you are ready."], undefined, {
          syntax: { code: "dotnet --version" },
          table: { headers: ["You see", "It means"], rows: [
            ["A version number, such as 8.0.100", "The .NET SDK is installed and ready."],
            ["'dotnet' is not recognized (Windows)", "The SDK is not installed, or you have not opened a new terminal since installing it."],
            ["dotnet: command not found (macOS, Linux)", "The SDK is not installed."],
          ] },
        }),
        sec("Pick an editor", ["Visual Studio (Windows only) is a full IDE with everything built in. VS Code is lighter and works on every system, with the C# extension added."], undefined, { note: { kind: "tip", text: "This course assumes VS Code with its terminal, since it works the same way on Windows, macOS and Linux." } }),
        sec("Create and run your first program", ["The dotnet command can create a ready-to-run project for you."], {
          title: "Your first test program",
          code: prog('Console.WriteLine("My .NET SDK works!");'),
          output: "My .NET SDK works!\n",
          explanation: "If you see this line, your setup is complete. If dotnet finds an error, it names the file and the line number.",
        }, {
          bullets: [
            "dotnet new console -n HelloApp creates a new folder, HelloApp, with a starter Program.cs file.",
            "Replace the content of Program.cs with the line above.",
            "Move into the folder and run dotnet run.",
          ],
          syntax: { label: "Create a project, then run it", code: "dotnet new console -n HelloApp\ncd HelloApp\ndotnet run" },
        }),
      ],
      takeaways: ["Install the .NET SDK, not only the Runtime, so you can compile your own programs.", "Check the install with dotnet --version in a new terminal.", "dotnet new console -n HelloApp makes a starter project, and dotnet run builds and runs it.", "VS Code with the C# extension works the same on every system."],
      mistakes: ["Installing only the .NET Runtime and then finding there is no compiler.", "Forgetting to open a new terminal after installing the SDK.", "Running dotnet run from the wrong folder, outside the project."],
      check: [
        q("Which command checks that the .NET SDK is installed?", ["dotnet --version", "install dotnet", "run dotnet", "dotnet check"], 0, "dotnet --version prints the SDK's version when it is installed and on the PATH."),
        q("Which command creates a new console project named HelloApp?", ["dotnet new console -n HelloApp", "dotnet create HelloApp", "new console HelloApp", "dotnet init HelloApp"], 0, "dotnet new console -n HelloApp scaffolds a starter project with that name."),
        q("Which command builds and runs the project in the current folder?", ["dotnet run", "dotnet build only", "run dotnet", "dotnet start"], 0, "dotnet run compiles the project if needed, then runs it."),
        q("What should you download to be able to compile your own C# code?", ["The .NET SDK", "Only the .NET Runtime", "Only Visual Studio Code", "A web browser"], 0, "The SDK includes the compiler. The Runtime alone can only run already-compiled programs."),
      ],
    }),
    lesson("csharp-syntax", "C# syntax: the rules of writing C#", 12, {
      summary: "C# follows rules close to Java's. In this lesson you learn statements, blocks, names, case sensitivity, naming style, comments, and how to read a compiler error.",
      sections: [
        sec("Key terms", ["Learn these words first. They are used in every lesson from here on."], undefined, terms([
          ["Statement", "One instruction. It ends with a semicolon."],
          ["Block", "A group of statements inside braces { }."],
          ["Keyword", "A word with a fixed meaning in C#, such as var, if or class."],
          ["Identifier", "A name that you choose, for example for a variable or a class."],
          ["Console.WriteLine", "A ready-made command that prints a line of text. The next lessons explain it fully."],
        ])),
        sec("Statements and blocks", ["Every statement ends with a semicolon, and braces { } group statements into a block, exactly as in Java."], {
          title: "Statements and a block",
          code: prog('Console.WriteLine("Line one");', 'Console.WriteLine("Line two");'),
          output: "Line one\nLine two\n",
          explanation: "Two statements run, and each ends with a semicolon.",
        }),
        sec("Names and keywords", ["A name can use letters, digits and the underscore _. These rules decide whether a name is allowed."], undefined, {
          table: { headers: ["Rule", "Allowed", "Not allowed"], rows: [
            ["Letters, digits and _ only", "total_marks", "total-marks"],
            ["Does not start with a digit", "marks2", "2marks"],
            ["No spaces", "totalMarks", "total marks"],
            ["Is not a keyword", "count", "class"],
          ] },
        }),
        sec("C# is case sensitive", ["Capital and small letters are different. marks and Marks are two different names, and console.WriteLine is not the same as Console.WriteLine."], {
          title: "marks and Marks are different",
          code: prog("int marks = 80;", "int Marks = 90;", 'Console.WriteLine($"{marks} {Marks}");'),
          output: "80 90\n",
          explanation: "marks and Marks are two different variables, one holding 80 and the other 90.",
        }, { note: { kind: "warning", text: "Writing console.WriteLine with a small c is a mistake. C# reports: The name 'console' does not exist in the current context." } }),
        sec("Naming style", ["C# accepts any valid name, but C# programmers follow a style, so everyone can read each other's code."], undefined, {
          table: { headers: ["Kind of name", "Style", "Example"], rows: [
            ["Class, method, property", "Each word starts with a capital letter (PascalCase)", "StudentMarks, CalculateTotal"],
            ["Local variable, parameter", "First word small, later words start with a capital (camelCase)", "totalMarks"],
            ["Constant", "Also PascalCase in C#", "MaxMarks"],
          ] },
          note: { kind: "note", text: "This differs from Java and C, which use camelCase for methods too. C# uses PascalCase for methods and properties." },
        }),
        sec("Comments", ["A comment is a note for people. The compiler skips it."], {
          title: "Comments are ignored",
          code: prog("// show the message", 'Console.WriteLine("Comments are ignored.");', "/* Console.WriteLine(\"Hidden\"); */"),
          output: "Comments are ignored.\n",
          explanation: "The compiler skips both kinds of comment, so only the first line runs.",
        }, { syntax: { code: "// a comment on one line\n/* a comment on\n   many lines */" } }),
        sec("Reading a compiler error", ["When the compiler finds a mistake, it stops and prints a message naming the file, the line and the reason."], undefined, {
          syntax: { label: "Example message", code: "Program.cs(3,34): error CS1002: ; expected" },
          note: { kind: "tip", text: "CS1002 is the error code. Searching it, together with the message, often finds the exact fix." },
        }),
      ],
      takeaways: ["Every statement ends with a semicolon, and braces group statements into a block.", "Names use letters, digits and underscores, never start with a digit, and are never keywords.", "C# is case sensitive: marks and Marks are different.", "C# uses PascalCase for classes, methods and properties, and camelCase for local variables."],
      mistakes: ["Writing console.WriteLine with a small c.", "Using camelCase for a method name, as Java does, instead of C#'s PascalCase.", "Starting a variable name with a digit, or using a keyword such as class as a name."],
      check: [
        q("What does a statement in C# end with?", ["A full stop", "A semicolon", "A colon", "A comma"], 1, "A semicolon tells the compiler where one instruction stops."),
        q("Which of these is a valid variable name in C#?", ["totalMarks", "2marks", "class", "total marks"], 0, "A name cannot start with a digit, cannot contain a space, and cannot be a keyword such as class."),
        q("Which naming style does C# use for method names?", ["camelCase, like calculateTotal", "PascalCase, like CalculateTotal", "snake_case, like calculate_total", "ALL CAPS"], 1, "C# methods and properties use PascalCase, unlike Java's camelCase."),
        q("Are console.WriteLine and Console.WriteLine the same in C#?", ["Yes", "No, C# is case sensitive", "Only inside a loop", "Only with var"], 1, "C# treats capital and small letters as different, so console is not the same name as Console."),
      ],
    }),
    lesson("running-csharp", "Your first C# program", 10, {
      summary: "C# is Microsoft's language for .NET. It powers a large share of enterprise software, banking systems and Unity games, and many Indian service companies hire .NET developers in large numbers.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Program.cs", "The file where a small C# program's code lives."],
          ["Console.WriteLine", "Prints a line of text and moves to the next line."],
          ["Interpolated string", "Text starting with $, where {value} inside is replaced by the value."],
        ])),
        sec("A program", ["Use Console.WriteLine to print a value and start a new line."], {
          title: "Hello, C#",
          code: prog('Console.WriteLine("Hello, C#");', "var year = 2026;", 'Console.WriteLine($"The year is {year}");'),
          output: "Hello, C#\nThe year is 2026\n",
          explanation: "The $ before the string turns it into an interpolated string, which inserts the value of year.",
        }, {
          table: {"headers":["Call","Cursor after printing"],"rows":[["Console.Write(\"A\")","On the same line"],["Console.WriteLine(\"A\")","At the start of the next line"]]},
          note: {"kind":"tip","text":"Change year to 2030. Which line of output changes?"},
          syntax: {"label":"Syntax","code":"Console.WriteLine(\"Hello\");"},
          bullets: [
            "Open a .NET console project and place the example in Program.cs.",
            "Run dotnet run in the project folder. The SDK builds the program before it starts.",
            "A string that starts with $ can insert a value inside braces.",
          ],
        }),
        sec("Compiled and typed", ["The compiler turns your code into intermediate code that the .NET runtime runs."], undefined, {
          syntax: {"label":"Terminal","code":"dotnet build\ndotnet run"},
          note: {"kind":"note","text":"Every name has a type that cannot change, which the compiler checks. var asks the compiler to work the type out from the value, so var year = 2026 is still an int."},
        }),
      ],
      takeaways: ["C# runs on .NET and is compiled and statically typed.", "Console.WriteLine prints a line.", "Interpolated strings use $ and braces."],
      mistakes: ["Forgetting the semicolon at the end of a statement.", "Thinking var means a type that can change; it is fixed at compile time.", "Mixing up Console.Write and Console.WriteLine."],
      check: [
        q("Which command runs a project with the .NET SDK?", ["dotnet run", "csharp go", "net start", "cs run"], 0, "dotnet run builds and runs it."),
        q("What does $\"x is {x}\" create?", ["A comment", "An interpolated string", "A number", "An error"], 1, "$ enables embedded expressions in braces."),
        q("What does var do in var n = 5;?", ["Makes n dynamic", "Lets the compiler infer the type", "Makes n a string", "Makes n optional"], 1, "The type is inferred as int and stays fixed."),
      ],
    }),
    lesson("types-variables-cs", "Types and variables", 12, {
      summary: "C# has a rich set of built-in types. Choosing the right one matters because each has its own size and range and the compiler checks how you mix them.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Type", "The kind of value a variable holds, such as a whole number or text."],
          ["Cast", "Changing a value from one type to another, written (type)value."],
          ["Parse", "Converting text into a number, such as int.Parse."],
        ])),
        sec("The built-in types", ["int holds whole numbers, long holds larger ones, double holds decimals, decimal holds exact decimals and is the right choice for money, bool holds true or false, char holds one character and string holds text."], {
          title: "Types in use",
          code: prog("int students = 60;", "double average = 71.5;", "decimal fee = 24999.50m;", "bool open = true;", "char grade = 'A';", 'string college = "JNTU";', 'Console.WriteLine($"{college}: {students} students, avg {average}, fee {fee}, open={open}, grade {grade}");'),
          output: "JNTU: 60 students, avg 71.5, fee 24999.50, open=True, grade A\n",
          explanation: "Each variable has a fixed type, and the m suffix marks a decimal literal.",
        }, {
          syntax: {"label":"Syntax","code":"decimal price = 19.95m;"},
          note: {"kind":"note","text":"A const can never change after it is set."},
        }),
        sec("Conversion", [
          "Going from a smaller to a larger type is automatic, but narrowing needs an explicit cast, such as (int)3.9, which gives 3 because it truncates. int.Parse(text) converts text and throws if it is not a number; int.TryParse returns false instead, which is the safe choice for user input.",
        ], {
          title: "Cast and TryParse",
          code: prog("double price = 3.9;", "int whole = (int)price;", "Console.WriteLine(whole);", 'if (int.TryParse("42", out int n)) Console.WriteLine(n + 1);', 'if (!int.TryParse("abc", out _)) Console.WriteLine("not a number");'),
          output: "3\n43\nnot a number\n",
          explanation: "The cast truncates 3.9 to 3. TryParse succeeds for \"42\" and reports failure for \"abc\" without throwing.",
        }, {
          syntax: {"label":"Syntax","code":"if (int.TryParse(\"42\", out int n)) Console.WriteLine(n);"},
        }),
      ],
      takeaways: ["Use decimal for money and double for general decimals.", "Narrowing needs an explicit cast.", "TryParse is the safe way to read user input."],
      mistakes: ["Using double for currency and getting rounding errors.", "Calling int.Parse on user input without a guard.", "Forgetting that integer division drops the fraction."],
      check: [
        q("Which type is best for money?", ["double", "float", "decimal", "char"], 2, "decimal avoids binary rounding errors."),
        q("What does (int)3.9 give?", ["4", "3", "3.9", "An error"], 1, "A cast truncates toward zero."),
        q("What does int.TryParse do on invalid text?", ["Throws", "Returns false", "Returns 0 silently and true", "Crashes"], 1, "It reports failure through its return value."),
      ],
    }),
    lesson("decisions-loops-cs", "Decisions and loops", 14, {
      summary: "if, switch, for, foreach and while control which code runs and how often. foreach is the cleanest way to visit every item of a collection.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Branch", "One path the program can take, depending on a condition."],
          ["switch expression", "A modern way to pick a value from several patterns, ending in =>."],
          ["foreach", "A loop that visits each element of a collection directly."],
        ])),
        sec("Choosing", [
          "if, else if and else pick a branch. switch compares one value against several cases, and the modern switch expression returns a value for each pattern, with _ as the default. && means and, || means or, and ! means not.",
        ], {
          title: "if and a switch expression",
          code: prog("int marks = 72;", 'string grade = marks >= 80 ? "A" : marks >= 60 ? "B" : "C";', 'string day = "Sat";', "string kind = day switch", "{", '    "Sat" or "Sun" => "weekend",', '    _ => "weekday"', "};", 'Console.WriteLine($"{grade} {kind}");'),
          output: "B weekend\n",
          explanation: "72 falls in the middle band, and \"Sat\" matches the first pattern.",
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
          syntax: {"label":"Syntax","code":"if (score >= 50) Console.WriteLine(\"Pass\");"},
        }),
        sec("Repeating", [
          "for runs a counted loop. while repeats while a condition is true. foreach visits each element of an array or list. break leaves a loop and continue skips to the next round.",
        ], {
          title: "Loops",
          code: prog("int total = 0;", "for (int i = 1; i <= 5; i++) total += i;", "Console.WriteLine(total);", 'foreach (var city in new[] { "Hyderabad", "Pune", "Chennai" })', "{", '    if (city == "Pune") continue;', "    Console.WriteLine(city);", "}"),
          output: "15\nHyderabad\nChennai\n",
          explanation: "The for loop adds 1 to 5, and foreach skips Pune.",
        }, {
          syntax: {"label":"Syntax","code":"foreach (var item in items) Console.WriteLine(item);"},
        }),
      ],
      takeaways: ["switch expressions return a value per pattern.", "foreach visits every item.", "break leaves a loop and continue skips one round."],
      mistakes: ["Using = instead of == in a condition.", "Off-by-one errors with < and <=.", "Forgetting the default case in a switch."],
      check: [
        q("Which loop visits each element of a collection directly?", ["for", "foreach", "while", "do"], 1, "foreach hands you each element."),
        q("What does _ mean in a switch expression?", ["A comment", "The default case", "An error", "A variable"], 1, "The discard pattern matches anything else."),
        q("What does continue do?", ["Exits the program", "Skips to the next loop round", "Restarts the loop", "Ends the method"], 1, "It jumps to the next iteration."),
      ],
    }),
  ],
};

export const csData: TrackModule = {
  key: "cs-data",
  title: "Methods and collections",
  summary: "Write methods, and store data in arrays, lists and dictionaries.",
  lessons: [
    lesson("methods-cs", "Methods", 12, {
      summary: "A method packages code under a name so you can reuse it. In C# every method has a return type and typed parameters.",
      sections: [
        sec("Declaring methods", ["A method states its return type, name and parameters. void means it returns nothing."], {
          title: "Two methods",
          code: 'Console.WriteLine(Add(3, 4));\nConsole.WriteLine(Greet("Asha"));\nConsole.WriteLine(Greet(greeting: "Welcome", name: "Ravi"));\n\nstatic int Add(int a, int b) => a + b;\n\nstatic string Greet(string name, string greeting = "Hello")\n{\n    return $"{greeting}, {name}";\n}\n',
          explanation: "Add is written as an expression-bodied method, and Greet has a default. Output: 7, Hello, Asha, Welcome, Ravi.",
        }, {
          syntax: {"label":"Syntax","code":"static int Square(int n) => n * n;"},
          bullets: [
            "Parameters can have default values, and named arguments let a call say which value is which.",
            "A method defined after top-level statements can be called from them.",
          ],
        }),
        sec("Passing by value and by reference", ["Arguments are copied by default, so changing a parameter does not change the caller's variable."], {
          title: "out and ref",
          code: 'static bool TryHalf(int n, out int half)\n{\n    half = n / 2;\n    return n % 2 == 0;\n}\nstatic void AddOne(ref int x) => x++;\n\nbool even = TryHalf(10, out int h);\nint count = 5;\nAddOne(ref count);\nConsole.WriteLine($"{even} {h} {count}");\n',
          explanation: "out returns an extra value and ref lets the method change count. Output: True 5 6.",
        }, {
          syntax: {"label":"Syntax","code":"static void Increment(ref int n) => n++;"},
          note: {"kind":"note","text":"The ref and out keywords pass the variable itself; out is how int.TryParse returns a second result alongside its bool."},
        }),
      ],
      takeaways: ["Methods have a return type and typed parameters.", "Default and named arguments make calls clear.", "ref and out pass the variable itself."],
      mistakes: ["Forgetting to return a value on every path.", "Expecting a normal parameter change to affect the caller.", "Not assigning an out parameter before returning."],
      check: [
        q("What does a void method return?", ["0", "Nothing", "null", "An empty string"], 1, "void means no return value."),
        q("What does the out keyword do?", ["Prints output", "Lets a method assign a value back to the caller's variable", "Exits the method", "Makes a variable private"], 1, "It passes a variable for the method to fill."),
        q("What is a named argument?", ["Argument with a type", "Passing a value as name: value", "A global variable", "A constant"], 1, "The call states which parameter each value is for."),
      ],
    }),
    lesson("collections-cs", "Arrays, lists and dictionaries", 14, {
      summary: "Arrays have a fixed size, List<T> grows as needed and Dictionary<K, V> looks values up by key. These three cover most everyday data handling.",
      sections: [
        sec("Arrays and lists", ["An array has a fixed length chosen when it is created."], {
          title: "Array and list",
          code: 'int[] marks = { 45, 82, 67 };\nConsole.WriteLine(marks.Length + " " + marks[1]);\nvar skills = new List<string> { "C#", "SQL" };\nskills.Add("Azure");\nConsole.WriteLine(skills.Count + " " + skills.Contains("SQL"));\nforeach (var s in skills) Console.Write(s + " ");\nConsole.WriteLine();\n',
          explanation: "The array has three items; the list grows to three after Add. Output: 3 82, then 3 True, then C# SQL Azure.",
        }, {
          syntax: {"label":"Syntax","code":"var scores = new List<int> { 7, 9 };"},
          bullets: [
            "A List<T> has Add, Remove, Count and Contains and grows as needed; the T is the type of the items it holds.",
            "Prefer List<T> unless you know the size will not change.",
          ],
        }),
        sec("Dictionaries", ["A Dictionary<string, int> maps each key to a value."], {
          title: "A dictionary",
          code: 'var scores = new Dictionary<string, int> { ["Asha"] = 82, ["Ravi"] = 74 };\nscores["Meena"] = 91;\nif (scores.TryGetValue("Ravi", out int r)) Console.WriteLine(r);\nConsole.WriteLine(scores.ContainsKey("Kiran"));\nforeach (var (name, score) in scores) Console.WriteLine($"{name}: {score}");\n',
          explanation: "TryGetValue finds Ravi, Kiran is missing, and the loop prints each pair. Output: 74, False, Asha: 82, Ravi: 74, Meena: 91.",
        }, {
          syntax: {"label":"Syntax","code":"var stock = new Dictionary<string, int> { [\"pen\"] = 3 };"},
          bullets: [
            "Reading a missing key with [] throws an exception, so use TryGetValue or ContainsKey when the key may be absent.",
            "Keys must be unique.",
          ],
        }),
      ],
      takeaways: ["Arrays have a fixed size; List<T> grows.", "Dictionary maps unique keys to values.", "Use TryGetValue when a key may be missing."],
      mistakes: ["Indexing past the end of an array.", "Reading a missing dictionary key with [] and getting an exception.", "Modifying a list while looping over it."],
      check: [
        q("Which collection grows as you add items?", ["int[]", "List<T>", "string", "char"], 1, "List<T> resizes itself."),
        q("What happens when you read a missing key with dictionary[key]?", ["Returns 0", "Returns null", "Throws an exception", "Adds the key"], 2, "Use TryGetValue to avoid it."),
        q("What does T mean in List<T>?", ["A time value", "The type of the items", "Total", "Temporary"], 1, "T is a placeholder for the item type."),
      ],
    }),
    lesson("strings-linq", "Strings and LINQ", 14, {
      summary: "Strings are immutable text with many helpers. LINQ lets you filter, transform and summarise any collection with short readable queries.",
      sections: [
        sec("Strings", ["Strings never change: methods such as ToUpper, Trim, Replace and Substring return a new string."], {
          title: "String helpers",
          code: 'string raw = "  asha, ravi ,meena ";\nvar names = raw.Split(\',\').Select(n => n.Trim()).ToArray();\nConsole.WriteLine(string.Join(" | ", names));\nConsole.WriteLine(names[0].ToUpper());\nConsole.WriteLine(string.IsNullOrWhiteSpace("   "));\n',
          explanation: "The text is split on commas and each piece trimmed. Output: asha | ravi | meena, then ASHA, then True.",
        }, {
          syntax: {"label":"Syntax","code":"string message = $\"Hello, {name}!\";"},
          note: {"kind":"note","text":"Split breaks text into an array and string.Join glues it back. string.IsNullOrWhiteSpace is the right check for empty input."},
        }),
        sec("LINQ", ["Where filters, Select transforms, OrderBy sorts, and Sum, Average, Count, Any and First summarise."], {
          title: "Query a list",
          code: 'var marks = new List<int> { 45, 82, 67, 91, 38 };\nvar good = marks.Where(m => m >= 60).OrderByDescending(m => m).ToList();\nConsole.WriteLine(string.Join(", ", good));\nConsole.WriteLine(marks.Average());\nConsole.WriteLine(marks.Any(m => m < 40));\n',
          explanation: "Where keeps the marks of 60 or more, sorted high to low; Average and Any summarise. Output: 91, 82, 67, then 64.6, then True.",
        }, {
          syntax: {"label":"Syntax","code":"var passing = scores.Where(s => s >= 50).ToList();"},
          bullets: [
            "Queries are chained and read like a sentence.",
            "They need using System.Linq, which modern projects include automatically.",
          ],
        }),
      ],
      takeaways: ["Strings are immutable; methods return new strings.", "Where, Select and OrderBy build queries.", "Use IsNullOrWhiteSpace to check text input."],
      mistakes: ["Calling Trim() and ignoring the returned string.", "Using First() on an empty list; use FirstOrDefault.", "Concatenating strings in a long loop instead of using StringBuilder."],
      check: [
        q("What does LINQ Where do?", ["Sorts items", "Keeps items that match a condition", "Adds items", "Counts items"], 1, "Where filters."),
        q("Are C# strings mutable?", ["Yes", "No, methods return new strings", "Only with var", "Only in loops"], 1, "Strings are immutable."),
        q("Which is safest for an empty list?", ["First()", "FirstOrDefault()", "Last()", "Single()"], 1, "FirstOrDefault returns a default instead of throwing."),
      ],
    }),
  ],
};
