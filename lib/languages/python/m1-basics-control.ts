import { lesson, q, sec, type TrackModule } from "../types";
import { prog, terms } from "../lesson-kit";

// Reference-page layout (see m1-basics.ts): Key terms first, one topic per section, an example with its output, then key points, mistakes and questions.
export const control: TrackModule = {
  key: "python-control",
  title: "Decisions and loops",
  summary: "Make decisions with if, elif, else and match; repeat work with for and while loops and range; and use the patterns that solve common problems.",
  lessons: [
    lesson("if-elif", "Decisions: if, elif and else", 12, {
      summary: "A program often has to choose. In this lesson you learn how if, elif and else choose between paths, how to combine conditions, how Python treats empty values, and how match picks between choices.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Condition", "A question with the answer True or False, such as age >= 18."],
          ["Branch", "One path the program can take."],
          ["if", "Runs a block only when its condition is True."],
          ["elif", "Short for else if. Another condition to try when the earlier ones were False."],
          ["else", "The block that runs when none of the conditions were True."],
          ["Truthy and falsy", "Values that count as True or as False in a condition. 0, empty text, empty list and None are falsy."],
        ])),
        sec("The if statement", ["The if statement runs a block of code only when its condition is True. The block is the indented lines after the colon."], {
          title: "if",
          code: prog("temperature = 38", "if temperature > 37:", '    print("Fever")', 'print("Checked")'),
          output: "Fever\nChecked\n",
          explanation: "38 is greater than 37, so the condition is True and the indented line runs. The last line is not indented, so it runs every time.",
        }, {
          syntax: { code: "if condition:\n    statements" },
          note: { kind: "warning", text: "Do not forget the colon at the end of the if line, and indent the block by four spaces. Both are errors if missing." },
        }),
        sec("if with else", ["Add else to choose between two paths. Exactly one of them runs."], {
          title: "even or odd",
          code: prog("n = 7", "if n % 2 == 0:", '    print("even")', "else:", '    print("odd")'),
          output: "odd\n",
          explanation: "7 % 2 is 1, not 0, so the condition is False and the else block runs.",
        }, { syntax: { code: "if condition:\n    statements\nelse:\n    other statements" } }),
        sec("elif: more than two paths", ["When there are more than two choices, add elif lines. Python tests the conditions from the top. It runs the first block whose condition is True and skips the rest."], {
          title: "A grade",
          code: prog("marks = 72", "if marks >= 90:", '    grade = "A"', "elif marks >= 70:", '    grade = "B"', "elif marks >= 50:", '    grade = "C"', "else:", '    grade = "F"', 'print("Grade:", grade)'),
          output: "Grade: B\n",
          explanation: "72 fails the first test and passes the second, so the grade is B. The later tests are never checked.",
        }, { note: { kind: "tip", text: "Put the strictest condition first. If you test marks >= 50 before marks >= 70, a student with 72 would get a C." } }),
        sec("Combining conditions", ["Use and, or and not to build a bigger condition from small ones. Use brackets to make the order clear."], {
          title: "Leap year",
          code: prog("year = 2024", "if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:", '    print("leap year")', "else:", '    print("not a leap year")'),
          output: "leap year\n",
          explanation: "2024 can be divided by 4 and not by 100, so the first part in brackets is True. That is enough for or, so the answer is a leap year.",
        }, {
          table: { headers: ["Operator", "True when"], rows: [
            ["a and b", "Both a and b are True"],
            ["a or b", "At least one of a, b is True"],
            ["not a", "a is False"],
          ] },
        }),
        sec("Truthy and falsy values", ["Python lets you use any value as a condition. These values count as False: 0, 0.0, empty text, an empty list and None. Everything else counts as True."], {
          title: "Testing for empty",
          code: prog("items = []", "if items:", '    print("has items")', "else:", '    print("empty")', 'name = "Asha"', "if not name:", '    print("no name")', "else:", '    print("name given")'),
          output: "empty\nname given\n",
          explanation: "An empty list is falsy, so the else block runs. The text \"Asha\" is truthy, so not name is False.",
        }, { note: { kind: "tip", text: "Write if items: and not if len(items) > 0. It is shorter and it is the usual Python style." } }),
        sec("A decision in one line", ["The conditional expression chooses one of two values in a single line."], {
          title: "Conditional expression",
          code: prog("age = 20", 'status = "adult" if age >= 18 else "minor"', "print(status)"),
          output: "adult\n",
          explanation: "age >= 18 is True, so the value before if is chosen. status becomes the text adult.",
        }, { syntax: { code: "value_if_true if condition else value_if_false" } }),
        sec("match: choosing between values", ["Python 3.10 added match. It compares one value with several cases and runs the first case that fits. The underscore _ is the case that matches anything, like else."], {
          title: "match",
          code: prog('command = "stop"', "match command:", '    case "go" | "run":', '        action = "moving"', '    case "stop":', '        action = "halting"', "    case _:", '        action = "unknown"', "print(action)"),
          output: "halting\n",
          explanation: "The value stop does not fit the first case, and it fits the second, so action is halting. The sign | in the first case means or.",
        }, { note: { kind: "note", text: "match needs Python 3.10 or newer. For a simple choice between a few conditions, if and elif work in every version." } }),
      ],
      takeaways: ["In an if, elif, else chain, only the first True branch runs.", "Combine conditions with and, or and not, and use brackets when you are not sure about the order.", "0, empty text, an empty list and None are falsy. Test a list with if items:.", "Use value_if_true if condition else value_if_false for a short two-way choice."],
      mistakes: ["Using = instead of == in a condition.", "Writing if x == True. Write if x.", "Putting elif conditions in the wrong order, so an early broad one hides the later ones.", "Forgetting the colon or the indentation."],
      check: [
        q("In an if, elif, else chain, how many branches run?", ["All the true ones", "At most one", "Always two", "None"], 1, "Evaluation stops at the first condition that is True."),
        q("What does if items: test for a list?", ["That it is True", "That it is not empty", "That it has numbers", "That it exists"], 1, "An empty list is falsy, and a list with something inside is truthy."),
        q("What does case _: do in a match statement?", ["Matches anything that is left over", "Raises an error", "Matches None only", "Ends the program"], 0, "The underscore is the wildcard, like else."),
        q("marks = 72. Which test comes first so that 72 gets a B, and not a C?", ["marks >= 70", "marks >= 50", "marks >= 0", "marks < 50"], 0, "Put the strictest condition first. Python stops at the first True one."),
      ],
    }),
    lesson("loops", "Loops: for, while and range", 14, {
      summary: "A loop repeats a block of code. In this lesson you learn the for loop and range, the while loop, how break and continue change a loop, the loop else, and how enumerate and zip help.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Loop", "A block of code that runs again and again."],
          ["Iteration", "One pass through the loop."],
          ["Sequence", "Many values in order, such as a list, a text or a range."],
          ["range()", "A function that gives a sequence of numbers."],
          ["break", "Leaves the loop at once."],
          ["continue", "Skips the rest of this pass and starts the next one."],
        ])),
        sec("The for loop", ["A for loop takes the items of a sequence one by one. In each pass, the loop variable holds the next item. You do not need an index."], {
          title: "for over a list",
          code: prog('names = ["Asha", "Ravi", "Meena"]', "for name in names:", '    print("Hello,", name)'),
          output: "Hello, Asha\nHello, Ravi\nHello, Meena\n",
          explanation: "The list has three items, so the block runs three times. name holds Asha, then Ravi, then Meena.",
        }, { syntax: { code: "for variable in sequence:\n    statements" } }),
        sec("range()", ["range makes a sequence of numbers for counted loops. The end value is never included."], {
          title: "range in a loop",
          code: prog("total = 0", "for i in range(1, 11):", "    total += i", "print(total)", "print(list(range(0, 10, 3)))"),
          output: "55\n[0, 3, 6, 9]\n",
          explanation: "range(1, 11) gives 1 to 10, so the loop adds them and the total is 55. list(...) shows the numbers of range(0, 10, 3): start at 0, stop before 10, step 3.",
        }, {
          table: { headers: ["Call", "Gives"], rows: [
            ["range(5)", "0, 1, 2, 3, 4"],
            ["range(1, 6)", "1, 2, 3, 4, 5"],
            ["range(0, 10, 2)", "0, 2, 4, 6, 8"],
            ["range(5, 0, -1)", "5, 4, 3, 2, 1"],
          ] },
          note: { kind: "warning", text: "range(1, 10) stops at 9. To include 10, write range(1, 11)." },
        }),
        sec("The while loop", ["A while loop repeats as long as its condition is True. Use it when you do not know in advance how many passes you need."], {
          title: "A countdown",
          code: prog("n = 3", "while n > 0:", "    print(n)", "    n -= 1", 'print("Go!")'),
          output: "3\n2\n1\nGo!\n",
          explanation: "The condition n > 0 is checked before each pass. n -= 1 makes n smaller, so after three passes the condition is False and the loop ends.",
        }, {
          syntax: { code: "while condition:\n    statements" },
          note: { kind: "warning", text: "If nothing in the loop makes the condition False, the loop never ends. This is an infinite loop. Press Ctrl+C to stop it." },
        }),
        sec("break and continue", ["break leaves the loop at once. continue skips the rest of the current pass and goes to the next one."], {
          title: "Skip and stop",
          code: prog("for i in range(1, 11):", "    if i % 2 == 0:", "        continue", "    if i > 7:", "        break", "    print(i)"),
          output: "1\n3\n5\n7\n",
          explanation: "Even numbers hit continue, so they are skipped. When i reaches 9, break ends the loop. Only 1, 3, 5 and 7 are printed.",
        }, {
          note: {"kind":"tip","text":"Use break to leave the loop. Use continue to skip the rest of the current iteration."},
        }),
        sec("The else of a loop", ["A loop can have an else block."], {
          title: "Prime check",
          code: prog("n = 29", "for d in range(2, int(n ** 0.5) + 1):", "    if n % d == 0:", '        print("composite")', "        break", "else:", '    print("prime")'),
          output: "prime\n",
          explanation: "The loop tries every divisor from 2 up to the square root of n. None of them divides 29, so break never runs and the else block prints prime.",
        }, {
          bullets: [
            "It runs only if the loop ended without a break.",
            "It is a neat way to say that nothing was found.",
          ],
        }),
        sec("enumerate and zip", ["enumerate gives the position and the item together. zip walks through two sequences at the same time."], {
          title: "enumerate and zip",
          code: prog('for idx, word in enumerate(["a", "b", "c"], start=1):', "    print(idx, word)", 'for name, mark in zip(["Asha", "Ravi"], [88, 75]):', '    print(name, mark)'),
          output: "1 a\n2 b\n3 c\nAsha 88\nRavi 75\n",
          explanation: "enumerate numbers the letters from 1. zip pairs the first name with the first mark, and the second with the second.",
        }, { note: { kind: "tip", text: "Use for item in items. Do not write for i in range(len(items)) unless you really need the index." } }),
      ],
      takeaways: ["for visits each item of a sequence. range(n) gives 0 to n-1.", "while repeats as long as its condition is True, so something inside must change.", "break leaves the loop and continue skips to the next pass. A loop's else runs only when no break happened.", "enumerate gives index and item, and zip walks two sequences together."],
      mistakes: ["Forgetting that range stops before its end value.", "Writing a while loop that never changes its condition, so it never ends.", "Changing a list while looping over it.", "Using range(len(x)) when for item in x is enough."],
      check: [
        q("What does range(2, 5) produce?", ["2, 3, 4", "2, 3, 4, 5", "3, 4, 5", "2, 5"], 0, "The end value is not included."),
        q("What does enumerate give for each item?", ["Only the index", "The index and the item", "The sorted items", "The reversed items"], 1, "Each pass gives a pair: the index and the item."),
        q("When does the else block of a loop run?", ["Always", "When the loop ended without break", "When break happened", "Never"], 1, "It means the loop finished all its passes, so a search did not find anything."),
        q("What does continue do in a loop?", ["Ends the whole loop", "Skips to the next pass", "Restarts the program", "Does nothing"], 1, "continue skips the rest of this pass and starts the next one."),
      ],
    }),
    lesson("patterns", "Nested loops and common patterns", 14, {
      summary: "A loop inside a loop builds tables and shapes. Most beginner problems are a counter, an accumulator, a best-so-far or a search written as a loop. In this lesson you learn those patterns.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Nested loop", "A loop inside another loop."],
          ["Counter", "A variable that counts how many items match a condition."],
          ["Accumulator", "A variable that collects a running total."],
          ["Flag", "A variable that remembers whether something was found."],
          ["Pattern", "A common way of solving a kind of problem."],
        ])),
        sec("Nested loops", ["The inner loop runs fully for every pass of the outer loop. If the outer loop runs 4 times and the inner loop 3 times, the inner block runs 12 times."], {
          title: "A number triangle",
          code: prog("for r in range(1, 5):", '    row = ""', "    for c in range(1, r + 1):", "        row += str(c)", "    print(row)"),
          output: "1\n12\n123\n1234\n",
          explanation: "Row r has the numbers 1 to r. The inner loop builds the row as text, and print shows it when the inner loop is done.",
        }, { note: { kind: "tip", text: "Use r for the row and c for the column. Never reuse the same name for both loops." } }),
        sec("Repeating text", ["A text can be multiplied. \"*\" * 3 gives three stars."], {
          title: "A triangle of stars",
          code: prog("for r in range(1, 5):", '    print("*" * r)'),
          output: "*\n**\n***\n****\n",
          explanation: "Row r prints r stars, so the shape grows by one star in each row.",
        }, {
          note: {"kind":"note","text":"This often replaces the inner loop."},
        }),
        sec("Counter, accumulator and best so far", ["Three patterns cover many problems. Each one starts a variable before the loop and updates it inside the loop."], {
          title: "Count, total and best",
          code: prog("scores = [72, 91, 85, 40, 91]", "passed = 0", "best = scores[0]", "for s in scores:", "    if s >= 50:", "        passed += 1", "    if s > best:", "        best = s", "print(passed, best, sum(scores) / len(scores))"),
          output: "4 91 75.8\n",
          explanation: "Four scores are 50 or more. The best score is 91. The average is the sum, 379, divided by 5, which is 75.8.",
        }, {
          table: { headers: ["Pattern", "Before the loop", "Inside the loop"], rows: [
            ["Counter", "count = 0", "if condition: count += 1"],
            ["Accumulator", "total = 0", "total += item"],
            ["Best so far", "best = first item", "if item > best: best = item"],
          ] },
          note: { kind: "warning", text: "Start best with the first item, not with 0. If all the values are negative, 0 would wrongly win." },
        }),
        sec("Built-in shortcuts", ["For simple jobs, Python has functions that do the loop for you."], {
          title: "sum, max, min and len",
          code: prog("scores = [72, 91, 85, 40, 91]", "print(sum(scores), max(scores), min(scores), len(scores))"),
          output: "379 91 40 5\n",
          explanation: "sum adds the items, max and min find the largest and the smallest, and len counts them.",
        }, { note: { kind: "note", text: "Learn to write the loop first. Then you understand what the shortcut does." } }),
        sec("Searching with a flag", ["To find the first item that fits, loop through the items and stop with break when you find it."], {
          title: "First even number",
          code: prog("numbers = [7, 9, 12, 5]", "found = None", "for n in numbers:", "    if n % 2 == 0:", "        found = n", "        break", "print(found)"),
          output: "12\n",
          explanation: "The loop checks 7 and 9, which are odd. It finds 12, stores it in found, and break ends the loop. If no number fits, found stays None.",
        }, {
          note: {"kind":"note","text":"Keep the answer in a variable that starts as None."},
        }),
      ],
      takeaways: ["A nested loop runs the inner block outer times inner times.", "Counter, accumulator and best-so-far each start before the loop and update inside it.", "sum, max, min and len replace simple loops.", "To search, store the answer in a variable and use break when you find it."],
      mistakes: ["Starting best with 0 when the values can be negative.", "Dividing by len of an empty list.", "Using the same name for the outer and the inner loop variable.", "Forgetting to reset a counter or a row text at the start of each outer pass."],
      check: [
        q("What does \"ab\" * 3 give?", ["\"ababab\"", "\"ab3\"", "An error", "\"aaabbb\""], 0, "Multiplying a text by a number repeats it."),
        q("Which built-in finds the largest value in a list?", ["big", "max", "top", "high"], 1, "max returns the largest item."),
        q("Why start best with the first item and not with 0?", ["It is faster", "All values may be negative", "Zero is not allowed", "It sorts the list"], 1, "A start value of 0 would wrongly win against negative data."),
        q("An outer loop runs 4 times and an inner loop runs 3 times. How many times does the inner block run in total?", ["7", "12", "4", "3"], 1, "The inner loop runs 3 times for each of the 4 outer passes: 4 times 3 is 12."),
      ],
    }),
  ],
};
