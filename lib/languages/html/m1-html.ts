import { lesson, q, sec, type TrackModule } from "../types";
import { terms } from "../lesson-kit";

// Reference-page layout, the same as C, Java and Python: Key terms first, one topic per section, an example page, then key points, mistakes
// and questions. Every example's markup is checked with checkHtmlExample (lib/languages/tracks.test.ts, the "schema" describe block).
export const htmlBasics: TrackModule = {
  key: "html-basics",
  title: "HTML: the structure of a page",
  summary: "What HTML is and how it differs from CSS and JavaScript, how to set up an editor and a browser, the syntax rules, write a valid page, add text, links and images, and organise content with lists and tables.",
  lessons: [
    lesson("what-is-html", "What is HTML and where is it used?", 8, {
      summary: "HTML is the language that gives a web page its content and structure. In this lesson you learn what HTML is, how a browser uses it, and where HTML is used.",
      sections: [
        sec("What is HTML?", [
          "HTML stands for HyperText Markup Language. Tim Berners-Lee created it in 1991, together with the first web browser and the first web server, while working at CERN.",
          "HTML is a markup language, not a programming language. It has no loops or variables. It marks up content, saying what each part is: a heading, a paragraph, a link, an image.",
        ], undefined, { note: { kind: "tip", text: "Hypertext means text with links to other text. Clicking a link jumps you to another page, which is the idea the whole web is built on." } }),
        sec("Key terms", ["These words come up in every lesson."], undefined, terms([
          ["Markup", "Labels added to text to say what it is, such as a heading or a link."],
          ["Tag", "The marker itself, written in angle brackets, such as <p>."],
          ["Element", "A tag, its content, and its closing tag together, such as <p>Hello</p>."],
          ["Browser", "The program that reads HTML and shows the page, such as Chrome or Firefox."],
          ["Web page", "A single HTML file, with the text, images and links it describes."],
        ])),
        sec("How a browser uses HTML", ["A browser reads the HTML file from the top, builds a picture of the page from its elements, and shows that picture to you."], {
          title: "A minimal page",
          code: `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>My first page</title>\n  </head>\n  <body>\n    <p>I am a web page.</p>\n  </body>\n</html>`,
          explanation: "The browser reads this file, and shows the words I am a web page on the screen, with My first page on the browser tab.",
        }, { bullets: [
          "You save the page in a file ending with .html.",
          "You open it by double-clicking it, or by typing its file path into a browser.",
          "The browser reads the HTML and builds the page. There is no separate compile step.",
        ] }),
        sec("Features of HTML", ["These are the reasons HTML is the one language every web page shares."], undefined, {
          bullets: [
            "Every browser, on every device, understands it.",
            "It describes meaning (this is a heading, this is a link), and CSS and JavaScript add the look and the behaviour on top.",
            "No install and no compiler needed: a browser is all you need to see a page.",
            "It has grown steadily since 1991, and the current version is called HTML5.",
          ],
        }),
        sec("Where is HTML used?", ["HTML sits underneath every page you visit in a browser."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Websites", "Every page of every website starts as HTML."],
            ["Web apps", "Gmail, YouTube and online banking all render as HTML in the end."],
            ["Emails", "Many emails are written as small HTML pages."],
            ["Documentation and help pages", "Most online help and documentation is HTML."],
          ] },
        }),
        sec("Why learn HTML?", ["HTML is the first and smallest step toward building anything for the web."], undefined, {
          bullets: [
            "You see a visible result within minutes, which makes it a friendly starting point.",
            "Every front-end job, and most full-stack jobs, assume you know HTML well.",
            "Once you know HTML, CSS (for looks) and JavaScript (for behaviour) build naturally on top of it.",
          ],
        }),
      ],
      takeaways: ["HTML stands for HyperText Markup Language, created by Tim Berners-Lee in 1991.", "HTML is a markup language: it describes content and structure, not steps to run.", "A browser reads an HTML file directly. There is no compiling.", "HTML is used in every website, most web apps, and many emails."],
      mistakes: ["Thinking HTML is a programming language with loops and variables. It has none.", "Expecting HTML alone to make a page look polished. That is CSS's job.", "Thinking a page needs a server to be viewed. A plain HTML file opens directly in a browser."],
      check: [
        q("What does HTML stand for?", ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"], 0, "HTML stands for HyperText Markup Language."),
        q("Who created HTML?", ["Tim Berners-Lee", "Brendan Eich", "James Gosling", "Guido van Rossum"], 0, "Tim Berners-Lee created HTML in 1991, along with the first browser and server."),
        q("Is HTML a programming language?", ["Yes, with loops and variables", "No, it is a markup language that describes content", "Yes, but only for simple programs", "No, it is a database language"], 1, "HTML marks up content. It has no loops, variables or steps to run."),
        q("What do you need to view a plain HTML file?", ["A web browser", "A compiler", "A database", "An internet connection, always"], 0, "A browser reads and shows an HTML file directly, even with no internet connection."),
      ],
    }),
    lesson("html-vs-css-js", "HTML, CSS and JavaScript: three different jobs", 8, {
      summary: "A web page is usually built from three languages, each with its own job. In this lesson you see what each one does, and how they work together on one small page.",
      sections: [
        sec("Key terms", ["You need these words to understand the comparison."], undefined, terms([
          ["CSS", "Cascading Style Sheets: the language that styles a page, such as its colours, fonts and layout."],
          ["JavaScript", "The language that makes a page react, such as responding to a click."],
          ["Style", "How something looks: its colour, size, spacing and position."],
        ])),
        sec("Three jobs, one page", ["Think of a web page as a house. HTML is the rooms and walls: what exists, and where. CSS is the paint, furniture and decoration: how it looks. JavaScript is the electricity and plumbing: what moves and reacts."], undefined, {
          table: { headers: ["Language", "Job", "Example"], rows: [
            ["HTML", "Structure and content", "<h1>Welcome</h1> says this text is the main heading."],
            ["CSS", "Appearance", "h1 { color: blue; } makes that heading blue."],
            ["JavaScript", "Behaviour", "A script that shows a message when a button is clicked."],
          ] },
        }),
        sec("The same page, job by job", ["Here is a small page with only HTML. CSS and JavaScript, covered in later lessons, build on top of exactly this kind of structure."], {
          title: "Structure only, no styling or behaviour yet",
          code: `<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>Three jobs</title></head>\n<body>\n  <h1>Welcome</h1>\n  <p>HTML gives this page its structure.</p>\n  <button>Click me</button>\n</body>\n</html>`,
          explanation: "This page has a heading, a paragraph and a button, with no colour and no click behaviour yet. CSS would style it, and JavaScript would make the button do something.",
        }, { note: { kind: "tip", text: "A page with only HTML still works. It is just plain: black text, a default font, and buttons that do nothing extra when clicked." } }),
        sec("Why keep them separate?", ["Each language does its own job well, and keeping them separate makes a page easier to understand and to fix."], undefined, {
          bullets: [
            "You can redesign a page's look by changing only its CSS, without touching the content.",
            "You can add new content without breaking the styling or the behaviour.",
            "Different people can work on structure, style and behaviour at the same time.",
          ],
        }),
      ],
      takeaways: ["HTML gives a page its structure and content.", "CSS gives a page its look.", "JavaScript gives a page its behaviour.", "A page with only HTML still works, just without styling or interactivity."],
      mistakes: ["Trying to control colour and layout with HTML alone, instead of CSS.", "Expecting a button to do something without any JavaScript attached to it.", "Mixing all three together in one place, which makes a page hard to change later."],
      check: [
        q("Which language controls a page's colours and layout?", ["HTML", "CSS", "JavaScript", "None of them"], 1, "CSS is responsible for how a page looks."),
        q("Which language makes a page react to a click?", ["HTML", "CSS", "JavaScript", "None of them"], 2, "JavaScript adds behaviour, such as responding to clicks."),
        q("Does a page with only HTML still show in a browser?", ["No, it needs CSS to show at all", "Yes, plainly styled, with no interactivity added", "No, it needs JavaScript to show at all", "Only in some browsers"], 1, "HTML alone is enough for a browser to show a plain, unstyled page."),
        q("Using the house analogy, what does CSS represent?", ["The rooms and walls", "The paint and decoration", "The electricity and plumbing", "The foundation"], 1, "CSS is the appearance: paint, furniture and decoration."),
      ],
    }),
    lesson("setup-html", "Set up an editor and a browser", 10, {
      summary: "You need two things to write and view web pages: an editor and a browser. In this lesson you set them up, and view your first page.",
      sections: [
        sec("What do you need?", ["You likely already have a browser. You mainly need a good text editor."], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            ["Editor", "The program where you type your HTML.", "VS Code"],
            ["Browser", "Shows the page you wrote.", "Chrome, Firefox, Edge"],
          ] },
        }),
        sec("Install VS Code", ["VS Code is free and works the same on Windows, macOS and Linux."], undefined, {
          bullets: [
            "Open code.visualstudio.com and download the installer for your system.",
            "Run the installer and keep the default options.",
            "Open VS Code, then use File, Open Folder to open the folder where you will keep your pages.",
          ],
        }),
        sec("Live Server, a helpful extra", ["The Live Server extension for VS Code reloads your page in the browser automatically every time you save, so you do not have to refresh by hand."], undefined, {
          bullets: [
            "In VS Code, open the Extensions panel and search for Live Server.",
            "Install it, then right-click an HTML file and choose Open with Live Server.",
          ],
          note: { kind: "tip", text: "Live Server is optional. You can always just double-click an HTML file to open it in your browser, with no install beyond VS Code and a browser." },
        }),
        sec("View your first page", ["Save the code below in a file named hello.html, then open that file in your browser."], {
          title: "Your first test page",
          code: `<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>My first page</title></head>\n<body>\n  <h1>My setup works!</h1>\n</body>\n</html>`,
          explanation: "If you see My setup works! in big letters on the page, your setup is complete.",
        }, { bullets: [
          "Double-click hello.html in your file manager to open it in your default browser.",
          "Or, in VS Code with Live Server installed, right-click the file and choose Open with Live Server.",
        ] }),
      ],
      takeaways: ["You need an editor (VS Code) and a browser. Most computers already have a browser.", "Save a page as a .html file, then open it by double-clicking it.", "Live Server reloads the page automatically after you save, which is a convenience, not a requirement."],
      mistakes: ["Saving a file as hello.txt instead of hello.html, so the browser shows the raw text instead of the page.", "Expecting to need a server or an internet connection to view a plain HTML file. You do not.", "Forgetting to save the file before refreshing the browser."],
      check: [
        q("Which ending should an HTML file be saved with?", [".html", ".txt", ".doc", ".page"], 0, "A file must end in .html (or .htm) for a browser to treat it as a web page."),
        q("What does the Live Server extension do?", ["Hosts your site on the internet", "Reloads the page in your browser automatically after you save", "Writes HTML for you", "Checks your spelling"], 1, "It watches your files and refreshes the browser for you."),
        q("Do you need an internet connection to view a plain HTML file you saved yourself?", ["Yes, always", "No, your browser can open it directly from your computer", "Only on Windows", "Only with Live Server"], 1, "A browser can open a local HTML file with no internet connection."),
      ],
    }),
    lesson("html-syntax", "HTML syntax: tags, elements and attributes", 12, {
      summary: "Syntax means the rules of writing code. In this lesson you learn tags, elements, attributes, nesting, void elements, comments, and how a browser tries to recover from a mistake.",
      sections: [
        sec("Key terms", ["Learn these words first. They are used in every lesson from here on."], undefined, terms([
          ["Tag", "A marker in angle brackets, such as <p> (opening) or </p> (closing)."],
          ["Element", "An opening tag, its content, and its closing tag together."],
          ["Attribute", "Extra information inside an opening tag, such as href in <a href=\"...\">"],
          ["Nesting", "Putting one element inside another."],
          ["Void element", "An element with no content and no closing tag, such as <img>."],
        ])),
        sec("Tags and elements", ["Most elements have an opening tag, some content, and a matching closing tag with a slash."], {
          title: "A paragraph element",
          code: `<p>This is a paragraph.</p>`,
          explanation: "<p> opens the element, the text is its content, and </p> closes it. Together, they are one element.",
        }, { syntax: { code: "<tagname>content</tagname>" } }),
        sec("Attributes", ["An attribute adds extra information to an opening tag, written as name=\"value\". Several attributes can go on one tag, separated by spaces."], {
          title: "A link with two attributes",
          code: `<a href="https://example.com" target="_blank">Visit example.com</a>`,
          explanation: "href says where the link goes, and target=\"_blank\" says to open it in a new tab.",
        }, { syntax: { code: "<tagname attribute=\"value\">content</tagname>" } }),
        sec("Nesting", ["An element can sit inside another. The inner element must close before the outer one does, like nested brackets."], {
          title: "Nested elements",
          code: `<p>This has <strong>bold</strong> and <em>italic</em> words.</p>`,
          explanation: "strong and em each open and close fully inside the p element, in the right order.",
        }, { note: { kind: "warning", text: "Closing tags out of order, such as <strong><em>text</strong></em>, confuses the browser. Always close the most recently opened tag first." } }),
        sec("Void elements", ["A few elements never have content or a closing tag, because they stand alone. img and br are the two you will use most."], {
          title: "Two void elements",
          code: `<p>Line one<br>Line two</p>\n<img src="cat.jpg" alt="A sleeping cat">`,
          explanation: "br forces a line break, and img shows a picture. Neither has a closing tag.",
        }, {
          table: { headers: ["Void element", "What it does"], rows: [
            ["<img>", "Shows an image"],
            ["<br>", "Forces a line break"],
            ["<hr>", "Draws a horizontal line"],
            ["<input>", "A form field (covered in a later lesson)"],
          ] },
        }),
        sec("HTML is not case sensitive, but write it lower case", ["Unlike C, Java and Python, HTML tag names are not case sensitive: <P> and <p> mean the same thing. The convention is still to write tags and attributes in lower case."], {
          title: "Three ways to write the same tag",
          code: `<p>lower case, the usual style</p>\n<P>upper case, allowed but unusual</P>`,
          explanation: "Both lines make a paragraph element. Browsers accept either, but lower case is what almost everyone writes.",
        }, { note: { kind: "tip", text: "Lower case keeps your HTML consistent with CSS and JavaScript, which are case sensitive, so one habit works everywhere." } }),
        sec("Comments", ["A comment is a note for people, and the browser ignores it. An HTML comment starts with <!-- and ends with -->."], {
          title: "A comment",
          code: `<!-- this explains the next line -->\n<p>Comments are ignored.</p>`,
          explanation: "The browser skips the comment entirely and shows only the paragraph.",
        }, { syntax: { code: "<!-- a comment, which can span\n     more than one line -->" } }),
        sec("How a browser handles a mistake", ["Unlike a compiler, a browser does not stop and refuse to show a page with a mistake. It guesses what you meant and carries on, which can hide bugs."], undefined, { note: { kind: "warning", text: "Because a browser is forgiving, a page can look fine while its HTML is actually broken underneath. Always check your work, for example with your browser's developer tools (F12), which can flag such problems." } }),
      ],
      takeaways: ["An element is an opening tag, its content, and a matching closing tag.", "An attribute adds information to an opening tag, as name=\"value\".", "Close nested elements in the reverse order you opened them.", "A few elements, such as img and br, are void: they have no closing tag.", "HTML tags are not case sensitive, but lower case is the normal style."],
      mistakes: ["Closing tags in the wrong order, such as <strong><em>...</strong></em>.", "Forgetting the closing tag on an element that needs one, such as </p>.", "Writing <img></img> for a void element, instead of just <img>.", "Trusting that a page looks right, when the browser may have silently fixed a mistake."],
      check: [
        q("What is an element made of?", ["Only an opening tag", "An opening tag, its content, and a matching closing tag", "Only a closing tag", "An attribute"], 1, "An element is the full pairing of opening tag, content and closing tag."),
        q("Which of these is a void element, with no closing tag?", ["<p>", "<img>", "<a>", "<strong>"], 1, "img never has a closing tag, because it has no content."),
        q("How do you add extra information to a tag, such as a link's destination?", ["With an attribute, such as href", "With a comment", "With a void element", "With a nested tag only"], 0, "An attribute, written inside the opening tag, carries this information."),
        q("Is <P>Hello</P> valid HTML?", ["No, tags must be lower case", "Yes, HTML tags are not case sensitive, though lower case is the usual style", "Only inside a comment", "Only for headings"], 1, "HTML does not require lower case, but almost everyone writes it that way."),
      ],
    }),
    lesson("page-structure", "The structure of an HTML page", 10, {
      summary: "HTML describes what content is, not how it looks. Every page has the same skeleton: a doctype, an html element, a head for information about the page and a body for what people see.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Doctype", "The very first line of a page, which tells the browser this is modern HTML."],
          ["<html>", "The element that wraps the whole page."],
          ["<head>", "Holds information about the page, such as its title. Nothing in it is shown directly on the page."],
          ["<body>", "Holds everything a visitor actually sees."],
        ])),
        sec("Elements, tags and attributes", ["An HTML element gives a piece of content a role on the page."], {
          title: "A minimal page",
          code: `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>My first page</title>\n  </head>\n  <body>\n    <h1>Hello, web</h1>\n    <p>This is my <strong>first</strong> page.</p>\n  </body>\n</html>`,
          explanation: "The head holds the title shown on the browser tab; the body holds the visible heading and paragraph.",
        }, {
          table: {"headers":["Part","Role"],"rows":[["<p>","Opens a paragraph"],["class=\"intro\"","Assigns the class intro"],["Welcome","Text visible on the page"],["</p>","Closes the paragraph"]]},
          note: {"kind":"tip","text":"Wrap Welcome in <strong> and close it before </p>."},
          syntax: {"label":"Syntax","code":"<p class=\"intro\">Welcome</p>"},
          bullets: [
            "Start a paragraph with <p> and finish it with </p>.",
            "Add attributes inside the opening tag. The class attribute groups elements for styling.",
            "Close nested elements from the inside out. Void elements such as <img> have no closing tag.",
          ],
        }),
        sec("What goes in the head", ["The title appears on the tab and in search results. meta charset=\"utf-8\" makes text such as ₹ and Telugu or Hindi letters display correctly."], {
          title: "Head for a phone-friendly page",
          code: `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Price: ₹499</title>\n</head>\n<body><p>The rupee sign shows correctly.</p></body>\n</html>`,
          explanation: "With utf-8 declared, the ₹ sign renders properly, and the viewport tag stops phones from zooming the page out.",
        }, {
          syntax: {"label":"Syntax","code":"<head>\n  <meta charset=\"utf-8\">\n  <title>City guide</title>\n</head>"},
          note: {"kind":"note","text":"The viewport meta tag makes a page behave properly on phones."},
        }),
      ],
      takeaways: ["HTML describes meaning and structure; CSS handles looks.", "Every page needs a doctype, html, head and body.", "Elements must nest and close in order."],
      mistakes: ["Forgetting the doctype, which puts the browser in quirks mode.", "Closing tags in the wrong order.", "Leaving out meta charset so special characters turn into symbols."],
      check: [
        q("Where does the text of the browser tab come from?", ["The h1 element", "The title element in head", "The first p element", "The lang attribute"], 1, "The title element inside head sets the tab text."),
        q("Which of these is an empty element?", ["p", "div", "img", "h1"], 2, "img has no content or closing tag."),
        q("What does the doctype declaration do?", ["Loads CSS", "Tells the browser to use standard mode", "Sets the language", "Adds a title"], 1, "It switches off the old quirks mode."),
      ],
    }),
    lesson("text-links-images", "Text, links and images", 12, {
      summary: "Headings, paragraphs, links and images make up most of the web. Choosing the right element gives the page structure that browsers, search engines and screen readers understand.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Heading", "A title for a page or a section, h1 to h6."],
          ["href", "The attribute on <a> that names where a link goes."],
          ["alt", "The attribute on <img> that describes the image in words."],
        ])),
        sec("Headings and text", ["h1 to h6 give a page its outline: one h1 for the page topic, then h2 for sections and h3 for parts of a section."], {
          title: "An outline",
          code: `<h1>Campus placement guide</h1>\n<h2>Before the test</h2>\n<p>Practise <strong>aptitude</strong> daily.</p>\n<h2>Interview day</h2>\n<p>Be <em>on time</em> and carry your documents.</p>`,
          explanation: "One h1 names the page, and each h2 starts a section; strong and em carry meaning, not just looks.",
        }, {
          syntax: {"label":"Syntax","code":"<h1>City guide</h1>\n<p>Start at the station.</p>"},
          note: {"kind":"note","text":"Do not pick a heading for its size; use CSS for size. p holds a paragraph, strong marks strong importance and em marks emphasis."},
        }),
        sec("Links and images", ["a with an href attribute creates a link; the text between the tags is what people click."], {
          title: "A link and an image",
          code: `<p>Read the <a href="https://developer.mozilla.org/">MDN web docs</a>.</p>\n<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60'%3E%3Crect width='120' height='60' fill='%232b6cb0'/%3E%3C/svg%3E" alt="A blue banner" width="120" height="60">`,
          explanation: "The link text says where it goes. The image has alt text and a fixed size so the page does not jump while loading.",
        }, {
          syntax: {"label":"Syntax","code":"<a href=\"/map\">View map</a>\n<img src=\"lake.jpg\" alt=\"Lake beside the station\">"},
          note: {"kind":"note","text":"An absolute URL starts with https://, while a relative path such as about.html points to a file on the same site. img needs src for the file and alt for a text description used by screen readers and shown if the image fails to load."},
        }),
      ],
      takeaways: ["Use one h1 and nested headings in order.", "Link text should say where the link goes.", "Every img needs a meaningful alt."],
      mistakes: ["Writing 'click here' as link text.", "Skipping heading levels to get a smaller font.", "Leaving alt empty on an image that carries information."],
      check: [
        q("Which attribute gives the destination of a link?", ["src", "href", "alt", "link"], 1, "href holds the link target."),
        q("Why does an image need alt text?", ["To make it load faster", "To describe it for screen readers and failed loads", "To resize it", "To make it clickable"], 1, "alt is the text alternative for the image."),
        q("How many h1 elements should a normal page have?", ["None", "One", "One per paragraph", "As many as possible"], 1, "One h1 names the main topic of the page."),
      ],
    }),
    lesson("lists-tables", "Lists and tables", 10, {
      summary: "Use lists for items that belong together and tables for data that has rows and columns. Both give structure that a screen reader can announce.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["<ul>, <ol>, <li>", "An unordered list, an ordered list, and one item inside either."],
          ["<table>, <tr>, <td>, <th>", "A table, one row, one data cell, and one header cell."],
        ])),
        sec("Ordered and unordered lists", ["ul is a bulleted list where order does not matter, and ol is a numbered list where it does."], {
          title: "Two lists",
          code: `<h3>Skills</h3>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>\n<h3>Steps to apply</h3>\n<ol>\n  <li>Create a profile</li>\n  <li>Take the assessment</li>\n  <li>Apply</li>\n</ol>`,
          explanation: "The skills list is bulleted; the steps list is numbered because order matters.",
        }, {
          syntax: {"label":"Syntax","code":"<ol>\n  <li>Open the map</li>\n  <li>Choose a route</li>\n</ol>"},
          bullets: [
            "Each item is an li.",
            "Lists can nest by putting a new ul or ol inside an li.",
          ],
        }),
        sec("Tables for data", ["A table holds rows (tr) of cells: th for header cells and td for data cells. thead and tbody separate the heading row from the data."], {
          title: "A results table",
          code: `<table border="1" cellpadding="6">\n  <thead>\n    <tr><th>Student</th><th>Score</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Asha</td><td>82</td></tr>\n    <tr><td>Ravi</td><td>74</td></tr>\n  </tbody>\n</table>`,
          explanation: "The th cells head the columns, and each tr in tbody is one student's row.",
        }, {
          syntax: {"label":"Syntax","code":"<table>\n  <tr><th scope=\"col\">City</th></tr>\n  <tr><td>Pune</td></tr>\n</table>"},
          note: {"kind":"note","text":"Do not use tables to lay out a page; that job belongs to CSS."},
        }),
      ],
      takeaways: ["ul for unordered, ol for ordered items.", "th marks headers and td marks data cells.", "Tables are for data, never for layout."],
      mistakes: ["Using br tags to fake a list.", "Putting text directly inside ul instead of li.", "Using a table to position page sections."],
      check: [
        q("Which element makes a numbered list?", ["ul", "ol", "li", "dl"], 1, "ol is an ordered list."),
        q("Which element is a header cell in a table?", ["td", "tr", "th", "thead"], 2, "th is a header cell."),
        q("Which is the right job for a table?", ["Page layout", "Rows and columns of data", "Menus", "Backgrounds"], 1, "Tables present tabular data."),
      ],
    }),
  ],
};

export const htmlForms: TrackModule = {
  key: "html-forms",
  title: "HTML: forms and meaning",
  summary: "Collect input with forms, use semantic elements for page structure and make pages usable for everyone.",
  lessons: [
    lesson("forms-inputs", "Forms and inputs", 14, {
      summary: "A form collects what people type or choose. Each field needs a label, a name and the right input type so the browser can help with the keyboard and check the value.",
      sections: [
        sec("Labels and input types", ["Connect a label to its input by matching the label's for attribute to the input's id."], {
          title: "A sign-up form",
          code: `<form>\n  <p><label for="n">Name</label><br><input id="n" name="name" type="text" required></p>\n  <p><label for="e">Email</label><br><input id="e" name="email" type="email" required></p>\n  <p><label for="a">Age</label><br><input id="a" name="age" type="number" min="16" max="60"></p>\n  <button type="submit">Register</button>\n</form>`,
          explanation: "The browser checks that email looks like an email and that age is between 16 and 60 before the form can submit.",
        }, {
          table: {
            caption: "Follow a single email field",
            headers: ["Attribute","What it does"],
            rows: [
              ["id=\"email\"","Identifies this input on the page."],
              ["for=\"email\" on the label","Connects the label to the matching input."],
              ["name=\"contact\"","Uses contact as the field name when the form is submitted."],
              ["type=\"email\"","Lets the browser check the format of a nonempty value."],
            ],
          },
          syntax: {"label":"Syntax","code":"<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\" type=\"email\">"},
          bullets: [
            "Clicking the label then focuses the field, and screen readers read it.",
            "The type attribute picks the control: text, email, number, date, password, checkbox, radio and more.",
          ],
        }),
        sec("Choices and long text", ["Radio buttons that share a name let the user pick one; checkboxes allow several. select gives a drop-down list and textarea holds longer text."], {
          title: "Choices",
          code: `<form>\n  <fieldset>\n    <legend>Year</legend>\n    <label><input type="radio" name="year" value="3"> 3rd</label>\n    <label><input type="radio" name="year" value="4"> 4th</label>\n  </fieldset>\n  <p><label for="b">Branch</label>\n  <select id="b" name="branch"><option>CSE</option><option>ECE</option><option>EEE</option></select></p>\n  <p><label for="m">About you</label><br><textarea id="m" name="about" rows="3" cols="30"></textarea></p>\n</form>`,
          explanation: "The two radio buttons share the name year, so only one can be chosen; fieldset and legend group them.",
        }, {
          syntax: {"label":"Syntax","code":"<label>Message <textarea name=\"msg\"></textarea></label>"},
          note: {"kind":"note","text":"The name attribute is the key the server receives each value under."},
        }),
      ],
      takeaways: ["Every field needs a label connected by for and id.", "type picks the control and the built-in checking.", "name is the key the server receives."],
      mistakes: ["Using placeholder text instead of a label.", "Giving radio buttons different names so several can be picked.", "Forgetting name, so the value is not sent at all."],
      check: [
        q("How do you connect a label to an input?", ["Put them in the same p", "Match label for to input id", "Give both the same class", "Use the title attribute"], 1, "The for attribute matches the input's id."),
        q("What makes radio buttons act as one group?", ["The same id", "The same name", "The same value", "The same label"], 1, "Radios sharing a name allow one choice."),
        q("Which input type shows an email keyboard on phones and checks the format?", ["text", "email", "url", "search"], 1, "type=email gives both."),
      ],
    }),
    lesson("semantic-html", "Semantic structure", 10, {
      summary: "Elements such as header, nav, main, section, article and footer say what each part of a page is. That helps search engines, screen readers and other developers.",
      sections: [
        sec("Landmarks instead of div soup", ["A div says nothing about its content. header holds the page or section heading, nav holds main navigation links, main holds the one main content area, article is a self-contained piece, section groups related content with a heading and footer closes a page or section."], {
          title: "A semantic page",
          code: `<body>\n  <header><h1>Capabilio Blog</h1>\n    <nav><a href="#a">Articles</a> | <a href="#c">Contact</a></nav>\n  </header>\n  <main>\n    <article id="a">\n      <h2>Why proof beats a resume</h2>\n      <p>Employers trust what you can show.</p>\n    </article>\n  </main>\n  <footer><p>Contact: hello@example.com</p></footer>\n</body>`,
          explanation: "Each region is named by its element, so a screen reader user can jump straight to the navigation or the main content.",
        }, {
          syntax: {"label":"Syntax","code":"<main>\n  <article>Trip report</article>\n</main>"},
          note: {"kind":"note","text":"Use div only when no meaningful element fits."},
        }),
        sec("Why it matters", ["Semantic pages rank better, work with reader modes and are easier to style and maintain."], undefined, {
          syntax: {"label":"Syntax","code":"<nav aria-label=\"Main\"><a href=\"/\">Home</a></nav>"},
          note: {"kind":"note","text":"A button should be a button element, not a div with a click handler, because it gets keyboard and screen reader support for free."},
        }),
      ],
      takeaways: ["Choose the element by meaning, not looks.", "Use one main element per page.", "A real button beats a clickable div."],
      mistakes: ["Wrapping everything in div elements.", "Using more than one main element.", "Using a heading just to make text bigger."],
      check: [
        q("Which element holds the main navigation links?", ["header", "nav", "aside", "section"], 1, "nav marks navigation."),
        q("How many main elements should a page have?", ["One", "Two", "One per section", "None"], 0, "A page has a single main content area."),
        q("Why use a button element rather than a styled div?", ["It loads faster", "It gets keyboard and screen reader support built in", "It is smaller", "It needs no CSS"], 1, "Native elements carry accessibility behaviour."),
      ],
    }),
    lesson("accessibility-basics", "Accessibility basics", 10, {
      summary: "Accessible pages work for people who use screen readers, keyboards, zoom or voice control. Most of it comes from writing correct HTML.",
      sections: [
        sec("The habits that cover most cases", ["Write meaningful alt text, connect labels to inputs, use headings in order, keep link text descriptive and set the page language with the lang attribute."], {
          title: "An accessible error message",
          code: `<form>\n  <label for="em">Email</label>\n  <input id="em" type="email" aria-describedby="em-err" aria-invalid="true">\n  <p id="em-err" style="color:#b00020">Error: enter an address like name@example.com</p>\n  <button>Send</button>\n</form>`,
          explanation: "The message uses words as well as colour, and aria-describedby tells a screen reader which message belongs to the field.",
        }, {
          syntax: {"label":"Syntax","code":"<button type=\"button\">Save</button>"},
          bullets: [
            "Make sure everything can be reached and used with the Tab key and that the focus outline is never removed without a replacement.",
            "Colour must not be the only signal: an error shown only in red is invisible to some users, so add text such as 'Error: enter a valid email'.",
            "Text needs enough contrast with its background, at least 4.5 to 1 for normal text.",
          ],
        }),
        sec("Testing it yourself", ["Put the mouse aside and use only the Tab key: you should reach every link, button and field in a sensible order and always see where the focus is."], undefined, {
          bullets: [
            "Zoom the page to 200 percent and check nothing is cut off.",
            "Browser developer tools include an accessibility check that flags missing labels and low contrast, and a screen reader such as NVDA (free on Windows) or VoiceOver on a Mac shows how the page really sounds.",
          ],
        }),
      ],
      takeaways: ["Correct HTML gives most accessibility for free.", "Never rely on colour alone.", "Everything must work with the keyboard."],
      mistakes: ["Removing the focus outline with outline: none.", "Using vague link text such as 'here'.", "Low-contrast grey text on white."],
      check: [
        q("What is the minimum contrast ratio for normal text?", ["2 to 1", "3 to 1", "4.5 to 1", "10 to 1"], 2, "WCAG asks for 4.5 to 1 for normal text."),
        q("Which attribute sets the page language?", ["lang", "language", "locale", "charset"], 0, "lang on the html element sets it."),
        q("Why add words to an error shown in red?", ["Red is not allowed", "Colour alone is not seen by everyone", "Words load faster", "Browsers need it"], 1, "Colour-blind and screen reader users need text."),
      ],
    }),
  ],
};
