import { lesson, q, sec, type TrackModule } from "../types";
import { prog, terms } from "../lesson-kit";

// Reference-page layout (see m1-basics.ts). Every example's output is filled in from the real runner (scripts/fill-outputs.mts).
export const textTools: TrackModule = {
  key: "python-text",
  title: "Strings and text in depth",
  summary: "Clean, search, slice and format text, find patterns with regular expressions, and count words.",
  lessons: [
    lesson("string-methods", "String methods you will use daily", 14, {
      summary: "String methods clean, split, search and test text. Every method returns a new string, because a string cannot be changed. In this lesson you learn the methods that you will use almost every day.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Method", "A function that belongs to a value. You call it with a dot, such as text.strip()."],
          ["Immutable", "Cannot be changed. A string method gives back a new string."],
          ["Substring", "A part of a string."],
          ["Separator", "The text between the pieces when you split or join."],
          ["Index", "The position of a character. The first one is at index 0."],
        ])),
        sec("Cleaning and changing case", ["strip removes spaces, tabs and new lines from both ends. The methods upper, lower, title and capitalize change the case of the letters."], {
          title: "strip and case",
          code: prog('raw = "   asha rao  "', "print(raw.strip())", "print(raw.strip().upper())", "print(raw.strip().title())", 'print("hello WORLD".capitalize())'),
          output: "asha rao\nASHA RAO\nAsha Rao\nHello world\n",
          explanation: "strip removes the spaces at both ends. title makes the first letter of every word a capital. capitalize changes only the first letter of the whole text, and makes the rest small.",
        }, {
          table: { headers: ["Method", "What it does"], rows: [
            ["strip()", "Removes spaces at both ends. lstrip and rstrip do one end."],
            ["upper(), lower()", "All capitals, all small letters."],
            ["title()", "Each word starts with a capital."],
            ["capitalize()", "Only the first letter is a capital."],
          ] },
          note: { kind: "tip", text: "Use lower() before you compare text typed by users, because \"Yes\" and \"yes\" are different strings." },
        }),
        sec("Splitting and joining", ["split cuts a string into a list of pieces. Without an argument it cuts at any run of spaces. With an argument it cuts at that separator. join does the opposite: write the separator first, then give it a list."], {
          title: "split and join",
          code: prog('line = "Asha,Ravi,Meena"', 'names = line.split(",")', "print(names)", 'print(" - ".join(names))', 'print("one  two   three".split())'),
          output: "['Asha', 'Ravi', 'Meena']\nAsha - Ravi - Meena\n['one', 'two', 'three']\n",
          explanation: "split with a comma gives a list of three names. join builds one string from the list, with a dash between the names. split() with no argument handles the extra spaces.",
        }, { syntax: { code: 'pieces = text.split(separator)\ntext = separator.join(pieces)' } }),
        sec("Searching", ["find gives the position of the first match, or -1 if there is none. count tells how many times a part appears. The word in checks whether a part is present."], {
          title: "find, count and in",
          code: prog('text = "banana bread"', 'print(text.find("an"))', 'print(text.find("z"))', 'print(text.count("an"))', 'print("bread" in text)'),
          output: "1\n-1\n2\nTrue\n",
          explanation: "The first an starts at index 1. z is not there, so find gives -1. an appears twice. in gives True because the word bread is present.",
        }, { note: { kind: "warning", text: "Do not write if text.find(\"a\"): to test for a match. A match at position 0 gives 0, which counts as False. Use \"a\" in text instead." } }),
        sec("Replacing and checking the ends", ["replace swaps every match for new text. startswith and endswith test the beginning and the end of a string, for example to check a file name."], {
          title: "replace, startswith and endswith",
          code: prog('name = "report_2026.csv"', 'print(name.replace("_", " "))', 'print(name.startswith("report"))', 'print(name.endswith(".csv"))', 'print(name.endswith((".csv", ".txt")))'),
          output: "report 2026.csv\nTrue\nTrue\nTrue\n",
          explanation: "replace changes the underscore to a space. startswith and endswith give True or False. endswith accepts a tuple of endings, and gives True if any of them fits.",
        }, {
          note: {"kind":"tip","text":"Try \"report.csv\".endswith(\".csv\") and then change the filename to \"report.csv.bak\"."},
        }),
        sec("Checking what a string holds", ["These methods give True or False. They are useful for checking input before you convert it."], {
          title: "isdigit, isalpha and friends",
          code: prog('print("2026".isdigit(), "Asha".isalpha(), "abc123".isalnum(), "   ".isspace())', 'print("12.5".isdigit(), "".isalpha())'),
          output: "True True True True\nFalse False\n",
          explanation: "\"2026\" has only digits, and \"Asha\" has only letters. \"12.5\" is not all digits, because of the dot. An empty string is not alpha. All of these methods give False for an empty string.",
        }, {
          table: { headers: ["Method", "True when the string"], rows: [
            ["isdigit()", "has only digits"],
            ["isalpha()", "has only letters"],
            ["isalnum()", "has only letters and digits"],
            ["isspace()", "has only spaces, tabs or new lines"],
            ["islower(), isupper()", "has letters, all small or all capital"],
          ] },
        }),
        sec("A method does not change the original", ["A string cannot be changed."], {
          title: "A new string",
          code: prog('word = "python"', "word.upper()", "print(word)", "word = word.upper()", "print(word)", 'print("P" + "python"[1:])'),
          output: "python\nPYTHON\nPython\n",
          explanation: "word.upper() on its own makes a new string and throws it away, so word is still python. Writing word = word.upper() keeps the result. The last line builds a new string from a capital P and the slice after the first letter.",
        }, {
          bullets: [
            "You cannot write word[0] = \"P\".",
            "Every method gives a new string, and the old one stays as it was.",
            "Keep the new one in a variable.",
          ],
        }),
      ],
      takeaways: ["Every string method returns a new string. The original never changes.", "strip, split and join clean text and change it between text and a list.", "find gives -1 when there is no match. For a simple check, use in.", "isdigit, isalpha and isalnum test what a string holds."],
      mistakes: ["Writing name.strip() on its own line and expecting name to change. Write name = name.strip().", "Using if text.find(\"a\"): to test for a match. A match at position 0 counts as False.", "Trying to change one letter with word[0] = \"P\". Build a new string instead.", "Comparing text without changing the case first."],
      check: [
        q("What does print(\"  hi  \".strip().upper()) show?", ["  HI  ", "hi", "HI  ", "HI"], 3, "strip removes the spaces on both sides. Then upper changes the letters to capitals."),
        q("What does \"hello\".find(\"z\") return?", ["-1", "0", "None", "It raises a ValueError"], 0, "find gives -1 when the text is missing. It does not raise an error."),
        q("s = \"cat\". After s.upper() on its own line, what is s?", ["CAT", "cat", "None", "An error"], 1, "Strings cannot be changed. s.upper() made a new string that was thrown away."),
        q("Which test is better for finding a word in a sentence?", ["if text.find(word):", "if word in text:", "if text.index(word):", "if text.count:"], 1, "in gives a clear True or False, without the problem of position 0."),
      ],
    }),
    lesson("slicing-formatting", "Slicing and formatting", 14, {
      summary: "A slice takes part of a string or a list. An f-string puts values into text and controls their width, alignment and decimals. In this lesson you learn both, step by step.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Slice", "A part of a sequence, written text[start:stop:step]."],
          ["f-string", "A string with an f before the quotes. Values inside { } are filled in."],
          ["Format spec", "The code after a colon inside { }, such as :.2f."],
          ["Width", "The least number of places that the value takes."],
          ["Precision", "The number of digits after the decimal point."],
          ["Alignment", "Whether the value sits to the left, the middle or the right of its width."],
        ])),
        sec("Slice syntax", ["text[start:stop:step] takes the characters from start up to, but not including, stop. If you leave a part out, Python uses a default: the beginning, the end, and a step of 1."], {
          title: "Cutting a word",
          code: prog('word = "programming"', "print(word[0:3])", "print(word[3:])", "print(word[:4])", "print(word[::2])"),
          output: "pro\ngramming\nprog\npormig\n",
          explanation: "word[0:3] gives the characters at indexes 0, 1 and 2. word[3:] goes to the end. word[:4] starts at the beginning. word[::2] takes every second character.",
        }, {
          table: { headers: ["Slice", "Meaning"], rows: [
            ["text[a:b]", "From a up to, but not including, b"],
            ["text[a:]", "From a to the end"],
            ["text[:b]", "From the start up to b"],
            ["text[::k]", "Every k-th character"],
            ["text[:]", "A copy of the whole text"],
          ] },
        }),
        sec("Negative indexes and steps", ["A negative index counts from the end: -1 is the last character. A negative step walks backward, so [::-1] reverses the text."], {
          title: "From the end",
          code: prog('word = "programming"', "print(word[-1])", "print(word[-3:])", "print(word[::-1])", "print(word[2:100])"),
          output: "g\ning\ngnimmargorp\nogramming\n",
          explanation: "word[-1] is the last character, and word[-3:] is the last three. word[::-1] is the whole word backward. A slice never gives an error for a number that is too big, so word[2:100] simply goes to the end.",
        }, { note: { kind: "warning", text: "A single index that is too big, such as word[100], raises an IndexError. Only slices are forgiving." } }),
        sec("f-strings", ["Put an f before the quotes."], {
          title: "Values in a sentence",
          code: prog('name = "Asha"', "marks = 87.456", 'print(f"{name} scored {marks}")', 'print(f"Double: {marks * 2}")', 'print(f"{name!r} has {len(name)} letters")'),
          output: "Asha scored 87.456\nDouble: 174.912\n'Asha' has 4 letters\n",
          explanation: "You can use a name, or a whole calculation, inside the braces. !r shows the value as you would write it in code, so the text has quotes around it.",
        }, {
          note: {"kind":"note","text":"Anything inside braces { } is worked out, and its value is put into the text."},
        }),
        sec("Width and alignment", ["After a colon, write the alignment and the width. Use < for left, > for right and ^ for the middle. Text goes left by default, and numbers go right."], {
          title: "Aligning text",
          code: prog('name = "Asha"', 'print(f"[{name:10}]")', 'print(f"[{name:>10}]")', 'print(f"[{name:^10}]")', 'print(f"[{name:*<10}]")'),
          output: "[Asha      ]\n[      Asha]\n[   Asha   ]\n[Asha******]\n",
          explanation: "The brackets show where the field starts and ends. All four fields are 10 places wide. The last one has a star as the fill character instead of a space.",
        }, { note: { kind: "note", text: "A width only adds space. It never cuts a value that is longer." } }),
        sec("Numbers: decimals, commas and percent", ["After the width you can add a precision, such as .2f for two decimals. Other codes add commas, a percent sign, zero padding or a sign."], {
          title: "Number formats",
          code: prog("n = 1234567.891", 'print(f"{n:,.2f}")', 'print(f"{0.256:.1%}")', 'print(f"{7:03d}")', 'print(f"{5:+d} {-5:+d}")', 'print(f"{255:b} {255:x}")'),
          output: "1,234,567.89\n25.6%\n007\n+5 -5\n11111111 ff\n",
          explanation: ":,.2f adds commas and keeps two decimals. :.1% multiplies by 100 and adds a percent sign. :03d fills with zeros to three places. :+d always shows the sign. b and x show the number in binary and in hexadecimal.",
        }, {
          table: { headers: ["Code", "Meaning", "Example"], rows: [
            [":.2f", "Two decimals", "3.14"],
            [":,", "Commas between thousands", "1,234,567"],
            [":%", "Percent", "25.6%"],
            [":05d", "Zeros to fill 5 places", "00042"],
            [":b, :o, :x", "Binary, octal, hexadecimal", "101, 5, 5"],
          ] },
          note: { kind: "warning", text: "The code d works only for whole numbers. f\"{3.0:d}\" raises a ValueError. Use :.0f, or convert with int() first." },
        }),
        sec("A neat table", ["Put width, alignment and precision together to print a table with clean columns."], {
          title: "A price list",
          code: prog('items = [("Pen", 5.5, 10), ("Notebook", 42.25, 3)]', 'print(f"{\'Item\':<10}{\'Price\':>8}{\'Qty\':>5}")', "for item, price, qty in items:", '    print(f"{item:<10}{price:>8.2f}{qty:>5}")'),
          output: "Item         Price  Qty\nPen           5.50   10\nNotebook     42.25    3\n",
          explanation: "The item name is left-aligned in 10 places. The price and the quantity are right-aligned, and the price shows two decimals. So every column lines up.",
        }, {
          note: {"kind":"tip","text":"Compare formatting 7 and 123 with the same field width. The shorter number gets more padding."},
        }),
      ],
      takeaways: ["In text[start:stop:step], start is included and stop is not. [::-1] reverses.", "A negative index counts from the end. A slice forgives a number that is too big.", "In an f-string, {value:>10.2f} means right-aligned, 10 places wide, two decimals.", "Use , for thousands, % for percent, 0 for zero padding and b, o, x for other bases."],
      mistakes: ["Thinking the stop index is included. In \"python\"[1:4] the character at index 4 is not taken.", "Expecting a small width to cut a long value. A width only adds space.", "Using :d with a float such as 3.0.", "Forgetting the f before the quotes, so the braces are printed as they are."],
      check: [
        q("What does print(\"python\"[1:4]) show?", ["yth", "pyth", "ytho", "yt"], 0, "The characters at indexes 1, 2 and 3 are taken. Index 4 is the stop."),
        q("With text = \"abcdef\", what does text[::-2] show?", ["ace", "fdb", "fed", "edc"], 1, "A negative step starts at the end: f, then d, then b."),
        q("What does f\"{0.256:.1%}\" show?", ["0.3%", "0.256%", "25.6%", "25.6"], 2, "The % code multiplies by 100, then .1 keeps one decimal."),
        q("Why does f\"{3.0:d}\" give an error?", ["The d code needs a width", "Floats cannot be used in f-strings", "The d code works only for whole numbers", "The colon is in the wrong place"], 2, "d means a whole number. Use :.0f for a float."),
      ],
    }),
    lesson("regex-basics", "Regular expressions with re", 16, {
      summary: "A regular expression, or regex, is a short pattern that describes text. In this lesson you learn how to write patterns, and how to find, extract and replace text with the re module.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Regular expression (regex)", "A pattern that describes a kind of text, such as five digits in a row."],
          ["Match", "A part of the text that fits the pattern."],
          ["Group", "A part of the pattern in round brackets, which saves the text it matched."],
          ["Raw string", "A string with an r before the quotes. Python keeps every backslash as you typed it."],
          ["Quantifier", "A sign that says how many times to repeat: +, *, ? or {n}."],
          ["Character class", "A set of characters in square brackets, such as [a-c]."],
        ])),
        sec("Patterns are raw strings", ["Regex patterns use backslashes a lot, for example \\d for a digit. In a normal string, Python reads some backslash sequences itself. So always write a pattern as a raw string, with an r before the quotes."], undefined, {
          syntax: { code: 'import re\npattern = r"\\d{4}-\\d{2}-\\d{2}"' },
          note: { kind: "tip", text: "Use a regex only when a plain method such as in, split or replace is not enough. Plain methods are easier to read." },
        }),
        sec("The building blocks", ["A pattern is made of normal characters, which match themselves, and special signs."], undefined, {
          table: { headers: ["Sign", "Matches", "Example"], rows: [
            ["\\d", "One digit", "\\d matches 7"],
            ["\\w", "A letter, a digit or _", "\\w matches a"],
            ["\\s", "A space, tab or new line", "\\s matches a space"],
            [".", "Any one character, except a new line", "a.c matches abc"],
            ["[abc]", "One of the characters a, b or c", "[a-c] matches b"],
            ["^ and $", "The start and the end of the text", "^Hi matches Hi there"],
          ] },
        }),
        sec("Quantifiers", ["A quantifier says how many times the sign before it repeats. Without one, the sign matches exactly one character."], undefined, {
          table: { headers: ["Quantifier", "Meaning", "Example"], rows: [
            ["+", "One or more", "\\d+ matches 2026"],
            ["*", "Zero or more", "ab* matches a, ab, abb"],
            ["?", "Zero or one", "colou?r matches color and colour"],
            ["{n}", "Exactly n times", "\\d{5} matches 41101"],
            ["{n,m}", "From n to m times", "\\d{2,4} matches 12 to 1234"],
          ] },
        }),
        sec("Finding one match with re.search", ["re.search looks through the text and returns a match object for the first match, or None if there is none. Always check for None. group(0) is the whole match, and group(1) is the text of the first pair of brackets."], {
          title: "search and groups",
          code: prog("import re", "", 'text = "Order 4521 shipped on 2024-03-15 to Pune."', 'm = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", text)', "if m:", "    print(m.group(0))", "    print(m.group(1), m.group(2), m.group(3))", "    print(m.groups())", "else:", '    print("no match")', "", 'print(re.search(r"\\d{5}", "abc"))'),
          output: "2024-03-15\n2024 03 15\n('2024', '03', '15')\nNone\n",
          explanation: "The pattern has three groups: the year, the month and the day. group(0) is the whole date. groups() gives all three as a tuple. The last search finds nothing, so it gives None.",
        }, { note: { kind: "warning", text: "Calling m.group() when search gave None raises an AttributeError. Test with if m: first." } }),
        sec("findall and sub", ["re.findall returns a list of all the matches. re.sub(pattern, new, text) replaces every match with new text."], {
          title: "Extract and replace",
          code: prog("import re", "", 'text = "Call 98765 43210 or 91234-56789. Room b12, c7."', 'print(re.findall(r"\\d{5}[ -]\\d{5}", text))', 'print(re.findall(r"[a-c]\\d+", text))', 'print(re.sub(r"\\d", "#", "PIN 411001"))', 'print(re.sub(r"\\s+", " ", "too    many   spaces"))'),
          output: "['98765 43210', '91234-56789']\n['b12', 'c7']\nPIN ######\ntoo many spaces\n",
          explanation: "[ -] allows a space or a hyphen between the two parts of a phone number. [a-c]\\d+ finds a letter a, b or c followed by digits. The last line turns every run of spaces into one space.",
        }, {
          note: {"kind":"tip","text":"Use re.findall to inspect the matches before replacing them with re.sub."},
        }),
        sec("Greedy and lazy", ["A quantifier is greedy: it takes as much text as it can. Add a ? after it to make it lazy, so it takes as little as possible."], {
          title: "Two kinds of match",
          code: prog("import re", "", 'html = "<b>Hi</b> and <b>Bye</b>"', 'print(re.findall(r"<b>.*</b>", html))', 'print(re.findall(r"<b>.*?</b>", html))', 'print(re.findall(r"(\\w+)=(\\w+)", "a=1;b=2"))'),
          output: "['<b>Hi</b> and <b>Bye</b>']\n['<b>Hi</b>', '<b>Bye</b>']\n[('a', '1'), ('b', '2')]\n",
          explanation: "The greedy pattern .* runs to the last </b> and gives one long match. The lazy .*? stops at the first </b>, so there are two matches. The last pattern has two groups, so findall gives a pair for each match.",
        }, { note: { kind: "note", text: "Do not use regex to read HTML or to check a full email address. Use a real parser, or a tested library." } }),
      ],
      takeaways: ["Write every pattern as a raw string: r\"...\".", "re.search gives a match object or None, so check it before calling group.", "findall gives all matches, and sub replaces them. With groups, findall gives the groups.", "Use plain string methods for simple jobs."],
      mistakes: ["Calling group on None, which raises an AttributeError.", "Forgetting the r before the pattern string.", "Forgetting that .* is greedy, and matching far more than you wanted.", "Trying to read HTML with regex."],
      check: [
        q("What does re.search(r\"\\d+\", \"ab12cd345\").group() give?", ["12", "345", "12345", "None"], 0, "search gives only the first match, and \\d+ takes the first run of digits."),
        q("What does re.sub(r\"\\d\", \"#\", \"a1b22\") give?", ["a#b#", "a#b##", "a1b22", "#####"], 1, "\\d matches one digit at a time. All three digits are replaced."),
        q("Why do we write patterns as raw strings?", ["It makes the match faster", "re refuses other strings", "Python keeps every backslash as typed", "It ignores capital letters"], 2, "In a normal string, Python reads backslash sequences first. A raw string avoids that."),
        q("What does re.findall(r\"(\\w+)=(\\w+)\", \"a=1;b=2\") give?", ["['a=1', 'b=2']", "['a', '1', 'b', '2']", "[('a=1', 'b=2')]", "[('a', '1'), ('b', '2')]"], 3, "When the pattern has groups, findall gives the groups, as a pair for each match."),
      ],
    }),
    lesson("text-processing", "Cleaning and counting text", 14, {
      summary: "To count the words of a text, you first clean it: change the case and remove the punctuation. In this lesson you clean text, count words with a dictionary and Counter, sort the counts, and meet Unicode and bytes.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Punctuation", "Marks such as the comma, the dot and the question mark."],
          ["Token", "One piece of text that you work with, usually a word."],
          ["Counter", "A kind of dictionary from the collections module that counts things."],
          ["Unicode", "A list that gives a number to every letter of every language."],
          ["Bytes", "Raw numbers from 0 to 255, as they are stored in a file or sent over a network."],
          ["Encode, decode", "Change text to bytes, and bytes back to text."],
        ])),
        sec("Clean the text first", ["The computer sees Hello and hello as two words. So change all letters to small letters with lower(). Then remove the punctuation. string.punctuation lists the punctuation marks, and translate deletes them."], {
          title: "Lower case, then remove punctuation",
          code: prog("import string", "", 'text = "Hello, HELLO! Is it hello-world?"', "lowered = text.lower()", 'table = str.maketrans("", "", string.punctuation)', "no_punct = lowered.translate(table)", "print(no_punct)", "print(no_punct.split())", 'print(lowered.replace("-", " ").translate(table).split())'),
          output: "hello hello is it helloworld\n['hello', 'hello', 'is', 'it', 'helloworld']\n['hello', 'hello', 'is', 'it', 'hello', 'world']\n",
          explanation: "maketrans with a third argument lists the characters to delete. Removing the hyphen joined hello and world into one word. Replacing the hyphen with a space first keeps them apart.",
        }, { note: { kind: "tip", text: "Decide first what should count as a word. The right choice depends on your problem." } }),
        sec("Counting with a dictionary", ["Use a dictionary with one count for each word. counts.get(word, 0) + 1 adds one, and starts at 0 for a new word."], {
          title: "Word counts",
          code: prog('text = "the cat and the dog and the bird"', "counts = {}", "for w in text.split():", "    counts[w] = counts.get(w, 0) + 1", "print(counts)"),
          output: "{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}\n",
          explanation: "The first time a word is seen, get gives 0, so its count becomes 1. Each later time, the count grows by one. the appears three times.",
        }, {
          note: {"kind":"tip","text":"Start with an empty dictionary. Use counts.get(key, 0) + 1 so the first occurrence gets a count of 1."},
        }),
        sec("Counting with Counter", ["collections.Counter does the same work in one call."], {
          title: "Counter",
          code: prog("from collections import Counter", "", 'c = Counter("the cat and the dog and the bird".split())', 'print(c["the"], c["fish"])', "print(c.most_common(2))"),
          output: "3 0\n[('the', 3), ('and', 2)]\n",
          explanation: "c[\"the\"] is 3. c[\"fish\"] is 0 because the word never appeared. most_common(2) gives the two most frequent words with their counts.",
        }, {
          bullets: [
            "It is a kind of dictionary.",
            "A missing key gives 0, and it does not raise an error.",
          ],
        }),
        sec("Sorting the counts", ["sorted(c.items()) sorts by the word, not by the count."], {
          title: "Sort by count, then by word",
          code: prog("from collections import Counter", "", 'c = Counter("the cat and the dog and the bird".split())', "ordered = sorted(c.items(), key=lambda p: (-p[1], p[0]))", "for word, n in ordered:", "    print(word, n)"),
          output: "the 3\nand 2\nbird 1\ncat 1\ndog 1\n",
          explanation: "Each item is a pair (word, count). The key is a pair too. The minus sign puts large counts first. When two counts are equal, the words are sorted from A to Z.",
        }, {
          bullets: [
            "To sort by the count, give a key function.",
            "Use (-count, word) to get the biggest counts first, and A to Z for equal counts.",
          ],
        }),
        sec("Unicode, bytes and encoding", ["A Python str is a sequence of Unicode characters. Bytes are different: they are numbers stored in files. encode() turns a str into bytes, and decode() turns bytes back. Use UTF-8, the common choice."], {
          title: "Characters and bytes",
          code: prog('word = "caf\\u00e9"', 'data = word.encode("utf-8")', "print(len(word), len(data))", "print(data)", 'print(data.decode("utf-8") == word)'),
          output: "4 5\nb'caf\\xc3\\xa9'\nTrue\n",
          explanation: "The word has 4 characters. The letter é takes two bytes in UTF-8, so the data has 5 bytes. decode brings back the same text.",
        }, { note: { kind: "note", text: "An English letter takes one byte in UTF-8. An accented letter takes two. A Hindi letter takes three." } }),
        sec("Encoding errors", ["ASCII has only 128 codes, and no accented letters or Indian scripts."], {
          title: "An encoding error",
          code: prog('word = "caf\\u00e9"', "try:", '    word.encode("ascii")', "except UnicodeEncodeError:", '    print("ascii cannot store this letter")', 'print("caf\\u00e9" == "cafe\\u0301")'),
          output: "ascii cannot store this letter\nFalse\n",
          explanation: "The letter é has no ASCII code, so the encode fails. The last line shows that a letter can also be made from a plain e and a separate accent mark. The two texts look the same but are not equal.",
        }, {
          bullets: [
            "Encoding such text as ASCII raises a UnicodeEncodeError.",
            "Always open and save text files with UTF-8.",
          ],
        }),
      ],
      takeaways: ["Change to small letters and remove the punctuation before you count words.", "Counter counts items for you. sorted with key=(-count, word) gives the biggest counts first.", "str holds characters. bytes hold numbers. Use encode and decode with UTF-8 to change between them.", "Open text files with UTF-8, and expect one letter to take more than one byte."],
      mistakes: ["Counting without lower(), so The and the are two words.", "Deleting a hyphen with translate and joining two words.", "Expecting sorted(counts.items()) to put the biggest count first. It sorts by the word.", "Saving text with ASCII and losing the accented letters."],
      check: [
        q("What does len('hello!'.translate(str.maketrans('', '', '!'))) give?", ["6", "0", "5", "4"], 2, "The third argument lists the characters to delete. The ! is removed, and 5 letters remain."),
        q("What does Counter('banana')['a'] give?", ["1", "6", "0", "3"], 3, "Counter on a string counts each character. The letter a appears three times."),
        q("Why does sorted(Counter('bba').items()) put ('a', 1) first?", ["Pairs are sorted by the first item, the letter", "Counter cannot be sorted", "sorted puts the smallest count last", "items() hides the counts"], 0, "Pairs compare by their first item. Use a key to sort by the count."),
        q("Why does 'é'.encode('ascii') raise an error?", ["encode works only on bytes", "ASCII has no code for the letter é", "é is not a valid Python character", "You must call decode first"], 1, "ASCII has only 128 codes, and no accented letters. UTF-8 works."),
      ],
    }),
  ],
};
