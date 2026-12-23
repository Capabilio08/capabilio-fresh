import { lesson, q, sec, type TrackModule } from "../types";

// Every lesson in this module is laid out like a reference page, so a student always knows where they are:
//   - a short intro, then "Key terms" (each new word in a table, before it is used);
//   - one topic per section: a few plain sentences, then bullets, a table, a syntax box, a worked example with its output, and a note;
//   - "Key points" (takeaways), "Common mistakes", and the check questions.
// Nothing is used before it is explained. Each example's shown output is checked by rich-lesson.test.ts and by the runner script.
const C = String.raw;
const prog = (...lines: string[]) => `${lines.join("\n")}\n`;
const terms = (rows: string[][]) => ({ table: { headers: ["Term", "Meaning"], rows } });

export const basics: TrackModule = {
  key: "c-basics",
  title: "Getting started with C",
  summary: "What C is and how it differs from C++, how to set up a compiler, the syntax rules, how a program is written, compiled and run; variables, types, input and output, and operators.",
  lessons: [
    lesson("what-is-c", "What is C and where is it used?", 8, {
      summary: "C is a general-purpose programming language created by Dennis Ritchie in 1972. In this lesson you learn what C is, how a C program runs, and where C is used.",
      sections: [
        sec("What is C?", [
          "C is a general-purpose, procedural programming language. Dennis Ritchie created it at Bell Labs in 1972 to write the Unix operating system.",
          "General-purpose means you can build many kinds of software with it. Procedural means a program is a list of steps, grouped into blocks of code called functions.",
        ], undefined, { note: { kind: "tip", text: "C++, Java, C# and JavaScript copy much of their syntax from C. When you learn C, those languages look familiar." } }),
        sec("Key terms", ["These five words come up in every lesson."], undefined, terms([
          ["Program", "A list of instructions for the computer."],
          ["Source code", "The text of a program, written by you in a file such as hello.c."],
          ["Compiler", "A tool that translates source code into machine code."],
          ["Machine code", "The 0s and 1s that the processor can run directly."],
          ["Processor (CPU)", "The part of the computer that runs the instructions."],
        ])),
        sec("How a C program runs", ["A C program goes through three steps before you see anything on the screen."], {
          title: "A C program is only text",
          code: prog("#include <stdio.h>", "", "int main(void) {", C`    printf("I am a C program.\n");`, "    return 0;", "}"),
          output: "I am a C program.\n",
          explanation: "This file is only text. It does nothing until a compiler turns it into a program. The printf line shows the words on the screen.",
        }, {
          bullets: [
            "Step 1: you write the source code and save it in a file that ends with .c.",
            "Step 2: the compiler translates the whole source code into machine code.",
            "Step 3: the processor runs the machine code, and the output appears.",
          ],
          note: { kind: "note", text: "The compiler works before the program runs. Nothing translates your code while it runs, and that is one reason C programs are fast." },
        }),
        sec("Features of C", ["These are the reasons C is still popular."], undefined, {
          bullets: [
            "Fast: compiled code runs directly on the processor.",
            "Small: the language has only a few dozen keywords.",
            "Portable: the same source code can be compiled on different computers.",
            "Close to the hardware: you decide how memory is used.",
            "A base for other languages: many later languages are built on its ideas.",
          ],
        }),
        sec("History of C", ["C has been used for more than fifty years. These are the main dates."], undefined, {
          table: { headers: ["Year", "What happened"], rows: [
            ["1972", "Dennis Ritchie creates C at Bell Labs."],
            ["1978", "The book The C Programming Language, by Kernighan and Ritchie, is published."],
            ["1989", "The first official standard, ANSI C (C89), is approved."],
            ["1999", "C99 adds // comments and the long long type, among other things."],
            ["2011", "C11 adds support for threads and other features."],
            ["2018", "C17 fixes mistakes in C11 and adds no new features."],
          ] },
        }),
        sec("Where is C used?", ["C is used when speed, small size and direct control of memory matter."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Operating systems", "The Linux kernel (used by Android phones and many servers), and parts of Windows and macOS."],
            ["Databases", "SQLite and MySQL."],
            ["Programming tools", "The main program of Python (CPython) and many compilers."],
            ["Embedded devices", "The software inside cars, routers and washing machines."],
            ["Games", "The fast core parts of game engines."],
          ] },
        }),
        sec("Why learn C first?", ["C is small, but it teaches the ideas that every other language is built on."], undefined, {
          bullets: [
            "It has few words to learn, so you can focus on how programs work.",
            "You learn how data is stored in memory.",
            "Java, Python and C++ become easier to understand.",
            "C questions come up in college exams, placement tests and the data structures subject.",
          ],
        }),
      ],
      takeaways: ["C is a compiled language, made around 1972 by Dennis Ritchie.", "A compiler turns your source code into machine code that the processor runs directly.", "C is used inside operating systems, databases and small devices.", "Learning C teaches you how memory and the machine really work."],
      mistakes: ["Thinking C is too old to be useful today. It is still used everywhere.", "Mixing up the source code (the text you type) with the program (the machine code the compiler makes).", "Thinking C and C++ are the same language. The next lesson shows the difference."],
      check: [
        q("What does a compiler do?", ["It runs the program line by line without translating", "It translates source code into machine code", "It draws the output on the screen", "It saves the file on the disk"], 1, "A compiler reads your source code and produces machine code that the processor can run."),
        q("Which of these is written in C?", ["The Linux kernel", "A Word document", "A photo", "An email address"], 0, "The Linux kernel is written mostly in C. The others are files or data, not programs."),
        q("Why are C programs usually fast?", ["They are compiled to machine code before they run", "They run on a faster processor", "They never use memory", "They are always very short"], 0, "Machine code runs directly on the processor, with no translation while the program runs."),
        q("Who made C?", ["Dennis Ritchie", "Bjarne Stroustrup", "Tim Berners-Lee", "James Gosling"], 0, "Dennis Ritchie made C at Bell Labs around 1972. Bjarne Stroustrup made C++."),
      ],
    }),
    lesson("c-vs-cpp", "C and C++: what is the difference?", 8, {
      summary: "C++ is built on top of C. In this lesson you see how the two are related, compare them side by side, and learn which file ending and compiler command each one uses.",
      sections: [
        sec("Key terms", ["You need these four words to understand what C++ adds."], undefined, terms([
          ["Class", "A plan for making objects, for example a plan for a Student with a name and marks."],
          ["Object", "One thing made from a class, such as one particular student."],
          ["Object-oriented programming", "Organising a program around objects."],
          ["Library", "Ready-made code that you can use in your own program."],
        ])),
        sec("What is C++?", [
          "C++ is a general-purpose programming language. Bjarne Stroustrup started it at Bell Labs in 1979 and first called it C with Classes. It got the name C++ in 1983.",
          "The name is a small joke. In C, ++ means add one, so C++ means C plus one more step.",
        ], undefined, { note: { kind: "note", text: "C++ keeps almost everything from C and adds new features on top. What you learn in C is useful in C++ too." } }),
        sec("C and C++ side by side", ["The table shows the differences you will notice first."], undefined, {
          table: { headers: ["Feature", "C", "C++"], rows: [
            ["Created by", "Dennis Ritchie, 1972", "Bjarne Stroustrup, 1979 (named C++ in 1983)"],
            ["Style", "Procedural", "Procedural and object-oriented"],
            ["File ending", ".c", ".cpp"],
            ["Compiler command", "gcc", "g++"],
            ["Header for printing", "<stdio.h>", "<iostream>"],
            ["Printing", "printf()", "std::cout"],
            ["Classes and objects", "No", "Yes"],
            ["Templates", "No", "Yes"],
            ["Exceptions for errors", "No", "Yes"],
            ["Strings, vectors, maps", "Build them yourself with arrays and pointers", "Ready-made in the standard library"],
          ] },
        }),
        sec("The same program in both", ["Here is a program that prints one line, written in C. Below it is the same program in C++."], {
          title: "Printing in C",
          code: prog("#include <stdio.h>", "", "int main(void) {", C`    printf("Written in C, not C++.\n");`, "    return 0;", "}"),
          output: "Written in C, not C++.\n",
          explanation: "The C version uses printf from <stdio.h>. The C++ version below uses cout from <iostream>.",
        }, {
          syntax: { label: "The same program in C++", code: prog("#include <iostream>", "", "int main() {", C`    std::cout << "Written in C, not C++." << std::endl;`, "    return 0;", "}").trimEnd() },
        }),
        sec("Which one should I learn first?", ["Learn C first, then C++."], undefined, {
          bullets: [
            "C is small, so you can learn all of it.",
            "You meet memory, pointers and functions early.",
            "C++ then feels like a bigger toolbox built on something you already know.",
          ],
          note: { kind: "tip", text: "Many companies use both C and C++, so both are worth learning." },
        }),
      ],
      takeaways: ["C++ was built on top of C and adds classes, templates and a big library.", "C is procedural and smaller. C++ also supports objects.", "C files end in .c and use gcc. C++ files end in .cpp and use g++."],
      mistakes: ["Saving a C program with a .cpp ending and compiling it as C++ by mistake.", "Believing every C program compiles unchanged as C++.", "Thinking C++ replaced C. Both are used today."],
      check: [
        q("Which feature does C++ add that C does not have?", ["Functions", "Classes and objects", "Variables", "Loops"], 1, "C already has functions, variables and loops. Classes and objects came with C++."),
        q("What ending does a C source file usually have?", [".c", ".cpp", ".java", ".py"], 0, "C source files end in .c. C++ files end in .cpp."),
        q("Which command compiles a C program with the GNU compiler?", ["gcc", "g++", "javac", "python"], 0, "gcc compiles C. g++ is used for C++."),
        q("Which statement is true?", ["C++ was built on top of C", "C was built on top of C++", "C and C++ have no relation", "C++ came before C"], 0, "C came first, in the early 1970s. C++ was created from it in the 1980s."),
      ],
    }),
    lesson("setup-compiler", "Install a C compiler and an editor", 12, {
      summary: "You need two things to write C on your own computer: a compiler and an editor. In this lesson you install them, check that they work, and run your first program.",
      sections: [
        sec("What do you need?", [
          "GCC is a free C compiler, and it is the one this course uses. You also need a place to type your code.",
          "If you cannot install anything today, the code editors in this course run C in your browser. You can install later, but do it soon, because real projects run on your own computer.",
        ], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            ["Editor", "The program where you type your code.", "VS Code, Notepad++"],
            ["Compiler", "Turns your code into a program.", "GCC, Clang"],
            ["IDE", "An editor and a compiler together, with a Run button.", "Code::Blocks"],
            ["Terminal", "A window where you type commands.", "Command Prompt, PowerShell, Terminal"],
          ] },
        }),
        sec("Install on Windows", ["There are two easy ways. Option 1 is the simplest."], undefined, {
          bullets: [
            "Option 1, Code::Blocks: open codeblocks.org, go to Downloads, and download the setup file whose name has mingw in it. It includes the GCC compiler. Run the setup and open the program.",
            "Option 2, VS Code with MSYS2: install MSYS2 from msys2.org. Open its terminal and type the command below.",
            "Add the folder C:\\msys64\\ucrt64\\bin to your PATH. The PATH is the list of folders where the computer looks for commands.",
            "Install VS Code and the C/C++ extension from Microsoft.",
          ],
          syntax: { label: "Option 2: type this in the MSYS2 terminal", code: "pacman -S mingw-w64-ucrt-x86_64-gcc" },
          note: { kind: "warning", text: "After you change the PATH, close all terminals and open a new one. This is the step where many students get stuck." },
        }),
        sec("Install on macOS and Linux", ["Open the terminal and type the command for your system."], undefined, {
          table: { headers: ["System", "Command"], rows: [
            ["macOS", "xcode-select --install"],
            ["Ubuntu or Debian", "sudo apt install build-essential"],
            ["Fedora", "sudo dnf install gcc"],
          ] },
          note: { kind: "note", text: "sudo means run the command as administrator. It asks for your password, and nothing appears while you type it. That is normal." },
        }),
        sec("Check the installation", ["Open a new terminal and type the command below. If a version number appears, the compiler is ready."], undefined, {
          syntax: { code: "gcc --version" },
          table: { headers: ["You see", "It means"], rows: [
            ["gcc followed by a version number", "The compiler is installed and ready."],
            ["'gcc' is not recognized (Windows)", "The compiler is not installed, or its folder is not on the PATH."],
            ["gcc: command not found (macOS, Linux)", "The compiler is not installed."],
          ] },
        }),
        sec("Compile and run your first program", ["Save the program below in a file named hello.c. Then compile it and run it."], {
          title: "Your first test program",
          code: prog("#include <stdio.h>", "", "int main(void) {", C`    printf("My compiler works!\n");`, "    return 0;", "}"),
          output: "My compiler works!\n",
          explanation: "If you see My compiler works! on the screen, your setup is complete. If the compiler prints an error, it names the file and the line number, so read that line first.",
        }, {
          bullets: [
            "Open the terminal and move to the folder of the file with the cd command.",
            "Compile it: gcc hello.c -o hello. This makes a new program named hello.",
            "Run it: ./hello on macOS and Linux, or hello.exe on Windows.",
          ],
          syntax: { label: "Compile, then run", code: "gcc hello.c -o hello\n./hello" },
          note: { kind: "tip", text: "In Code::Blocks, press Build and run. The IDE does these steps for you." },
        }),
      ],
      takeaways: ["You need a compiler and an editor. An IDE gives you both in one window.", "Check the install by typing gcc --version in a new terminal.", "Compile with gcc hello.c -o hello, then run the program that it makes."],
      mistakes: ["Installing only an editor and no compiler.", "Forgetting to add the compiler folder to the PATH on Windows, or not opening a new terminal afterwards.", "Trying to run hello.c itself. You run the program that the compiler makes from it."],
      check: [
        q("What does an IDE give you?", ["Only a compiler", "An editor, a compiler and a run button together", "Only an internet connection", "A new programming language"], 1, "IDE stands for integrated development environment. It puts the tools you need in one window."),
        q("Which command checks that GCC is installed?", ["gcc --version", "run gcc", "install gcc", "gcc hello"], 0, "gcc --version prints the compiler's version when it is installed and on the PATH."),
        q("Which command compiles hello.c into a program called hello?", ["gcc hello.c -o hello", "hello.c gcc -o hello", "compile hello", "gcc -o hello.c"], 0, "Write gcc, then the source file, then -o and the name you want for the new program."),
        q("On macOS, which command installs the developer tools with a C compiler?", ["xcode-select --install", "apt install gcc", "pacman -S java", "winget cc"], 0, "xcode-select --install installs Apple's command line tools, and they include a C compiler."),
      ],
    }),
    lesson("c-syntax", "C syntax: the rules of writing C", 12, {
      summary: "Syntax means the rules of writing code. In this lesson you learn the rules every C program follows: statements, blocks, names, capital letters, comments, and how to read an error message.",
      sections: [
        sec("Key terms", ["Learn these words first. They are used in every lesson from here on."], undefined, {
          ...terms([
            ["Syntax", "The rules of writing code, like grammar in English."],
            ["Statement", "One instruction. It ends with a semicolon."],
            ["Block", "A group of statements inside braces { }."],
            ["Keyword", "A word with a fixed meaning in C, such as int, if or return."],
            ["Identifier", "A name that you choose, for example for a variable."],
            ["Variable", "A named box in memory that holds a value."],
            ["printf", "A ready-made command that shows text on the screen. The next lesson explains it fully."],
          ]),
          note: { kind: "note", text: "You will see %d inside some printf text. For now, think of it as an empty space that printf fills with a number." },
        }),
        sec("Statements and blocks", [
          "A C program is a list of statements. Each statement ends with a semicolon, and the semicolon tells the compiler where the instruction stops.",
          "Braces { } group statements into a block. The statements of main sit inside one block.",
        ], {
          title: "Statements and a block",
          code: prog("#include <stdio.h>", "", "int main(void) {", C`    printf("Line one\n");`, C`    printf("Line two\n");`, "    return 0;", "}"),
          output: "Line one\nLine two\n",
          explanation: "There are three statements inside the block, and each one ends with a semicolon. The output is two lines.",
        }, {
          syntax: { code: "statement;" },
          note: { kind: "tip", text: "The compiler ignores extra spaces and blank lines. Still, indent the lines inside a block by four spaces, because people read your code." },
        }),
        sec("Names and keywords", ["A name can use letters, digits and the underscore. These rules decide whether a name is allowed."], undefined, {
          table: { headers: ["Rule", "Allowed", "Not allowed"], rows: [
            ["Letters, digits and _ only", "total_marks", "total-marks"],
            ["Does not start with a digit", "marks2", "2marks"],
            ["No spaces", "total_marks", "total marks"],
            ["Is not a keyword", "count", "int"],
          ] },
          note: { kind: "tip", text: "Choose names that say what the value means, like total_marks and not tm." },
        }),
        sec("C is case sensitive", ["Capital and small letters are different in C. So marks and Marks are two different names, and Main is not the same as main."], {
          title: "marks and Marks are different",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int marks = 80;", "    int Marks = 90;", C`    printf("%d %d\n", marks, Marks);`, "    return 0;", "}"),
          output: "80 90\n",
          explanation: "marks and Marks are two different boxes. marks holds 80 and Marks holds 90. Each %d is filled with the next value, in order.",
        }, { note: { kind: "warning", text: "Writing Printf instead of printf is a mistake. The compiler cannot find a command with that name." } }),
        sec("The pieces of a line", ["The compiler cuts every line into small pieces called tokens. In int total = marks + 5; the tokens are int, total, =, marks, +, 5 and the semicolon."], undefined, {
          bullets: [
            "Keywords, such as int",
            "Names, such as total",
            "Numbers, such as 5",
            "Text in double quotes, such as \"Hello\"",
            "Operators, such as + and =",
            "Punctuation, such as ; and ( )",
          ],
          note: { kind: "warning", text: "Double quotes make text, like \"Hello\". Single quotes make one character, like 'A'. Do not mix them up." },
        }),
        sec("Comments", ["A comment is a note for people. The compiler skips it."], {
          title: "Comments are ignored",
          code: prog("#include <stdio.h>", "", "/* This program prints one line.", "   It was written for practice. */", "int main(void) {", "    // show the message", C`    printf("Comments are ignored.\n");`, "    return 0;", "}"),
          output: "Comments are ignored.\n",
          explanation: "The compiler skips both kinds of comment. Only the printf statement does something.",
        }, {
          syntax: { label: "Two kinds of comments", code: "// a comment on one line\n/* a comment on\n   many lines */" },
          note: { kind: "tip", text: "Write comments that explain why you did something. Do not repeat what the code already says." },
        }),
        sec("Reading a compiler error", ["When the compiler finds a mistake, it stops and prints a message. Here is an example, and what each part means."], undefined, {
          syntax: { label: "Example message", code: "hello.c:5:30: error: expected ';' before 'return'" },
          table: { headers: ["Part", "Meaning"], rows: [
            ["hello.c", "The file with the mistake."],
            ["5", "The line number."],
            ["30", "The column, which is the position in the line."],
            ["error: expected ';' before 'return'", "The reason."],
          ] },
          note: { kind: "tip", text: "Fix the first error first, because one mistake can cause many messages after it. A missing semicolon is often reported on the next line, so look at the line above." },
        }),
      ],
      takeaways: ["Every statement ends with a semicolon, and braces group statements into a block.", "Names use letters, digits and underscores, never start with a digit, and are never keywords.", "C is case sensitive: marks and Marks are different.", "Read the first compiler error, and look at the line above it for a missing semicolon."],
      mistakes: ["Writing Main or Printf with a capital letter. The compiler cannot find them.", "Starting a variable name with a digit, such as 1mark, or putting a space in it.", "Using single quotes for a whole word. Single quotes are for one character only.", "Fixing the last error first. Always start with the first message."],
      check: [
        q("What does a statement in C end with?", ["A full stop", "A semicolon", "A colon", "A comma"], 1, "A semicolon tells the compiler where one instruction stops."),
        q("Which of these is a valid variable name?", ["total_marks", "2marks", "int", "total marks"], 0, "A name cannot start with a digit, cannot contain a space, and cannot be a keyword such as int."),
        q("Are marks and Marks the same variable in C?", ["Yes, capital letters do not matter", "No, C is case sensitive", "Yes, but only inside main", "Only if both are int"], 1, "C treats capital and small letters as different, so these are two separate names."),
        q("The compiler says it expected a semicolon on line 6. Where should you look first?", ["Only line 6", "Line 5, the line above", "The last line of the file", "The #include line"], 1, "The compiler notices the problem when it reads the next token, so the missing semicolon is often on the line before."),
      ],
    }),
    lesson("program-structure", "Structure of a C program and compiling it", 10, {
      summary: "Every C program has the same basic parts. In this lesson you learn what each line of a small program does, how to print values with printf, and how to compile and run a program.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Function", "A named group of statements that does one job."],
          ["main", "The function where every C program starts."],
          ["Header file", "A file that describes ready-made functions. stdio.h is a header file."],
          ["Preprocessor", "A step before compiling that handles the lines that start with #."],
          ["Executable", "The finished program that the compiler makes."],
          ["Exit status", "A number that the program gives back when it ends. 0 means success."],
        ])),
        sec("Parts of a C program", ["Here is the smallest useful C program. The table explains it line by line."], {
          title: "Hello, C",
          code: prog("#include <stdio.h>", "", "int main(void) {", C`    printf("Hello, C\n");`, "    return 0;", "}"),
          output: "Hello, C\n",
          explanation: "The output is Hello, C. The two characters \\n at the end of the text mean new line, so the next output starts on a fresh line.",
        }, {
          table: { headers: ["Line", "What it does"], rows: [
            ["#include <stdio.h>", "Brings in the descriptions of the input and output commands, such as printf. stdio means standard input output."],
            ["int main(void) {", "Starts the function main. The computer begins here. int means main gives back a whole number. void means it takes nothing in."],
            ["printf(\"Hello, C\\n\");", "Shows the text on the screen."],
            ["return 0;", "Ends main and gives back 0, which means success."],
            ["}", "Closes the block of main."],
          ] },
          note: { kind: "note", text: "Every C program has exactly one main function." },
        }),
        sec("Printing with printf", [
          "printf prints text. Put the text inside double quotes. To print the value of a variable, put a placeholder in the text. A placeholder starts with %, and printf replaces it with the next value you give.",
        ], {
          title: "Placeholders in printf",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int age = 19;", "    double price = 49.5;", "    char grade = 'A';", C`    printf("Age: %d\n", age);`, C`    printf("Price: %.2f\n", price);`, C`    printf("Grade: %c\n", grade);`, "    return 0;", "}"),
          output: "Age: 19\nPrice: 49.50\nGrade: A\n",
          explanation: "age, price and grade are variables, which are named boxes that hold values. %d shows 19, %.2f shows 49.50 and %c shows A.",
        }, {
          syntax: { code: C`printf("text with placeholders", value1, value2);` },
          table: { headers: ["Placeholder", "Prints", "Example"], rows: [
            ["%d", "A whole number (int)", "19"],
            ["%f", "A decimal number (double)", "3.140000"],
            ["%.2f", "A decimal number with 2 digits after the point", "3.14"],
            ["%c", "One character", "A"],
            ["%s", "A word or sentence (string)", "Hello"],
            ["%%", "The percent sign itself", "%"],
          ] },
          note: { kind: "warning", text: "Each placeholder needs one value, in the same order, and the type must match: %d with an int, %f with a double. A mismatch gives wrong output." },
        }),
        sec("Escape sequences", ["Some characters cannot be typed inside the text directly. You write a backslash and a letter instead. Each one is called an escape sequence."], undefined, {
          table: { headers: ["Sequence", "Meaning"], rows: [
            ["\\n", "New line"],
            ["\\t", "Tab, a wide space"],
            ["\\\\", "A backslash"],
            ["\\\"", "A double quote"],
          ] },
        }),
        sec("Compile and run", ["One command does all the stages of compiling. Then you run the program it makes."], undefined, {
          bullets: [
            "The preprocessor handles the lines that start with #.",
            "The compiler turns your code into object code.",
            "The linker joins your code with the library code, such as printf, and makes the executable.",
          ],
          syntax: { label: "Compile with warnings, then run", code: "gcc -Wall -Wextra hello.c -o hello\n./hello" },
          note: { kind: "tip", text: "Always compile with -Wall -Wextra and treat each warning as a small bug. If main is missing, the linker says: undefined reference to 'main'." },
        }),
      ],
      takeaways: ["A C program starts at main, and return 0 means it ended well.", "#include <stdio.h> lets you use printf.", "printf uses placeholders such as %d, %f, %c and %s, and \\n for a new line.", "Compile with gcc -Wall -Wextra and read the warnings."],
      mistakes: ["Forgetting the semicolon at the end of a statement.", "Writing void main(). The correct form is int main(void).", "Forgetting \\n, so that two lines of output join together.", "Ignoring compiler warnings because the program still runs."],
      check: [
        q("Where does a C program start?", ["The first function in the file", "The function named main", "The first #include line", "The function with the most lines"], 1, "The computer always starts at main, whatever order the functions are written in."),
        q("What does return 0 from main usually mean?", ["The program failed", "The program printed nothing", "The program finished successfully", "The program must be run again"], 2, "By habit, 0 means success. Other numbers tell the system that something went wrong."),
        q("What does %d do inside the text of printf?", ["It is a placeholder that shows a whole number", "It deletes the line", "It starts a new line", "It prints the letters %d"], 0, "printf replaces %d with the next value you give it, and that value must be an int."),
        q("Which command compiles hello.c into a program called hello with gcc?", ["gcc hello.c -o hello", "gcc -o hello.c hello", "run hello.c", "compile hello"], 0, "-o gives the name of the new program, and the source file is the input."),
      ],
    }),
    lesson("variables-types", "Variables, data types and constants", 12, {
      summary: "A variable is a named box in memory that holds a value. In this lesson you learn the data types of C, how to declare variables and constants, and why 9 / 4 gives 2.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Variable", "A named box in memory that holds a value."],
          ["Data type", "The kind of value a variable holds, such as a whole number or a decimal number."],
          ["Declare", "Tell the compiler the type and the name of a variable."],
          ["Initialise", "Give a variable its first value."],
          ["Constant", "A value that does not change while the program runs."],
          ["Byte", "A small unit of memory. One byte can hold one letter."],
        ])),
        sec("Data types in C", ["C has four families of data types."], undefined, {
          table: { headers: ["Family", "Types", "Used for"], rows: [
            ["Basic", "int, char, float, double", "One simple value."],
            ["Derived", "array, pointer, function", "Types built from other types."],
            ["User-defined", "struct, union, enum, typedef", "Types that you design yourself."],
            ["void", "void", "No value, for example a function that gives nothing back."],
          ] },
          note: { kind: "note", text: "Derived and user-defined types come in later modules. This lesson is about the basic types." },
        }),
        sec("Basic data types", ["The table shows the basic types you will use most. The sizes depend on the computer, so the sizeof operator tells you the real size on yours."], {
          title: "Sizes on this machine",
          code: prog("#include <stdio.h>", "", "int main(void) {", C`    printf("int=%zu char=%zu double=%zu\n", sizeof(int), sizeof(char), sizeof(double));`, "    return 0;", "}"),
          output: "int=4 char=1 double=8\n",
          explanation: "sizeof gives the number of bytes. %zu is the placeholder for its answer. On most computers int is 4 bytes, char is 1 byte and double is 8 bytes.",
        }, {
          table: { headers: ["Type", "Size (usually)", "Range or accuracy", "Placeholder"], rows: [
            ["char", "1 byte", "-128 to 127", "%c"],
            ["short", "2 bytes", "-32,768 to 32,767", "%d"],
            ["int", "4 bytes", "-2,147,483,648 to 2,147,483,647", "%d"],
            ["long long", "8 bytes", "-9,223,372,036,854,775,808 to 9,223,372,036,854,775,807", "%lld"],
            ["float", "4 bytes", "about 6 to 7 digits of accuracy", "%f"],
            ["double", "8 bytes", "about 15 digits of accuracy", "%f"],
          ] },
          note: { kind: "note", text: "Write unsigned in front of a whole-number type to allow only 0 and positive numbers. For example, unsigned char holds 0 to 255." },
        }),
        sec("Declaring and initialising variables", ["To use a variable, declare it with a type and a name, and give it a value at the same time. The single = puts the value on the right into the variable on the left."], {
          title: "Adding marks",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int marks = 72;", "    int bonus = 5;", "    int total = marks + bonus;", C`    printf("Total marks: %d\n", total);`, "    return 0;", "}"),
          output: "Total marks: 77\n",
          explanation: "total is created from two other variables. 72 + 5 is 77.",
        }, {
          syntax: { code: "type name = value;" },
          note: { kind: "warning", text: "Always give a variable a value before you read it. A variable with no value holds a leftover number from memory, and your program prints a strange number." },
        }),
        sec("Constants", ["A constant is a value that never changes. There are two ways to make one."], {
          title: "const and #define",
          code: prog("#include <stdio.h>", "", "#define MAX_STUDENTS 60", "", "int main(void) {", "    const double pi = 3.14159;", "    int radius = 5;", C`    printf("%.2f %d\n", pi * radius * radius, MAX_STUDENTS);`, "    return 0;", "}"),
          output: "78.54 60\n",
          explanation: "pi is a constant with a type. MAX_STUDENTS is replaced by 60 before the program is compiled. pi times 5 times 5 is 78.53975, and %.2f rounds it to 78.54.",
        }, {
          bullets: [
            "const: put const before the type. The compiler rejects any later change, as in const double pi = 3.14159;",
            "#define: write #define NAME value at the top of the file. The name is replaced by the value before compiling.",
          ],
          note: { kind: "tip", text: "Write constant names in capital letters, like MAX_STUDENTS, so you can spot them easily." },
        }),
        sec("Kinds of variables", ["Variables also have kinds, by the place where you declare them."], undefined, {
          table: { headers: ["Kind", "Declared", "Lives"], rows: [
            ["Local", "Inside a function", "Only inside that function."],
            ["Global", "Outside every function", "In the whole program."],
            ["Static", "With the word static", "Keeps its value between calls."],
          ] },
          note: { kind: "note", text: "All the programs so far use local variables. The lesson on scope explains the others." },
        }),
        sec("Dividing whole numbers", ["When both numbers are int, C gives an int answer and drops the fraction. So 9 / 4 is 2, not 2.25."], {
          title: "Whole-number division and decimal division",
          code: prog("#include <stdio.h>", "", "int main(void) {", C`    printf("%d\n", 9 / 4);`, C`    printf("%.2f\n", 9.0 / 4);`, "    return 0;", "}"),
          output: "2\n2.25\n",
          explanation: "The first line divides two ints, so the fraction is dropped and 2 is printed. The second line has a double, so the answer keeps its fraction.",
        }, { note: { kind: "tip", text: "To keep the fraction, make one number a double: write 9.0 / 4, or put (double) in front of a number, as in (double)9 / 4. This is called a cast." } }),
      ],
      takeaways: ["C has four families of types: basic, derived, user-defined and void.", "The type of a variable decides how many bytes it uses and what it can hold.", "Always give a variable a value before you read it.", "Use const for values that must not change.", "Dividing two ints drops the fraction. Use a double to keep it."],
      mistakes: ["Reading a variable that was never given a value.", "Expecting 9 / 4 to be 2.25 when both numbers are int.", "Using %d to print a double. Use %f or %.2f.", "Thinking int is always 4 bytes on every computer."],
      check: [
        q("What is the value of 7 / 2 when both numbers are int?", ["3.5", "3", "4", "2"], 1, "Whole-number division drops the fraction, so 7 / 2 gives 3."),
        q("What does a local int variable hold if you never gave it a value?", ["Always 0", "Always -1", "An unpredictable leftover value", "The program does not compile"], 2, "C does not clear local variables, so you see whatever was in that memory before."),
        q("Which keyword makes a variable that cannot be changed?", ["static", "const", "final", "fixed"], 1, "const asks the compiler to reject any later change to the variable."),
        q("Which family of types does an array belong to?", ["Basic types", "Derived types", "User-defined types", "void"], 1, "An array is built from other types, so it is a derived type. struct and enum are user-defined, and int and char are basic."),
      ],
    }),
    lesson("input-output", "Input and output with printf and scanf", 12, {
      summary: "printf shows output and scanf reads input. In this lesson you read numbers and words typed by the user, and print them back.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Input", "Data that goes into a program, for example typed on the keyboard."],
          ["Output", "Data that comes out of a program, for example text on the screen."],
          ["Address", "The place in memory where a variable lives. &marks means the address of marks."],
          ["Array", "A row of boxes of the same type. char name[50] is a row of 50 character boxes."],
          ["String", "Text, kept in a row of char boxes with a hidden end marker."],
        ])),
        sec("Which placeholder?", ["Use the placeholder that matches the type. printf and scanf are almost the same, with one difference."], undefined, {
          table: { headers: ["Type", "printf", "scanf"], rows: [
            ["int", "%d", "%d"],
            ["double", "%f", "%lf"],
            ["char", "%c", "%c"],
            ["word (string)", "%s", "%s"],
          ] },
          note: { kind: "warning", text: "For a double, printf uses %f but scanf needs %lf. This is a common surprise." },
        }),
        sec("Formatting the output", ["A number between % and the letter sets the layout. This helps to line up columns of numbers."], undefined, {
          table: { headers: ["Placeholder", "Meaning", "Prints (for 42 or 3.14159)"], rows: [
            ["%5d", "Whole number in a space 5 wide", "   42"],
            ["%-5d", "Same, but pushed to the left", "42   "],
            ["%05d", "Same, filled with zeros", "00042"],
            ["%.2f", "Two digits after the decimal point", "3.14"],
          ] },
        }),
        sec("Reading numbers with scanf", [
          "scanf reads what the user types and stores it in a variable. It must know where to store the value, so you write & in front of the variable.",
          "scanf also gives back how many values it read successfully. If you asked for two numbers and it gives back 1, the user typed something wrong.",
        ], {
          title: "Sum of two numbers",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int a, b;", C`    if (scanf("%d %d", &a, &b) != 2) {`, C`        printf("bad input\n");`, "        return 1;", "    }", C`    printf("%d\n", a + b);`, "    return 0;", "}"),
          input: "3 4\n",
          output: "7\n",
          explanation: "scanf stores the two numbers through their addresses &a and &b. The if line checks that both were read.",
        }, {
          syntax: { code: C`scanf("%d %d", &a, &b);` },
          note: { kind: "tip", text: "Always check the number that scanf gives back before you use the values." },
        }),
        sec("Reading a word", ["To read one word, make a row of character boxes and give scanf its name."], {
          title: "A word and a number",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    char name[50];", "    int age;", C`    if (scanf("%49s %d", name, &age) != 2) {`, C`        printf("bad input\n");`, "        return 1;", "    }", C`    printf("%s is %d years old\n", name, age);`, "    return 0;", "}"),
          input: "Asha 19\n",
          output: "Asha is 19 years old\n",
          explanation: "name holds Asha and age holds 19. Notice that name has no &, but age does.",
        }, {
          bullets: [
            "char name[50] holds up to 49 letters, plus one box for the hidden end marker.",
            "%49s stops scanf from reading more than 49 letters, so a long word cannot go past the end of the row.",
            "There is no & before name, because the name of an array already stands for its address.",
            "%s stops at the first space, so it reads one word only.",
          ],
          note: { kind: "warning", text: "Never use gets. It cannot limit the length, and it was removed from C. To read a whole line with spaces, use fgets, which you will meet later." },
        }),
      ],
      takeaways: ["scanf needs &variable. printf takes the value itself.", "Match the placeholder to the type: %d for int, %lf for double in scanf, %s for a word.", "Check the number that scanf gives back before you use the values.", "A word needs a row of boxes (char name[50]) and no & in scanf."],
      mistakes: ["Forgetting the & before the variable in scanf.", "Using %f in scanf for a double. It needs %lf.", "Reading a word into a row that is too small.", "Using gets, which can write past the end of the row."],
      check: [
        q("Which call correctly reads an int named n?", ["scanf(\"%d\", n);", "scanf(\"%d\", &n);", "scanf(\"%n\", &d);", "scanf(&n, \"%d\");"], 1, "scanf has to store the value in n, so it needs the address of n, written &n."),
        q("Which placeholder reads a double with scanf?", ["%d", "%f", "%lf", "%c"], 2, "scanf needs %lf for a double, but printf uses %f."),
        q("What does scanf give back?", ["The value it read", "How many values it read successfully", "Always 1", "How many letters were typed"], 1, "That number lets you find out when the input was wrong or incomplete."),
        q("Why is there no & in front of name in scanf(\"%49s\", name)?", ["It is a mistake", "The name of an array already stands for its address", "Words never need an address", "%s adds it automatically"], 1, "An array name already means the address of its first box, so scanf can use it as it is."),
      ],
    }),
    lesson("operators", "Operators and expressions", 12, {
      summary: "Operators are symbols that work on values. In this lesson you learn the arithmetic, comparison, logical and assignment operators, and the order in which C works out an expression.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Operator", "A symbol that does something with values, such as + or *."],
          ["Operand", "A value that an operator works on. In 2 + 3, the operands are 2 and 3."],
          ["Expression", "A piece of code that gives a value, such as 2 + 3 * 4."],
          ["True and false", "In C, a true comparison gives the number 1, and a false one gives 0."],
        ])),
        sec("Arithmetic operators", ["Arithmetic operators do the maths. The remainder operator % gives what is left after a division."], {
          title: "Division, remainder and order",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int total = 47;", C`    printf("%d %d\n", total / 10, total % 10);`, C`    printf("%d\n", 2 + 3 * 4);`, "    return 0;", "}"),
          output: "4 7\n14\n",
          explanation: "47 divided by 10 gives 4, and the remainder is 7. In the second line, 3 * 4 is worked out first, so the answer is 14, not 20.",
        }, {
          table: { headers: ["Operator", "Name", "Example", "Result"], rows: [
            ["+", "Addition", "7 + 2", "9"],
            ["-", "Subtraction", "7 - 2", "5"],
            ["*", "Multiplication", "7 * 2", "14"],
            ["/", "Division", "7 / 2", "3"],
            ["%", "Remainder", "7 % 2", "1"],
          ] },
          note: { kind: "note", text: "/ on two whole numbers drops the fraction. % works on whole numbers only." },
        }),
        sec("Comparison operators", ["Comparison operators compare two values. The result is 1 when the comparison is true and 0 when it is false."], {
          title: "True is 1, false is 0",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int marks = 62;", C`    printf("%d\n", marks >= 50);`, C`    printf("%d\n", marks > 80);`, "    return 0;", "}"),
          output: "1\n0\n",
          explanation: "62 is at least 50, so the first line prints 1. 62 is not above 80, so the second prints 0.",
        }, {
          table: { headers: ["Operator", "Meaning", "Example", "Result"], rows: [
            ["==", "Equal to", "5 == 5", "1"],
            ["!=", "Not equal to", "5 != 5", "0"],
            [">", "Greater than", "7 > 3", "1"],
            ["<", "Less than", "7 < 3", "0"],
            [">=", "Greater than or equal to", "5 >= 5", "1"],
            ["<=", "Less than or equal to", "7 <= 3", "0"],
          ] },
          note: { kind: "warning", text: "A single = stores a value. Use == to compare." },
        }),
        sec("Logical operators", ["Logical operators combine conditions."], {
          title: "Combining conditions",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int marks = 62;", C`    printf("%d\n", marks >= 50 && marks < 80);`, C`    printf("%d\n", marks < 40 || marks > 90);`, C`    printf("%d\n", !(marks > 80));`, "    return 0;", "}"),
          output: "1\n0\n1\n",
          explanation: "62 is between 50 and 80, so the && line prints 1. 62 is neither below 40 nor above 90, so the || line prints 0. 62 is not above 80, so ! turns the 0 into 1.",
        }, {
          table: { headers: ["Operator", "Name", "Meaning", "Example"], rows: [
            ["&&", "AND", "True when both sides are true.", "a > 1 && b > 1"],
            ["||", "OR", "True when at least one side is true.", "a > 1 || b > 1"],
            ["!", "NOT", "Turns true into false and false into true.", "!(a > 1)"],
          ] },
          note: { kind: "note", text: "In a && b, if a is false, C does not even check b. This is called short-circuiting." },
        }),
        sec("Assignment, increment and decrement", ["Assignment operators store a value in a variable. The shortcuts change a variable in place."], {
          title: "+= and ++",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int x = 5;", "    x += 3;", "    x++;", C`    printf("%d\n", x);`, "    return 0;", "}"),
          output: "9\n",
          explanation: "x starts at 5. After x += 3 it is 8. After x++ it is 9.",
        }, {
          table: { headers: ["Operator", "Example", "Same as"], rows: [
            ["=", "x = 5", "Store 5 in x"],
            ["+=", "x += 3", "x = x + 3"],
            ["-=", "x -= 3", "x = x - 3"],
            ["*=", "x *= 3", "x = x * 3"],
            ["/=", "x /= 3", "x = x / 3"],
            ["%=", "x %= 3", "x = x % 3"],
            ["++", "x++", "Add 1 to x"],
            ["--", "x--", "Subtract 1 from x"],
          ] },
          note: { kind: "note", text: "x++ and ++x both add 1. The difference shows only when the result is used. a = x++ stores the old value of x in a, and a = ++x adds 1 first." },
        }),
        sec("Order of operators", ["C works out some operators before others, like in maths. The table goes from first to last."], undefined, {
          table: { headers: ["Order", "Operators", "Meaning"], rows: [
            ["1", "( )", "Brackets first"],
            ["2", "! ++ --", "Operators with one operand"],
            ["3", "* / %", "Multiply, divide, remainder"],
            ["4", "+ -", "Add, subtract"],
            ["5", "< <= > >=", "Compare size"],
            ["6", "== !=", "Compare equality"],
            ["7", "&&", "AND"],
            ["8", "||", "OR"],
            ["9", "?:", "The conditional operator"],
            ["10", "= += -= and so on", "Assignment, last"],
          ] },
          note: { kind: "tip", text: "When you are not sure about the order, use brackets. They cost nothing and make your meaning clear." },
        }),
        sec("The conditional operator", ["The conditional operator picks one of two values, depending on a condition."], {
          title: "The larger of two numbers",
          code: prog("#include <stdio.h>", "", "int main(void) {", "    int a = 12;", "    int b = 7;", "    int bigger = a > b ? a : b;", C`    printf("%d\n", bigger);`, "    return 0;", "}"),
          output: "12\n",
          explanation: "12 > 7 is true, so the value before the colon is chosen. bigger becomes 12.",
        }, { syntax: { code: "condition ? value_if_true : value_if_false" } }),
      ],
      takeaways: ["% gives the remainder, and / on two ints drops the fraction.", "A single = stores a value. A double == compares.", "Comparisons give 1 for true and 0 for false.", "Use brackets when the order of an expression is not obvious."],
      mistakes: ["Writing x = 5 when you mean x == 5.", "Using % with a double. It works on whole numbers only.", "Forgetting that 2 + 3 * 4 is 14 and not 20.", "Using the old value and the new value of the same variable in one expression, such as i = i++ + ++i."],
      check: [
        q("What does 17 % 5 give?", ["3", "2", "3.4", "0"], 1, "17 is 3 times 5, plus 2 left over. The remainder is 2."),
        q("What is the value of 2 + 3 * 4?", ["20", "14", "24", "9"], 1, "Multiplication is worked out before addition, so it is 2 + 12, which is 14."),
        q("What does the expression 62 >= 50 give in C?", ["true as a word", "1", "0", "62"], 1, "A true comparison gives the number 1, and a false one gives 0."),
        q("In int a = x++; where x was 5, what are a and x afterwards?", ["a = 5, x = 6", "a = 6, x = 6", "a = 5, x = 5", "a = 6, x = 5"], 0, "x++ gives the old value to a first, and then adds one to x."),
      ],
    }),
  ],
};
