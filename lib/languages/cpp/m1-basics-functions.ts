import { lesson, q, sec, type TrackModule } from "../types";

export const functions: TrackModule = {
  key: "cpp-functions",
  title: "Functions and references",
  summary: "Functions, passing by value and by reference, overloading and default arguments.",
  lessons: [
    lesson("functions-references", "Functions and references", 14, {
      summary: "C++ passes by value unless you ask for a reference. A reference is another name for an existing variable, and it removes both the copy and the need for pointer syntax.",
      sections: [
        sec("Pass by value, reference and const reference", ["void f(int x) gets a copy. void f(int& x) works on the caller's variable. void f(const std::string& s) avoids copying a large object while promising not to change it, which is the usual way to pass strings and containers."], {
          title: "Swap by reference",
          code: '#include <iostream>\n\nvoid swap_values(int& a, int& b) {\n    int tmp = a;\n    a = b;\n    b = tmp;\n}\n\nint main() {\n    int x = 1, y = 2;\n    swap_values(x, y);\n    std::cout << x << \' \' << y << \'\\n\';\n    return 0;\n}\n',
          explanation: "a and b are the caller's variables, so the swap is visible. Output: 2 1.",
        }, {
          syntax: {"label":"Syntax","code":"void increment(int& n) { ++n; }"},
          note: {"kind":"note","text":"A function can also return a reference, but never to a local variable."},
        }),
        sec("Overloading and default arguments", ["Several functions can share a name if their parameter lists differ, and the compiler picks the best match."], {
          title: "Overloads and defaults",
          code: '#include <iostream>\n\ndouble area(double r) {\n    return 3.14159 * r * r;\n}\n\ndouble area(double w, double h) {\n    return w * h;\n}\n\nint power(int base, int exp = 2) {\n    int result = 1;\n    for (int i = 0; i < exp; i++) {\n        result *= base;\n    }\n    return result;\n}\n\nint main() {\n    std::cout << area(1.0) << \' \' << area(3.0, 4.0) << \' \' << power(5) << \' \' << power(2, 10) << \'\\n\';\n    return 0;\n}\n',
          explanation: "The argument count selects the overload; power uses 2 when exp is omitted. Output: 3.14159 12 25 1024.",
        }, {
          syntax: {"label":"Syntax","code":"int square(int x = 1) { return x * x; }"},
          bullets: [
            "A default argument, such as int power(int base, int exp = 2), lets callers leave a trailing parameter out.",
            "Declare functions before use, with a prototype if needed.",
          ],
        }),
      ],
      takeaways: ["A reference is an alias for an existing variable.", "Pass large objects as const T&.", "Overloads differ in parameters, not return type."],
      mistakes: ["Returning a reference to a local variable.", "Copying big strings by passing by value.", "Overloads that differ only in return type."],
      check: [
        q("What does void f(int& x) allow?", ["Changing the caller's variable", "Only reading it", "Returning two values", "Skipping the argument"], 0, "x refers to the original variable."),
        q("What is the usual way to pass a large read-only object?", ["By value", "By const reference", "By pointer to pointer", "As a global"], 1, "const T& avoids a copy and forbids changes."),
        q("What is a default argument?", ["A value used when the caller omits that argument", "A global", "A constant", "An overload"], 0, "Trailing parameters can have defaults."),
      ],
    }),
    lesson("lambdas-templates", "Lambdas and templates", 14, {
      summary: "A lambda is a small function written inline. A template is a function or class written once for any type.",
      sections: [
        sec("Lambda expressions", ["A lambda looks like [capture](parameters) { body }."], {
          title: "Counting with a lambda",
          code: '#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{3, 8, 1, 9, 4};\n    int limit = 3;\n    auto big = std::count_if(v.begin(), v.end(), [limit](int x) { return x > limit; });\n    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\n    std::cout << big << \' \' << v.front() << \'\\n\';\n    return 0;\n}\n',
          explanation: "Three values exceed 3, and the descending sort puts 9 first. Output: 3 9.",
        }, {
          syntax: {"label":"Syntax","code":"auto twice = [](int x) { return 2 * x; };"},
          bullets: [
            "The capture list decides which outside variables it can use: [x] copies x, [&x] refers to it and [&] captures everything by reference.",
            "Lambdas are the standard way to supply a comparison or a predicate to algorithms like sort and count_if.",
          ],
        }),
        sec("Function templates", ["template <typename T> declares a function that works for any type that supports the operations used."], {
          title: "A generic maximum",
          code: '#include <iostream>\n#include <string>\n\ntemplate <typename T>\nT larger(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::cout << larger(3, 9) << \' \' << larger(2.5, 1.5) << \' \' << larger(std::string("pear"), std::string("apple")) << \'\\n\';\n    return 0;\n}\n',
          explanation: "One definition serves int, double and string. Output: 9 2.5 pear.",
        }, {
          syntax: {"label":"Syntax","code":"template<class T>\nT twice(T x) { return x + x; }"},
          bullets: [
            "The compiler generates a version for each type you call it with.",
            "The standard library is built on templates; writing your own is for when one algorithm should serve many types.",
          ],
        }),
      ],
      takeaways: ["A lambda is an inline function; the capture list picks outside variables.", "Templates write one function for many types.", "Lambdas plus algorithms replace many hand-written loops."],
      mistakes: ["Capturing a local by reference and using it after it dies.", "Forgetting the captured variable in the capture list.", "Template errors are long; read the first line."],
      check: [
        q("What does [limit] in a lambda do?", ["Copies limit into the lambda", "Declares an array", "Captures everything", "Makes limit global"], 0, "It captures limit by value."),
        q("What does template <typename T> introduce?", ["A generic function or class", "A loop", "A macro", "A header"], 0, "T stands for any type."),
        q("Which algorithm counts elements matching a condition?", ["count_if", "sort", "find", "fill"], 0, "It takes a predicate and returns how many items satisfy it."),
      ],
    }),
  ],
};
