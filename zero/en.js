"use strict";
// English teaching text. Compiler inputs, grading and URL slugs are shared.
globalThis.RF_EN = {
  "first-program": {
    "title": "Your first Rust program",
    "goal": "Change one line and see what happens. No setup or previous coding experience needed.",
    "parts": [
      "Code is an instruction for the computer. The result it shows is called output.",
      "Rust starts in `fn main()`. The braces enclose the instructions.",
      "`println!(\"Hello, Rust!\");` prints a line. For this lesson, only change the text between the quotes."
    ],
    "task": "Run the starter. Change the text to `Hello, RustForge!`, then press Check.",
    "example": [
      "A shop sign",
      "You choose the words on the sign. The quotes contain those words; the rest tells Rust to display them.",
      "println!(\"Tea shop\");",
      "Tea shop"
    ],
    "hints": [
      "Change only the words inside the quotes.",
      "Check spaces, capitals, punctuation, and the closing quote."
    ],
    "quiz": [
      "Where does the program start?",
      [
        "println!",
        "fn main()",
        "The final semicolon"
      ]
    ],
    "guess": [
      "The editor contains `println!(\"Mango\");`.",
      "What will it print?",
      [
        "Mango",
        "println!",
        "Nothing"
      ],
      "`println!` prints the text between the quotes."
    ],
    "steps": [
      "Run the starter without edits.",
      "Change only the text inside the quotes.",
      "Press Check and read the output before answering the recap."
    ],
    "theory": [
      "Code, compile, run",
      "Source code is written instructions. The compiler turns those instructions into a runnable program. Running it executes the instructions.",
      "Rust starts at `main`. `println!` sends text to standard output.",
      "Changing the message does not require changing the name `println!`.",
      "Read Anatomy of a Rust Program and identify `main`, braces, and the print instruction."
    ]
  },
  "compiler": {
    "title": "Learn from a compiler error",
    "goal": "Read an error message and fix a one-character mistake.",
    "parts": [
      "The compiler checks Rust syntax before producing a runnable program.",
      "Start with the first error. The file, line, and column point you toward the problem, which can start a little earlier."
    ],
    "task": "Run the broken code, then close the quotation marks so it prints `Rust runs!`.",
    "example": [
      "Opening and closing quotes",
      "If you open a quotation mark, Rust needs a closing one to know where the text ends.",
      "println!(\"The shop is open\");",
      "The shop is open"
    ],
    "hints": [
      "Find the opening quote and its missing partner.",
      "The closing quote belongs before `)`. "
    ],
    "quiz": [
      "What should you do first after an error?",
      [
        "Delete every file",
        "Read the indicated line and nearby code",
        "Never run it again"
      ]
    ],
    "guess": [
      "`println!(\"Open);` is missing its closing quote.",
      "What happens if you run it?",
      [
        "It prints Open",
        "The compiler reports an error",
        "It prints only ;"
      ],
      "The compiler cannot tell where the string ends."
    ],
    "steps": [
      "Run and read the first error.",
      "Close the string just before the parenthesis.",
      "Run again and compare the result."
    ],
    "theory": [
      "Syntax and compiler errors",
      "Syntax describes how code must be written. Rust can reject code whose structure is incomplete.",
      "Read the first error before chasing later ones. A missing quote can confuse the parser on later lines.",
      "The reported line is a clue, not always the exact beginning of the mistake.",
      "Read the compiling and running section, then identify the line reported in this exercise."
    ]
  },
  "variables": {
    "title": "Variables and numbers",
    "goal": "Give values names and add them.",
    "parts": [
      "`let apples = 2;` binds the name `apples` to the value 2.",
      "A binding cannot be reassigned by default. Add the two quantities and name the result.",
      "`println!(\"{}\", total);` puts the value of `total` in place of `{}`."
    ],
    "task": "Add `apples` and `oranges` so the program prints `5`.",
    "example": [
      "Fruit baskets",
      "One basket holds two mangoes and another holds four. Naming each quantity makes it easy to add them.",
      "let mangoes = 2;\\nlet more = 4;\\nprintln!(\"{}\", mangoes + more);",
      "6"
    ],
    "hints": [
      "Put `+` between the two variable names.",
      "Leave the printing line unchanged."
    ],
    "quiz": [
      "How can you keep the sum without altering either original value?",
      [
        "Create a new let binding",
        "Write two main functions",
        "Put the arithmetic in a string"
      ]
    ],
    "guess": [
      "One basket has 2 mangoes and another has 5.",
      "What is `2 + 5`?",
      [
        "5",
        "25",
        "7"
      ],
      "The operands are numbers, so `+` adds them rather than joining their digits."
    ],
    "steps": [
      "Run to see the current result.",
      "Add `oranges` on the `total` line.",
      "Check, then predict the result if there are four oranges."
    ],
    "theory": [
      "Names and values",
      "A variable binding gives you a name for a value. Reassignment generally requires `mut`.",
      "The right side of `let total = apples + oranges;` is evaluated first. The new value is then bound to `total`.",
      "Using `let` again can shadow the earlier binding; it is not the same as reassigning it.",
      "Read Variables and Mutability, then compare the shadowing example."
    ]
  },
  "types": {
    "title": "Text, booleans, and integers",
    "goal": "Recognize the kind of value a line of code is using.",
    "parts": [
      "`i32` is a signed integer type. `bool` is `true` or `false`. A text literal can be used as `&str`.",
      "`12` is a number. `\"12\"` is text. They look similar but cannot be used interchangeably.",
      "A type can be stated after the binding name, as in `price: i32`."
    ],
    "task": "Make `price` a number, subtract the discount, and print `9`.",
    "example": [
      "A price on a receipt",
      "The label \"20\" is text. The number 20 is what you can add to or subtract from.",
      "let price: i32 = 20;\\nlet label: &str = \"20\";\\nprintln!(\"{} / {}\", price + 2, label);",
      "22 / 20"
    ],
    "hints": [
      "What surrounds the value `\"12\"`?",
      "Use `12` without quotes to make it an integer."
    ],
    "quiz": [
      "What kind of value is `\"12\"`?",
      [
        "A text literal",
        "A boolean",
        "An i32 literal"
      ]
    ],
    "guess": [
      "A receipt app has `\"12\"`, but you want to subtract 3.",
      "What is `\"12\"` now?",
      [
        "Text",
        "An integer",
        "A boolean"
      ],
      "The quotes make it text. The exercise expects a number."
    ],
    "steps": [
      "Run and read the type mismatch.",
      "Remove the quotes around 12.",
      "Check that the output is 9."
    ],
    "theory": [
      "What a type tells you",
      "A type describes a value and what operations are valid for it.",
      "Rust often infers a type. An annotation such as `: i32` makes it explicit. Text must be parsed if you need a number.",
      "Rust does not silently convert a quoted number into an integer.",
      "Start with the integer and boolean examples under Scalar Types."
    ]
  },
  "functions": {
    "title": "Functions: a small reusable rule",
    "goal": "Write a named rule that takes input and returns a result.",
    "parts": [
      "A function is a named set of instructions. `fn double(n: i32) -> i32` takes an integer and returns an integer.",
      "A final expression without a semicolon can be the function's result."
    ],
    "task": "Fix `double` so the two calls print `8` and `14`.",
    "example": [
      "A bill for several glasses",
      "If one glass costs 10, the same rule calculates the bill for any number of glasses.",
      "fn bill(glasses: i32) -> i32 { glasses * 10 }\\n// In main: println!(\"{}\", bill(3));",
      "30"
    ],
    "hints": [
      "Use the parameter `n`.",
      "Return `n * 2`; do not add a semicolon to that final expression."
    ],
    "quiz": [
      "What does `-> i32` describe?",
      [
        "The return type",
        "The line number",
        "The function's name"
      ]
    ],
    "guess": [
      "Each glass costs 10. Call `bill(4)`.",
      "What does 4 × 10 return?",
      [
        "14",
        "40",
        "10"
      ],
      "The function applies the same rule to the input 4."
    ],
    "steps": [
      "Run and read the two starter results.",
      "Return double the input from the function.",
      "Check both inputs, 4 and 7."
    ],
    "theory": [
      "From input to output",
      "A function packages a reusable rule. Parameters give names to inputs; the return type says what comes back.",
      "`double(4)` binds `n` to 4 for that call. The expression `n * 2` returns 8.",
      "Printing a number and returning that number to the caller are different actions.",
      "Read Parameters and Functions with Return Values."
    ]
  },
  "decisions": {
    "title": "Make a decision with if / else",
    "goal": "Choose different actions depending on a condition.",
    "parts": [
      "`if` runs its first block when its condition is true. `else` runs otherwise.",
      "`>=` means greater than or equal to. Test the boundary, not just values far from it."
    ],
    "task": "Make 50 or more print `Pass`. Check the outcomes for 49, 50, and 70.",
    "example": [
      "A passing mark",
      "If 50 counts as a pass, test 49 and 50 next to each other.",
      "49 >= 50  // false\\n50 >= 50  // true",
      "49 → Try again; 50 → Pass"
    ],
    "hints": [
      "Exactly 50 must pass.",
      "Change `>` to `>=`."
    ],
    "quiz": [
      "Which input exposes the boundary bug?",
      [
        "70",
        "50",
        "0"
      ]
    ],
    "guess": [
      "The pass mark is 50 or higher. Rahim scored exactly 50.",
      "What is his result?",
      [
        "Try again",
        "The program cannot run",
        "Pass"
      ],
      "The rule includes 50 itself."
    ],
    "steps": [
      "Read the starter output for 49, 50, and 70.",
      "Include 50 in the condition.",
      "After Check, explain why both 49 and 50 matter."
    ],
    "theory": [
      "Conditions and boundaries",
      "An if expression chooses a branch by testing a boolean.",
      "For `score >= 50`, 49 is false and 50 is true. Checking the boundary catches an off-by-one mistake.",
      "Examples far above and below 50 can pass even when the boundary is wrong.",
      "Read if Expressions and see how else handles the remaining case."
    ]
  },
  "loops": {
    "title": "Repeat work with a loop",
    "goal": "Read a range one value at a time.",
    "parts": [
      "`for n in 1..=3` runs the body once for each of 1, 2, and 3.",
      "`1..3` stops before 3. The body can print the current number on each pass."
    ],
    "task": "Print `1`, `2`, and `3` on separate lines.",
    "example": [
      "Calling queue tickets",
      "Call tickets from a start to an end instead of writing one instruction for each ticket.",
      "for token in 1..=3 { println!(\"{}\", token); }",
      "1, 2, and 3 on separate lines"
    ],
    "hints": [
      "The final number needs to be included.",
      "Use `..=` for the range."
    ],
    "quiz": [
      "Which value is excluded by `1..3`?",
      [
        "1",
        "2",
        "3"
      ]
    ],
    "guess": [
      "The ticket range is `1..4`.",
      "Which tickets will be called?",
      [
        "1, 2, 3",
        "2, 3, 4",
        "1, 3, 4"
      ],
      "`..` excludes the upper end; `..=` includes it."
    ],
    "steps": [
      "Run and count the printed lines.",
      "Change the range to include its last number.",
      "Check that all three values appear on separate lines."
    ],
    "theory": [
      "Loops and ranges",
      "A loop repeats a block. A range can provide the values one at a time.",
      "`1..3` yields 1 and 2. `1..=3` yields 1, 2, and 3. The body runs once for each value.",
      "Mixing an inclusive and exclusive range can create an off-by-one error.",
      "Read the for-loop example in Looping Through a Collection."
    ]
  },
  "cargo": {
    "title": "Cargo and your first unit test",
    "goal": "Check a function with assert_eq!.",
    "parts": [
      "Cargo builds and tests Rust projects. On your computer, `cargo new`, `cargo run`, and `cargo test` cover the basic workflow.",
      "The test harness runs functions marked `#[test]`. `assert_eq!(actual, expected)` fails when the two results differ."
    ],
    "task": "Fix `add` so both tests pass. First run the starter to see a failure.",
    "example": [
      "Check a bill",
      "An expected sum of 5 can be checked against the actual sum.",
      "assert_eq!(2 + 3, 5);",
      "It matches, so this assertion does not fail."
    ],
    "hints": [
      "Keep the expected results unchanged.",
      "Replace subtraction with addition in `add`."
    ],
    "quiz": [
      "Which command runs a Cargo project's tests?",
      [
        "cargo new",
        "cargo test",
        "cargo run"
      ]
    ],
    "guess": [
      "A test expects 5, but the function returns 6.",
      "What will the test do?",
      [
        "Change 6 to 5",
        "Fail",
        "Accept both results"
      ],
      "The test reports a mismatch; it does not repair the function."
    ],
    "steps": [
      "Run and read a failing assertion.",
      "Fix only the function, not the tests.",
      "Check for two passing tests."
    ],
    "theory": [
      "Build, run, and test",
      "Cargo manages Rust projects. A test checks whether code behaves as expected.",
      "`cargo run` runs the program. `cargo test` launches the test harness and runs functions marked `#[test]`.",
      "A failed test is a signal to investigate, not a reason to change the expected value automatically.",
      "Read Anatomy of a Test Function, then identify the assertion in this lesson."
    ]
  },
  "ownership": {
    "title": "Ownership: who holds the value?",
    "goal": "Understand a moved-value error and repair it.",
    "parts": [
      "A `String` has an owner. In `let saved = name;`, the ownership moves to `saved`.",
      "After the move, Rust will reject use of `name`. Use the new owner unless you need to borrow instead."
    ],
    "task": "After the move, print `Nazu` using the binding that still owns the value.",
    "example": [
      "Passing a single key",
      "After handing the only key to a friend, you no longer have that key.",
      "let from = String::from(\"key\");\\nlet to = from;\\nprintln!(\"{}\", to);",
      "key"
    ],
    "hints": [
      "The owner is `saved` after the move.",
      "Change the argument to `println!`."
    ],
    "quiz": [
      "Who owns the value after the move?",
      [
        "Both bindings",
        "saved",
        "The old name"
      ]
    ],
    "guess": [
      "Suman passes his only key to Mitu.",
      "Who holds it now?",
      [
        "Both people",
        "Suman",
        "Mitu"
      ],
      "A move transfers ownership to the new binding."
    ],
    "steps": [
      "Read the moved-value error.",
      "Print using the current owner.",
      "Explain why cloning was not needed here."
    ],
    "theory": [
      "Ownership and moves",
      "Ownership determines which binding is responsible for a value. A `String` can move to a new owner.",
      "After `let saved = name;`, use `saved`. A `Copy` type such as `i32` behaves differently.",
      "A move does not imply a deep copy of the data. What matters is which binding remains valid.",
      "Compare Variables and Data Interacting with Move with the examples of Copy."
    ]
  },
  "borrowing": {
    "title": "Borrowing: read without owning",
    "goal": "Hand a reference to a function and keep using the original text.",
    "parts": [
      "`&String` is a shared reference to a String. It lets a function use the value without taking ownership.",
      "`length(&name)` passes a reference. In this ASCII example, `.len()` gives the number of bytes."
    ],
    "task": "Print `4` and then `Nazu` without moving `name` into the function.",
    "example": [
      "Looking at a friend's notebook",
      "You can look at a page while the notebook still belongs to your friend.",
      "let text = String::from(\"Tea\");\\nlet borrowed = &text;\\nprintln!(\"{}\", borrowed);",
      "Tea"
    ],
    "hints": [
      "The parameter expects a reference, not an owned value.",
      "Use `length(&name)`."
    ],
    "quiz": [
      "Does a shared borrow transfer ownership?",
      [
        "Always",
        "No",
        "Only when you print"
      ]
    ],
    "guess": [
      "You read a page from a friend's notebook and give it back.",
      "Did the owner change?",
      [
        "No, I only borrowed it",
        "Yes, because I read it",
        "It no longer has an owner"
      ],
      "A borrow gives access without transferring ownership."
    ],
    "steps": [
      "Read the expected parameter type.",
      "Put `&` before `name` at the call site.",
      "Check that the program can still print `name`."
    ],
    "theory": [
      "References and borrowed access",
      "A reference points to a value owned elsewhere and does not take ownership.",
      "During a shared borrow the function can read the value. Rust checks that the reference remains valid and that mutable access does not conflict.",
      "Borrowing does not make a copy. Real text APIs often take `&str` when they only need to read.",
      "Read the opening reference example and the rule in Mutable References."
    ]
  },
  "structs": {
    "title": "Structs: keep related data together",
    "goal": "Give a task a title and a completion flag in one record.",
    "parts": [
      "A struct is a type you define. `Task` keeps a title and a completion flag together.",
      "Use `task.title` or `task.done` to access a field. Write the boolean `false` without quotation marks."
    ],
    "task": "Print both fields as `Read Rust: false`.",
    "example": [
      "A parcel record",
      "Keep a parcel's name and its delivery status next to each other.",
      "struct Parcel { name: String, delivered: bool }",
      "A Parcel has a name and a delivered flag."
    ],
    "hints": [
      "Use two `{}` placeholders.",
      "The second value is `task.done`."
    ],
    "quiz": [
      "Why use a struct?",
      [
        "Group related fields under one type",
        "Start an HTTP server automatically",
        "Store only one number"
      ]
    ],
    "guess": [
      "A parcel has `name` and `delivered` fields.",
      "Which says if it arrived?",
      [
        "name",
        "delivered",
        "The whole source file"
      ],
      "The delivery status lives in its own field."
    ],
    "steps": [
      "Count the fields printed by the starter.",
      "Print title and done using two placeholders.",
      "Check the completed output."
    ],
    "theory": [
      "Group related fields",
      "A struct gives related data named fields under one custom type.",
      "Declare the shape, then create an instance with values. Access an individual field using a dot.",
      "Declaring a type does not create an instance of it.",
      "Read the examples that declare a struct, make an instance, and access a field."
    ]
  },
  "enums": {
    "title": "Enums, Option, and match",
    "goal": "Handle a value that may or may not exist.",
    "parts": [
      "`Option<i32>` is either `Some(number)` or `None`. Missing is not the same as zero.",
      "`match` lets you respond to each variant. `Some(n)` gives the contained number the name `n`."
    ],
    "task": "Print `7` when a number is present and `Missing` otherwise.",
    "example": [
      "A seat assignment",
      "Somebody may have seat 7, while another person has no seat assigned.",
      "let seat: Option<i32> = Some(7);\\nlet unassigned: Option<i32> = None;",
      "One assigned seat; one missing assignment."
    ],
    "hints": [
      "Change the message in the `None` arm.",
      "The `Some(n)` arm is already correct."
    ],
    "quiz": [
      "What does `None` mean?",
      [
        "The value is definitely zero",
        "No value",
        "It must be a compile error"
      ]
    ],
    "guess": [
      "A passenger has no seat assigned.",
      "Which represents the missing value?",
      [
        "Some(0)",
        "Some(7)",
        "None"
      ],
      "Zero can be a real value. None explicitly means there isn't one."
    ],
    "steps": [
      "Run both cases.",
      "Change only the response for `None`.",
      "Check that both present and absent values are handled."
    ],
    "theory": [
      "States and variants",
      "An enum can represent one of several named states. Option has a present and an absent state.",
      "A match can handle each variant separately. The compiler checks that all possible states are covered.",
      "Using 0 for missing hides a distinction if zero is a legitimate input.",
      "Read Matching with Option<T> and the explanation of exhaustive matching."
    ]
  },
  "vectors": {
    "title": "Vectors and iterators",
    "goal": "Count the items in a list that match a rule.",
    "parts": [
      "A `Vec` stores items of a common type and can grow. `iter()` visits borrowed items one at a time.",
      "`filter` keeps matching items. `count()` counts them. The pattern `|&&n|` handles the two reference layers in this exercise."
    ],
    "task": "Count ages 18 and older. The result should be `3`.",
    "example": [
      "Count who is at least 18",
      "Check each person against the rule instead of adding the ages.",
      "Ages: [12, 18, 21, 17, 40]\\nMatches: 18, 21, 40",
      "3"
    ],
    "hints": [
      "Include exactly 18.",
      "Use `>=` in the predicate."
    ],
    "quiz": [
      "What does `filter` do?",
      [
        "Drops every element",
        "Keeps elements that match a condition",
        "Adds all values"
      ]
    ],
    "guess": [
      "Ages are 16, 18, and 19. The rule is at least 18.",
      "How many match?",
      [
        "2",
        "1",
        "3"
      ],
      "Ages 18 and 19 match. A strict greater-than test would miss 18."
    ],
    "steps": [
      "Compare the starter result with the list.",
      "Include the boundary value.",
      "Check the resulting count."
    ],
    "theory": [
      "Visit, filter, count",
      "An iterator takes you through a collection. Each step can read one item without changing the vector.",
      "`iter()` borrows, `filter()` keeps matching items, and `count()` computes the total number of matches.",
      "`filter` does not count by itself. `iter` and `into_iter` also differ in how they use ownership.",
      "Find the filter example under methods that produce other iterators."
    ]
  },
  "errors": {
    "title": "Handle an error with Result",
    "goal": "Handle a sensible value and a mistaken input separately.",
    "parts": [
      "Parsing text to `i32` can return `Ok(number)` or `Err(error)`.",
      "Bad input is expected. Use `match` to provide a useful message instead of panicking with `unwrap()`."
    ],
    "task": "Print `42` for valid input and `Invalid number` for `oops`.",
    "example": [
      "A form field receives the wrong value",
      "The age field can contain 42 or a word. A word must not crash the program.",
      "\"42\".parse::<i32>()  // Ok(42)\\n\"tea\".parse::<i32>() // Err(...)",
      "A number, or a useful error."
    ],
    "hints": [
      "Invalid input reaches the `Err` arm.",
      "Change its message to the expected text."
    ],
    "quiz": [
      "Which Result variant means success?",
      [
        "Some",
        "None",
        "Ok"
      ]
    ],
    "guess": [
      "Someone enters tea where a number is expected.",
      "What will parsing produce?",
      [
        "Ok(0)",
        "Err",
        "Ok(42)"
      ],
      "Tea is not a number. Err lets you report that clearly."
    ],
    "steps": [
      "Run both a valid and an invalid case.",
      "Change only the error message.",
      "Check that the good case still prints the number."
    ],
    "theory": [
      "Recoverable failures",
      "Result expresses that an operation can succeed or fail without crashing.",
      "A successful parse returns `Ok`. A failed parse returns `Err`, which can be handled explicitly.",
      "Avoid unconditional `unwrap()` when mistakes in user input are normal.",
      "Read the first examples of matching on Result."
    ]
  },
  "mini-project": {
    "title": "Mini project: count unfinished tasks",
    "goal": "Combine structs, borrowing, and tests.",
    "parts": [
      "Give each task a `done` field. A borrowed `&[Task]` lets the counting function read the list without taking it.",
      "Check both an empty list and a mixed list. Code that works for one input may fail for the other."
    ],
    "task": "Fix `pending` so a mixed list gives `2` and an empty list gives `0`.",
    "example": [
      "What's still on the list?",
      "Shopping is done, but studying and paying a bill remain.",
      "done: [true, false, false]\\nempty: []",
      "2 remaining; 0 for the empty list."
    ],
    "hints": [
      "Pending means `done` is false.",
      "Use `!` to negate the boolean."
    ],
    "quiz": [
      "Which predicate keeps unfinished tasks?",
      [
        "task.done",
        "!task.done",
        "true"
      ]
    ],
    "guess": [
      "Three tasks: shopping done, studying pending, bill pending.",
      "How many are left?",
      [
        "3",
        "1",
        "2"
      ],
      "Count only the two tasks whose done flag is false."
    ],
    "steps": [
      "Run and read the failure.",
      "Keep unfinished tasks in the filter.",
      "Check both mixed and empty cases."
    ],
    "theory": [
      "Separate data from the rule",
      "Keep the task representation separate from the rule that counts open tasks.",
      "`pending(&[Task])` can be tested without a database or user interface because it reads a slice and returns a count.",
      "An example test is not enough if empty input or a boundary can behave differently.",
      "Read the assertion examples and add one case of your own."
    ]
  },
  "http": {
    "title": "From browser to server: HTTP",
    "goal": "Trace a request from URL to response.",
    "parts": [
      "Opening a URL sends a request. The method says what you are trying to do; the path says where.",
      "A router chooses a handler. Middleware can inspect the request. The handler returns a response with a status code and sometimes a body."
    ],
    "task": "Find the method, URL, and status of one request in your browser's Network panel.",
    "example": [
      "Asking for a price at a shop",
      "You ask for tea's price. The shopkeeper replies with a number.",
      "GET /products/tea\\n200 OK\\n{ \"price\": 20 }",
      "The server sent the price."
    ],
    "quiz": [
      "What does 404 normally mean?",
      [
        "The resource wasn't found",
        "Everything worked",
        "The password was wrong"
      ]
    ],
    "guess": [
      "A server responds 404 for `GET /products/tea`.",
      "What does that mean?",
      [
        "That resource wasn't found",
        "The server is certainly shut down",
        "The price is 404"
      ],
      "An HTTP server responded, but did not find that resource."
    ],
    "steps": [
      "Reload a page with the Network panel open.",
      "Find the first document request and note its method and status.",
      "Explain the difference between a route and a handler."
    ],
    "theory": [
      "Requests and responses",
      "A client asks for something in a request; a server answers with a response.",
      "The method, path, and status describe different parts of the exchange. A failed TCP connection is not an HTTP status.",
      "A well-formed URL alone does not guarantee a 200 response.",
      "Read the first steps and routing sections of the request lifecycle."
    ],
    "proof": "I found the method and status and can explain each."
  },
  "laravel-setup": {
    "title": "Laravel Rust: your first project",
    "goal": "Tell the Rust language from its Laravel web framework and run a local app.",
    "parts": [
      "Rust is a programming language. Laravel Rust gives your web app ready-made conventions and structure.",
      "Use the version-matched installation guide. On Mac or Linux, `which -a laravel` shows where installed commands are located.",
      "This lesson uses a local computer. The earlier Rust exercises run in the browser."
    ],
    "task": "Follow the installation guide, create a disposable app, and open its welcome page.",
    "example": [
      "A blank notebook or a ready-made form",
      "Rust lets you write the instructions. Laravel Rust already lays out places for routes and application code.",
      "laravel new rustforge-demo --rust\\ncd rustforge-demo\\nlaravel dev",
      "Open the local address printed in your terminal."
    ],
    "quiz": [
      "How can you detect the wrong CLI?",
      [
        "Inspect the request body",
        "Check `laravel --version` and its path",
        "Change the browser zoom"
      ]
    ],
    "guess": [
      "Herd and another Laravel installer may both provide a `laravel` command.",
      "What should you check first?",
      [
        "Browser zoom",
        "The CLI version and path",
        "Whether you can delete the database"
      ],
      "Version and path identify which command your terminal is running."
    ],
    "steps": [
      "Verify Rust and the new Laravel CLI using the official installation guide.",
      "Create a disposable project and follow its local database prompts. Never use production secrets.",
      "Open the local URL and check the welcome page."
    ],
    "theory": [
      "Language versus framework",
      "Rust defines how you write programs. Laravel Rust organizes common web application tasks on top of it.",
      "Verify your toolchain and installer, then launch the generated app and check its first response.",
      "Older installers may provide the same command name; check your actual version.",
      "Read Prerequisites and Creating a Laravel Application for your installed release."
    ],
    "proof": "I opened my new Laravel Rust app's welcome page locally."
  },
  "routes": {
    "title": "Build a GET route and handler",
    "goal": "Add a small endpoint and verify its response.",
    "parts": [
      "A route chooses the handler for an HTTP method and path. Start by reading one route the generated app already has.",
      "A basic health endpoint can say the app responds. It does not necessarily check a database."
    ],
    "task": "Build `GET /healthz` using the official route and handler pattern. Check for `200` and `ok`.",
    "example": [
      "Find the right counter",
      "The address sends you to the right counter; the handler decides what to give you.",
      "GET /healthz → handler → 200 OK",
      "ok"
    ],
    "quiz": [
      "Does this 200 prove the database is healthy?",
      [
        "Always",
        "No, it only checks that the app responds",
        "Only when using Vue"
      ]
    ],
    "guess": [
      "A router directs your request to the right piece of code.",
      "What is it most like?",
      [
        "A database",
        "A stylesheet",
        "A sign directing you to a counter"
      ],
      "The router selects a handler; the handler produces the response."
    ],
    "steps": [
      "Inspect an existing GET route from your generated project.",
      "Register /healthz and have its handler return plain text.",
      "Use the actual local URL to check the status and body."
    ],
    "theory": [
      "Routes and handlers",
      "A route maps a method and a path to the work that handles it.",
      "The handler returns a response. A minimal health endpoint proves the process can answer.",
      "A successful liveness response does not prove every dependency is ready.",
      "Read Basic Routing and locate a GET example for your framework version."
    ],
    "proof": "My route returns status 200 and ok locally."
  },
  "taskflow": {
    "title": "TaskFlow: database, CRUD, and tests",
    "goal": "Build durable task records and keep users' tasks separate.",
    "parts": [
      "CRUD means create, read, update, and delete. Start with one table, validation, and create/list.",
      "Migrations describe changes to the schema. Use a disposable database for tests.",
      "Check that an empty title is rejected, a valid task is stored, and another user's task cannot be edited."
    ],
    "task": "Build TaskFlow through the existing starter workshop, then verify database-backed behavior with tests.",
    "example": [
      "Four actions for one task",
      "Add a task, read it, mark it done, then remove it. Refresh the page to check persistence.",
      "Create → Read → Update → Delete",
      "Another user cannot edit your task."
    ],
    "quiz": [
      "What prevents cross-user changes?",
      [
        "A server-side owner check",
        "Hiding the button",
        "Skipping validation"
      ]
    ],
    "guess": [
      "Lina changes a URL to point at another user's task.",
      "What should stop her editing it?",
      [
        "The server checks ownership",
        "Hide the button only",
        "Change browser zoom"
      ],
      "A client can change a URL; only a server-side check can enforce this rule."
    ],
    "steps": [
      "Get the workshop app running and verify authentication.",
      "Implement create/list with a migration, validation, and owner scope.",
      "Add update/delete and test the invalid-title and cross-user cases separately."
    ],
    "theory": [
      "Schema, input, and ownership",
      "A migration shapes data. Validation checks the input. Authorization checks what a user may do.",
      "Scope queries and changes to the current owner, then test both allowed and denied requests.",
      "Hiding a control in the UI cannot enforce an authorization rule.",
      "Use the HTTP-testing pattern to check validation and cross-user access."
    ],
    "proof": "I verified CRUD, validation, and owner isolation on a disposable database."
  },
  "next": {
    "title": "Next: from backend to platform",
    "goal": "Choose one small project outcome you can prove.",
    "parts": [
      "For backend work, add validated behavior and an integration test to TaskFlow.",
      "For platform work, start with health checks, configuration, logs, and repeatable deployments.",
      "For AI infrastructure, add timeouts, bounded retries, and cost measurement only after you can operate one basic HTTP service."
    ],
    "task": "Pick an achievable next feature and write down how you'll know it works.",
    "example": [
      "Make the next step small",
      "Rather than 'learn backend', choose 'reject empty task titles and prove it with a test'.",
      "Task: reject empty titles\\nProof: validation test",
      "Both the action and the evidence are clear."
    ],
    "quiz": [
      "What gives the strongest portfolio evidence?",
      [
        "A roadmap screenshot",
        "A working small feature and a verifiable test",
        "Ten unfinished projects"
      ]
    ],
    "guess": [
      "You have one day to study.",
      "Which outcome can you verify today?",
      [
        "Learn all of DevOps",
        "Write one test for a route",
        "Open ten courses"
      ],
      "A defined task and an observable result make the goal testable."
    ],
    "steps": [
      "Pick one feature small enough for your next session.",
      "Write its expected behavior before coding.",
      "Keep the test or a short note as evidence."
    ],
    "theory": [
      "Small goals and visible proof",
      "Set a goal with an observable success condition instead of a broad tool list.",
      "You can test whether an empty title is rejected. A deployment checklist can define similarly observable conditions.",
      "Recognizing a lot of tools does not prove you can repeat a setup.",
      "Read What goes on the server and Health checks, then write a short checklist."
    ],
    "proof": "I wrote down one next feature and how I will verify it."
  },
  "git-linux": {
    "title": "Terminal, Git, and service health",
    "goal": "Find a running service and record a repeatable local workflow.",
    "parts": [
      "The terminal can show your directory and run programs; Git tracks changes to files.",
      "Use one terminal for the server and another for requests. Connection refused and HTTP 404 point to different layers."
    ],
    "task": "Run TaskFlow locally and commit clear startup and health-check instructions on a practice branch.",
    "example": [
      "Open shop versus missing item",
      "Find out whether the shop is open before looking for the item inside.",
      "curl -i http://127.0.0.1:8000/healthz",
      "Expect 200 when the service and route are working."
    ],
    "quiz": [
      "What does an HTTP 404 indicate?",
      [
        "A server answered, but the resource wasn't found",
        "The server is certainly off",
        "The Git branch is wrong"
      ]
    ],
    "guess": [
      "A local request returns Connection refused.",
      "What should you check first?",
      [
        "The stylesheet",
        "Your GitHub avatar",
        "Whether the service is listening on that port"
      ],
      "Check the listener and port before investigating routes."
    ],
    "steps": [
      "Confirm your project directory and start the local server.",
      "From another terminal, call the endpoint using its actual port.",
      "Write those steps in the README and commit only that file."
    ],
    "theory": [
      "Process, connection, and history",
      "A process runs the service. Git tracks edits; it does not keep a service alive.",
      "Compare the server logs and the request from a second terminal. Record the working commands in Git.",
      "An HTTP 404 is a response; a refused connection is not.",
      "Read Recording Changes and Viewing the Commit History."
    ],
    "proof": "I have a local commit and can explain my health-check result."
  },
  "docker": {
    "title": "Docker: the same app in a repeatable environment",
    "goal": "Understand the image, container, and port mapping.",
    "parts": [
      "An image packages what's needed to run. A container is an instance of that image in use.",
      "Start with a tiny disposable web container before tackling Laravel's build or database requirements."
    ],
    "task": "Start the temporary container, get a response on localhost, inspect its log, and stop it.",
    "example": [
      "The recipe and the running kitchen",
      "An image describes the package. A container is the package running.",
      "127.0.0.1:8080 → container:80",
      "Your browser uses 8080; the container listens on 80."
    ],
    "quiz": [
      "In `8080:80`, whose port is 80?",
      [
        "The host's",
        "The container's",
        "GitHub's"
      ]
    ],
    "guess": [
      "The mapping is `127.0.0.1:8081:80`.",
      "Which port does your browser use?",
      [
        "8081",
        "80",
        "Neither"
      ],
      "8081 is on the host; 80 is inside the container."
    ],
    "steps": [
      "Verify Docker is running.",
      "Start the sample with the loopback-only port mapping and make a request.",
      "Read the log and stop only the temporary container you created."
    ],
    "theory": [
      "Images, containers, and ports",
      "The image is a packaged filesystem and run configuration. A container is a running instance.",
      "The host port maps traffic to a container port. Binding the host side to loopback keeps this lab local.",
      "An internal port does not mean it is published on the same host port.",
      "Read the port-publishing examples and the localhost note."
    ],
    "proof": "I received an HTTP response and stopped my temporary local container."
  },
  "ci": {
    "title": "Run Rust tests with GitHub Actions",
    "goal": "Catch broken changes in a pull request.",
    "parts": [
      "CI repeats prescribed checks when code changes.",
      "Start with a small dependency-free crate. TaskFlow also needs its own framework, frontend, and test database preparation."
    ],
    "task": "Put the sample workflow in a practice repository; observe one deliberate failure and one pass.",
    "example": [
      "A checklist before opening",
      "A test suite is the checklist. CI repeats it in a clean environment.",
      "push → runner → cargo test",
      "A failed test can be investigated in its log."
    ],
    "quiz": [
      "What is CI supposed to do when a test fails?",
      [
        "Silently delete it",
        "Report the failure",
        "Always deploy to production"
      ]
    ],
    "guess": [
      "A local test passes, but the CI runner has no lockfile.",
      "What can the red status help you do?",
      [
        "Hide the problem",
        "Find the step that failed",
        "Deploy straight to production"
      ],
      "The log tells you where the workflow stopped."
    ],
    "steps": [
      "Verify the locked test command locally.",
      "Add the workflow to your own practice repository.",
      "Observe a failing run, fix it, and check the next run."
    ],
    "theory": [
      "Continuous integration",
      "CI applies a repeatable set of checks to new changes.",
      "A runner checks out code, installs the toolchain, and runs a test command. The log distinguishes setup problems from test failures.",
      "A green CI run is not necessarily a deployment.",
      "Read how the example workflow checks out the repository and runs Rust tests."
    ],
    "proof": "I can show a failing run followed by a passing one."
  },
  "observe": {
    "title": "Logs, latency, and a small incident",
    "goal": "Use evidence to diagnose a slow or unavailable local service.",
    "parts": [
      "A log describes an event. A metric summarizes a measurement over time. A trace follows a request across steps.",
      "A local request measures one example from one client. Do not treat it as a production benchmark."
    ],
    "task": "Measure /healthz, stop your local app once, observe the failure, then restore it.",
    "example": [
      "Where was an order delayed?",
      "The symptom is late delivery. Records help locate the delay in cooking, packing, or dispatch.",
      "status=200 seconds=0.012",
      "0.012 seconds is 12 milliseconds."
    ],
    "quiz": [
      "What helps trace one request across several steps?",
      [
        "A trace",
        "The README filename",
        "A container image name"
      ]
    ],
    "guess": [
      "One request passes through three services.",
      "Which signal follows that one request?",
      [
        "The image tag",
        "The Git branch name",
        "A trace"
      ],
      "A trace links the steps that handled that request."
    ],
    "steps": [
      "Record status and timing while the local service works.",
      "Stop it and observe the failed request.",
      "Restart it and write a short note about what broke and what restored it."
    ],
    "theory": [
      "Logs, metrics, and traces",
      "Logs capture events, metrics measure quantities, and traces connect steps in a request.",
      "Status and latency reveal symptoms. Logs and traces can help narrow down the cause.",
      "A fast local request does not establish production reliability.",
      "Read the introductory descriptions of each signal."
    ],
    "proof": "I have evidence from the healthy, failed, and recovered states."
  },
  "kubernetes": {
    "title": "Kubernetes: can the service take traffic?",
    "goal": "Distinguish a rollout from a readiness check in a disposable cluster.",
    "parts": [
      "A Deployment declares a desired image and replica count. Readiness decides if a program is prepared to receive traffic; liveness can indicate a restart is needed.",
      "Use a disposable local kind cluster. Confirm the cluster context before running any command."
    ],
    "task": "Deploy the sample locally and explain how you would separate TaskFlow's /healthz and /readyz.",
    "example": [
      "The new counter isn't ready",
      "A person is at the counter, but the till hasn't started. Wait before sending customers.",
      "ready 0/1 → not ready for traffic\\nready 1/1 → can receive traffic",
      "Readiness failure does not automatically mean restart."
    ],
    "quiz": [
      "What usually happens when readiness fails?",
      [
        "The pod is removed from service traffic",
        "A Git commit happens",
        "Every pod is deleted immediately"
      ]
    ],
    "guess": [
      "The counter is staffed, but the till is still starting.",
      "Which check matters before sending a customer?",
      [
        "Readiness",
        "A Git commit",
        "Renaming a file"
      ],
      "The process being alive is different from being ready for traffic."
    ],
    "steps": [
      "Verify you're using the disposable cluster context.",
      "Check the sample rollout and pod status.",
      "Explain when traffic should stop and when a restart is useful."
    ],
    "theory": [
      "Desired state and health probes",
      "A deployment describes what should be running. Probes check live behavior.",
      "Readiness controls eligibility for traffic. Repeated liveness failures can restart a container. A startup probe can delay those checks until startup finishes.",
      "Restarting every container because a dependency is unavailable can make a failure worse.",
      "Read the definitions of startup, liveness, and readiness probes together."
    ],
    "proof": "I observed a local rollout and can explain readiness versus liveness."
  },
  "gitops": {
    "title": "Infrastructure as Code and GitOps",
    "goal": "Describe a desired change before applying it.",
    "parts": [
      "Infrastructure as Code lets you express what you want in a file. GitOps can reconcile that desired state with what is running.",
      "Begin with one manifest and a diff. You don't need Terraform, Helm, and Argo CD all at once."
    ],
    "task": "Generate a local sample manifest, change its replica count, and review the Git diff.",
    "example": [
      "Write down how many counters should open",
      "Changing the line from one to two makes the desired change reviewable.",
      "replicas: 1 → replicas: 2",
      "The file expresses intent; something must apply it."
    ],
    "quiz": [
      "What belongs in Git in this workflow?",
      [
        "Desired configuration",
        "Every secret",
        "Only a screenshot"
      ]
    ],
    "guess": [
      "A manifest says 2 replicas instead of 1, but no controller applied it.",
      "Does editing the file alone create a pod?",
      [
        "Yes, always",
        "No, it still needs to be applied or reconciled",
        "Only after deleting Git"
      ],
      "The file is a declaration, not an executed change."
    ],
    "steps": [
      "Confirm the disposable cluster context.",
      "Generate the sample manifest and inspect it before changing replicas.",
      "Explain the difference between a dry run and applying the change."
    ],
    "theory": [
      "Desired state versus running state",
      "GitOps connects reviewed configuration in Git to the system that should run it.",
      "A controller compares desired and live state and may sync according to its policy.",
      "A commit does not guarantee an immediate production rollout; inspect the sync status.",
      "Read What is Argo CD? and How it works."
    ],
    "proof": "I reviewed a replica change without creating cloud resources."
  },
  "platform-capstone": {
    "title": "Capstone: make TaskFlow easy to run",
    "goal": "Let a new developer run and verify the service without your help.",
    "parts": [
      "Good platform work lowers the effort for other developers. Give them a clear entry point, safe configuration, checks, logs, and recovery instructions.",
      "Practice a local recovery from a bad change. Do not experiment on production.",
      "For a later AI extension, use a fake provider first to study timeouts, retries, cost, and latency."
    ],
    "task": "Write setup instructions, CI, and a runbook. Repeat them from a clean checkout.",
    "example": [
      "Help a new teammate get started alone",
      "Turn ten chat messages into a clear README and one repeatable way to run the service.",
      "clone → run → health check → logs → recover",
      "Proof: someone can repeat it from a clean setup."
    ],
    "quiz": [
      "What is the strongest platform evidence?",
      [
        "Lots of logos",
        "Another person can run and verify it from the instructions",
        "Only a screenshot"
      ]
    ],
    "guess": [
      "A teammate is missing the README steps for a test database.",
      "What change helps the platform most?",
      [
        "Add more tool logos",
        "Only send a screenshot",
        "Fix the instructions and retry from a clean checkout"
      ],
      "The setup should be repeatable without asking you for hidden steps."
    ],
    "steps": [
      "Write version, startup, database, and health-check instructions.",
      "Collect a passing CI run and practice recovery locally.",
      "Try a clean checkout, then fix any instructions that were missing."
    ],
    "theory": [
      "A repeatable path for developers",
      "Platform engineering makes routine steps easier and safer for other developers.",
      "Versioned setup, health checks, CI, logs, and recovery notes help a fresh user operate the service.",
      "A local recovery drill does not prove a production service-level objective.",
      "Read the difference between an SLI and an SLO before setting targets."
    ],
    "proof": "I ran the clean setup, checked health and tests, and documented recovery."
  }
};
