import { lesson, q, sec, type TrackModule } from "../types";
import { prog, terms } from "../lesson-kit";

// Reference-page layout (see m1-basics.ts): Key terms first, one topic per section, an example with its output, then key points, mistakes and questions.
export const oop: TrackModule = {
  key: "python-oop",
  title: "Object-oriented Python",
  summary: "Build your own types with classes, reuse code with inheritance, and write short data holders with dataclasses.",
  lessons: [
    lesson("classes", "Classes and objects", 16, {
      summary: "A class is a plan for making objects that hold data and the actions on that data. In this lesson you learn how to define a class, what __init__ and self mean, how to write methods, how to print an object, and how class and object attributes differ.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Class", "A plan, or blueprint, for making objects. Example: Student."],
          ["Object (instance)", "One thing made from a class. Example: the student Asha."],
          ["Attribute", "A variable that belongs to an object, such as name or marks."],
          ["Method", "A function that belongs to a class."],
          ["self", "The object that a method is working on. It is always the first parameter of a method."],
          ["__init__", "The method that runs when a new object is made. It sets up the attributes."],
        ])),
        sec("Defining a class and making an object", ["Write class, a name with a capital first letter, and a colon. The methods go inside, indented. Call the class like a function to make an object."], {
          title: "A Dog class",
          code: prog("class Dog:", "    def __init__(self, name):", "        self.name = name", "", "    def bark(self):", '        return self.name + " says Woof"', "", 'd = Dog("Rex")', "print(d.bark())", "print(d.name)"),
          output: "Rex says Woof\nRex\n",
          explanation: "Dog(\"Rex\") makes an object and runs __init__, which stores the name. d.bark() calls the method on that object, and d.name reads the attribute.",
        }, {
          syntax: { code: "class ClassName:\n    def __init__(self, parameters):\n        self.attribute = value\n\n    def method(self):\n        statements" },
          note: { kind: "note", text: "You do not write self when you call a method. Python passes it for you: d.bark() is the same as Dog.bark(d)." },
        }),
        sec("Many objects from one class", ["Every object made from a class has its own copy of the attributes."], {
          title: "Two students",
          code: prog("class Student:", "    def __init__(self, name, marks):", "        self.name = name", "        self.marks = marks", "", 'a = Student("Asha", 72)', 'b = Student("Ravi", 91)', "print(a.name, a.marks)", "print(b.name, b.marks)"),
          output: "Asha 72\nRavi 91\n",
          explanation: "a and b are two separate objects with the same set of attributes and different values.",
        }, {
          note: {"kind":"note","text":"Changing one object does not change another."},
        }),
        sec("Methods that change the object", ["A method can read and change the attributes through self. This is how an object keeps its own state."], {
          title: "A bank account",
          code: prog("class Account:", "    def __init__(self, balance):", "        self.balance = balance", "", "    def deposit(self, amount):", "        self.balance += amount", "", "    def show(self):", '        print("Balance:", self.balance)', "", "acc = Account(100)", "acc.deposit(50)", "acc.show()"),
          output: "Balance: 150\n",
          explanation: "deposit adds 50 to the balance of this particular account. show then prints the new balance.",
        }, { note: { kind: "warning", text: "Forgetting self in the definition, as in def deposit(amount), gives a TypeError when you call the method." } }),
        sec("Printing an object", ["If you print an object, Python shows an unhelpful text with a memory address. Write a __repr__ method that returns a clear text, and print will use it."], {
          title: "__repr__",
          code: prog("class Student:", "    def __init__(self, name, marks):", "        self.name = name", "        self.marks = marks", "", "    def __repr__(self):", '        return f"Student({self.name!r}, {self.marks})"', "", 's = Student("Asha", 72)', "print(s)"),
          output: "Student('Asha', 72)\n",
          explanation: "The text comes from __repr__. The sign !r in the f-string shows the name with quotes, the way you would write it in code.",
        }, { note: { kind: "tip", text: "A method with two underscores on each side, such as __init__ and __repr__, is a special method. Python calls it for you at the right moment." } }),
        sec("Class attributes and object attributes", ["An attribute made with self belongs to one object."], {
          title: "A shared counter",
          code: prog("class Ticket:", "    issued = 0", "", "    def __init__(self):", "        Ticket.issued += 1", "        self.number = Ticket.issued", "", "Ticket()", "Ticket()", "t = Ticket()", "print(t.number, Ticket.issued)"),
          output: "3 3\n",
          explanation: "issued is one number shared by every ticket. Each new ticket adds 1 to it and keeps its own number. The third ticket has number 3, and 3 tickets have been issued.",
        }, {
          note: {"kind":"note","text":"An attribute written in the class body belongs to the class, and all objects share it."},
        }),
        sec("@property: a method that reads like an attribute", ["Put @property above a method, and you can read it without brackets. This is good for a value that is worked out from other attributes."], {
          title: "@property",
          code: prog("class Student:", "    def __init__(self, marks):", "        self.marks = marks", "", "    @property", "    def passed(self):", "        return self.marks >= 40", "", "print(Student(72).passed, Student(35).passed)"),
          output: "True False\n",
          explanation: "passed is worked out each time from marks. You write s.passed, not s.passed().",
        }, { note: { kind: "note", text: "Two other decorators are common. @classmethod makes a method that works on the class, often for another way to build an object, and @staticmethod makes a plain function that lives inside a class." } }),
      ],
      takeaways: ["A class is a plan, and an object is one thing made from it.", "__init__ sets up a new object, and self is the object a method works on.", "An attribute made with self belongs to one object, and a class attribute is shared by all.", "__repr__ controls how an object prints, and @property makes a method read like an attribute."],
      mistakes: ["Forgetting self in a method definition.", "Writing name = name instead of self.name = name in __init__.", "Using a list as a class attribute and sharing it by accident.", "Calling the class without brackets, which does not make an object."],
      check: [
        q("What does self refer to?", ["The class", "The object the method is called on", "The module", "The parent class"], 1, "Python passes the object as the first argument."),
        q("Where is a class attribute stored?", ["On each object separately", "On the class, shared by all objects", "Inside __init__ only", "Nowhere"], 1, "All objects see the same class attribute."),
        q("What does @property do?", ["Makes a method readable like an attribute", "Makes the attribute private", "Creates a new class", "Speeds up the method"], 0, "You read it without brackets."),
        q("When does __init__ run?", ["When you define the class", "When you make a new object", "When you print the object", "When the program ends"], 1, "Dog(\"Rex\") makes an object and runs __init__ on it."),
      ],
    }),
    lesson("inheritance", "Inheritance, polymorphism and dataclasses", 16, {
      summary: "A class can reuse and extend another class. In this lesson you learn inheritance, overriding and super(), how different objects can answer the same call, when to use composition instead, and how @dataclass writes the boring code for you.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Inheritance", "A class takes the attributes and methods of another class."],
          ["Parent class (base class)", "The class that is inherited from."],
          ["Child class (subclass)", "The class that inherits. It can add and change things."],
          ["Override", "Write a method in the child that replaces the parent's method."],
          ["Polymorphism", "Different objects answer the same method call in their own way."],
          ["Composition", "An object that holds another object as one of its attributes."],
        ])),
        sec("Inheritance", ["Write the parent class name in brackets after the child class name. The child gets everything the parent has, without writing it again."], {
          title: "A subclass",
          code: prog("class Animal:", "    def eat(self):", '        return "eating"', "", "class Dog(Animal):", "    def bark(self):", '        return "Woof"', "", "d = Dog()", "print(d.eat(), d.bark(), isinstance(d, Animal))"),
          output: "eating Woof True\n",
          explanation: "Dog did not define eat, but it inherits it from Animal. isinstance checks that d is also an Animal.",
        }, { syntax: { code: "class Child(Parent):\n    statements" } }),
        sec("Overriding a method", ["If the child defines a method with the same name as the parent's, the child's version is used for the child's objects."], {
          title: "Overriding",
          code: prog("class Animal:", "    def sound(self):", '        return "..."', "", "class Dog(Animal):", "    def sound(self):", '        return "Woof"', "", "class Cat(Animal):", "    pass", "", "print([a.sound() for a in (Dog(), Cat())])"),
          output: "['Woof', '...']\n",
          explanation: "Dog overrides sound, so it gives Woof. Cat does not, so it uses the parent's version. pass means that the class body is empty.",
        }, {
          note: {"kind":"tip","text":"Call the same method on a parent instance and a child instance. Compare which implementation runs."},
        }),
        sec("super()", ["super() gives access to the parent class. Use it in __init__ so that the parent sets up its own attributes first."], {
          title: "super().__init__",
          code: prog("class Person:", "    def __init__(self, name):", "        self.name = name", "", "class Student(Person):", "    def __init__(self, name, roll):", "        super().__init__(name)", "        self.roll = roll", "", 's = Student("Asha", 7)', "print(s.name, s.roll)"),
          output: "Asha 7\n",
          explanation: "Student.__init__ calls the parent's __init__ to store the name, and then stores the roll number itself.",
        }, { note: { kind: "warning", text: "If the child has its own __init__ and forgets super().__init__(), the parent's attributes are never set." } }),
        sec("Polymorphism and duck typing", ["Polymorphism means that you can call the same method on different objects, and each one answers in its own way. Python does not even need a common parent. If an object has the method, the call works. This is called duck typing."], {
          title: "The same call, different answers",
          code: prog("class Circle:", "    def __init__(self, r):", "        self.r = r", "", "    def area(self):", "        return 3.14 * self.r * self.r", "", "class Square:", "    def __init__(self, s):", "        self.s = s", "", "    def area(self):", "        return self.s * self.s", "", "for shape in [Circle(2), Square(3)]:", "    print(shape.area())"),
          output: "12.56\n9\n",
          explanation: "The loop does not care what kind of shape it holds. It just calls area, and each object works it out in its own way.",
        }, { note: { kind: "note", text: "The name comes from the saying: if it walks like a duck and quacks like a duck, treat it as a duck." } }),
        sec("Is-a or has-a?", ["Use inheritance only when the child really is a kind of the parent. A Dog is an Animal. When an object has another object as a part, use composition. A Car has an Engine, but a Car is not an Engine."], {
          title: "Composition",
          code: prog("class Engine:", "    def start(self):", '        return "Engine on"', "", "class Car:", "    def __init__(self):", "        self.engine = Engine()", "", "    def start(self):", "        return self.engine.start()", "", "print(Car().start())"),
          output: "Engine on\n",
          explanation: "Car keeps an Engine object in an attribute and asks it to do the work. Car does not inherit from Engine.",
        }, { note: { kind: "tip", text: "When in doubt, prefer composition. Deep chains of inheritance are hard to follow and to change." } }),
        sec("dataclasses", ["Many classes only hold data. The @dataclass decorator writes __init__, __repr__ and __eq__ for you from a list of fields. frozen=True makes the objects fixed, so they cannot be changed."], {
          title: "A dataclass",
          code: prog("from dataclasses import dataclass", "", "@dataclass(frozen=True)", "class Point:", "    x: int", "    y: int", "", "p = Point(3, 4)", "print(p, p == Point(3, 4), p.x + p.y)"),
          output: "Point(x=3, y=4) True 7\n",
          explanation: "The generated __repr__ prints the fields, and the generated __eq__ compares them. The two points are equal because their values are equal.",
        }, { note: { kind: "warning", text: "A list or dictionary cannot be a plain default value of a dataclass field. Use field(default_factory=list) instead." } }),
      ],
      takeaways: ["class Child(Parent) inherits everything from the parent, and the child can override methods.", "super() calls the parent's version, for example super().__init__().", "Polymorphism and duck typing: if an object has the method, the call works.", "Use composition for has-a, and @dataclass for classes that only hold data."],
      mistakes: ["Forgetting super().__init__() in a child's __init__.", "Building deep inheritance chains. Prefer composition.", "Using inheritance when the relation is not is-a.", "Using a list as a default value in a dataclass field."],
      check: [
        q("What does super() give access to?", ["The parent class's methods", "The module", "The file", "Only the class attributes"], 0, "It lets you call the parent's version of a method."),
        q("What does @dataclass generate?", ["__init__, __repr__ and __eq__", "A database", "A web page", "Nothing"], 0, "They are written from the fields of the class."),
        q("When is inheritance the right tool?", ["Whenever you want to reuse code", "When the child is truly a kind of the parent", "Never", "Only for errors"], 1, "Otherwise composition is simpler."),
        q("What is a Car that holds an Engine object in an attribute?", ["Inheritance", "Composition", "Overriding", "A dataclass"], 1, "An object that has another object as a part uses composition."),
      ],
    }),
  ],
};

export const tools: TrackModule = {
  key: "python-tools",
  title: "Errors, files and tools",
  summary: "Handle errors without crashing, read and write files and JSON, use modules and virtual environments, and test and debug your code.",
  lessons: [
    lesson("exceptions", "Exceptions", 14, {
      summary: "An exception is an error that stops the program unless you handle it. In this lesson you learn try, except, else and finally, how to catch specific errors, how to raise your own, and how to read a traceback.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Exception", "An error that happens while the program runs."],
          ["try", "Starts a block of code that might fail."],
          ["except", "The block that runs when the try block raises the named exception."],
          ["finally", "The block that always runs at the end, with or without an error."],
          ["raise", "Starts an exception on purpose."],
          ["Traceback", "The report that Python prints when an exception is not handled."],
        ])),
        sec("What happens without handling", ["When an exception is not handled, Python stops the program and prints a traceback. Read it from the bottom. The last line names the error."], undefined, {
          syntax: { label: "int(\"abc\") with no handling", code: 'Traceback (most recent call last):\n  File "main.py", line 1, in <module>\n    int("abc")\nValueError: invalid literal for int() with base 10: \'abc\'' },
          bullets: [
            "The last line names the exception, ValueError, and gives the reason.",
            "The line above it shows the code that failed.",
            "The File line gives the file and the line number.",
          ],
        }),
        sec("try and except", ["Put the risky code in try. Name the exception you expect after except. If it happens, Python jumps to the except block and the program carries on."], {
          title: "Handling a bad number",
          code: prog("try:", '    n = int("4x2")', "    print(n)", "except ValueError:", '    print("Not a number")', 'print("Program continues")'),
          output: "Not a number\nProgram continues\n",
          explanation: "int(\"4x2\") raises a ValueError. The print(n) line is skipped, the except block runs, and the program goes on to the last line.",
        }, { syntax: { code: "try:\n    risky statements\nexcept ExceptionName:\n    what to do instead" } }),
        sec("Common exceptions", ["These are the exceptions you will meet most often."], undefined, {
          table: { headers: ["Exception", "When it happens", "Example"], rows: [
            ["ValueError", "A value has the right type but a wrong content", "int(\"abc\")"],
            ["TypeError", "An operation gets a value of the wrong type", "\"3\" + 4"],
            ["ZeroDivisionError", "Division by zero", "10 / 0"],
            ["IndexError", "A list index is out of range", "[1, 2][5]"],
            ["KeyError", "A dictionary key is missing", "{}[\"a\"]"],
            ["FileNotFoundError", "The file does not exist", "open(\"none.txt\")"],
          ] },
        }),
        sec("Catching different errors", ["Write several except blocks to treat different errors in different ways. Python uses the first one that fits."], {
          title: "Two except blocks",
          code: prog('for text in ["5", "abc", "0"]:', "    try:", "        print(10 / int(text))", "    except ValueError:", '        print("not a number")', "    except ZeroDivisionError:", '        print("cannot divide by zero")'),
          output: "2.0\nnot a number\ncannot divide by zero\n",
          explanation: "5 works and gives 2.0. abc fails inside int, which is a ValueError. 0 fails in the division, which is a ZeroDivisionError.",
        }, { note: { kind: "warning", text: "A bare except: catches every error, including your own bugs. Name the exceptions that you can really handle." } }),
        sec("else and finally", ["else runs when the try block had no error. finally always runs, so it is the place for clean-up work."], {
          title: "else and finally",
          code: prog("def to_int(text):", "    try:", "        return int(text)", "    except ValueError:", "        return None", "    finally:", '        print("checked", text)', "", 'print(to_int("42"), to_int("4x2"))'),
          output: "checked 42\nchecked 4x2\n42 None\n",
          explanation: "finally runs for both calls, even though the first one returns early. The results are 42 and None.",
        }, {
          note: {"kind":"tip","text":"Test both a successful call and a handled exception. The finally block runs in both cases."},
        }),
        sec("Raising your own exceptions", ["Check the input early, and raise an exception with a clear message when it is wrong."], {
          title: "A custom exception",
          code: prog("class InsufficientFunds(Exception):", "    pass", "", "def withdraw(balance, amount):", "    if amount > balance:", '        raise InsufficientFunds(f"balance {balance} is below {amount}")', "    return balance - amount", "", "try:", "    withdraw(100, 250)", "except InsufficientFunds as e:", "    print(e)"),
          output: "balance 100 is below 250\n",
          explanation: "withdraw raises the custom error when the amount is too large. The caller catches it by its type, and e holds the message.",
        }, {
          bullets: [
            "A class that inherits from Exception gives callers a specific error to catch.",
            "Use as e to get the exception.",
          ],
        }),
      ],
      takeaways: ["Put risky code in try and name the exception you expect after except.", "else runs when nothing went wrong, and finally always runs.", "Catch specific exceptions. A bare except hides bugs.", "Use raise to signal a problem, and read a traceback from the bottom."],
      mistakes: ["Writing a bare except that hides every bug.", "Catching an error and doing nothing, so the problem is hidden.", "Using try for a normal case that an if can check.", "Putting too much code in the try block."],
      check: [
        q("When does a finally block run?", ["Only on error", "Only on success", "Always", "Never"], 2, "It runs whether or not an exception happened."),
        q("Which exception does int(\"abc\") raise?", ["TypeError", "ValueError", "KeyError", "IndexError"], 1, "The text cannot be converted to a whole number."),
        q("Why avoid a bare except:?", ["It is slower", "It hides unexpected bugs", "It is a syntax error", "It cannot catch ValueError"], 1, "It catches everything, including mistakes you wanted to see."),
        q("Where in a traceback do you find the name of the error?", ["The first line", "The last line", "The middle", "It is not shown"], 1, "Read from the bottom. The last line names the exception."),
      ],
    }),
    lesson("files-json", "Files and JSON", 14, {
      summary: "A program often has to save data in a file and read it back later. In this lesson you learn to write and read text files with a with block, the file modes, and JSON, the standard format for exchanging data.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["File", "A named place on the disk that holds data."],
          ["Path", "The location of a file, such as notes.txt or data/notes.txt."],
          ["with", "A statement that opens a file and closes it again at the end, even after an error."],
          ["Mode", "How you open a file: to read, write or append."],
          ["JSON", "A text format for data, made of dictionaries, lists, text, numbers, true, false and null."],
        ])),
        sec("Writing a file", ["open(path, \"w\") opens a file for writing. Wrap it in a with block, so that the file is closed automatically. write puts text in the file. It does not add a new line, so write \\n yourself."], {
          title: "Write, then read back",
          code: prog("import os", "import tempfile", "", 'path = os.path.join(tempfile.mkdtemp(), "notes.txt")', 'with open(path, "w") as f:', '    f.write("Line 1\\n")', '    f.write("Line 2\\n")', "with open(path) as f:", '    print(f.read(), end="")'),
          output: "Line 1\nLine 2\n",
          explanation: "The first with block writes two lines. The second opens the file for reading, and read gives the whole text. end=\"\" stops print from adding an extra blank line.",
        }, { note: { kind: "note", text: "These examples use a temporary folder so that they run anywhere. In your own programs you can write a simple name, such as open(\"notes.txt\", \"w\")." } }),
        sec("File modes", ["The second argument of open is the mode. If you leave it out, the file is opened for reading."], {
          title: "Appending",
          code: prog("import os", "import tempfile", "", 'path = os.path.join(tempfile.mkdtemp(), "log.txt")', 'with open(path, "w") as f:', '    f.write("a\\n")', 'with open(path, "a") as f:', '    f.write("b\\n")', "with open(path) as f:", "    print(f.readlines())"),
          output: "['a\\n', 'b\\n']\n",
          explanation: "The mode a adds to the end, so the file keeps its first line. readlines gives a list with one text for each line, and each text ends with \\n.",
        }, {
          table: { headers: ["Mode", "Meaning"], rows: [
            ["\"r\"", "Read. The file must exist. This is the default."],
            ["\"w\"", "Write. A new file is made, and an old file is erased."],
            ["\"a\"", "Append. Add to the end of the file."],
          ] },
          note: { kind: "warning", text: "Opening a file with \"w\" erases what was in it. Use \"a\" if you want to keep the old content." },
        }),
        sec("Reading line by line", ["A file is a sequence of lines, so you can loop over it."], {
          title: "Adding the numbers in a file",
          code: prog("import os", "import tempfile", "", 'path = os.path.join(tempfile.mkdtemp(), "scores.txt")', 'with open(path, "w") as f:', '    f.write("40\\n2\\n")', "with open(path) as f:", "    total = sum(int(line) for line in f)", "print(total)"),
          output: "42\n",
          explanation: "The loop gives each line as text. int turns it into a number, and sum adds them. int ignores the new line at the end of each text.",
        }, {
          note: {"kind":"note","text":"This reads one line at a time, so even a huge file does not fill the memory."},
        }),
        sec("JSON", ["JSON is the format that most web services use to send data. The json module has dumps, which turns Python data into JSON text, and loads, which turns the text back."], {
          title: "A round trip",
          code: prog("import json", "", 'record = {"name": "Asha", "skills": ["python", "sql"], "year": 2}', "text = json.dumps(record)", "back = json.loads(text)", "print(text)", 'print(back["skills"][0], back == record)'),
          output: '{"name": "Asha", "skills": ["python", "sql"], "year": 2}\npython True\n',
          explanation: "The dictionary becomes one line of text, and loads rebuilds an equal dictionary from it.",
        }, {
          table: { headers: ["Python", "JSON"], rows: [
            ["dict", "object { }"],
            ["list, tuple", "array [ ]"],
            ["str", "string"],
            ["int, float", "number"],
            ["True, False", "true, false"],
            ["None", "null"],
          ] },
          note: { kind: "note", text: "A tuple becomes a list, and every dictionary key becomes text." },
        }),
        sec("JSON and files", ["json.dump writes JSON straight into an open file, and json.load reads it back from one."], {
          title: "Saving data",
          code: prog("import json", "import os", "import tempfile", "", 'path = os.path.join(tempfile.mkdtemp(), "student.json")', 'with open(path, "w") as f:', '    json.dump({"name": "Asha", "marks": [72, 91]}, f)', "with open(path) as f:", "    data = json.load(f)", 'print(data["name"], sum(data["marks"]))'),
          output: "Asha 163\n",
          explanation: "dump writes the dictionary into the file. load reads it back, and the program uses the marks, 72 + 91, which is 163.",
        }, {
          note: {"kind":"tip","text":"Use json.load(file) for an open file and json.loads(text) for a string."},
        }),
      ],
      takeaways: ["Always open files with a with block, so they are closed for you.", "Modes: r reads, w writes and erases, a adds to the end.", "Loop over a file to read it one line at a time.", "json.dumps and json.loads convert between Python data and JSON text."],
      mistakes: ["Opening with \"w\" and erasing a file that you meant to read.", "Forgetting \\n when writing, so all the lines join together.", "Opening a file without with and forgetting to close it.", "Assuming a tuple stays a tuple after a JSON round trip."],
      check: [
        q("Why use with open(...)?", ["It runs faster", "The file is closed automatically", "It avoids all exceptions", "It sorts the lines"], 1, "The with block closes the file at the end."),
        q("Which mode adds to a file without erasing it?", ["r", "w", "a", "x"], 2, "The mode a appends to the end."),
        q("What does json.loads do?", ["Writes a file", "Turns JSON text into Python data", "Downloads data", "Sorts a dictionary"], 1, "It parses JSON text into dictionaries, lists and values."),
        q("What does open(\"data.txt\", \"w\") do if data.txt already has text?", ["Adds to the end", "Erases the old text and starts fresh", "Raises an error", "Reads the text"], 1, "The write mode erases the content of an existing file."),
      ],
    }),
    lesson("modules-venv", "Modules, packages and virtual environments", 14, {
      summary: "A module is a Python file that you can use from another file. In this lesson you learn to import modules, meet the standard library, write your own module, use the main guard, and install packages in a virtual environment.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Module", "A Python file with code that other files can import."],
          ["Package", "A folder of modules."],
          ["Standard library", "The modules that come with Python. You do not install them."],
          ["pip", "The tool that installs packages written by other people."],
          ["Virtual environment", "A separate folder of packages for one project."],
          ["requirements.txt", "A file that lists the packages a project needs."],
        ])),
        sec("Importing", ["import brings in a module. Then you use its names with a dot. You can also import one name, or give a module a shorter name."], {
          title: "Three ways to import",
          code: prog("import math", "from math import sqrt", "import statistics as st", "", "print(math.pi > 3, sqrt(144), st.mean([2, 4, 9]))"),
          output: "True 12.0 5\n",
          explanation: "math.pi is used with the module name. sqrt was imported alone, so it needs no prefix. st is a short name for statistics. The mean of 2, 4 and 9 is 5.",
        }, {
          table: { headers: ["Form", "How you use it"], rows: [
            ["import math", "math.sqrt(9)"],
            ["from math import sqrt", "sqrt(9)"],
            ["import math as m", "m.sqrt(9)"],
          ] },
        }),
        sec("The standard library", ["Python comes with hundreds of modules. Look here first, before you write something yourself or install a package."], {
          title: "Dates",
          code: prog("from datetime import date", "", "start = date(2026, 2, 1)", "end = date(2026, 3, 1)", "print((end - start).days)"),
          output: "28\n",
          explanation: "Subtracting two dates gives a time difference, and .days is its length in days. February 2026 has 28 days.",
        }, {
          table: { headers: ["Module", "Use it for"], rows: [
            ["math", "Square roots, pi, trigonometry"],
            ["random", "Random numbers and choices"],
            ["datetime", "Dates and times"],
            ["collections", "Counter, defaultdict, deque"],
            ["json", "Reading and writing JSON"],
            ["pathlib, os", "Files and folders"],
            ["re", "Patterns in text (regular expressions)"],
          ] },
        }),
        sec("Your own module", ["Any Python file is a module. If you save a function in helpers.py, another file in the same folder can use it with import helpers."], undefined, {
          syntax: { label: "helpers.py, and a file that uses it", code: "# helpers.py\ndef double(n):\n    return n * 2\n\n# main.py\nimport helpers\nprint(helpers.double(21))" },
          note: { kind: "warning", text: "Do not name your file after a standard module, such as random.py or math.py. Python would import your file instead of the real one." },
        }),
        sec("The main guard", ["When a file is imported, Python runs all its top-level code."], {
          title: "if __name__ == \"__main__\"",
          code: prog("def main():", '    print("running as a program")', "", 'if __name__ == "__main__":', "    main()"),
          output: "running as a program\n",
          explanation: "When you run this file, __name__ is \"__main__\", so main() runs. If another file imports it, __name__ is the module name instead, and nothing is printed.",
        }, {
          note: {"kind":"note","text":"To keep some code for when the file is run directly, put it under if __name__ == \"__main__\":."},
        }),
        sec("Installing packages with pip", ["pip installs packages that other people wrote, from the Python Package Index (PyPI). Type the command in the terminal, not in Python."], undefined, {
          syntax: { label: "Install, list and remove", code: "pip install requests\npip list\npip uninstall requests" },
          note: { kind: "note", text: "On macOS and Linux, you may need to write pip3 instead of pip, or python3 -m pip." },
        }),
        sec("Virtual environments", ["Different projects may need different versions of a package. A virtual environment gives each project its own folder of packages, so they do not clash. Make one for every project."], undefined, {
          syntax: { label: "Create, switch on, and save the list of packages", code: "python -m venv .venv\n.venv\\Scripts\\activate   (Windows)\nsource .venv/bin/activate   (macOS, Linux)\npip install requests\npip freeze > requirements.txt" },
          bullets: [
            "python -m venv .venv makes the folder .venv for this project.",
            "activate switches the terminal to use it. The prompt shows (.venv).",
            "pip freeze > requirements.txt saves the exact versions.",
            "A teammate can type pip install -r requirements.txt to get the same setup.",
          ],
        }),
      ],
      takeaways: ["import brings in a module. The standard library has many modules, and needs no installation.", "Any .py file is a module. Do not name it like a standard module.", "Use if __name__ == \"__main__\": for the code that should run only when the file is started directly.", "Make a virtual environment for every project, and save requirements.txt."],
      mistakes: ["Installing packages globally, and breaking other projects.", "Naming a file random.py or math.py.", "Forgetting to activate the virtual environment before pip install.", "Forgetting requirements.txt, so nobody else can run the project."],
      check: [
        q("What does python -m venv .venv create?", ["A new Python version", "An isolated environment for packages", "A package", "A test"], 1, "Packages are installed into it and not into the system Python."),
        q("What is if __name__ == \"__main__\": for?", ["Running code only when the file is run directly", "Importing a module", "Defining a class", "Catching errors"], 0, "It stops that code from running when the file is imported."),
        q("Which file records the packages a project needs?", ["setup.txt", "requirements.txt", "modules.json", "main.py"], 1, "pip install -r requirements.txt installs everything that is listed."),
        q("After from math import sqrt, how do you call it?", ["math.sqrt(9)", "sqrt(9)", "import sqrt(9)", "m.sqrt(9)"], 1, "The name is imported on its own, so it needs no prefix."),
      ],
    }),
    lesson("testing-debugging", "Testing and debugging", 14, {
      summary: "Tests prove that your code works and keep it working. In this lesson you learn to write tests with assert, which cases to test, how to run tests with pytest, and a simple method to find a bug.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Test", "A small piece of code that checks that another piece of code gives the right answer."],
          ["assert", "A statement that checks that a condition is True. It raises an AssertionError if not."],
          ["Edge case", "An unusual input, such as an empty list or the largest value."],
          ["Bug", "A mistake in a program."],
          ["Debugging", "Finding and fixing a bug."],
          ["pytest", "A popular tool that finds and runs your tests."],
        ])),
        sec("Testing with assert", ["An assert checks a result that you know in advance. If the check passes, nothing happens. If it fails, Python stops with an AssertionError."], {
          title: "A passing test",
          code: prog("def total(prices):", "    return sum(prices)", "", "assert total([10, 20]) == 30", "assert total([]) == 0", "assert total([5]) == 5", 'print("tests passed")'),
          output: "tests passed\n",
          explanation: "Three checks pass, so the last line runs. They cover a normal list, an empty list and a list with one item.",
        }, { syntax: { code: 'assert condition, "message shown if it fails"' } }),
        sec("What a failing test looks like", ["When an assert fails, you want to know why."], {
          title: "A failing test",
          code: prog("def total(prices):", "    return sum(prices)", "", "try:", '    assert total([1, 2]) == 4, "total is wrong"', "except AssertionError as e:", '    print("Failed:", e)'),
          output: "Failed: total is wrong\n",
          explanation: "total([1, 2]) is 3, not 4, so the assert fails. The message is stored in e.",
        }, {
          bullets: [
            "Add a message.",
            "Here the code catches the error so that you can see the message.",
          ],
        }),
        sec("What to test", ["A test with only a typical input is not enough. Most bugs hide at the edges."], undefined, {
          table: { headers: ["Kind of input", "Example for a function that adds prices"], rows: [
            ["Normal", "[10, 20]"],
            ["Empty", "[]"],
            ["One item", "[5]"],
            ["Negative or zero", "[0, -5]"],
            ["Wrong type", "\"abc\" (does it give a clear error?)"],
          ] },
          note: { kind: "tip", text: "When you find a bug, first write a test that fails because of it. Then fix the code until the test passes. The bug can then never come back without a failing test." },
        }),
        sec("Test functions and pytest", ["Put each test in a function whose name starts with test_. The tool pytest finds all such functions in files that start with test_ and runs them, and it reports which ones failed."], {
          title: "A test function",
          code: prog("def total(prices):", "    return sum(prices)", "", "def test_total():", "    assert total([10, 20]) == 30", "    assert total([]) == 0", "", "test_total()", 'print("ok")'),
          output: "ok\n",
          explanation: "Here we call test_total ourselves. With pytest you would not need the last two lines. pytest finds test_total by its name and runs it.",
        }, { syntax: { label: "In the terminal", code: "pip install pytest\npytest" } }),
        sec("How to find a bug", ["Follow the same steps each time. It is faster than guessing."], undefined, {
          bullets: [
            "Reproduce the failure with the smallest input that still fails.",
            "Read the traceback from the bottom. Find the line of your own code.",
            "Print or inspect the real values at that point, and compare them with what you expected.",
            "Change one thing at a time, and run the test again after each change.",
            "Keep the test that found the bug.",
          ],
        }),
        sec("The debugger", ["breakpoint() stops the program at that line and opens the debugger, where you can look at the variables and step through the code. Type a command at the (Pdb) prompt."], undefined, {
          table: { headers: ["Command", "What it does"], rows: [
            ["n", "Run the next line"],
            ["s", "Step into a function call"],
            ["c", "Continue until the next breakpoint"],
            ["p name", "Print the value of name"],
            ["q", "Quit the debugger"],
          ] },
          note: { kind: "tip", text: "Editors such as VS Code and PyCharm have a visual debugger. You click next to a line number to set a breakpoint, and use the Debug button." },
        }),
      ],
      takeaways: ["A test calls your code and asserts the answer you expect.", "Test normal, empty, one-item and wrong inputs, because bugs hide at the edges.", "pytest runs every function named test_ and reports the failures.", "To debug: reproduce small, read the traceback from the bottom, check real values, and change one thing at a time."],
      mistakes: ["Testing only the normal case.", "Changing several things at once while debugging.", "Deleting a failing test instead of fixing the code.", "Not reading the traceback, and guessing instead."],
      check: [
        q("How does pytest find a test?", ["A function named test_something", "A file named main.py", "A function with @test only", "It cannot"], 0, "It finds functions whose names start with test_."),
        q("What does breakpoint() do?", ["Ends the program", "Starts the debugger at that line", "Prints a line", "Raises an error"], 1, "You can then look at the variables and step through the code."),
        q("Which inputs matter most, besides normal ones?", ["Only huge ones", "Empty, one-item and invalid ones", "None", "Only text"], 1, "Edge cases are where most bugs hide."),
        q("What does a failing assert raise?", ["ValueError", "AssertionError", "TypeError", "KeyError"], 1, "A failed assert raises an AssertionError."),
      ],
    }),
  ],
};
