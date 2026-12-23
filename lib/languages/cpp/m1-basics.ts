import { lesson, q, sec, type TrackModule } from "../types";
import { prog, terms } from "../lesson-kit";

// Reference-page layout, the same as C, Java and Python: Key terms first, one topic per section, an example with its output, then key points,
// mistakes and questions. Every example's output is checked on the real runner (scripts/verify-lessons.mts --track cpp --module cpp-basics).
export const basics: TrackModule = {
  key: "cpp-basics",
  title: "Getting started with C++",
  summary: "What C++ is and how it builds on C, how to install a compiler, the syntax rules, how a program is written and compiled; types, cin and cout, control flow and operators.",
  lessons: [
    lesson("what-is-cpp", "What is C++ and where is it used?", 8, {
      summary: "C++ is a general-purpose, compiled language that adds object-oriented features on top of C. In this lesson you learn what C++ is, how a program runs, and where C++ is used.",
      sections: [
        sec("What is C++?", [
          "C++ is a general-purpose programming language. Bjarne Stroustrup started it at Bell Labs in 1979, first called it C with Classes, and it was renamed C++ in 1983.",
          "C++ keeps almost everything from C and adds classes, templates and a large standard library on top.",
        ], undefined, { note: { kind: "tip", text: "The name is a small joke. In C, ++ means add one, so C++ means C plus one more step forward." } }),
        sec("Key terms", ["These words come up in every lesson."], undefined, terms([
          ["Source code", "The text of a program, written by you in a file such as hello.cpp."],
          ["Compiler (g++)", "A tool that translates source code into machine code."],
          ["Machine code", "The instructions that the processor runs directly. No extra translation happens while the program runs."],
          ["Standard library", "Ready-made code that ships with every C++ compiler: strings, containers, input and output."],
          ["Namespace", "A named group of names, so two libraries can use the same short name without clashing. std is the standard library's namespace."],
        ])),
        sec("How a C++ program runs", ["A C++ program is compiled straight to machine code, so it runs with no extra translation step."], {
          title: "A C++ program is only text",
          code: prog("#include <iostream>", "", "int main() {", '    std::cout << "I am a C++ program." << std::endl;', "    return 0;", "}"),
          output: "I am a C++ program.\n",
          explanation: "This file is only text until a compiler turns it into a program. std::cout prints the words to the screen.",
        }, { bullets: [
          "Step 1: you write the source code and save it in a file that ends with .cpp.",
          "Step 2: the compiler (g++) translates the whole source code into machine code.",
          "Step 3: the processor runs the machine code, and the output appears.",
        ] }),
        sec("Features of C++", ["These are the reasons C++ is still widely used."], undefined, {
          bullets: [
            "Fast: compiled straight to machine code, like C.",
            "Object-oriented: programs can be built from classes and objects.",
            "A huge standard library: ready-made strings, containers and algorithms.",
            "Close to the hardware, but with safer, higher-level tools available when you want them.",
            "Mostly compatible with C: most C code compiles as C++ with little change.",
          ],
        }),
        sec("Where is C++ used?", ["C++ is used when a program needs both speed and bigger, more organised code than C easily gives."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Games", "Most big game engines, including Unreal Engine."],
            ["Browsers", "Large parts of Chrome and Firefox."],
            ["Databases", "MySQL and MongoDB."],
            ["Finance", "Trading systems that need very fast, predictable speed."],
            ["Operating systems and drivers", "Parts of Windows, and device drivers."],
          ] },
        }),
        sec("Why learn C++?", ["C++ is a natural next step after C, and it is still asked for in many placement interviews, especially for product and systems companies."], undefined, {
          bullets: [
            "It teaches object-oriented programming on a language you may already know.",
            "The standard library saves you from writing your own lists, maps and sorting.",
            "C++ is a common language for data structures and algorithms practice.",
          ],
        }),
      ],
      takeaways: ["C++ was built on top of C by Bjarne Stroustrup, starting in 1979.", "C++ is compiled straight to machine code, like C.", "C++ adds classes, templates and a large standard library on top of C.", "C++ is used in games, browsers, databases and finance, where speed matters."],
      mistakes: ["Thinking C++ replaced C. Both are used today, often in the same project.", "Thinking every C program compiles unchanged as C++. Most does, but not all.", "Mixing up C++ with C# or Java, which are different, newer languages."],
      check: [
        q("Who created C++?", ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"], 0, "Bjarne Stroustrup started C++ at Bell Labs in 1979. Dennis Ritchie made C."),
        q("What does C++ add on top of C?", ["Nothing, it is identical", "Classes, templates and a large standard library", "A different way to print text only", "Automatic memory cleaning"], 1, "C++ keeps C's core and adds object-oriented and generic features."),
        q("How is a C++ program turned into a running program?", ["It is compiled straight to machine code", "It is read line by line with no compiling", "It is translated to Java bytecode", "It only runs inside a browser"], 0, "Like C, C++ is compiled directly to machine code."),
        q("Which of these commonly uses C++?", ["A large game engine", "A phone's address book app only", "A single web page", "A spreadsheet formula"], 0, "Game engines need the speed and control that C++ gives."),
      ],
    }),
    lesson("cpp-vs-c", "C++ compared with C", 8, {
      summary: "C++ is built on top of C. In this lesson you see how the two are related, compare them side by side, and see the same small program written in both.",
      sections: [
        sec("Key terms", ["You need these words to understand what C++ adds to C."], undefined, terms([
          ["Class", "A plan for making objects, such as a plan for a Student with a name and marks."],
          ["Object", "One thing made from a class."],
          ["Stream", "An object that reads or writes a flow of data. std::cout is the output stream."],
          ["Reference", "Another name for an existing variable. C has no references, only pointers."],
        ])),
        sec("C++ side by side with C", ["The table shows the differences you will notice first."], undefined, {
          table: { headers: ["Feature", "C", "C++"], rows: [
            ["File ending", ".c", ".cpp"],
            ["Compiler", "gcc", "g++"],
            ["Printing", "printf(\"%d\", n);", "std::cout << n;"],
            ["Reading input", "scanf(\"%d\", &n);", "std::cin >> n;"],
            ["Text", "char name[50]; (you manage the size)", "std::string name; (it manages its own size)"],
            ["Classes and objects", "No", "Yes"],
            ["Function overloading", "No, every function needs a different name", "Yes, same name with different parameters"],
            ["References", "No, only pointers", "Yes, with &"],
            ["Templates (generic code)", "No", "Yes"],
            ["Standard containers", "You build arrays and lists yourself", "vector, map, set and more are ready-made"],
          ] },
        }),
        sec("The same program in both", ["Here is a program that reads a name and prints a greeting, written in C. Below it is the same program in C++."], {
          title: "Reading and printing in C++",
          code: prog("#include <iostream>", "#include <string>", "", "int main() {", "    std::string name;", "    std::cin >> name;", '    std::cout << "Hello, " << name << std::endl;', "    return 0;", "}"),
          input: "Asha\n",
          output: "Hello, Asha\n",
          explanation: "std::string manages its own size, and std::cin and std::cout read and write with the << and >> operators.",
        }, {
          syntax: { label: "The same program in C", code: prog("#include <stdio.h>", "", "int main(void) {", "    char name[50];", '    scanf("%49s", name);', '    printf("Hello, %s\\n", name);', "    return 0;", "}").trimEnd() },
        }),
        sec("Should I learn C before C++?", ["Learning C first is a common and useful path, but not the only one."], undefined, {
          bullets: [
            "C teaches you how memory and pointers really work, underneath the std::string and vector that C++ gives you for free.",
            "If you already know C, most of its syntax, operators and control flow carry straight over to C++.",
            "C++ then adds classes, references and the standard library on top of what you already know.",
          ],
          note: { kind: "tip", text: "If you have finished the C course, C++ will feel familiar from the first lesson." },
        }),
      ],
      takeaways: ["C++ keeps almost all of C's syntax and adds classes, references and templates.", "C++ uses cin and cout with << and >>. C uses scanf and printf.", "std::string and the standard containers replace much of the manual work C needs.", "C files end in .c and compile with gcc. C++ files end in .cpp and compile with g++."],
      mistakes: ["Saving a C file as .cpp without checking it still compiles.", "Mixing printf with cout in the same program without a reason.", "Thinking std::string works exactly like a C char array. It manages its own memory instead."],
      check: [
        q("Which header do you include to use std::cout?", ["<stdio.h>", "<iostream>", "<string.h>", "<cstdlib>"], 1, "iostream declares std::cin and std::cout."),
        q("Which type holds text and manages its own size in C++?", ["char[]", "std::string", "text", "str"], 1, "std::string grows and shrinks for you, unlike a plain C array."),
        q("Which feature does C not have, that C++ adds?", ["Loops", "Classes and objects", "Variables", "if statements"], 1, "C has loops, variables and if, but no classes."),
        q("Which operator reads a value into a C++ variable with cin?", ["<<", ">>", "=>", "::"], 1, ">> extracts a value from the input stream into a variable."),
      ],
    }),
    lesson("setup-cpp", "Install a C++ compiler and an editor", 12, {
      summary: "You need a compiler and an editor to write C++ on your own computer. In this lesson you install them, check that they work, and compile your first program.",
      sections: [
        sec("What do you need?", ["g++ is a free C++ compiler, and it is the one this course uses. You also need a place to type your code."], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            ["Editor", "The program where you type your code.", "VS Code, Notepad++"],
            ["Compiler", "Turns your code into a program.", "g++, Clang"],
            ["IDE", "An editor and a compiler together, with a Run button.", "Code::Blocks"],
          ] },
        }),
        sec("Install on Windows", ["Either option gives you g++."], undefined, {
          bullets: [
            "Option 1, Code::Blocks: open codeblocks.org, go to Downloads, and get the setup file whose name has mingw in it. It includes g++.",
            "Option 2, MSYS2: install it from msys2.org, open its terminal and run the command below, then add C:\\msys64\\ucrt64\\bin to your PATH.",
          ],
          syntax: { label: "Option 2: in the MSYS2 terminal", code: "pacman -S mingw-w64-ucrt-x86_64-gcc" },
          note: { kind: "warning", text: "After changing the PATH, close every terminal and open a new one, or the g++ command will still not be found." },
        }),
        sec("Install on macOS and Linux", ["Open the terminal and type the command for your system."], undefined, {
          table: { headers: ["System", "Command"], rows: [
            ["macOS", "xcode-select --install"],
            ["Ubuntu or Debian", "sudo apt install build-essential"],
            ["Fedora", "sudo dnf install gcc-c++"],
          ] },
        }),
        sec("Check the installation", ["Open a new terminal and type the command below. A version number means you are ready."], undefined, {
          syntax: { code: "g++ --version" },
          table: { headers: ["You see", "It means"], rows: [
            ["g++ with a version number", "The compiler is installed and ready."],
            ["'g++' is not recognized (Windows)", "g++ is not installed, or its folder is not on the PATH."],
            ["g++: command not found (macOS, Linux)", "The compiler is not installed."],
          ] },
        }),
        sec("Compile and run your first program", ["Save the program below as hello.cpp, then compile and run it."], {
          title: "Your first test program",
          code: prog("#include <iostream>", "", "int main() {", '    std::cout << "My compiler works!" << std::endl;', "    return 0;", "}"),
          output: "My compiler works!\n",
          explanation: "If you see this line, your setup works. If g++ prints an error, it names the file and the line number.",
        }, { syntax: { label: "Compile with warnings, then run", code: "g++ -std=c++20 -Wall -Wextra hello.cpp -o hello\n./hello" } }),
      ],
      takeaways: ["g++ is the compiler this course uses. Code::Blocks bundles it with an editor.", "Check the install with g++ --version in a new terminal.", "Compile with g++ -std=c++20 -Wall -Wextra hello.cpp -o hello, then run ./hello."],
      mistakes: ["Installing only an editor, with no compiler.", "Forgetting to open a new terminal after changing the PATH on Windows.", "Trying to run hello.cpp itself, instead of the program the compiler makes."],
      check: [
        q("Which command checks that g++ is installed?", ["g++ --version", "run g++", "install g++", "g++ hello"], 0, "g++ --version prints the compiler's version when it is on the PATH."),
        q("Which command compiles hello.cpp with modern C++ and warnings on?", ["g++ -std=c++20 -Wall -Wextra hello.cpp -o hello", "g++ hello.cpp", "compile hello.cpp", "g++ -o hello.cpp hello"], 0, "-std=c++20 picks the language version, -Wall -Wextra turns on warnings, and -o names the output."),
        q("On macOS, which command installs a C++ compiler?", ["xcode-select --install", "apt install g++", "pacman -S java", "winget cc"], 0, "It installs Apple's command line tools, which include a C++ compiler."),
      ],
    }),
    lesson("cpp-syntax", "C++ syntax: the rules of writing C++", 12, {
      summary: "C++ follows the same basic rules as C, with one addition: the std:: namespace. In this lesson you learn statements, blocks, names, namespaces, comments, and how to read a compiler error.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Statement", "One instruction. It ends with a semicolon, as in C."],
          ["Block", "A group of statements inside braces { }."],
          ["Namespace", "A named group of names. std is the standard library's namespace."],
          ["using namespace std;", "A line that lets you write cout instead of std::cout for the rest of the file."],
          ["Identifier", "A name that you choose, for a variable, function or class."],
        ])),
        sec("Statements, blocks and names", ["Every statement ends with a semicolon, and braces group statements into a block, exactly as in C. Names follow the same rules too: letters, digits and underscores, never starting with a digit, and never a keyword."], {
          title: "Statements and a block",
          code: prog("#include <iostream>", "", "int main() {", '    std::cout << "Line one" << std::endl;', '    std::cout << "Line two" << std::endl;', "    return 0;", "}"),
          output: "Line one\nLine two\n",
          explanation: "Two statements run inside the block of main, and each ends with a semicolon.",
        }),
        sec("The std:: namespace", ["The standard library's names, such as cout, cin and string, live inside a namespace called std. Write std:: in front of them, or bring them all in at once with using namespace std;."], {
          title: "Two ways to write the same thing",
          code: prog("#include <iostream>", "using namespace std;", "", "int main() {", '    cout << "No std:: needed here" << endl;', "    return 0;", "}"),
          output: "No std:: needed here\n",
          explanation: "using namespace std; lets you write cout and endl without the std:: prefix for the rest of the file.",
        }, {
          syntax: { code: "std::cout << x;\n// or, after using namespace std;\ncout << x;" },
          note: { kind: "warning", text: "using namespace std; is common in small practice programs, but larger projects usually keep std:: everywhere, so that a name from std never clashes with one of your own." },
        }),
        sec("C++ is case sensitive", ["Capital and small letters are different in C++, exactly as in C."], {
          title: "marks and Marks are different",
          code: prog("#include <iostream>", "", "int main() {", "    int marks = 80;", "    int Marks = 90;", '    std::cout << marks << " " << Marks << std::endl;', "    return 0;", "}"),
          output: "80 90\n",
          explanation: "marks and Marks are two separate variables, one holding 80 and the other 90.",
        }),
        sec("Comments", ["A comment is a note for people, and the compiler skips it. C++ supports both kinds of comment that C has."], {
          title: "Comments are ignored",
          code: prog("#include <iostream>", "", "int main() {", "    // show the message", "    /* this whole block", "       is also ignored */", '    std::cout << "Comments are ignored." << std::endl;', "    return 0;", "}"),
          output: "Comments are ignored.\n",
          explanation: "The compiler skips both the // comment and the /* ... */ block. Only the cout line does something.",
        }),
        sec("Reading a compiler error", ["g++ error messages name the file, the line and the column, then give a reason."], undefined, {
          syntax: { label: "Example message", code: "hello.cpp:5:30: error: expected ';' before 'return'" },
          note: { kind: "tip", text: "Fix the first error first. A missing semicolon is often reported on the line after it, so check the line above too." },
        }),
      ],
      takeaways: ["Statements end with a semicolon, and braces group them into a block, as in C.", "The standard library's names live in the std namespace. Write std:: or using namespace std;.", "C++ is case sensitive: marks and Marks are different.", "Fix the first compiler error first, and check the line above it for a missing semicolon."],
      mistakes: ["Forgetting std:: before cout or cin when using namespace std; is not written.", "Writing Cout or Main with a capital letter.", "Fixing the last error message first instead of the first."],
      check: [
        q("What does std:: mean in std::cout?", ["It is a kind of comment", "cout belongs to the std namespace", "It is a pointer", "It marks a constant"], 1, "The standard library's names live inside the std namespace."),
        q("What does using namespace std; let you write?", ["int instead of double", "cout instead of std::cout", "A shorter main function", "C-style printf only"], 1, "It brings every name from std into scope without the prefix."),
        q("Are marks and Marks the same variable in C++?", ["Yes", "No, C++ is case sensitive", "Only inside main", "Only if both are int"], 1, "C++ treats capital and small letters as different, just like C."),
        q("How does a C++ statement end?", ["With a semicolon", "With a colon", "With a full stop", "With a comma"], 0, "A semicolon tells the compiler where one instruction stops."),
      ],
    }),
    lesson("program-structure", "Structure of a C++ program", 10, {
      summary: "C++ is compiled like C but adds streams, strings, containers and classes. Every program starts at main, and the standard library lives in the std namespace.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Stream", "An object that reads or writes a flow of data. cout writes, cin reads."],
          ["<<", "Sends a value into an output stream."],
          ["RAII", "Resource Acquisition Is Initialization: an object cleans up after itself when its lifetime ends."],
        ])),
        sec("Your first program", ["A C++ program starts in main(). Use the standard output stream to display a message."], {
          title: "Hello, C++",
          code: prog("#include <iostream>", "", "int main() {", "    std::cout << \"Hello, C++\" << '\\n';", "    return 0;", "}"),
          output: "Hello, C++\n",
          explanation: "cout sends text to the screen, and << chains several items in one statement.",
        }, {
          table: { headers: ["Expression", "Effect"], rows: [["std::cout", "Writes to standard output"], ["<<", "Sends a value to the stream"], ["std::endl", "Ends the line and flushes the stream"]] },
          note: { kind: "tip", text: "Print your name on a second line, then recompile before running the program again." },
          syntax: { label: "Terminal", code: "g++ -std=c++20 -Wall -Wextra hello.cpp -o hello\n./hello" },
          bullets: [
            "Include <iostream> to use std::cout.",
            "Send text to the stream with << and end the line with '\\n'.",
            "Save the program as hello.cpp, then compile and run it with the commands above.",
          ],
        }),
        sec("How C++ manages text", ["A name can grow from Mira to Mira Rao. A C++ string manages the space needed for the extra letters, so you never size it by hand."], {
          title: "Add a surname",
          code: prog("#include <iostream>", "#include <string>", "", "int main() {", '    std::string name = "Mira";', '    name += " Rao";', '    std::cout << name << "\\n";', "    return 0;", "}"),
          output: "Mira Rao\n",
          explanation: "The += operator appends text. The space before Rao separates the two words.",
        }, {
          syntax: { label: "Create a string", code: 'std::string name = "Mira";' },
          bullets: [
            "Include <string> to use std::string.",
            "The local string lives until main ends, and then it releases any memory it used for the text.",
            "This pattern is called RAII: an object manages a resource and cleans it up when its lifetime ends.",
          ],
        }),
      ],
      takeaways: ["main is the entry point, and return 0 means success.", "cout << prints, and cin >> reads.", "std::string manages its own memory, growing and shrinking as needed."],
      mistakes: ["Forgetting #include <iostream>.", "Using = where == is meant.", "Compiling without -Wall -Wextra and missing a warning."],
      check: [
        q("Which header provides cout?", ["<stdio.h>", "<iostream>", "<string>", "<cstdlib>"], 1, "iostream declares the standard stream objects."),
        q("What does the << operator do with cout?", ["Shifts bits only", "Sends data to the output stream", "Reads input", "Compares values"], 1, "Here << is overloaded to insert items into the stream."),
        q("What is RAII?", ["A compiler flag", "Objects releasing resources automatically when their lifetime ends", "A kind of loop", "A header"], 1, "Resource Acquisition Is Initialization ties cleanup to an object's lifetime."),
      ],
    }),
    lesson("types-io", "Types, cin and cout", 12, {
      summary: "C++ has the same primitive types as C plus bool and a real string type. cin reads typed values and skips whitespace for you.",
      sections: [
        sec("Types and auto", ["int, long long, double, char and bool cover most needs, and std::string holds text. auto lets the compiler deduce a variable's type from its initial value."], {
          title: "Declaring variables",
          code: prog("#include <iostream>", "#include <string>", "", "int main() {", "    int age{20};", "    double cgpa = 8.4;", "    bool placed{false};", '    std::string name = "Asha";', "    auto big = 3000000000LL;", "    std::cout << name << ' ' << age << ' ' << cgpa << ' ' << placed << ' ' << big << '\\n';", "    return 0;", "}"),
          output: "Asha 20 8.4 0 3000000000\n",
          explanation: "bool prints as 0 or 1 unless you use boolalpha.",
        }, {
          syntax: { label: "Syntax", code: "auto count = 3;\ndouble price = 2.50;" },
          note: { kind: "note", text: "Prefer brace initialisation, int n{5}, because it refuses narrowing conversions that would lose data." },
        }),
        sec("Reading with cin", ["cin >> a >> b reads two values of the right types."], {
          title: "Sum of two numbers",
          code: prog("#include <iostream>", "", "int main() {", "    int a, b;", "    if (std::cin >> a >> b) {", "        std::cout << a + b << '\\n';", "    }", "    return 0;", "}"),
          input: "3 4\n",
          output: "7\n",
          explanation: "The condition is true only if both values were read.",
        }, {
          syntax: { label: "Syntax", code: "int age;\nstd::cin >> age;" },
          bullets: [
            "Check the stream afterward: if (cin >> n) is true only when the read worked. getline(cin, line) reads a whole line.",
            "In contests, std::ios::sync_with_stdio(false); cin.tie(nullptr); makes input and output much faster.",
          ],
        }),
      ],
      takeaways: ["auto deduces the type; braces prevent narrowing.", "std::string replaces char arrays.", "Check that cin succeeded before using the value."],
      mistakes: ["Mixing cin >> with getline without clearing the leftover newline.", "Reading into the wrong type.", "Forgetting that integer division truncates."],
      check: [
        q("What does auto do?", ["Makes a variable automatic memory", "Deduces the type from the initialiser", "Allocates memory", "Declares a constant"], 1, "The compiler picks the type for you from the value."),
        q("What does if (cin >> n) test?", ["That n is positive", "That the read succeeded", "That n is zero", "That input is empty"], 1, "The stream converts to true when the extraction worked."),
        q("Which type holds text in C++?", ["char[]", "std::string", "text", "str"], 1, "std::string manages its own memory."),
      ],
    }),
    lesson("control", "Operators and control flow", 12, {
      summary: "Control flow is the same as in C, with range-based for loops and a switch that works on integers and enums.",
      sections: [
        sec("Conditions and loops", ["if, else, switch, for, while and do-while behave as in C."], {
          title: "Sum with a range-for",
          code: prog("#include <iostream>", "#include <vector>", "", "int main() {", "    std::vector<int> v{4, 17, 9, 2};", "    int best = v[0], sum = 0;", "    for (int x : v) {", "        sum += x;", "        if (x > best) {", "            best = x;", "        }", "    }", "    std::cout << sum << ' ' << best << '\\n';", "    return 0;", "}"),
          output: "32 17\n",
          explanation: "One pass totals the values and tracks the maximum.",
        }, {
          syntax: { label: "Syntax", code: "for (int i = 0; i < 3; ++i) { std::cout << i; }" },
          bullets: [
            "The range-based for loop, for (auto x : items), visits every element of a container.",
            "Use const auto& to avoid copying large elements.",
            "Conditions are bool, but numbers still convert: zero is false.",
          ],
        }),
        sec("Operators worth knowing", ["% gives the remainder for integers, && and || short-circuit, and ?: chooses between two values."], {
          title: "Remainder and ternary",
          code: prog("#include <iostream>", "", "int main() {", "    int x = 17;", '    std::cout << x % 5 << \' \' << (x > 10 ? "big" : "small") << \' \' << (1 << 4) << \'\\n\';', "    return 0;", "}"),
          output: "2 big 16\n",
          explanation: "17 mod 5 is 2, the ternary picks big, and shifting 1 left by 4 gives 16.",
        }, {
          syntax: { label: "Syntax", code: "bool even = (n % 2 == 0);" },
          bullets: [
            "Increment and decrement work as in C.",
            "Bitwise operators (& | ^ << >>) are common in competitive code.",
            "C++20 adds the three-way comparison <=> which compares two values in one expression.",
          ],
        }),
      ],
      takeaways: ["Range-based for visits every element.", "Use const auto& for big elements.", "Short-circuit operators skip the right side when the answer is known."],
      mistakes: ["Copying large objects in a range-for.", "Off-by-one in index loops.", "Missing break in a switch."],
      check: [
        q("What does for (auto x : v) do?", ["Visits every element of v", "Creates a vector", "Sorts v", "Reverses v"], 0, "It iterates through the container."),
        q("How do you avoid copying each element in a range-for?", ["Use const auto&", "Use int", "Use register", "Use static"], 0, "A const reference refers to the element without copying."),
        q("What is 1 << 4?", ["4", "8", "16", "32"], 2, "Each left shift doubles: 1, 2, 4, 8, 16."),
      ],
    }),
  ],
};
