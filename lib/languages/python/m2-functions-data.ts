import { lesson, q, sec, type TrackModule } from "../types";
import { prog, terms } from "../lesson-kit";

// Reference-page layout (see m1-basics.ts): Key terms first, one topic per section, an example with its output, then key points, mistakes and questions.
export const functions: TrackModule = {
  key: "python-functions",
  title: "Functions",
  summary: "Define reusable functions, pass arguments in flexible ways, understand where names live (scope), use lambda, and solve problems with recursion.",
  lessons: [
    lesson("def-args", "Defining functions and arguments", 14, {
      summary: "A function is a named block of code that you can use again and again. In this lesson you learn how to define a function, pass values in, get values back, use default and keyword arguments, and avoid one well-known trap.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Function", "A named group of statements that does one job. You write it once and use it many times."],
          ["def", "The keyword that starts a function definition."],
          ["Parameter", "A name in the definition that receives a value, such as name in def greet(name)."],
          ["Argument", "The value you give when you call the function, such as \"Asha\" in greet(\"Asha\")."],
          ["return", "Sends a value back to the caller and ends the function."],
          ["Default value", "A value a parameter gets when the caller does not give one."],
          ["Tuple", "A fixed group of values in brackets, such as (2, 9)."],
        ])),
        sec("Defining and calling a function", ["Write def, the function name, the parameters in brackets, and a colon. The indented lines are the body. Nothing runs until you call the function by its name."], {
          title: "A first function",
          code: prog("def greet(name):", '    print("Hello,", name)', "", 'greet("Asha")', 'greet("Ravi")'),
          output: "Hello, Asha\nHello, Ravi\n",
          explanation: "The function is defined once and called twice. The first time name is Asha, and the second time it is Ravi.",
        }, {
          syntax: { code: "def function_name(parameters):\n    body" },
          note: { kind: "tip", text: "Use a verb for the name of a function, in small letters with underscores, such as calculate_total." },
        }),
        sec("Returning a value", ["print only shows a value. return sends it back to the caller, so you can store it or use it in a calculation. A function without return gives back None."], {
          title: "return and None",
          code: prog("def square(n):", "    return n * n", "", "def show(n):", "    print(n)", "", "result = show(5)", "print(square(4), result)"),
          output: "5\n16 None\n",
          explanation: "show prints 5 but returns nothing, so result is None. square returns 16, and print shows it.",
        }, { note: { kind: "warning", text: "A common mistake is to print inside a function when you need the value. If you need to use the answer later, return it." } }),
        sec("Default and keyword arguments", ["Give a parameter a default value with =, and it becomes optional. The caller can also name the argument, which makes the call clearer and allows any order."], {
          title: "Defaults and names",
          code: prog("def power(base, exp=2):", "    return base ** exp", "", "print(power(5), power(2, 3), power(exp=4, base=2))"),
          output: "25 8 16\n",
          explanation: "power(5) uses the default exp of 2, so it gives 25. power(2, 3) gives 8. power(exp=4, base=2) names both arguments, so the order does not matter.",
        }, { note: { kind: "warning", text: "A parameter with a default must come after the parameters without one. def f(a=1, b) is a syntax error." } }),
        sec("Returning several values", ["A function can return several values separated by commas."], {
          title: "Two results",
          code: prog("def stats(values, scale=1):", "    return min(values) * scale, max(values) * scale", "", "low, high = stats([4, 9, 2])", "print(low, high, stats([4, 9, 2], scale=10))"),
          output: "2 9 (20, 90)\n",
          explanation: "stats returns the smallest and the largest value. low and high receive them one each. Printing the whole result shows the tuple (20, 90).",
        }, {
          note: {"kind":"note","text":"Python packs them into a tuple, and the caller can unpack them into separate names."},
        }),
        sec("*args and **kwargs", ["A parameter with one star, *numbers, collects any number of extra values into a tuple."], {
          title: "Any number of arguments",
          code: prog("def total(*numbers):", "    return sum(numbers)", "", "def describe(**details):", "    for key, value in details.items():", '        print(key, "=", value)', "", "print(total(1, 2, 3, 4))", 'describe(name="Asha", age=20)'),
          output: "10\nname = Asha\nage = 20\n",
          explanation: "total accepts four values and adds them. describe receives name and age as pairs, and the loop prints each pair.",
        }, {
          note: {"kind":"note","text":"A parameter with two stars, **details, collects extra named arguments into a dictionary, which is a group of name and value pairs."},
        }),
        sec("The mutable default trap", ["A default value is created once, when the function is defined, and not each time it is called. If the default is a list, every call shares the same list. Use None as the default, and make the list inside the function."], {
          title: "The safe way",
          code: prog("def add_item(item, bucket=None):", "    if bucket is None:", "        bucket = []", "    bucket.append(item)", "    return bucket", "", "print(add_item(1), add_item(2))"),
          output: "[1] [2]\n",
          explanation: "Each call without a bucket makes its own new list, so the two results do not mix.",
        }, { syntax: { label: "The risky way (do not write this)", code: "def add_item(item, bucket=[]):\n    bucket.append(item)\n    return bucket" } }),
      ],
      takeaways: ["def makes a function. It runs only when you call it.", "A function without return gives back None.", "Default values make a parameter optional, and keyword arguments make calls clear.", "Never use a list or dictionary as a default value. Use None instead."],
      mistakes: ["Using [] or {} as a default argument.", "Forgetting return and getting None.", "Putting a parameter without a default after one with a default.", "Using print when the function should return the value."],
      check: [
        q("What does a function without return give back?", ["0", "None", "An empty text", "An error"], 1, "The result is None."),
        q("Why is def f(x, items=[]) risky?", ["It is slow", "The same list is shared across calls", "It is a syntax error", "It cannot append"], 1, "The default list is created once, when the function is defined."),
        q("How do you return two values from a function?", ["You cannot", "return a, b gives a tuple", "Use two return statements", "Use a global variable"], 1, "Several values are packed into a tuple."),
        q("What does *numbers collect in def total(*numbers)?", ["Exactly one number", "Any number of extra values, in a tuple", "Only text", "A dictionary"], 1, "One star collects extra values into a tuple."),
      ],
    }),
    lesson("scope-lambda", "Scope, lambda and higher-order functions", 14, {
      summary: "Scope decides where a name can be used. In this lesson you learn local and global names, how Python looks a name up, how to pass a function to another function, and how lambda and key= make code short.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Scope", "The part of the program where a name can be used."],
          ["Local variable", "A name made inside a function. It exists only while the function runs."],
          ["Global variable", "A name made outside every function. The whole file can read it."],
          ["Higher-order function", "A function that takes another function as an argument, or returns one."],
          ["lambda", "A small function without a name, written as one expression."],
          ["key function", "A function that tells sorted, min or max what to compare."],
        ])),
        sec("Local variables", ["A name that you assign inside a function is local to that function, even if a global with the same name exists. The global is not changed."], {
          title: "Local versus global",
          code: prog("count = 10", "", "def bump():", "    count = 99", "    return count", "", "print(bump(), count)"),
          output: "99 10\n",
          explanation: "The line count = 99 inside bump makes a new local name. The global count is untouched, so it is still 10.",
        }, { note: { kind: "note", text: "Local names disappear when the function ends. The next call starts with fresh local names." } }),
        sec("How Python looks up a name", ["When Python meets a name, it searches four places in order. It uses the first place where it finds the name. This rule is called LEGB."], {
          title: "Reading a global",
          code: prog("rate = 5", "", "def cost(quantity):", "    return quantity * rate", "", "print(cost(3))"),
          output: "15\n",
          explanation: "rate is not local to cost, so Python finds it in the global scope. A function can read a global without any special word.",
        }, {
          table: { headers: ["Letter", "Scope", "Where"], rows: [
            ["L", "Local", "Inside the current function"],
            ["E", "Enclosing", "Inside a function that contains this one"],
            ["G", "Global", "At the top level of the file"],
            ["B", "Built-in", "Names Python provides, such as len and print"],
          ] },
        }),
        sec("The global keyword", ["To change a global from inside a function, say global first. This works, but returning a value is usually cleaner."], {
          title: "global",
          code: prog("counter = 0", "", "def increase():", "    global counter", "    counter += 1", "", "increase()", "increase()", "print(counter)"),
          output: "2\n",
          explanation: "global counter tells Python to use the global name. Each call adds 1, so the final value is 2.",
        }, { note: { kind: "tip", text: "Too many global variables make a program hard to follow. Pass values in as arguments and return the result instead." } }),
        sec("Functions are values", ["In Python a function is a value, like a number."], {
          title: "Passing a function",
          code: prog("def twice(f, x):", "    return f(f(x))", "", "def add_three(n):", "    return n + 3", "", "print(twice(add_three, 10))"),
          output: "16\n",
          explanation: "twice calls the function f two times. add_three(10) is 13, and add_three(13) is 16.",
        }, {
          bullets: [
            "You can store it in a variable, or pass it to another function.",
            "A function that takes a function is a higher-order function.",
          ],
        }),
        sec("lambda", ["A lambda is a small function with no name. It has parameters, a colon and one expression. The value of the expression is returned."], {
          title: "lambda",
          code: prog("double = lambda n: n * 2", "print(double(7))", "print((lambda a, b: a + b)(3, 4))"),
          output: "14\n7\n",
          explanation: "double is a function made from lambda n: n * 2. The second line makes a lambda and calls it at once with 3 and 4.",
        }, {
          syntax: { code: "lambda parameters: expression" },
          note: { kind: "tip", text: "Use lambda only for very short functions. If it needs more than one line, write a normal def." },
        }),
        sec("Sorting with key=", ["sorted, min and max accept a key function."], {
          title: "Sort by marks",
          code: prog('students = [("Asha", 72), ("Ravi", 91), ("Kim", 85)]', "by_marks = sorted(students, key=lambda s: s[1], reverse=True)", "for name, marks in by_marks:", "    print(name, marks)"),
          output: "Ravi 91\nKim 85\nAsha 72\n",
          explanation: "The key takes the second part of each pair, which is the marks. The students are sorted by marks, with the highest first.",
        }, {
          note: {"kind":"note","text":"Python calls it on each item, and compares the results. reverse=True gives the largest first."},
        }),
        sec("map and filter", ["map applies a function to every item. filter keeps the items for which a function gives True."], {
          title: "map and filter",
          code: prog("print(list(map(lambda n: n * 2, [1, 2, 3])))", "print(list(filter(lambda n: n % 2 == 1, [1, 2, 3, 4, 5])))"),
          output: "[2, 4, 6]\n[1, 3, 5]\n",
          explanation: "map doubles each number. filter keeps only the odd numbers.",
        }, {
          note: {"kind":"note","text":"Both give a lazy result, so wrap them in list() to see the values."},
        }),
      ],
      takeaways: ["A name assigned inside a function is local, and the global is not changed.", "Python looks a name up in Local, Enclosing, Global and Built-in scope, in that order.", "A function is a value, so you can pass it to another function.", "Use lambda for short functions and key= to choose what to sort by."],
      mistakes: ["Expecting an assignment in a function to change a global.", "Writing a long lambda that is hard to read. Use def instead.", "Using a name that hides a built-in, such as list or sum.", "Forgetting list() around map or filter."],
      check: [
        q("What does assigning to a name inside a function do by default?", ["Changes the global", "Creates a local variable", "Raises an error", "Deletes the global"], 1, "Assignment makes the name local to the function."),
        q("What is a lambda?", ["A class", "A small function without a name", "A loop", "A module"], 1, "It is a function made from one expression."),
        q("What does sorted(items, key=len) sort by?", ["The items themselves", "The length of each item", "The alphabet only", "The index"], 1, "The result of the key function decides the order."),
        q("In the LEGB rule, which scope does Python search first?", ["Global", "Built-in", "Local", "Enclosing"], 2, "Python starts inside the current function, which is the Local scope."),
      ],
    }),
    lesson("recursion", "Recursion", 14, {
      summary: "A recursive function calls itself on a smaller problem. In this lesson you learn the base case and the recursive case, how the calls pile up, why a simple Fibonacci is slow, and how @cache fixes it.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Recursion", "A function that calls itself."],
          ["Base case", "The simple case that the function answers directly, with no further call."],
          ["Recursive case", "The case where the function calls itself with a smaller problem."],
          ["Call stack", "The pile of calls that are waiting for an answer."],
          ["RecursionError", "The error Python raises when the calls go too deep."],
          ["Memoisation", "Saving the result of a call, so that the same call is not worked out again."],
        ])),
        sec("What is recursion?", ["A recursive function solves a problem by solving a smaller version of it. Every recursive function needs two parts: a base case that stops the calls, and a recursive case that moves toward it."], {
          title: "A recursive countdown",
          code: prog("def countdown(n):", "    if n == 0:", '        print("Go!")', "    else:", "        print(n)", "        countdown(n - 1)", "", "countdown(3)"),
          output: "3\n2\n1\nGo!\n",
          explanation: "countdown(3) prints 3 and calls countdown(2). This continues until n is 0, which is the base case, and it prints Go! and stops.",
        }, { note: { kind: "warning", text: "Without a base case, or when the calls never reach it, the function calls itself forever until Python stops it with a RecursionError." } }),
        sec("Factorial", ["The factorial of n is n times the factorial of n - 1. The factorial of 1 is 1. That gives both parts: the recursive case and the base case."], {
          title: "Factorial",
          code: prog("def factorial(n):", "    if n <= 1:", "        return 1", "    return n * factorial(n - 1)", "", "print(factorial(5))"),
          output: "120\n",
          explanation: "factorial(5) is 5 times factorial(4), and so on down to factorial(1), which returns 1. The answer is 5 x 4 x 3 x 2 x 1 = 120.",
        }, {
          table: { headers: ["Call", "Waits for", "Gives"], rows: [
            ["factorial(3)", "3 * factorial(2)", "6"],
            ["factorial(2)", "2 * factorial(1)", "2"],
            ["factorial(1)", "nothing, base case", "1"],
          ] },
        }),
        sec("Another example: sum of digits", ["Recursion also works for numbers made of digits."], {
          title: "Sum of digits",
          code: prog("def digit_sum(n):", "    if n < 10:", "        return n", "    return n % 10 + digit_sum(n // 10)", "", "print(digit_sum(1234))"),
          output: "10\n",
          explanation: "digit_sum(1234) is 4 + digit_sum(123), then 3 + digit_sum(12), then 2 + digit_sum(1). The last call is the base case and returns 1. So 4 + 3 + 2 + 1 is 10.",
        }, {
          note: {"kind":"note","text":"The last digit is n % 10, and the other digits are n // 10."},
        }),
        sec("A slow recursion: Fibonacci", ["Each Fibonacci number is the sum of the two before it. A simple recursive version works out the same values again and again, so it becomes very slow for big n."], {
          title: "Fibonacci, the simple way",
          code: prog("def fib(n):", "    if n < 2:", "        return n", "    return fib(n - 1) + fib(n - 2)", "", "print([fib(i) for i in range(10)])"),
          output: "[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
          explanation: "This works well for small n. For fib(40), the function would make hundreds of millions of calls, because fib(n - 1) and fib(n - 2) repeat the same work.",
        }, { note: { kind: "note", text: "The list in square brackets with a for inside is a list comprehension. The next module explains it." } }),
        sec("Caching repeated work", ["Put @cache above the function."], {
          title: "Fibonacci with @cache",
          code: prog("from functools import cache", "", "@cache", "def fib(n):", "    return n if n < 2 else fib(n - 1) + fib(n - 2)", "", "print(fib(80))"),
          output: "23416728348467685\n",
          explanation: "Each value from fib(0) to fib(80) is worked out only once. The program answers at once, and the number is far larger than any int in C or Java could hold.",
        }, {
          note: {"kind":"note","text":"Python then stores each result the first time, and the next call with the same argument returns the stored answer."},
        }),
        sec("Limits of recursion", ["Each call uses some memory on the call stack. Python allows about 1000 nested calls, and then raises a RecursionError. For very deep problems, use a loop."], undefined, {
          table: { headers: ["Use recursion when", "Use a loop when"], rows: [
            ["The problem has smaller copies of itself, such as trees and folders", "You just repeat a simple step"],
            ["The depth is small, such as the digits of a number", "You may need thousands of steps"],
            ["The recursive code is much clearer", "The loop is just as clear"],
          ] },
        }),
      ],
      takeaways: ["A recursive function needs a base case and a step that moves toward it.", "The calls wait on the call stack until the base case answers.", "Python allows about 1000 nested calls, and then raises RecursionError.", "@cache stores results and removes repeated work."],
      mistakes: ["Writing a function with no base case that can be reached.", "Calling the function with a problem that is not smaller.", "Using recursion for a million steps. Use a loop.", "Working out the same subproblems again and again."],
      check: [
        q("What error does infinite recursion raise?", ["ValueError", "RecursionError", "TypeError", "KeyError"], 1, "Python stops at its recursion limit and raises RecursionError."),
        q("What does @cache do?", ["Stores the results of earlier calls", "Runs the function in parallel", "Removes the base case", "Prints debug output"], 0, "A repeated call with the same arguments returns the stored result."),
        q("What is factorial(4)?", ["10", "16", "24", "12"], 2, "4 x 3 x 2 x 1 = 24."),
        q("What is the base case of a recursive function?", ["The case that calls the function again", "The case that is answered directly, without another call", "The first line of the file", "The case that raises an error"], 1, "The base case stops the calls."),
      ],
    }),
  ],
};

export const data: TrackModule = {
  key: "python-data",
  title: "Data structures",
  summary: "Store and work with many values: lists, tuples, sets and dictionaries, comprehensions and generators, and strings.",
  lessons: [
    lesson("lists-tuples", "Lists and tuples", 14, {
      summary: "A list holds many values in order, and you can change it. A tuple is the same but fixed. In this lesson you learn indexing, the list methods, slicing, why copying needs care, and tuple unpacking.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["List", "An ordered group of values in square brackets, which you can change."],
          ["Tuple", "An ordered group of values in round brackets, which you cannot change."],
          ["Index", "The position of an item. The first item is at index 0."],
          ["Slice", "A part of a list, taken with [start:stop]."],
          ["Mutable", "Can be changed after it is made. A list is mutable."],
          ["Immutable", "Cannot be changed after it is made. A tuple is immutable."],
        ])),
        sec("Creating a list and reading items", ["Write the values inside square brackets, separated by commas. Use an index in square brackets to read or change one item. Negative indexes count from the end."], {
          title: "Indexing",
          code: prog("marks = [72, 91, 85]", "print(marks[0], marks[-1], len(marks))", "marks[1] = 95", "print(marks)"),
          output: "72 85 3\n[72, 95, 85]\n",
          explanation: "marks[0] is the first item and marks[-1] is the last one. len gives the number of items. The assignment marks[1] = 95 changes the second item.",
        }, { note: { kind: "warning", text: "Reading an index that does not exist, such as marks[3] here, raises an IndexError." } }),
        sec("List methods", ["A method is a function that belongs to a list. Call it with a dot. These are the ones you will use most."], {
          title: "Changing a list",
          code: prog("items = [3, 1, 2]", "items.append(5)", "items.insert(0, 9)", "items.remove(1)", "last = items.pop()", "items.sort()", "print(items, last)"),
          output: "[2, 3, 9] 5\n",
          explanation: "append adds 5 at the end, and insert puts 9 at the front. remove deletes the value 1. pop takes out the last item, 5. sort puts the rest in order.",
        }, {
          table: { headers: ["Method", "What it does"], rows: [
            ["append(x)", "Adds x at the end"],
            ["insert(i, x)", "Puts x at position i"],
            ["remove(x)", "Deletes the first x"],
            ["pop()", "Removes and gives back the last item"],
            ["sort()", "Sorts the list in place"],
            ["reverse()", "Reverses the list in place"],
          ] },
          note: { kind: "warning", text: "items.sort() changes the list and returns None. Write items.sort(), not items = items.sort(). To get a new sorted list, use sorted(items)." },
        }),
        sec("Slicing", ["items[start:stop] gives a new list from start up to, but not including, stop. Leave out a number to go to the end. A step of -1 reverses the list."], {
          title: "Slices",
          code: prog("nums = [10, 20, 30, 40, 50]", "print(nums[1:4], nums[:2], nums[-1], nums[::-1])"),
          output: "[20, 30, 40] [10, 20] 50 [50, 40, 30, 20, 10]\n",
          explanation: "nums[1:4] takes the items at indexes 1, 2 and 3. nums[:2] takes the first two. nums[::-1] walks backward and gives a reversed copy.",
        }, { syntax: { code: "items[start:stop:step]" } }),
        sec("Copying a list", ["Writing b = a does not copy a list."], {
          title: "Alias and copy",
          code: prog("nums = [10, 20, 30, 40, 50]", "alias = nums", "copy = nums[:]", "nums.append(60)", "print(len(alias), len(copy))"),
          output: "6 5\n",
          explanation: "alias is the same list as nums, so it sees the new item. copy is a separate list made before the append, so it still has 5 items.",
        }, {
          bullets: [
            "It gives the same list a second name.",
            "To make a real copy, use a slice, [:], or the copy method.",
          ],
        }),
        sec("Tuples", ["A tuple is like a list that cannot change."], {
          title: "Unpacking and swapping",
          code: prog("point = (3, 4)", "x, y = point", "x, y = y, x", "print(x, y)"),
          output: "4 3\n",
          explanation: "The first line unpacks 3 into x and 4 into y. The second line swaps them. Now x is 4 and y is 3.",
        }, {
          bullets: [
            "Use it for a fixed group, such as a point.",
            "You can unpack a tuple, which gives each item its own name, and swap two names without a helper.",
          ],
        }),
        sec("List or tuple?", ["Both keep their items in order. Choose by whether the group should change."], undefined, {
          table: { headers: ["Feature", "List", "Tuple"], rows: [
            ["Brackets", "[1, 2, 3]", "(1, 2, 3)"],
            ["Can change", "Yes", "No"],
            ["Use for", "A group that grows or changes", "A fixed record, such as (x, y)"],
            ["As a dictionary key", "No", "Yes"],
          ] },
        }),
      ],
      takeaways: ["A list is ordered and can change. A tuple is ordered and cannot.", "The first item is at index 0, and -1 is the last item.", "A slice makes a copy. b = a only gives a second name.", "sort() changes the list in place and returns None."],
      mistakes: ["Thinking b = a copies a list.", "Changing a list while looping over it.", "Writing items = items.sort() and getting None.", "Reading an index that does not exist."],
      check: [
        q("What does nums[::-1] do?", ["Sorts the list", "Returns a reversed copy", "Removes the last item", "Reverses the list in place"], 1, "A slice with step -1 walks backward and makes a copy."),
        q("What does b = a do for a list a?", ["Copies the list", "Makes b refer to the same list", "Sorts the list", "Creates an empty list"], 1, "Both names point to one list."),
        q("Why would you use a tuple?", ["Because it can change", "Because it is fixed and can be a dictionary key", "Because it is sorted", "Because it holds only numbers"], 1, "A tuple cannot change, so it can be used as a key."),
        q("What does items.sort() return?", ["The sorted list", "None", "A copy of the list", "The first item"], 1, "sort changes the list in place and returns None."),
      ],
    }),
    lesson("sets-dicts", "Sets and dictionaries", 16, {
      summary: "A dictionary stores values under keys, and a set stores unique values. In this lesson you learn how to create, read, change and loop over dictionaries, how to count with Counter, and how sets remove duplicates.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Dictionary (dict)", "A group of key and value pairs in curly braces. You find a value by its key."],
          ["Key", "The label of a value, such as \"name\". Each key appears only once."],
          ["Value", "The data stored under a key."],
          ["Set", "A group of unique values in curly braces, with no order."],
          ["Hashable", "Fixed enough to be a key. Numbers, text and tuples are. Lists are not."],
          ["Membership", "Asking whether something is in a group, with the word in."],
        ])),
        sec("Dictionaries", ["Write key: value pairs inside curly braces. Read a value with its key in square brackets. Assigning to a key changes the value, or adds a new pair if the key is new."], {
          title: "A student record",
          code: prog('student = {"name": "Asha", "marks": 72}', 'student["marks"] = 80', 'student["city"] = "Pune"', 'print(student["name"], student["marks"], len(student))', "print(student)"),
          output: "Asha 80 3\n{'name': 'Asha', 'marks': 80, 'city': 'Pune'}\n",
          explanation: "The marks are changed to 80, and a new pair city is added. The dictionary now holds three pairs, and it keeps the order in which they were added.",
        }, { syntax: { code: 'name = {key1: value1, key2: value2}' } }),
        sec("Reading safely", ["Reading a key that does not exist with square brackets raises a KeyError. d.get(key, default) returns the default instead."], {
          title: "get and in",
          code: prog('student = {"name": "Asha", "marks": 72}', 'print(student.get("age", 0), "age" in student, "name" in student)'),
          output: "0 False True\n",
          explanation: "There is no age key, so get gives the default 0 and in gives False. The key name exists, so in gives True.",
        }, {
          note: {"kind":"note","text":"The word in checks whether a key exists."},
        }),
        sec("Looping over a dictionary", ["The method items() gives each key and value together. keys() gives only the keys, and values() gives only the values."], {
          title: "items()",
          code: prog('prices = {"tea": 10, "coffee": 20}', "for item, price in prices.items():", "    print(item, price)"),
          output: "tea 10\ncoffee 20\n",
          explanation: "In each pass, item holds a key and price holds its value.",
        }, {
          note: {"kind":"tip","text":"Use .items() when you need both the key and its value."},
        }),
        sec("Counting with Counter", ["Counting how often each item appears is a very common job. collections.Counter does it in one call."], {
          title: "Counting words",
          code: prog("from collections import Counter", "", 'words = ["to", "be", "or", "not", "to", "be"]', "counts = Counter(words)", 'print(counts["to"], counts.get("xyz", 0), counts.most_common(1))'),
          output: "2 0 [('to', 2)]\n",
          explanation: "Counter counts each word. to appears twice. A word that never appeared gives 0 with get, and most_common(1) gives the most frequent word with its count.",
        }, {
          note: {"kind":"tip","text":"Try Counter(\"banana\")[\"a\"]. Each of the three occurrences adds one to the count."},
        }),
        sec("Sets", ["A set keeps each value only once, and it has no order. It supports the operations of set theory: & for the common items, | for all the items together, and - for the difference."], {
          title: "Duplicates and overlap",
          code: prog("a = {1, 2, 3, 4}", "b = {3, 4, 5}", "print(a & b, sorted(a | b), len(set([1, 1, 2, 2, 2])))"),
          output: "{3, 4} [1, 2, 3, 4, 5] 2\n",
          explanation: "a & b holds the common items, 3 and 4. a | b holds all five values. set([1, 1, 2, 2, 2]) removes the duplicates, so it has 2 items.",
        }, { note: { kind: "tip", text: "Testing x in a set is much faster than testing x in a long list. Use a set when you ask this question often." } }),
        sec("Which one should I use?", ["Choose the structure that fits the question you ask."], undefined, {
          table: { headers: ["Structure", "Use it when", "Example"], rows: [
            ["list", "Order matters, and duplicates are fine", "Marks in the order of the exam"],
            ["tuple", "A fixed group of values", "A point (x, y)"],
            ["dict", "You look values up by a label", "Student name to marks"],
            ["set", "You need unique values, or fast membership tests", "The unique cities in a list"],
          ] },
        }),
      ],
      takeaways: ["A dictionary maps keys to values. Use .get(key, default) for a safe read.", "Loop with items() to get the key and the value together.", "A set keeps unique items and tests membership fast.", "Counter counts items in one call."],
      mistakes: ["Reading a missing key with d[key] and getting a KeyError.", "Using a list as a dictionary key.", "Relying on the order of a set.", "Writing {} and expecting an empty set. It is an empty dictionary. Use set()."],
      check: [
        q("What does d.get(\"x\", 0) return when \"x\" is missing?", ["KeyError", "0", "None", "\"x\""], 1, "The second argument is the default value."),
        q("Which can be a dictionary key?", ["A list", "A tuple of numbers", "A dictionary", "A set"], 1, "A key must be hashable. A tuple of numbers is hashable."),
        q("What is {1, 2, 3} & {2, 3, 4}?", ["{2, 3}", "{1, 2, 3, 4}", "{1, 4}", "{}"], 0, "& gives the items that are in both sets."),
        q("What does {} create in Python?", ["An empty set", "An empty dictionary", "An empty list", "An error"], 1, "Empty curly braces make a dictionary. Use set() for an empty set."),
      ],
    }),
    lesson("comprehensions", "Comprehensions and generators", 14, {
      summary: "A comprehension builds a list, set or dictionary from a loop in one line. A generator makes values one at a time, so it saves memory. In this lesson you learn both.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Comprehension", "A short way to build a list, set or dictionary from a loop."],
          ["Iterable", "Anything you can loop over, such as a list, a text or a range."],
          ["Generator", "An object that makes values one at a time, when you ask for them."],
          ["Lazy", "Doing the work only when the result is needed."],
          ["yield", "Hands out one value from a generator function, and waits for the next request."],
        ])),
        sec("List comprehensions", ["A list comprehension builds a list in one line. Write the expression, then the for loop. Add an if at the end to keep only some items."], {
          title: "Squares of even numbers",
          code: prog("squares = [n * n for n in range(1, 8) if n % 2 == 0]", "print(squares)"),
          output: "[4, 16, 36]\n",
          explanation: "The loop goes through 1 to 7. The if keeps only 2, 4 and 6. The expression n * n squares each of them.",
        }, {
          syntax: { code: "[expression for item in iterable if condition]" },
          table: { headers: ["Loop version", "Comprehension"], rows: [
            ["result = []", "result = [n * n for n in numbers]"],
            ["for n in numbers:", ""],
            ["    result.append(n * n)", ""],
          ] },
        }),
        sec("Set and dictionary comprehensions", ["Use curly braces for a set. Use key: value in curly braces for a dictionary."], {
          title: "A dictionary and a set",
          code: prog('lengths = {w: len(w) for w in ["pear", "fig"]}', "letters = {c for c in \"hello\"}", "print(lengths, sorted(letters))"),
          output: "{'pear': 4, 'fig': 3} ['e', 'h', 'l', 'o']\n",
          explanation: "The dictionary maps each word to its length. The set holds the unique letters of hello, and sorted puts them in order, so the double l counts once.",
        }, { note: { kind: "tip", text: "If a comprehension gets long or has loops inside loops, write a normal loop. A clear program is better than a clever one." } }),
        sec("Generator expressions", ["A generator expression looks like a list comprehension, but it uses round brackets."], {
          title: "Sum of squares",
          code: prog("print(sum(x * x for x in range(1000)))"),
          output: "332833500\n",
          explanation: "sum asks the generator for one square at a time and adds it. The 1000 squares are never stored together in memory.",
        }, {
          bullets: [
            "It does not build the whole list.",
            "It makes one value when asked, so it uses very little memory.",
          ],
        }),
        sec("Generator functions", ["A function that uses yield instead of return is a generator function."], {
          title: "A countdown generator",
          code: prog("def countdown(n):", "    while n > 0:", "        yield n", "        n -= 1", "", "print(list(countdown(3)))"),
          output: "[3, 2, 1]\n",
          explanation: "list asks for the values one after another. Each yield gives one number, and when n reaches 0, the loop ends and the generator is finished.",
        }, {
          bullets: [
            "Each yield hands out one value and pauses the function.",
            "The function continues from that point when the next value is asked for.",
          ],
        }),
        sec("A generator can be used only once", ["After a generator has given all its values, it is empty."], {
          title: "Used up",
          code: prog("g = (n for n in range(3))", "print(list(g), list(g))"),
          output: "[0, 1, 2] []\n",
          explanation: "The first list(g) takes all three values. The second list(g) finds nothing left, so it gives an empty list.",
        }, {
          note: {"kind":"note","text":"To use the values again, make the generator again, or keep them in a list."},
        }),
      ],
      takeaways: ["[expression for item in iterable if condition] builds a list in one line.", "Curly braces build a set, and key: value in curly braces builds a dictionary.", "A generator makes values one at a time and saves memory.", "A generator can be used only once."],
      mistakes: ["Writing comprehensions inside comprehensions until nobody can read them.", "Using a generator twice and getting nothing the second time.", "Building a huge list when a generator is enough.", "Forgetting that a list comprehension needs square brackets and a generator expression needs round ones."],
      check: [
        q("What does [n for n in range(3)] produce?", ["[1, 2, 3]", "[0, 1, 2]", "(0, 1, 2)", "{0, 1, 2}"], 1, "range(3) gives 0, 1 and 2."),
        q("What makes a function a generator function?", ["Using return", "Using yield", "Using lambda", "Using class"], 1, "yield gives out values one at a time."),
        q("How many times can a generator be looped over?", ["Many times", "Once", "Never", "Only with len"], 1, "After it is used up, it gives nothing more."),
        q("Which brackets make a generator expression?", ["[ ]", "{ }", "( )", "< >"], 2, "Round brackets make a generator. Square brackets make a list."),
      ],
    }),
    lesson("strings", "Working with strings", 14, {
      summary: "A string is a row of characters. Many text jobs come down to a few methods. In this lesson you learn indexing and slicing, the common string methods, and two classic problems: palindromes and anagrams.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["String (str)", "Text, written inside quotes."],
          ["Immutable", "Cannot be changed. A string method gives a new string."],
          ["Method", "A function that belongs to a value, called with a dot, such as text.upper()."],
          ["Substring", "A part of a string."],
          ["Palindrome", "A word that reads the same forward and backward, such as level."],
          ["Anagram", "A word made from the same letters in a different order, such as listen and silent."],
        ])),
        sec("Indexing and length", ["A string works like a list of characters."], {
          title: "Characters",
          code: prog('s = "Python"', "print(s[0], s[-1], len(s))"),
          output: "P n 6\n",
          explanation: "s[0] is the first character and s[-1] is the last. len counts the six characters.",
        }, {
          note: {"kind":"note","text":"The first character is at index 0, and negative indexes count from the end."},
        }),
        sec("Common methods", ["Each string method returns a new string. The old string stays as it was."], {
          title: "Cleaning and splitting",
          code: prog('line = "  Learn Python with Capabilio  "', "words = line.strip().lower().split()", 'print(words, "-".join(words))'),
          output: "['learn', 'python', 'with', 'capabilio'] learn-python-with-capabilio\n",
          explanation: "strip removes the spaces at both ends, lower changes the letters to small letters, and split cuts the text into a list of words. join glues the words back together with a dash.",
        }, {
          table: { headers: ["Method", "What it does", "Example"], rows: [
            ["upper(), lower()", "Changes the case", "\"abc\".upper() gives \"ABC\""],
            ["strip()", "Removes spaces at both ends", "\"  hi \".strip() gives \"hi\""],
            ["split(sep)", "Cuts into a list", "\"a,b\".split(\",\") gives [\"a\", \"b\"]"],
            ["join(list)", "Glues a list into one text", "\"-\".join([\"a\", \"b\"]) gives \"a-b\""],
            ["replace(old, new)", "Replaces parts of the text", "\"cat\".replace(\"c\", \"b\") gives \"bat\""],
          ] },
        }),
        sec("Searching and counting", ["find gives the position of a part, or -1 if it is not there. count counts how many times a part appears. startswith and endswith test the ends."], {
          title: "find, replace and count",
          code: prog('s = "banana"', 'print(s.find("an"), s.replace("a", "o"), s.count("a"), s.startswith("ba"))'),
          output: "1 bonono 3 True\n",
          explanation: "The first an starts at index 1. Replacing every a with o gives bonono. The letter a appears 3 times, and the text starts with ba.",
        }, {
          note: {"kind":"tip","text":"Try \"banana\".count(\"ana\"). The matches overlap, so count returns 1."},
        }),
        sec("Slicing a string", ["Slicing works the same way as for lists. s[start:stop] takes a part, and s[::-1] reverses the string."], {
          title: "Slices of a string",
          code: prog('s = "Capabilio"', "print(s[:4], s[4:], s[::-1])"),
          output: "Capa bilio oilibapaC\n",
          explanation: "s[:4] takes the first four characters. s[4:] takes the rest from index 4. s[::-1] gives the whole text backward.",
        }, {
          note: {"kind":"tip","text":"Try \"python\"[1:4]. The slice includes index 1 and stops before index 4."},
        }),
        sec("Strings cannot be changed", ["A string method never changes the original. It returns a new string, so you must keep the result in a variable."], {
          title: "A new string",
          code: prog('s = "hello"', "new = s.upper()", "print(s, new)"),
          output: "hello HELLO\n",
          explanation: "s.upper() makes a new text. The name s still refers to the old text, hello.",
        }, { note: { kind: "warning", text: "s.upper() on its own line does nothing useful, because the result is thrown away. Write s = s.upper() if you want to keep it." } }),
        sec("Palindrome and anagram", ["Two classic problems need only a slice and a sort."], {
          title: "Palindrome and anagram",
          code: prog("def is_palindrome(s):", "    return s == s[::-1]", "", "def is_anagram(a, b):", "    return sorted(a) == sorted(b)", "", 'print(is_palindrome("level"), is_anagram("listen", "silent"))'),
          output: "True True\n",
          explanation: "level is the same backward. sorted(\"listen\") and sorted(\"silent\") give the same list of letters.",
        }, {
          bullets: [
            "A palindrome equals its own reverse.",
            "Two words are anagrams if their sorted letters are equal.",
          ],
        }),
      ],
      takeaways: ["A string is a row of characters. Index from 0, and slice with [start:stop].", "String methods return a new string. Keep the result in a variable.", "split and join change between text and lists.", "s[::-1] reverses a string, and sorted(s) sorts its letters."],
      mistakes: ["Expecting s.upper() to change s.", "Building a long string with += in a big loop. Use join.", "Forgetting that find gives -1, not an error, when the part is missing.", "Mixing up split (text to list) and join (list to text)."],
      check: [
        q("What does \"a,b,c\".split(\",\") return?", ["\"abc\"", "[\"a\", \"b\", \"c\"]", "(\"a\", \"b\", \"c\")", "3"], 1, "It cuts the text at each comma and gives a list."),
        q("What does s.upper() do to s?", ["Changes it in place", "Returns a new uppercase string", "Raises an error", "Sorts it"], 1, "Strings cannot be changed, so the method returns a new one."),
        q("How do you reverse a string s?", ["s.reverse()", "s[::-1]", "reverse(s)", "s.flip()"], 1, "A step of -1 walks the string backward."),
        q("What does \"banana\".find(\"x\") return?", ["0", "-1", "An error", "None"], 1, "find gives -1 when the part is not in the text."),
      ],
    }),
  ],
};
