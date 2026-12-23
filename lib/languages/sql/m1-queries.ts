import { lesson, q, sec, type TrackModule } from "../types";
import { terms } from "../lesson-kit";

// Every example is a complete script that builds its own tables, so it can be run on an empty database. The same small data is reused.
export const EMP =
  "CREATE TABLE employee (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, salary INTEGER);\n" +
  "INSERT INTO employee VALUES (1,'Asha','IT',60000),(2,'Ravi','IT',80000),(3,'Kim','HR',50000),(4,'Dev','HR',55000),(5,'Mira','Ops',70000),(6,'Zed','IT',80000);\n\n";

const BONUS = `CREATE TABLE bonus (name TEXT, amount INTEGER);
INSERT INTO bonus VALUES ('Asha', 500), ('Dev', 0), ('Kim', NULL);

`;

function example(title: string, query: string, output: string, explanation: string, setup = EMP) {
  return { title, code: setup + query, output, explanation };
}

export const queries: TrackModule = {
  key: "sql-queries",
  title: "SQL basics",
  summary: "What SQL is and how it differs from a spreadsheet, how to practice it, the syntax rules, then explore a table, write your first query and turn individual employee records into a department report.",
  lessons: [
    lesson("what-is-sql", "What is SQL and where is it used?", 8, {
      summary: "SQL is the language used to ask questions of a database and to change the data it holds. In this lesson you learn what SQL is, what a database is, and where SQL is used.",
      sections: [
        sec("What is SQL?", [
          "SQL stands for Structured Query Language. It was developed at IBM in the early 1970s, based on work by Edgar Codd on the relational model of data, and it was standardised soon after.",
          "SQL is not like C, Java or Python. You do not write step-by-step instructions. You describe the result you want, and the database works out how to get it.",
        ], undefined, { note: { kind: "tip", text: "SQL is pronounced either as the three letters, S-Q-L, or as the word sequel. Both are common." } }),
        sec("Key terms", ["These words come up in every lesson."], undefined, terms([
          ["Database", "An organised collection of data, stored so it can be searched and changed."],
          ["Table", "Data arranged in rows and columns, such as a table of employees."],
          ["Row (record)", "One entry in a table, such as one employee."],
          ["Column (field)", "One piece of information kept for every row, such as a salary."],
          ["Query", "A question you ask the database with SQL, usually with SELECT."],
          ["DBMS", "Database Management System: the software that stores the data and runs your SQL. These lessons use SQLite."],
        ])),
        sec("A query describes a result, not steps", ["You tell SQL what you want, not how to search for it."],
          example("Your first query", "SELECT name, dept FROM employee WHERE dept = 'IT';",
            "name | dept\nAsha | IT\nRavi | IT\nZed | IT",
            "You asked for the name and department of every IT employee. SQL found the three matching rows itself; you never wrote a loop to search for them."), {
          table: { headers: ["You write", "You do not write"], rows: [
            ["SELECT name FROM employee WHERE dept = 'IT';", "Loop through each row and check its department yourself."],
            ["ORDER BY salary DESC;", "Write your own sorting algorithm."],
          ] },
          note: { kind: "note", text: "The database engine decides the fastest way to answer your query. Your job is to describe the result correctly." },
        }),
        sec("Features of SQL", ["These are the reasons SQL has lasted more than fifty years."], undefined, {
          bullets: [
            "Declarative: you describe the result, and the database finds it.",
            "Works on huge amounts of data, far more than a program could hold comfortably in memory.",
            "A standard: most databases understand the same core SQL, with small differences between them.",
            "Keeps data safe and consistent, even when many people use it at once.",
          ],
        }),
        sec("Where is SQL used?", ["Almost every application that stores data uses SQL somewhere, even if you never see it directly."], undefined, {
          table: { headers: ["Area", "Examples"], rows: [
            ["Websites and apps", "Login details, orders, posts and comments are usually kept in a SQL database."],
            ["Business reporting", "Sales, finance and HR reports are built from SQL queries."],
            ["Data analysis", "Analysts use SQL to pull and summarise data before building charts and models."],
            ["Banking and airlines", "Core systems that must never lose or mix up a record."],
          ] },
        }),
        sec("Popular database systems", ["Many database systems understand SQL. They share most of the language, with small differences in some advanced features."], undefined, {
          table: { headers: ["System", "Common use"], rows: [
            ["SQLite", "A small database stored in a single file. These lessons use it."],
            ["MySQL / MariaDB", "Common for websites, free and open source."],
            ["PostgreSQL", "A powerful open source database with many advanced features."],
            ["Microsoft SQL Server, Oracle", "Common in large companies."],
          ] },
        }),
      ],
      takeaways: ["SQL stands for Structured Query Language, and it is used to read and change data in a database.", "A query describes the result you want. You do not write the steps to find it.", "A table holds rows (records) and columns (fields).", "SQL is used in almost every website, app and business system that stores data."],
      mistakes: ["Thinking SQL is a programming language like Python, with loops you write yourself.", "Mixing up a table (data) with a database (the whole collection of tables).", "Thinking all databases behave identically. Most core SQL is shared, but some features differ between systems."],
      check: [
        q("What does SQL stand for?", ["Structured Query Language", "Simple Question Language", "System Query Logic", "Standard Query List"], 0, "SQL is short for Structured Query Language."),
        q("What is a query?", ["A table", "A question you ask the database in SQL", "A column", "A database system"], 1, "A query asks the database for a result, usually with SELECT."),
        q("Is SQL a step-by-step language like Python?", ["Yes, you write a loop for every search", "No, you describe the result and the database finds it", "Only for small tables", "Only for sorting"], 1, "SQL is declarative: you describe what you want."),
        q("Which of these is a database system that understands SQL?", ["SQLite", "HTML", "CSS", "JSON"], 0, "SQLite, MySQL, PostgreSQL and others all run SQL. HTML, CSS and JSON are not database systems."),
      ],
    }),
    lesson("sql-vs-alternatives", "SQL compared with a spreadsheet and NoSQL", 8, {
      summary: "A spreadsheet and a SQL database both hold rows and columns, but they work very differently once the data grows. In this lesson you compare SQL with spreadsheets and with NoSQL databases.",
      sections: [
        sec("Key terms", ["You need these words to read the comparison."], undefined, terms([
          ["Spreadsheet", "A grid of cells you edit by hand, such as Excel or Google Sheets."],
          ["NoSQL database", "A database that does not store data in SQL's row-and-column tables, often used for very large or loosely structured data."],
          ["Join", "Combining rows from two or more tables in one query, based on a matching column."],
        ])),
        sec("SQL compared with a spreadsheet", ["A spreadsheet looks like a SQL table, but it is built for a person to edit by hand, not for a program to ask large questions of."],
          example("What a spreadsheet formula replaces", "SELECT dept, COUNT(*) AS headcount FROM employee GROUP BY dept;",
            "dept | headcount\nHR | 2\nIT | 3\nOps | 1",
            "This is the kind of count a spreadsheet does with a formula such as COUNTIF, dragged down for every department. SQL answers it in one line, for any number of departments."), {
          table: { headers: ["Feature", "Spreadsheet", "SQL database"], rows: [
            ["Who changes the data", "A person clicks and types", "A program runs SQL statements"],
            ["Size it handles well", "Thousands of rows", "Millions or billions of rows"],
            ["Several people at once", "Easy to clash or overwrite each other", "Built to let many users work safely at once"],
            ["Combining two sets of data", "Copy-paste or VLOOKUP", "A JOIN in one query"],
            ["Rules on the data", "Mostly optional", "Can be enforced, such as 'salary cannot be negative'"],
          ] },
          note: { kind: "tip", text: "A spreadsheet is often the right tool for a small, personal list. A SQL database is the right tool once many people or programs share the same data." },
        }),
        sec("SQL compared with NoSQL", ["NoSQL databases store data differently, often as documents or key-value pairs, instead of fixed rows and columns."], undefined, {
          table: { headers: ["Feature", "SQL (relational)", "NoSQL"], rows: [
            ["Shape of the data", "Fixed rows and columns, in tables", "Flexible, such as a document per record"],
            ["Relationships between tables", "Natural, with JOIN", "Often handled by the application instead"],
            ["Where it is strong", "Data with a clear structure and relationships, such as orders and customers", "Very large, flexible or fast-changing data, such as logs or a product catalogue"],
            ["Examples", "MySQL, PostgreSQL, SQLite, Oracle", "MongoDB, Redis, Cassandra"],
          ] },
          note: { kind: "note", text: "SQL and NoSQL are not enemies. Many real systems use SQL for some data and a NoSQL store for other parts." },
        }),
        sec("Why learn SQL first?", ["SQL is the most widely used way to work with structured data, and it is asked for in almost every data-related job."], undefined, {
          bullets: [
            "It is the most common skill listed for data analyst, backend developer and data scientist roles.",
            "Learning SQL's way of thinking about rows and columns makes other database styles easier to pick up later.",
            "Even NoSQL databases are increasingly adding SQL-like query languages.",
          ],
        }),
      ],
      takeaways: ["A spreadsheet suits a small, personal list. A SQL database suits shared, large or important data.", "SQL stores data in fixed rows and columns. NoSQL databases are more flexible in shape.", "SQL is strong at combining related tables with JOIN.", "SQL remains the most asked-for database skill in jobs."],
      mistakes: ["Keeping important shared data only in a spreadsheet as it grows past what one person can manage.", "Assuming NoSQL is always faster or always better. Each is suited to different problems.", "Thinking SQL cannot handle large amounts of data. Many of the world's largest systems run on SQL databases."],
      check: [
        q("Which is usually easier for many people to safely use at once?", ["A shared spreadsheet", "A SQL database", "Neither", "It makes no difference"], 1, "SQL databases are built to let many users and programs work with the data safely at the same time."),
        q("What does a JOIN do?", ["Deletes a table", "Combines rows from two or more tables based on a matching column", "Sorts one table", "Backs up the database"], 1, "JOIN brings together related rows from different tables."),
        q("Which is a NoSQL database?", ["MongoDB", "MySQL", "PostgreSQL", "SQLite"], 0, "MongoDB stores documents instead of SQL's rows and columns. The other three are SQL databases."),
        q("Which tool usually suits a small, personal list best?", ["A spreadsheet", "A SQL database shared by a whole company", "A NoSQL cluster", "None of these"], 0, "For a small list edited by one person, a spreadsheet is simple and sufficient."),
      ],
    }),
    lesson("setup-sql", "Set up a place to practice SQL", 10, {
      summary: "You do not need to install a server to start writing SQL. In this lesson you set up a simple way to run SQL on your own computer, and check that it works.",
      sections: [
        sec("What do you need?", [
          "These lessons use SQLite, a database that lives in a single file, with no separate server to install or start.",
          "If you cannot install anything today, the SQL editor in this course runs queries in your browser, with the same SQL you will learn here.",
        ], undefined, {
          table: { headers: ["Tool", "What it does", "Examples"], rows: [
            ["Database engine", "Stores the data and runs your SQL.", "SQLite"],
            ["A tool to run queries", "Lets you type SQL and see the result.", "DB Browser for SQLite, the sqlite3 command line"],
          ] },
        }),
        sec("Install DB Browser for SQLite", ["DB Browser for SQLite is a free, graphical tool that opens a database file, lets you view its tables, and run SQL against it."], undefined, {
          bullets: [
            "Open sqlitebrowser.org and download the installer for your system (Windows, macOS or Linux).",
            "Run the installer, then open DB Browser for SQLite.",
            "Choose New Database to create an empty file, or Open Database to open an existing one.",
            "Use the Execute SQL tab to type and run queries.",
          ],
        }),
        sec("Install the sqlite3 command line (optional)", ["If you prefer the terminal, sqlite3 is a small program that reads and runs SQL directly."], undefined, {
          table: { headers: ["System", "How to get it"], rows: [
            ["Windows", "Download the sqlite-tools zip from sqlite.org/download.html and add its folder to your PATH."],
            ["macOS", "Already installed. Open the terminal and type sqlite3."],
            ["Ubuntu or Debian", "sudo apt install sqlite3"],
          ] },
        }),
        sec("Check it works", ["Open the tool you installed and run the statements below. If you see one row with the number 2, your setup is ready."],
          { title: "A test table", code: "CREATE TABLE test (n INTEGER);\nINSERT INTO test VALUES (2);\nSELECT n FROM test;", output: "n\n2", explanation: "The first two lines make a tiny table with one row. The SELECT then shows that one row back." },
          { note: { kind: "tip", text: "In the sqlite3 command line, type sqlite3 and press Enter to open an in-memory database, then paste the statements above." } }),
      ],
      takeaways: ["SQLite needs no separate server: the whole database is one file.", "DB Browser for SQLite gives you a visual way to run SQL and see tables.", "sqlite3 is a lightweight command-line alternative.", "You can also practice directly in this course's SQL editor, with no install at all."],
      mistakes: ["Installing a full database server, such as MySQL, when SQLite is enough to start learning.", "Forgetting to save the database file in DB Browser after making changes.", "Expecting sqlite3 to be installed on Windows by default. It usually needs a separate download there."],
      check: [
        q("What makes SQLite different from many other database systems?", ["It needs a separate server program running", "The whole database is a single file, with no server needed", "It cannot run SELECT statements", "It only works in a browser"], 1, "SQLite stores everything in one file and needs no server process."),
        q("Which tool gives a visual way to open a SQLite file and run SQL?", ["DB Browser for SQLite", "A text editor only", "A spreadsheet", "A web browser only"], 0, "DB Browser for SQLite opens the file and lets you run queries with a visual interface."),
        q("On macOS, is sqlite3 usually already installed?", ["Yes", "No, it must always be downloaded first", "Only on Linux", "Only with Xcode"], 0, "macOS ships with sqlite3 available from the terminal."),
      ],
    }),
    lesson("sql-syntax", "SQL syntax: the rules of writing SQL", 10, {
      summary: "Syntax means the rules of writing code. In this lesson you learn how a SQL statement ends, that keywords are not case sensitive, how to write comments, and how to read an error message.",
      sections: [
        sec("Key terms", ["Learn these words first."], undefined, terms([
          ["Statement", "One complete SQL instruction, such as a SELECT or an INSERT."],
          ["Keyword", "A word with a fixed meaning in SQL, such as SELECT, FROM or WHERE."],
          ["Clause", "One part of a statement, such as the WHERE clause or the ORDER BY clause."],
          ["Identifier", "A name you choose, such as a table or column name."],
        ])),
        sec("Statements end with a semicolon", ["Each SQL statement ends with a semicolon. Many tools can run without one if there is only a single statement, but always write it, especially when you run more than one statement together."], undefined, {
          syntax: { code: "SELECT name FROM employee;\nSELECT dept FROM employee;" },
        }),
        sec("Keywords are not case sensitive", ["SELECT, select and Select all mean the same thing to SQL. Table and column names follow the rules of the database engine, and in SQLite they are also not case sensitive by default."],
          example("The same query, written in small letters", "select name from employee where salary > 70000;",
            "name\nRavi\nZed",
            "This query works exactly like SELECT name FROM employee WHERE salary > 70000; written in capitals. SQL does not care about the case of a keyword."), {
          table: { headers: ["Style", "Example"], rows: [
            ["All capitals for keywords (the usual style)", "SELECT name FROM employee WHERE salary > 50000;"],
            ["All small letters (also valid)", "select name from employee where salary > 50000;"],
          ] },
          note: { kind: "tip", text: "Write keywords in capital letters. SQL does not require it, but it makes a query far easier to read at a glance." },
        }),
        sec("Quoting text and names", ["Text values go in single quotes, such as 'IT'. Double quotes are for naming a column or table that needs special characters, which you should rarely need."], undefined, {
          table: { headers: ["Rule", "Example"], rows: [
            ["Text values use single quotes", "WHERE dept = 'IT'"],
            ["Numbers need no quotes", "WHERE salary > 50000"],
            ["A single quote inside text is doubled", "WHERE name = 'O''Brien'"],
          ] },
          note: { kind: "warning", text: "Using double quotes for a text value, such as dept = \"IT\", is a common mistake carried over from other languages. In standard SQL, double quotes name a column, not text." },
        }),
        sec("Comments", ["A comment is a note for people, and SQL skips it. There are two kinds."], undefined, {
          syntax: { label: "Two kinds of comments", code: "-- a comment to the end of the line\n/* a comment that\n   can span many lines */\nSELECT name FROM employee;" },
        }),
        sec("Reading an error message", ["A database engine reports an error with the kind of problem and sometimes the position in your query."], undefined, {
          syntax: { label: "Example message", code: "Error: near \"FORM\": syntax error" },
          note: { kind: "tip", text: "Many errors are a misspelled keyword, such as FORM instead of FROM, or a missing comma between column names." },
        }),
      ],
      takeaways: ["Every SQL statement ends with a semicolon.", "Keywords such as SELECT and FROM are not case sensitive, but capitals are the usual style.", "Text values go in single quotes. Numbers need no quotes.", "-- starts a comment to the end of the line, and /* ... */ spans many lines."],
      mistakes: ["Using double quotes for a text value instead of single quotes.", "Forgetting the semicolon when running more than one statement together.", "Misspelling a keyword, such as writing FORM instead of FROM."],
      check: [
        q("How does a SQL statement usually end?", ["With a full stop", "With a semicolon", "With a colon", "With a closing brace"], 1, "A semicolon marks the end of a SQL statement."),
        q("Are SQL keywords case sensitive?", ["Yes, SELECT and select are different", "No, SELECT and select mean the same thing", "Only in SQLite", "Only for table names"], 1, "SQL keywords are not case sensitive, though capitals are the usual style for readability."),
        q("Which is the correct way to write a text value in a WHERE clause?", ["WHERE dept = \"IT\"", "WHERE dept = 'IT'", "WHERE dept = (IT)", "WHERE dept = IT"], 1, "Text values use single quotes in standard SQL."),
        q("Which starts a comment that runs to the end of the line?", ["//", "#", "--", "/*"], 2, "-- starts a single-line comment in SQL."),
      ],
    }),
    lesson("select-where", "Introduction to SQL and SELECT", 18, {
      summary: "Who earns the highest salary in IT? Start with six employee records and build a query that shows both people tied for first place.",
      sections: [
        sec("What is SQL?", ["SQL stands for Structured Query Language. You use it to tell a relational database which data to retrieve or change."], undefined, {
          bullets: [
            "A database stores related information. A company might keep separate tables for employees, departments and projects.",
            "A database management system runs your SQL statements. These examples use SQLite.",
            "A query asks a question about the data. Its result can contain many rows, one row or no rows.",
          ],
          table: { headers: ["Task", "SQL command", "Example"], rows: [
            ["Define a table", "CREATE TABLE", "Set up employee records"],
            ["Add rows", "INSERT INTO", "Register a new employee"],
            ["Read rows", "SELECT", "List IT employees"],
            ["Change rows", "UPDATE", "Correct a salary"],
            ["Remove rows", "DELETE", "Remove a duplicate record"],
          ] },
          note: { kind: "tip", text: "Each example creates its own sample data. Run it as written, then edit the final SELECT statement to try a different question." },
        }),
        sec("Tables, rows and columns", ["Read across a row to learn about one employee. Read down a column to compare the same detail for several employees."], undefined, {
          table: { caption: "employee", headers: ["id", "name", "dept", "salary"], rows: [
            ["1", "Asha", "IT", "60000"], ["2", "Ravi", "IT", "80000"],
            ["3", "Kim", "HR", "50000"], ["4", "Dev", "HR", "55000"],
            ["5", "Mira", "Ops", "70000"], ["6", "Zed", "IT", "80000"],
          ] },
          bullets: [
            "The table has six rows and four columns. The column headings describe the data.",
            "INTEGER stores whole numbers such as 60000. TEXT stores strings such as 'IT'.",
            "The primary key identifies one row. Ravi and Zed have the same salary but different IDs.",
          ],
          syntax: { label: "Define the table and add its first row", code: `CREATE TABLE employee (
  id INTEGER PRIMARY KEY,
  name TEXT,
  dept TEXT,
  salary INTEGER
);

INSERT INTO employee (id, name, dept, salary)
VALUES (1, 'Asha', 'IT', 60000);` },
        }),
        sec("SELECT and FROM", ["SELECT lists the columns to display. FROM names the table that supplies them."],
          example("List employees by ID", "SELECT id, name FROM employee ORDER BY id;",
            "id | name\n1 | Asha\n2 | Ravi\n3 | Kim\n4 | Dev\n5 | Mira\n6 | Zed",
            "The result has all six rows but only two columns. ORDER BY id puts the smallest ID first."), {
          syntax: { code: "SELECT column1, column2\nFROM table_name;" },
          bullets: ["Separate column names with commas. Use * to request all columns.", "End a statement with a semicolon. Line breaks make a long query easier to read."],
          note: { kind: "tip", text: "Replace id, name with * to see the department and salary as well." },
        }),
        sec("WHERE filters rows", ["A row appears in the result only when the condition is true."],
          example("Find the IT team", "SELECT name, salary\nFROM employee\nWHERE dept = 'IT'\nORDER BY name;",
            "name | salary\nAsha | 60000\nRavi | 80000\nZed | 80000",
            "Three rows match. You can filter by dept even when you leave it out of the displayed columns."), {
          table: { headers: ["Condition", "Keeps rows where"], rows: [
            ["dept = 'IT'", "The department is IT"], ["dept <> 'HR'", "The department differs from HR"],
            ["salary >= 70000", "The salary is at least 70000"], ["dept IN ('IT', 'HR')", "The department is IT or HR"],
          ] },
          note: { kind: "tip", text: "Use single quotes around text values. Write numbers such as 70000 without quotes." },
        }),
        sec("AND, OR and NOT", ["Combine conditions to narrow or expand a search."],
          example("Find high earners in two departments", "SELECT name FROM employee\nWHERE (dept = 'IT' OR dept = 'HR')\n  AND salary >= 70000\nORDER BY name;",
            "name\nRavi\nZed", "Mira meets the salary threshold but works in Ops. Asha works in IT but earns less than 70000."), {
          bullets: ["AND requires both conditions to be true.", "OR requires at least one true condition.", "NOT reverses true and false. For example, NOT (dept = 'IT') excludes IT employees."],
          note: { kind: "warning", text: "AND takes precedence over OR. Remove the parentheses here and Asha also qualifies because the salary test then applies only to HR." },
        }),
        sec("BETWEEN and LIKE", ["Use BETWEEN for an inclusive range and LIKE for a text pattern."],
          example("Match a salary range and a name ending", "SELECT name, salary FROM employee\nWHERE salary BETWEEN 55000 AND 70000\n  AND name LIKE '%a'\nORDER BY name;",
            "name | salary\nAsha | 60000\nMira | 70000", "Mira qualifies at the upper boundary. Dev earns exactly 55000 but his name ends in v."), {
          table: { headers: ["Pattern", "Meaning", "Match"], rows: [
            ["'A%'", "Starts with A", "Asha"], ["'%a'", "Ends in a", "Asha, Mira"], ["'_e_'", "Exactly three characters with e in the middle", "Dev, Zed"],
          ] },
          note: { kind: "note", text: "% matches zero or more characters. Each underscore matches exactly one character." },
        }),
        sec("ORDER BY and LIMIT", ["Sort the IT salaries from highest to lowest, then keep the first two rows."],
          example("Show the two highest-paid IT employees", "SELECT name, salary\nFROM employee\nWHERE dept = 'IT'\nORDER BY salary DESC, name ASC\nLIMIT 2;",
            "name | salary\nRavi | 80000\nZed | 80000", "Ravi and Zed tie on salary, so their names decide the order. LIMIT 1 would hide Zed even though he earns just as much."), {
          bullets: ["ASC sorts from low to high and is the default.", "DESC sorts from high to low.", "LIMIT caps the number of rows. Without ORDER BY, which rows come first is unspecified."],
          note: { kind: "tip", text: "Change DESC to ASC and predict the two names before running the query. Asha should come first, followed by Ravi." },
        }),
      ],
      takeaways: ["A primary key identifies a row.", "SELECT chooses columns and WHERE filters rows.", "BETWEEN includes both endpoints.", "ORDER BY sorts the result before LIMIT cuts it down."],
      mistakes: ["Leaving quotes off text values.", "Mixing AND and OR without checking precedence.", "Using LIMIT 1 when you need everyone tied for first."],
      check: [
        q("Ravi and Zed both earn 80000. Which column uniquely identifies each employee?", ["salary", "dept", "id", "name"], 2, "The table declares id as its primary key. Names can repeat."),
        q("Which clause filters individual rows?", ["ORDER BY", "WHERE", "SELECT", "LIMIT"], 1, "WHERE keeps rows whose condition is true."),
        q("Does BETWEEN 55000 AND 70000 include 70000?", ["Yes", "No", "Only for dates", "Only for text"], 0, "Both endpoints are included."),
        q("Which pattern matches a three-letter name with e in the middle?", ["'%e%'", "'e%'", "'%e'", "'_e_'"], 3, "Each underscore stands for exactly one character."),
      ],
    }),
    lesson("null-expressions", "NULL, COALESCE and CASE", 12, {
      summary: "Asha received a bonus, Dev received zero and Kim’s bonus has yet to be recorded. Learn how to keep those three cases distinct in a report.",
      sections: [
        sec("What does NULL mean?", ["NULL marks a missing value. A recorded zero tells us exactly how much Dev received. Kim’s amount is still unknown."],
          example("Find missing bonuses", "SELECT name FROM bonus WHERE amount IS NULL;", "name\nKim",
            "Only Kim has a missing amount. Change the condition to amount = 0 to find Dev.", BONUS), {
          table: { caption: "bonus", headers: ["name", "amount", "Meaning"], rows: [
            ["Asha", "500", "Known payment"], ["Dev", "0", "Known zero"], ["Kim", "NULL", "Missing amount"],
          ] },
          syntax: { code: "WHERE amount IS NULL\n-- To keep known amounts instead\nWHERE amount IS NOT NULL", label: "Choose one condition" },
          note: { kind: "warning", text: "Both amount = NULL and amount <> NULL evaluate to unknown. WHERE keeps only true conditions, so neither test finds Kim." },
        }),
        sec("COALESCE supplies a fallback", ["COALESCE checks its arguments from left to right and returns the first value that is present."],
          example("Preview a zero-filled report", "SELECT name, COALESCE(amount, 0) AS displayed\nFROM bonus ORDER BY name;",
            "name | displayed\nAsha | 500\nDev | 0\nKim | 0", "AS gives the result column a readable heading. The original row for Kim still contains NULL.", BONUS), {
          syntax: { code: "COALESCE(value, fallback)" },
          note: { kind: "warning", text: "This report makes Dev and Kim look identical. Keep the missing value visible if someone still needs to investigate it." },
        }),
        sec("CASE assigns a label", ["CASE tests each WHEN in order. The first true condition determines the result."],
          example("Show payment status", `SELECT name,
  CASE
    WHEN amount IS NULL THEN 'Pending'
    WHEN amount = 0 THEN 'No bonus'
    ELSE 'Paid'
  END AS status
FROM bonus ORDER BY name;`,
            "name | status\nAsha | Paid\nDev | No bonus\nKim | Pending", "Kim matches the first condition and Dev matches the second. Asha reaches ELSE.", BONUS), {
          syntax: { code: "CASE WHEN condition THEN result\n     ELSE fallback END" },
          note: { kind: "tip", text: "Remove the ELSE line. If none of the conditions match, CASE returns NULL." },
        }),
        sec("How NULL affects an average", ["An average depends on how many values you count. Decide whether a missing bonus belongs in the denominator."],
          example("Compare two averages", `SELECT COUNT(*) AS people, COUNT(amount) AS known,
       AVG(amount) AS recorded_avg,
       ROUND(AVG(COALESCE(amount, 0)), 2) AS filled_avg
FROM bonus;`,
            "people | known | recorded_avg | filled_avg\n3 | 2 | 250 | 166.67", "ROUND displays the second average to two decimal places. The two averages answer different questions.", BONUS), {
          table: { headers: ["Expression", "Calculation"], rows: [
            ["COUNT(*)", "All three rows"], ["COUNT(amount)", "Two known amounts, including zero"],
            ["AVG(amount)", "(500 + 0) / 2 = 250"], ["AVG(COALESCE(amount, 0))", "(500 + 0 + 0) / 3 ≈ 166.67"],
          ] },
        }),
      ],
      takeaways: ["Test missing values with IS NULL.", "COALESCE supplies a fallback.", "CASE returns the first matching result.", "AVG skips missing values and includes zero."],
      mistakes: ["Writing amount = NULL.", "Treating an unknown payment as a confirmed zero.", "Forgetting that CASE can return NULL without an ELSE."],
      check: [
        q("Which condition finds Kim’s missing bonus?", ["amount = NULL", "amount IS NULL", "amount = 0", "amount <> NULL"], 1, "Use IS NULL to find missing values."),
        q("For 500, 0 and NULL, what does COUNT(amount) return?", ["3", "1", "2", "0"], 2, "Both 500 and zero are known values."),
        q("What does COALESCE(NULL, 0, 500) return?", ["0", "500", "NULL", "An error"], 0, "Zero is the first non-NULL argument."),
        q("Two WHEN conditions are true. Which result does CASE return?", ["Both", "The last", "NULL", "The first"], 3, "CASE takes the first matching branch."),
      ],
    }),
    lesson("group-by", "Aggregates, GROUP BY and HAVING", 14, {
      summary: "Turn the six employee records into a payroll report. Calculate the total salary, compare departments and display only teams with multiple employees.",
      sections: [
        sec("Aggregate functions", ["An aggregate combines several values into one result. Without GROUP BY, the whole selection forms a single group."],
          example("Calculate payroll totals", `SELECT COUNT(*) AS people, SUM(salary) AS total,
       MIN(salary) AS lowest, MAX(salary) AS highest
FROM employee;`, "people | total | lowest | highest\n6 | 395000 | 50000 | 80000",
            "The six salaries add up to 395000. The difference between the highest and lowest salaries is 30000."), {
          table: { headers: ["Function", "Question"], rows: [
            ["COUNT(*)", "How many rows?"], ["SUM(salary)", "How much in total?"], ["AVG(salary)", "What is the mean salary?"],
            ["MIN(salary)", "What is the smallest salary?"], ["MAX(salary)", "What is the largest salary?"],
          ] },
        }),
        sec("DISTINCT removes duplicates", ["Ravi and Zed share a salary. Count salary levels separately from people."],
          example("Count unique salaries", "SELECT COUNT(*) AS people,\n       COUNT(DISTINCT salary) AS levels\nFROM employee;",
            "people | levels\n6 | 5", "The repeated 80000 counts once among the five distinct salaries."), {
          syntax: { code: "SELECT DISTINCT salary FROM employee ORDER BY salary;" },
          note: { kind: "tip", text: "Try the syntax above to list the five amounts. Add name beside salary and DISTINCT will compare the entire pair." },
        }),
        sec("GROUP BY creates one row per department", ["Rows with the same department form a group. Each group gets its own count and average."],
          example("Compare all three teams", `SELECT dept, COUNT(*) AS people,
       ROUND(AVG(salary), 2) AS mean_salary
FROM employee
GROUP BY dept
ORDER BY dept;`, "dept | people | mean_salary\nHR | 2 | 52500\nIT | 3 | 73333.33\nOps | 1 | 70000",
            "IT has three salaries. Their sum is 220000, so the mean is 220000 divided by 3, rounded to 73333.33."), {
          syntax: { code: "SELECT group_column, COUNT(*)\nFROM table_name\nGROUP BY group_column;" },
          note: { kind: "warning", text: "A group can contain several names. Select the grouping column and aggregates so each result has a clear meaning." },
        }),
        sec("WHERE and HAVING", ["Which departments have at least two employees earning 60000 or more? Apply the salary test first, then count the remaining people in each team."],
          example("Filter employees, then filter teams", `SELECT dept, COUNT(*) AS people
FROM employee
WHERE salary >= 60000
GROUP BY dept
HAVING COUNT(*) >= 2
ORDER BY dept;`, "dept | people\nIT | 3",
            "HR loses both employees at the salary test. Ops keeps Mira, but one employee is too few. All three IT employees qualify."), {
          table: { headers: ["Step", "Remaining data"], rows: [
            ["FROM employee", "Six employees"], ["WHERE salary >= 60000", "Asha, Ravi, Mira and Zed"],
            ["GROUP BY dept", "IT has 3 and Ops has 1"], ["HAVING COUNT(*) >= 2", "Only IT remains"],
          ] },
          note: { kind: "tip", text: "Remove the WHERE line and run again. HR now qualifies with two people. Ops still has only one." },
        }),
      ],
      takeaways: ["Aggregates summarise values.", "COUNT(DISTINCT salary) counts different known salaries.", "GROUP BY produces one row per group.", "WHERE filters individual rows before grouping. HAVING filters groups."],
      mistakes: ["Using WHERE COUNT(*) > 1 in the same query block.", "Selecting an individual name in a department summary.", "Counting unique salaries when you need a headcount."],
      check: [
        q("Six employees belong to three departments. How many rows does GROUP BY dept produce without filters?", ["6", "3", "1", "0"], 1, "Each department contributes one row."),
        q("Which clause keeps teams with at least two people?", ["WHERE COUNT(*) >= 2", "LIMIT 2", "HAVING COUNT(*) >= 2", "ORDER BY dept"], 2, "HAVING tests the count for each group."),
        q("Which expression counts different known salaries?", ["COUNT(DISTINCT salary)", "COUNT(*)", "SUM(salary)", "COUNT(salary)"], 0, "DISTINCT removes repeated amounts before counting."),
      ],
    }),
  ],
};
