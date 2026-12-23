import { lesson, q, sec, type TrackModule } from "../types";

// Reference-page layout, the same as the C course: a short intro, "Key terms" first (each new word explained before it is used), one topic per
// section (sentences, bullets, a table, a syntax box, an example with its output, a note), then key points, common mistakes and questions.
// Every example is a complete program in class Main. Its shown output is checked on the real runner by the verification script.
const J = String.raw;
const prog = (...lines: string[]) => `${lines.join("\n")}\n`;
const main = (...body: string[]) => prog("public class Main {", "    public static void main(String[] args) {", ...body.map((b) => `        ${b}`), "    }", "}");
const terms = (rows: string[][]) => ({ table: { headers: ["Term", "Meaning"], rows } });

export const basics: TrackModule = {
  key: "java-basics",
  title: "Getting started with Java",
  summary: "What Java is, how it differs from C and C++, how to install the JDK and an editor, the syntax rules, how a program is written, compiled and run; variables, types, input and output, and operators.",
  lessons: [
    lesson("what-is-java", "What is Java and where is it used?", 8, {
      summary: "Java is a general-purpose, object-oriented programming language that runs on many kinds of computers. In this lesson you learn what Java is, how a Java program runs, and where Java is used.",
      sections: [
        sec("What is Java?", [
          "Java is a general-purpose, object-oriented programming language. James Gosling and his team at Sun Microsystems started it in 1991, and it was released to the public in 1995.",
          "Object-oriented means a program is built from objects, which are small parts that hold data and the actions on that data. You will meet objects in a later module.",
        ], undefined, { note: { kind: "tip", text: "Java's slogan is Write once, run anywhere. You write the program one time, and it runs on Windows, macOS and Linux." } }),
        sec("Key terms", ["These words come up in every lesson."], undefined, terms([
          ["Source code", "The text of a program, written by you in a file such as Main.java."],
          ["Compiler (javac)", "A tool that translates source code into bytecode."],
          ["Bytecode", "A code in between. It is not machine code. It is stored in a .class file."],
          ["JVM", "The Java Virtual Machine. A program that reads bytecode and runs it on your computer."],
          ["JRE", "The Java Runtime Environment. The JVM plus the ready-made Java library. It can run programs, but it cannot compile them."],
          ["JDK", "The Java Development Kit. The JRE plus the compiler and other tools. You install this to write Java."],
        ])),
        sec("How a Java program runs", ["A Java program goes through three steps before you see anything on the screen."], {
          title: "A Java program is only text",
          code: main(J`System.out.println("I am a Java program.");`),
          output: "I am a Java program.\n",
          explanation: "This file is only text. The compiler turns it into bytecode, and the JVM runs the bytecode. The println line shows the words on the screen.",
        }, {
          bullets: [
            "Step 1: you write the source code and save it in a file that ends with .java.",
            "Step 2: the compiler (javac) translates it into bytecode and saves a .class file.",
            "Step 3: the JVM (started by the java command) runs the bytecode, and the output appears.",
          ],
          note: { kind: "note", text: "Each operating system has its own JVM, but all of them understand the same bytecode. That is why one .class file runs everywhere." },
        }),
        sec("JDK, JRE and JVM", ["These three names confuse many students. Think of them as boxes, each one inside the next."], undefined, {
          table: { headers: ["Name", "Contains", "Use it to"], rows: [
            ["JVM", "The engine that runs bytecode", "Run a program"],
            ["JRE", "JVM + the Java library", "Run programs that others wrote"],
            ["JDK", "JRE + compiler (javac) + tools", "Write, compile and run your own programs"],
          ] },
          note: { kind: "tip", text: "To learn Java, install the JDK. It has everything inside it." },
        }),
        sec("Features of Java", ["These are the reasons Java is so popular."], undefined, {
          bullets: [
            "Platform independent: the same bytecode runs on any computer that has a JVM.",
            "Object-oriented: programs are built from classes and objects.",
            "Simple: no pointers to handle, and no need to free memory by hand.",
            "Automatic memory cleaning: a garbage collector removes data you no longer use.",
            "Secure and robust: strict type checks and exception handling stop many errors.",
            "Multithreaded: one program can do several jobs at the same time.",
          ],
        }),
        sec("History of Java", ["Java has grown for more than thirty years. These are the main dates."], undefined, {
          table: { headers: ["Year", "What happened"], rows: [
            ["1991", "James Gosling starts the Oak project at Sun Microsystems. It is later renamed Java."],
            ["1995", "Java is announced to the public."],
            ["1996", "JDK 1.0, the first official version, is released."],
            ["2010", "Oracle buys Sun Microsystems."],
            ["2014", "Java 8 adds lambdas and streams."],
            ["2018 to 2025", "New versions come every six months. Versions 11, 17, 21 and 25 are long-term-support (LTS) versions."],
          ] },
        }),
        sec("Where is Java used?", ["Java is used when a program must be reliable, must run on many systems, and must serve many users."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Web backends", "Banking, shopping and government websites, often built with the Spring framework."],
            ["Android apps", "Many Android apps are written in Java. Kotlin is also common."],
            ["Big data", "Tools such as Hadoop and Kafka are written in Java."],
            ["Enterprise software", "Large systems in banks, insurance companies and telecom firms."],
            ["Games and tools", "Minecraft: Java Edition, and developer tools such as IntelliJ IDEA."],
          ] },
        }),
      ],
      takeaways: ["Java is a compiled, object-oriented language, released in 1995.", "javac turns source code into bytecode, and the JVM runs the bytecode on any operating system.", "The JDK contains the JRE, which contains the JVM. Install the JDK to write Java.", "Java is used in web backends, Android apps, banking and big data."],
      mistakes: ["Mixing up JDK, JRE and JVM. The JDK is the biggest box and the JVM is the smallest.", "Thinking Java and JavaScript are the same language. They are different languages.", "Thinking a .class file is machine code. It is bytecode, and the JVM still has to run it."],
      check: [
        q("What does the Java compiler (javac) produce?", ["Machine code for one CPU", "Bytecode in a .class file", "A .exe file", "A text report"], 1, "javac produces bytecode. The JVM then runs that bytecode on your computer."),
        q("Which one do you install to write and compile your own Java programs?", ["JVM only", "JRE only", "JDK", "A web browser"], 2, "The JDK contains the compiler. The JRE and the JVM can only run programs."),
        q("Why can the same .class file run on Windows, macOS and Linux?", ["Each system has a JVM that understands the same bytecode", "Java programs do not use memory", "Java is only for Windows", "The .class file contains three versions"], 0, "Every operating system has its own JVM, and all of them read the same bytecode."),
        q("Who started the Java project at Sun Microsystems?", ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Tim Berners-Lee"], 0, "James Gosling and his team started Java in 1991. Dennis Ritchie made C, and Bjarne Stroustrup made C++."),
      ],
    }),
    lesson("java-vs-cpp", "Java compared with C and C++", 8, {
      summary: "Java looks like C and C++, but it works differently inside. In this lesson you see the main differences side by side, and what a Java program looks like next to the same program in C++.",
      sections: [
        sec("Key terms", ["You need these words to read the comparison."], undefined, terms([
          ["Pointer", "A variable that holds the address of another variable. C and C++ let you use pointers directly. Java does not."],
          ["Garbage collector", "A part of the JVM that frees memory that your program no longer uses."],
          ["Class", "A plan for making objects. Every Java program is written inside a class."],
          ["Package", "A folder of related classes. Java uses packages where C uses header files."],
        ])),
        sec("Why was Java made?", [
          "C and C++ give you full control, but a small mistake with memory can crash a program. A program built on one computer also had to be compiled again for every other kind of computer.",
          "Java was designed to remove those two problems. It cleans memory for you, and its bytecode runs on any computer with a JVM.",
        ], undefined, { note: { kind: "note", text: "The Java syntax looks like C++ on purpose, so programmers who knew C++ could learn it quickly." } }),
        sec("Java, C and C++ side by side", ["The table shows the differences you will notice first."], undefined, {
          table: { headers: ["Feature", "C", "C++", "Java"], rows: [
            ["Created by", "Dennis Ritchie, 1972", "Bjarne Stroustrup, 1979", "James Gosling, 1991"],
            ["Style", "Procedural", "Procedural and object-oriented", "Object-oriented"],
            ["Compiled to", "Machine code", "Machine code", "Bytecode, run by the JVM"],
            ["Runs on", "One kind of computer per build", "One kind of computer per build", "Any computer with a JVM"],
            ["File ending", ".c", ".cpp", ".java"],
            ["Memory", "You free it yourself", "You free it yourself", "The garbage collector frees it"],
            ["Pointers", "Yes", "Yes", "No direct pointers"],
            ["Header files", "Yes", "Yes", "No. Java uses packages and import"],
            ["Operator overloading", "No", "Yes", "No"],
            ["Multiple inheritance", "No classes", "Yes, with classes", "Not with classes. Use interfaces"],
            ["Where code lives", "Functions anywhere", "Functions and classes", "Everything is inside a class"],
          ] },
        }),
        sec("The same program in both", ["Here is a program that prints one line, written in Java. Below it is the same program in C++."], {
          title: "Printing in Java",
          code: main(J`System.out.println("Written in Java, not C++.");`),
          output: "Written in Java, not C++.\n",
          explanation: "In Java the code sits inside a class, and System.out.println prints a line. The C++ version below uses cout and does not need a class.",
        }, {
          syntax: { label: "The same program in C++", code: prog("#include <iostream>", "", "int main() {", J`    std::cout << "Written in Java, not C++." << std::endl;`, "    return 0;", "}").trimEnd() },
        }),
        sec("Which one should I learn first?", ["Any of them is a good start. Pick the one that matches your goal."], undefined, {
          bullets: [
            "Learn C if you want to understand memory and how a computer really works.",
            "Learn Java if you want to build apps, web backends or enterprise software, or if your college course teaches it.",
            "Learning one makes the others easier, because the syntax is very similar.",
          ],
          note: { kind: "tip", text: "If you already finished the C course, Java will look familiar. Variables, if, loops and operators work almost the same way." },
        }),
      ],
      takeaways: ["Java was made to be safer than C and C++ and to run on any computer.", "Java is compiled to bytecode. C and C++ are compiled to machine code.", "Java has a garbage collector and no direct pointers.", "Everything in Java is written inside a class."],
      mistakes: ["Thinking Java has no memory at all. It still uses memory, but the garbage collector frees it.", "Writing C-style code outside a class. In Java every statement belongs inside a class.", "Expecting #include in Java. Java uses import and packages."],
      check: [
        q("What does Java compile to?", ["Machine code", "Bytecode", "Assembly", "Plain text"], 1, "Java is compiled to bytecode, and the JVM runs it."),
        q("Who frees the memory that a Java program no longer uses?", ["The programmer, with free()", "The garbage collector", "The compiler", "The keyboard"], 1, "The garbage collector in the JVM does it automatically."),
        q("Which ending does a Java source file have?", [".java", ".c", ".cpp", ".class"], 0, "Source files end in .java. The .class file is the compiled bytecode."),
        q("Which of these does Java not have directly?", ["Classes", "Pointers", "Methods", "Variables"], 1, "Java hides memory addresses, so you do not use pointers directly."),
      ],
    }),
    lesson("setup-jdk", "Install the JDK and an editor", 12, {
      summary: "You need two things to write Java on your own computer: the JDK and an editor. In this lesson you install them, check that they work, and run your first program.",
      sections: [
        sec("What do you need?", [
          "The JDK is free. It gives you the compiler (javac) and the java command. You also need a place to type your code.",
          "If you cannot install anything today, the code editors in this course run Java in your browser. Install later, but do it soon, because real projects run on your own computer.",
        ], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            ["JDK", "Compiles and runs Java.", "Eclipse Temurin, Oracle JDK"],
            ["Editor", "The program where you type your code.", "VS Code, Notepad++"],
            ["IDE", "An editor with a compiler and a Run button built in.", "IntelliJ IDEA, Eclipse, NetBeans"],
            ["Terminal", "A window where you type commands.", "Command Prompt, PowerShell, Terminal"],
          ] },
          note: { kind: "tip", text: "Choose an LTS (long-term-support) version of the JDK, such as 21 or 25. Those versions are supported for many years." },
        }),
        sec("Install on Windows", ["Follow these steps in order."], undefined, {
          bullets: [
            "Open adoptium.net and download the Windows installer (.msi) for the latest LTS version.",
            "Run the installer. On the feature screen, turn on Add to PATH and Set JAVA_HOME.",
            "Finish the installer, then close every terminal and open a new one.",
            "Check the installation with the commands in the next section.",
          ],
          note: { kind: "warning", text: "If the java command is not found, the PATH step was missed. Run the installer again and turn on Add to PATH, then open a new terminal." },
        }),
        sec("Install on macOS and Linux", ["Open the terminal and type the command for your system."], undefined, {
          table: { headers: ["System", "Command"], rows: [
            ["macOS (with Homebrew)", "brew install --cask temurin"],
            ["Ubuntu or Debian", "sudo apt install default-jdk"],
            ["Fedora", "sudo dnf install java-latest-openjdk-devel"],
          ] },
          note: { kind: "note", text: "sudo means run the command as administrator. It asks for your password, and nothing appears while you type it. That is normal. On macOS you can also download an installer (.pkg) from adoptium.net." },
        }),
        sec("Check the installation", ["Open a new terminal and type both commands. Each one should print a version number."], undefined, {
          syntax: { code: "java -version\njavac -version" },
          table: { headers: ["You see", "It means"], rows: [
            ["A version number for both commands", "The JDK is installed and ready."],
            ["java works, but javac is not recognized", "Only the JRE is installed. Install the JDK."],
            ["'java' is not recognized (Windows)", "Java is not installed, or the PATH is not set."],
            ["java: command not found (macOS, Linux)", "Java is not installed."],
          ] },
        }),
        sec("Pick an editor", ["You can write Java in any text editor, but a good editor shows your mistakes as you type."], undefined, {
          bullets: [
            "VS Code with the Extension Pack for Java: light and free, and good for beginners.",
            "IntelliJ IDEA Community Edition: a full IDE that many companies use.",
            "Eclipse or NetBeans: free IDEs that are common in college labs.",
          ],
          note: { kind: "tip", text: "In an IDE you press the Run button. Learn the terminal commands below at least once, so you know what the button does." },
        }),
        sec("Compile and run your first program", ["Save the program below in a file named Main.java. Then compile it and run it."], {
          title: "Your first test program",
          code: main(J`System.out.println("My JDK works!");`),
          output: "My JDK works!\n",
          explanation: "If you see My JDK works! on the screen, your setup is complete. If the compiler prints an error, it names the file and the line number, so read that line first.",
        }, {
          bullets: [
            "Open the terminal and move to the folder of the file with the cd command.",
            "Compile it: javac Main.java. This makes a file named Main.class.",
            "Run it: java Main. Do not write .class here.",
          ],
          syntax: { label: "Compile, then run", code: "javac Main.java\njava Main" },
          note: { kind: "tip", text: "Since Java 11 you can also run a single file in one step: java Main.java." },
        }),
      ],
      takeaways: ["Install the JDK, not only the JRE, so that you have the compiler.", "Check the installation with java -version and javac -version in a new terminal.", "Compile with javac Main.java, then run with java Main.", "An IDE gives you an editor, a compiler and a Run button together."],
      mistakes: ["Installing only the JRE and then not finding javac.", "Forgetting to open a new terminal after the installation.", "Typing java Main.class. Write java Main.", "Saving the file with a name that is different from the public class."],
      check: [
        q("Which command checks that the Java compiler is installed?", ["javac -version", "run javac", "install javac", "java compile"], 0, "javac -version prints the compiler's version when the JDK is installed and on the PATH."),
        q("Which command compiles Main.java?", ["javac Main.java", "java Main.java.class", "compile Main", "javac -run Main"], 0, "javac followed by the file name compiles it into Main.class."),
        q("Which command runs the compiled class Main?", ["java Main", "java Main.class", "javac Main", "run Main.java.class"], 0, "Give java the class name, without any ending."),
        q("What is an IDE?", ["Only a compiler", "An editor, compiler and Run button in one program", "A kind of JVM", "A new language"], 1, "IDE stands for integrated development environment. It puts the tools you need in one window."),
      ],
    }),
    lesson("java-syntax", "Java syntax: the rules of writing Java", 12, {
      summary: "Syntax means the rules of writing code. In this lesson you learn the rules every Java program follows: statements, blocks, names, capital letters, comments, naming style, and how to read an error message.",
      sections: [
        sec("Key terms", ["Learn these words first. They are used in every lesson from here on."], undefined, terms([
          ["Syntax", "The rules of writing code, like grammar in English."],
          ["Statement", "One instruction. It ends with a semicolon."],
          ["Block", "A group of statements inside braces { }."],
          ["Keyword", "A word with a fixed meaning in Java, such as class, int or public."],
          ["Identifier", "A name that you choose, for example for a class or a variable."],
          ["Variable", "A named box in memory that holds a value."],
          ["System.out.println", "A ready-made command that prints a line of text. The next lessons explain it fully."],
        ])),
        sec("Statements and blocks", [
          "A Java program is a list of statements. Each statement ends with a semicolon, which tells the compiler where the instruction stops.",
          "Braces { } group statements into a block. The statements of main sit inside one block, and that block sits inside the block of the class.",
        ], {
          title: "Statements and blocks",
          code: main(J`System.out.println("Line one");`, J`System.out.println("Line two");`),
          output: "Line one\nLine two\n",
          explanation: "There are two statements inside the block of main, and each one ends with a semicolon. The output is two lines.",
        }, {
          syntax: { code: "statement;" },
          note: { kind: "tip", text: "The compiler ignores extra spaces and blank lines. Still, indent the lines inside a block by four spaces, because people read your code." },
        }),
        sec("Names and keywords", ["A name can use letters, digits, the underscore _ and the dollar sign $. These rules decide whether a name is allowed."], undefined, {
          table: { headers: ["Rule", "Allowed", "Not allowed"], rows: [
            ["Letters, digits, _ and $ only", "total_marks", "total-marks"],
            ["Does not start with a digit", "marks2", "2marks"],
            ["No spaces", "totalMarks", "total marks"],
            ["Is not a keyword", "count", "class"],
          ] },
          note: { kind: "tip", text: "Choose names that say what the value means, like totalMarks and not tm." },
        }),
        sec("Java is case sensitive", ["Capital and small letters are different in Java. So marks and Marks are two different names, and main is not the same as Main."], {
          title: "marks and Marks are different",
          code: main("int marks = 80;", "int Marks = 90;", J`System.out.println(marks + " " + Marks);`),
          output: "80 90\n",
          explanation: "marks and Marks are two different boxes. marks holds 80 and Marks holds 90. The + sign joins the values and the text into one line.",
        }, { note: { kind: "warning", text: "Writing system.out.println or string instead of System.out.println or String is a mistake. The compiler cannot find a name with the small letter." } }),
        sec("Naming style", ["The compiler accepts any valid name, but Java programmers follow a style, so everyone can read each other's code."], undefined, {
          table: { headers: ["Kind of name", "Style", "Example"], rows: [
            ["Class", "Each word starts with a capital letter", "StudentMarks"],
            ["Variable and method", "First word small, the next words start with a capital", "totalMarks"],
            ["Constant", "All capitals with underscores", "MAX_MARKS"],
            ["Package", "All small letters", "com.college.app"],
          ] },
        }),
        sec("Comments", ["A comment is a note for people. The compiler skips it."], {
          title: "Comments are ignored",
          code: prog("public class Main {", "    public static void main(String[] args) {", "        // show the message", J`        System.out.println("Comments are ignored.");`, "        /* This line is skipped too:", J`        System.out.println("Hidden"); */`, "    }", "}"),
          output: "Comments are ignored.\n",
          explanation: "The compiler skips both kinds of comment. Only the first println runs, because the second one is inside a comment.",
        }, {
          syntax: { label: "Three kinds of comments", code: "// a comment on one line\n/* a comment on\n   many lines */\n/** a documentation comment */" },
          note: { kind: "tip", text: "Write comments that explain why you did something. Do not repeat what the code already says." },
        }),
        sec("Reading a compiler error", ["When the compiler finds a mistake, it stops and prints a message. Here is an example, and what each part means."], undefined, {
          syntax: { label: "Example message", code: "Main.java:5: error: ';' expected" },
          table: { headers: ["Part", "Meaning"], rows: [
            ["Main.java", "The file with the mistake."],
            ["5", "The line number."],
            ["error: ';' expected", "The reason. A semicolon is missing."],
          ] },
          note: { kind: "tip", text: "Fix the first error first, because one mistake can cause many messages after it. A missing semicolon is reported at the end of the line that needs it." },
        }),
      ],
      takeaways: ["Every statement ends with a semicolon, and braces group statements into a block.", "Names use letters, digits, _ and $, never start with a digit, and are never keywords.", "Java is case sensitive: marks and Marks are different.", "Follow the naming style: StudentMarks for classes and totalMarks for variables."],
      mistakes: ["Writing system.out.println or string with a small first letter.", "Starting a variable name with a digit, such as 1mark, or putting a space in it.", "Using single quotes for a whole word. Single quotes are for one character, and double quotes are for text.", "Fixing the last error first. Always start with the first message."],
      check: [
        q("What does a statement in Java end with?", ["A full stop", "A semicolon", "A colon", "A comma"], 1, "A semicolon tells the compiler where one instruction stops."),
        q("Which of these is a valid variable name?", ["totalMarks", "2marks", "class", "total marks"], 0, "A name cannot start with a digit, cannot contain a space, and cannot be a keyword such as class."),
        q("Are marks and Marks the same variable in Java?", ["Yes, capital letters do not matter", "No, Java is case sensitive", "Yes, but only inside main", "Only if both are int"], 1, "Java treats capital and small letters as different, so these are two separate names."),
        q("Which style is used for a class name?", ["student_marks", "StudentMarks", "STUDENTMARKS", "studentmarks"], 1, "Class names start every word with a capital letter."),
      ],
    }),
    lesson("program-structure", "Structure of a Java program and compiling it", 10, {
      summary: "Every Java program has the same basic parts. In this lesson you learn what each line of a small program does, how to print values with println and printf, and how to compile and run a program.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Class", "A container for code. Every Java program is written inside at least one class."],
          ["Method", "A named group of statements that does one job."],
          ["main", "The method where every Java program starts."],
          ["public static void", "Three keywords in front of main. The table below explains each one."],
          ["String[] args", "A row of texts that the user can pass to the program. You can ignore it for now."],
          ["System.out", "The screen, which is the standard output."],
        ])),
        sec("Parts of a Java program", ["Here is the smallest useful Java program. The table explains it line by line."], {
          title: "Hello, Java",
          code: main(J`System.out.println("Hello, Java");`),
          output: "Hello, Java\n",
          explanation: "The output is Hello, Java. println prints the text and then moves to a new line.",
        }, {
          table: { headers: ["Line", "What it does"], rows: [
            ["public class Main {", "Starts a class named Main. The file must be named Main.java."],
            ["public static void main(String[] args) {", "Starts the method main. The JVM begins here."],
            ["System.out.println(\"Hello, Java\");", "Prints the text on the screen."],
            ["}", "Closes the block of main. The last } closes the class."],
          ] },
          note: { kind: "note", text: "public means any code may call it. static means the JVM can call it without making an object. void means it gives back no value." },
        }),
        sec("print, println and printf", ["Java has three ways to print. Use the one that fits."], {
          title: "print and println",
          code: main(J`System.out.print("A");`, J`System.out.print("B");`, J`System.out.println("C");`, J`System.out.println("D");`),
          output: "ABC\nD\n",
          explanation: "print stays on the same line, so A, B and C join together. println prints C and then moves to a new line, so D starts on a fresh line.",
        }, {
          table: { headers: ["Command", "What it does"], rows: [
            ["System.out.print(x)", "Prints x and stays on the same line."],
            ["System.out.println(x)", "Prints x and moves to a new line."],
            ["System.out.printf(format, values)", "Prints text with placeholders filled by values."],
          ] },
        }),
        sec("Placeholders in printf", ["To print the value of a variable inside a sentence, put a placeholder in the text. A placeholder starts with %, and printf replaces it with the next value you give."], {
          title: "Using printf",
          code: main("int age = 19;", "double price = 49.5;", "char grade = 'A';", J`System.out.printf("Age: %d%n", age);`, J`System.out.printf("Price: %.2f%n", price);`, J`System.out.printf("Grade: %c%n", grade);`),
          output: "Age: 19\nPrice: 49.50\nGrade: A\n",
          explanation: "age, price and grade are variables, which are named boxes that hold values. %d shows 19, %.2f shows 49.50 and %c shows A. %n starts a new line.",
        }, {
          syntax: { code: J`System.out.printf("text with placeholders", value1, value2);` },
          table: { headers: ["Placeholder", "Prints", "Example"], rows: [
            ["%d", "A whole number (int, long)", "19"],
            ["%f", "A decimal number (double)", "3.141590"],
            ["%.2f", "A decimal number with 2 digits after the point", "3.14"],
            ["%c", "One character", "A"],
            ["%s", "Text (a String)", "Hello"],
            ["%b", "true or false", "true"],
            ["%n", "A new line", ""],
            ["%%", "The percent sign itself", "%"],
          ] },
          note: { kind: "warning", text: "The type must match the placeholder: %d with a whole number, %f with a decimal number. A mismatch stops the program with an error." },
        }),
        sec("Escape sequences", ["Some characters cannot be typed inside the text directly. You write a backslash and a letter instead. Each one is called an escape sequence."], undefined, {
          table: { headers: ["Sequence", "Meaning"], rows: [
            ["\\n", "New line"],
            ["\\t", "Tab, a wide space"],
            ["\\\\", "A backslash"],
            ["\\\"", "A double quote"],
          ] },
        }),
        sec("Compile and run", ["One command compiles. Another runs the result."], undefined, {
          bullets: [
            "javac Main.java reads the source code and makes Main.class, which holds the bytecode.",
            "java Main starts the JVM, which loads Main.class and runs main.",
            "The file name must match the public class name exactly, including capital letters.",
          ],
          syntax: { label: "Compile, then run", code: "javac Main.java\njava Main" },
          note: { kind: "warning", text: "If the file is saved as main.java but the class is Main, the compiler says: class Main is public, should be declared in a file named Main.java." },
        }),
      ],
      takeaways: ["A Java program starts at public static void main(String[] args).", "Every statement lives inside a class, and the public class name must match the file name.", "print stays on a line, println moves to a new line, and printf fills placeholders such as %d, %f, %c and %s.", "Compile with javac Main.java, then run with java Main."],
      mistakes: ["Naming the file differently from the public class.", "Writing main with the wrong signature, so the JVM cannot find it.", "Forgetting the semicolon at the end of a statement.", "Writing java Main.java when you mean java Main, or the other way round."],
      check: [
        q("Where does a Java program start?", ["The first method in the file", "The method public static void main", "The first import line", "The method with the most lines"], 1, "The JVM always starts at main with this exact signature."),
        q("What does javac produce?", ["Machine code for one CPU", "Bytecode in a .class file", "A .exe file", "A text report"], 1, "The compiler outputs platform-independent bytecode for the JVM."),
        q("What does %d do inside the text of printf?", ["It is a placeholder that shows a whole number", "It deletes the line", "It starts a new line", "It prints the letters %d"], 0, "printf replaces %d with the next value you give it, and that value must be a whole number."),
        q("A public class Student must be saved as...", ["student.java", "Student.java", "Main.java", "Any name works"], 1, "The file name must match the public class name exactly."),
      ],
    }),
    lesson("variables-types", "Variables, data types and constants", 12, {
      summary: "A variable is a named box in memory that holds a value. In this lesson you learn the data types of Java, how to declare variables and constants, how casting works, and why 7 / 2 gives 3.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Variable", "A named box in memory that holds a value."],
          ["Data type", "The kind of value a variable holds, such as a whole number or a decimal number."],
          ["Declare", "Tell the compiler the type and the name of a variable."],
          ["Initialise", "Give a variable its first value."],
          ["Constant", "A value that does not change while the program runs."],
          ["Cast", "Changing a value from one type to another, for example from double to int."],
        ])),
        sec("Data types in Java", ["Java is statically typed: every variable has a type that is fixed before the program runs. There are two families of data types."], undefined, {
          table: { headers: ["Family", "Types", "Holds"], rows: [
            ["Primitive", "byte, short, int, long, float, double, char, boolean", "One simple value. There are exactly 8."],
            ["Reference (non-primitive)", "String, arrays, classes, interfaces, enums", "A reference to an object. Later modules cover them."],
          ] },
          note: { kind: "note", text: "String starts with a capital S because it is a class, not a primitive type. It holds text, such as \"Asha\"." },
        }),
        sec("The 8 primitive types", ["The sizes are fixed by Java. An int is always 4 bytes, on every computer. A byte is a small unit of memory."], {
          title: "Limits of some types",
          code: main("System.out.println(Integer.MAX_VALUE);", "System.out.println(Byte.MAX_VALUE);", "System.out.println(Double.BYTES);"),
          output: "2147483647\n127\n8\n",
          explanation: "Integer.MAX_VALUE is the largest int. Byte.MAX_VALUE is the largest byte. Double.BYTES is the number of bytes that a double uses.",
        }, {
          table: { headers: ["Type", "Size", "Range or accuracy", "Example"], rows: [
            ["byte", "1 byte", "-128 to 127", "byte b = 100;"],
            ["short", "2 bytes", "-32,768 to 32,767", "short s = 5000;"],
            ["int", "4 bytes", "-2,147,483,648 to 2,147,483,647", "int age = 19;"],
            ["long", "8 bytes", "about -9.2 x 10^18 to 9.2 x 10^18", "long big = 3000000000L;"],
            ["float", "4 bytes", "about 6 to 7 digits of accuracy", "float f = 2.5f;"],
            ["double", "8 bytes", "about 15 digits of accuracy", "double d = 8.4;"],
            ["char", "2 bytes", "One character, in single quotes", "char c = 'A';"],
            ["boolean", "depends on the JVM", "true or false", "boolean ok = true;"],
          ] },
          note: { kind: "tip", text: "Use int for whole numbers and double for decimal numbers. A long needs an L at the end of the number, and a float needs an f." },
        }),
        sec("Declaring and initialising variables", ["To use a variable, declare it with a type and a name, and give it a value at the same time. The single = puts the value on the right into the variable on the left."], {
          title: "A student's details",
          code: main(J`String name = "Asha";`, "int age = 20;", "double cgpa = 8.4;", "char grade = 'A';", "boolean placed = false;", J`System.out.println(name + " " + age + " " + cgpa + " " + grade + " " + placed);`),
          output: "Asha 20 8.4 A false\n",
          explanation: "Each variable has its own type. The + sign joins text and values into one line, with a space between them.",
        }, {
          syntax: { code: "type name = value;" },
          note: { kind: "warning", text: "A local variable must have a value before you use it. If not, the compiler stops with the error: variable might not have been initialized." },
        }),
        sec("Constants", ["A constant is a value that never changes. Write the keyword final in front of the type."], {
          title: "final",
          code: main("final double PI = 3.14159;", "int radius = 5;", J`System.out.printf("%.2f%n", PI * radius * radius);`),
          output: "78.54\n",
          explanation: "PI is a constant. If you try to change it later, the compiler gives an error. 3.14159 times 5 times 5 is 78.53975, and %.2f rounds it to 78.54.",
        }, { note: { kind: "tip", text: "Write constant names in capital letters, like MAX_MARKS, so you can spot them easily." } }),
        sec("Kinds of variables", ["Variables also have kinds, by the place where you declare them."], undefined, {
          table: { headers: ["Kind", "Declared", "Lives"], rows: [
            ["Local", "Inside a method", "Only inside that method."],
            ["Instance", "Inside a class, outside every method", "As long as its object lives."],
            ["Static", "Inside a class, with the word static", "One copy shared by the whole class."],
          ] },
          note: { kind: "note", text: "All the programs so far use local variables. The lessons on classes and objects explain the others." },
        }),
        sec("Dividing whole numbers and casting", ["When both numbers are int, Java gives an int answer and drops the fraction. So 7 / 2 is 3, not 3.5. A cast in front of a value changes its type."], {
          title: "Division and casts",
          code: main("int a = 7, b = 2;", "System.out.println(a / b);", "System.out.println((double) a / b);", "System.out.println((int) 3.9);"),
          output: "3\n3.5\n3\n",
          explanation: "The first line divides two ints, so the fraction is dropped. The second line casts a to double first, so the answer keeps its fraction. The third line casts 3.9 to int, which drops the .9.",
        }, { note: { kind: "note", text: "Going from a small type to a bigger one, such as int to double, happens automatically. Going the other way needs an explicit cast and can lose data." } }),
      ],
      takeaways: ["Java has 8 primitive types and many reference types such as String.", "An int is always 4 bytes in Java, on every computer.", "A local variable needs a value before you use it.", "Use final for values that must not change.", "Dividing two ints drops the fraction. Cast one to double to keep it."],
      mistakes: ["Forgetting the L on a long number larger than int.", "Expecting 7 / 2 to be 3.5 when both numbers are int.", "Writing string or Double with the wrong capital letter.", "Using a local variable before giving it a value."],
      check: [
        q("What is the value of 7 / 2 when both numbers are int?", ["3.5", "3", "4", "2"], 1, "Whole-number division drops the fraction, so 7 / 2 gives 3."),
        q("What is the type of the number 3.14 by default?", ["float", "double", "decimal", "long"], 1, "Decimal numbers are double unless you add an f at the end."),
        q("Which keyword makes a variable that cannot be changed?", ["static", "final", "const", "fixed"], 1, "final asks the compiler to reject any later change to the variable."),
        q("How many primitive data types does Java have?", ["4", "6", "8", "10"], 2, "They are byte, short, int, long, float, double, char and boolean."),
      ],
    }),
    lesson("input-output", "Input and output with Scanner and printf", 12, {
      summary: "Scanner reads what the user types, and printf shows output. In this lesson you read numbers, words and whole lines from the user and print them back.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Input", "Data that goes into a program, for example typed on the keyboard."],
          ["Output", "Data that comes out of a program, for example text on the screen."],
          ["Scanner", "A ready-made class that reads input."],
          ["System.in", "The keyboard, which is the standard input."],
          ["import", "A line that brings a ready-made class from the Java library into your file."],
          ["Token", "One piece of input that is separated from the next by a space or a new line."],
        ])),
        sec("The Scanner methods", ["Make a Scanner and call one method for each value you need. The method you choose must match the type."], undefined, {
          syntax: { label: "Set up a Scanner", code: "import java.util.Scanner;\n\nScanner in = new Scanner(System.in);" },
          table: { headers: ["Method", "Reads", "Example input"], rows: [
            ["in.nextInt()", "A whole number (int)", "42"],
            ["in.nextDouble()", "A decimal number (double)", "3.5"],
            ["in.next()", "One word, up to the next space", "Asha"],
            ["in.nextLine()", "A whole line, with spaces", "Asha Rao"],
            ["in.nextBoolean()", "true or false", "true"],
            ["in.hasNextInt()", "Checks that the next token is a whole number", ""],
          ] },
          note: { kind: "note", text: "import java.util.Scanner; goes at the very top of the file, above the class." },
        }),
        sec("Reading numbers", ["nextInt reads the next whole number from the input. It skips spaces and new lines before the number."], {
          title: "Sum of two numbers",
          code: prog("import java.util.Scanner;", "", "public class Main {", "    public static void main(String[] args) {", "        Scanner in = new Scanner(System.in);", "        int a = in.nextInt();", "        int b = in.nextInt();", "        System.out.println(a + b);", "    }", "}"),
          input: "3 4\n",
          output: "7\n",
          explanation: "The user types 3 and 4. The first nextInt reads 3 and the second reads 4. Then println prints their sum.",
        }, { note: { kind: "tip", text: "If the user may type something that is not a number, check in.hasNextInt() before you call nextInt()." } }),
        sec("Reading a word and a number", ["next reads one word."], {
          title: "A word and a number",
          code: prog("import java.util.Scanner;", "", "public class Main {", "    public static void main(String[] args) {", "        Scanner in = new Scanner(System.in);", "        String name = in.next();", "        int age = in.nextInt();", J`        System.out.printf("%s is %d years old%n", name, age);`, "    }", "}"),
          input: "Asha 19\n",
          output: "Asha is 19 years old\n",
          explanation: "next reads Asha and nextInt reads 19. In printf, %s shows the text and %d shows the number.",
        }, {
          note: {"kind":"note","text":"Each call reads the next token, so the types must follow the order of the input."},
        }),
        sec("Reading a whole line", ["nextLine reads everything up to the end of the line, including spaces. It has one well-known trap, shown below."], {
          title: "nextLine after nextInt",
          code: prog("import java.util.Scanner;", "", "public class Main {", "    public static void main(String[] args) {", "        Scanner in = new Scanner(System.in);", "        int age = in.nextInt();", "        in.nextLine();", "        String fullName = in.nextLine();", "        System.out.println(fullName + \" \" + age);", "    }", "}"),
          input: "19\nAsha Rao\n",
          output: "Asha Rao 19\n",
          explanation: "nextInt reads 19 but leaves the new line behind. The extra in.nextLine() throws that leftover line away. Then the next nextLine reads Asha Rao.",
        }, { note: { kind: "warning", text: "Without the extra in.nextLine(), fullName would be an empty text, because nextLine would read the leftover new line." } }),
        sec("Formatting the output", ["A number between % and the letter sets the layout. This helps to line up columns of numbers."], {
          title: "Widths and decimals",
          code: main(J`System.out.printf("[%5d]%n", 42);`, J`System.out.printf("[%-5d]%n", 42);`, J`System.out.printf("[%05d]%n", 42);`, J`System.out.printf("[%.1f]%n", 3.14159);`),
          output: "[   42]\n[42   ]\n[00042]\n[3.1]\n",
          explanation: "%5d uses 5 places and pushes the number to the right. %-5d pushes it to the left. %05d fills the empty places with zeros. %.1f keeps one digit after the point.",
        }, { note: { kind: "tip", text: "For very large input, such as in coding contests, BufferedReader reads faster than Scanner. You can learn it later." } }),
      ],
      takeaways: ["Import java.util.Scanner, then make a Scanner over System.in.", "Use nextInt, nextDouble, next and nextLine to match the type you want.", "After nextInt, call nextLine once to throw away the leftover new line.", "printf placeholders: %d, %f, %s, %c, and %n for a new line."],
      mistakes: ["Forgetting import java.util.Scanner;.", "Calling nextLine right after nextInt and getting an empty line.", "Using %d to print a double. Use %f or %.2f.", "Using nextInt when the user types a decimal number. It stops with an error."],
      check: [
        q("Which method reads one whole line of text from a Scanner?", ["next()", "nextLine()", "readAll()", "nextInt()"], 1, "nextLine returns everything up to the line break."),
        q("Which line brings the Scanner class into your file?", ["import java.util.Scanner;", "include Scanner;", "using Scanner;", "scan java.util;"], 0, "import brings a ready-made class from the Java library into your file."),
        q("What does %.2f print?", ["An integer", "A double with two decimal places", "Two characters", "A text of length 2"], 1, "The .2 sets the number of digits after the decimal point."),
        q("Why do you call in.nextLine() once after in.nextInt() before reading a line?", ["To throw away the leftover new line", "To close the Scanner", "To read a second number", "It is not needed"], 0, "nextInt leaves the new line in the input. Without the extra call, the next nextLine reads an empty line."),
      ],
    }),
    lesson("operators", "Operators and expressions", 12, {
      summary: "Operators are symbols that work on values. In this lesson you learn the arithmetic, comparison, logical and assignment operators, how + joins text, and the order in which Java works out an expression.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Operator", "A symbol that does something with values, such as + or *."],
          ["Operand", "A value that an operator works on. In 2 + 3, the operands are 2 and 3."],
          ["Expression", "A piece of code that gives a value, such as 2 + 3 * 4."],
          ["boolean", "A type that holds only true or false. Comparisons give a boolean."],
        ])),
        sec("Arithmetic operators", ["Arithmetic operators do the maths. The remainder operator % gives what is left after a division."], {
          title: "Division, remainder and order",
          code: main("int total = 47;", "System.out.println(total / 10 + \" \" + total % 10);", "System.out.println(2 + 3 * 4);"),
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
          note: { kind: "note", text: "/ on two whole numbers drops the fraction. If one of them is a double, the answer is a double." },
        }),
        sec("Comparison operators", ["Comparison operators compare two values. The result is a boolean: true or false. Unlike C, Java prints the words true and false, not 1 and 0."], {
          title: "true and false",
          code: main("int marks = 62;", "System.out.println(marks >= 50);", "System.out.println(marks > 80);"),
          output: "true\nfalse\n",
          explanation: "62 is at least 50, so the first line prints true. 62 is not above 80, so the second prints false.",
        }, {
          table: { headers: ["Operator", "Meaning", "Example", "Result"], rows: [
            ["==", "Equal to", "5 == 5", "true"],
            ["!=", "Not equal to", "5 != 5", "false"],
            [">", "Greater than", "7 > 3", "true"],
            ["<", "Less than", "7 < 3", "false"],
            [">=", "Greater than or equal to", "5 >= 5", "true"],
            ["<=", "Less than or equal to", "7 <= 3", "false"],
          ] },
          note: { kind: "warning", text: "A single = stores a value. Use == to compare. In Java, if (x = 5) does not compile, because a number is not a boolean." },
        }),
        sec("Logical operators", ["Logical operators combine conditions."], {
          title: "Combining conditions",
          code: main("int marks = 62;", "System.out.println(marks >= 50 && marks < 80);", "System.out.println(marks < 40 || marks > 90);", "System.out.println(!(marks > 80));"),
          output: "true\nfalse\ntrue\n",
          explanation: "62 is between 50 and 80, so the && line prints true. 62 is neither below 40 nor above 90, so the || line prints false. 62 is not above 80, so ! turns false into true.",
        }, {
          table: { headers: ["Operator", "Name", "Meaning", "Example"], rows: [
            ["&&", "AND", "True when both sides are true.", "a > 1 && b > 1"],
            ["||", "OR", "True when at least one side is true.", "a > 1 || b > 1"],
            ["!", "NOT", "Turns true into false and false into true.", "!(a > 1)"],
          ] },
          note: { kind: "note", text: "In a && b, if a is false, Java does not even check b. This is called short-circuiting." },
        }),
        sec("Assignment, increment and decrement", ["Assignment operators store a value in a variable. The shortcuts change a variable in place."], {
          title: "+= and ++",
          code: main("int x = 5;", "x += 3;", "x++;", "System.out.println(x);"),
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
        sec("The + operator with text", ["With numbers, + adds. With text, + joins the pieces into one text. Java works from left to right, so the order matters."], {
          title: "Adding or joining",
          code: main("System.out.println(\"Total: \" + 5 + 3);", "System.out.println(5 + 3 + \" total\");"),
          output: "Total: 53\n8 total\n",
          explanation: "In the first line the text comes first, so 5 and 3 are joined as text: Total: 53. In the second line 5 + 3 is worked out first and gives 8, and then the text is joined.",
        }, { note: { kind: "tip", text: "To add inside a sentence, use brackets: \"Total: \" + (5 + 3) prints Total: 8." } }),
        sec("Order of operators and ?:", ["Java works out some operators before others, like in maths. The table goes from first to last. The conditional operator ?: picks one of two values."], {
          title: "The larger of two numbers",
          code: main("int a = 12;", "int b = 7;", "int bigger = a > b ? a : b;", "System.out.println(bigger);"),
          output: "12\n",
          explanation: "12 > 7 is true, so the value before the colon is chosen. bigger becomes 12.",
        }, {
          syntax: { label: "Conditional operator", code: "condition ? value_if_true : value_if_false" },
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
      ],
      takeaways: ["% gives the remainder, and / on two ints drops the fraction.", "Comparisons give true or false, and a condition must be a boolean.", "A single = stores a value. A double == compares.", "With text, + joins pieces from left to right.", "Use brackets when the order of an expression is not obvious."],
      mistakes: ["Writing x = 5 when you mean x == 5. Java reports an error.", "Comparing Strings with ==. Use equals, which a later lesson explains.", "Forgetting that 2 + 3 * 4 is 14 and not 20.", "Writing \"Total: \" + 5 + 3 and expecting 8."],
      check: [
        q("What does 17 % 5 give?", ["3", "2", "3.4", "0"], 1, "17 is 3 times 5, plus 2 left over. The remainder is 2."),
        q("What does the expression 62 >= 50 give in Java?", ["1", "true", "0", "62"], 1, "A comparison in Java gives a boolean, which is true or false."),
        q("Is if (x = 5) valid when x is an int?", ["Yes, it assigns", "No, the condition must be a boolean", "Yes, it always runs", "Only inside a loop"], 1, "An int is not a boolean, so the compiler rejects it."),
        q("What does System.out.println(\"Total: \" + 5 + 3); print?", ["Total: 8", "Total: 53", "53", "Total: 5 3"], 1, "The text comes first, so 5 and 3 are joined as text one after the other."),
      ],
    }),
  ],
};
