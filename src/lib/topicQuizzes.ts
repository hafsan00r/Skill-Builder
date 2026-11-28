export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export const TOPIC_QUIZZES: Record<string, QuizQuestion[]> = {
  // Python Mastery
  "The Python Tutorial (Start Here)": [
    {
      question: "Which extension is standard for Python source code files?",
      options: [".py", ".pyt", ".pt", ".python"],
      correctAnswer: 0,
      explanation: "Standard Python source files use the .py extension."
    },
    {
      question: "How does Python delimit blocks of code such as loops and functions?",
      options: ["Curly braces { }", "Indentation (whitespace)", "Begin / End keywords", "Parentheses ( )"],
      correctAnswer: 1,
      explanation: "Python uses indentation (standard 4 spaces) to define code blocks."
    },
    {
      question: "Which built-in function outputs text or data to the terminal console?",
      options: ["console.log()", "echo()", "print()", "System.out.println()"],
      correctAnswer: 2,
      explanation: "print() is the built-in function to display values to standard output."
    },
    {
      question: "What is the comment character in Python for single-line comments?",
      options: ["//", "/*", "#", "--"],
      correctAnswer: 2,
      explanation: "The hash symbol # indicates the start of a single-line comment in Python."
    },
    {
      question: "What is the result of 7 // 2 in Python 3?",
      options: ["3.5", "3", "4", "3.0"],
      correctAnswer: 1,
      explanation: "// is integer (floor) division, resulting in 3."
    },
    {
      question: "Which of the following creates a string in Python?",
      options: ["'Hello'", "\"Hello\"", "'''Hello'''", "All of the above"],
      correctAnswer: 3,
      explanation: "Python supports single, double, and triple quotes for string literals."
    },
    {
      question: "What is the type of the value True in Python?",
      options: ["string", "bool", "boolean", "int"],
      correctAnswer: 1,
      explanation: "Python's boolean type is named bool."
    },
    {
      question: "Which built-in function accepts user text input from the console?",
      options: ["scanf()", "read()", "input()", "prompt()"],
      correctAnswer: 2,
      explanation: "input() pauses execution and reads a line entered by the user as a string."
    },
    {
      question: "What does the expression type(42) evaluate to in Python?",
      options: ["<class 'int'>", "<class 'number'>", "<type 'integer'>", "int"],
      correctAnswer: 0,
      explanation: "type(42) returns the class object <class 'int'>."
    },
    {
      question: "Which command launches the interactive Python REPL from a terminal?",
      options: ["python", "run python", "py --exec", "start-python"],
      correctAnswer: 0,
      explanation: "Running 'python' (or 'python3') in the terminal starts the interactive shell."
    }
  ],

  "Python Control Flow": [
    {
      question: "Which keyword is used in Python for 'else if' conditional branching?",
      options: ["elseif", "else if", "elif", "elsif"],
      correctAnswer: 2,
      explanation: "Python specifically uses 'elif' for chaining conditional branches."
    },
    {
      question: "What does the range(2, 8, 2) generator produce when converted to a list?",
      options: ["[2, 4, 6, 8]", "[2, 4, 6]", "[2, 3, 4, 5, 6, 7]", "[4, 6, 8]"],
      correctAnswer: 1,
      explanation: "range(start, stop, step) is exclusive of stop, producing 2, 4, 6."
    },
    {
      question: "What statement terminates the nearest enclosing loop immediately?",
      options: ["continue", "break", "pass", "exit"],
      correctAnswer: 1,
      explanation: "break immediately terminates the execution of the loop."
    },
    {
      question: "What does the 'continue' statement do inside a loop body?",
      options: ["Restarts the program", "Skips to the next iteration of the loop", "Exits the loop", "Pauses execution"],
      correctAnswer: 1,
      explanation: "continue skips the remainder of the current loop iteration and moves to the next."
    },
    {
      question: "What is the purpose of the 'pass' statement in Python?",
      options: ["Passes data to another thread", "A syntactically required null operation placeholder", "Returns True from a function", "Skips error handling"],
      correctAnswer: 1,
      explanation: "pass is a null statement used as a placeholder where code is syntactically required."
    },
    {
      question: "When does an 'else' block attached to a 'for' or 'while' loop execute in Python?",
      options: ["Every iteration", "Only if the loop terminates normally without hitting a break", "Only if a break statement is executed", "If an exception is thrown"],
      correctAnswer: 1,
      explanation: "Loop 'else' blocks run when the loop finishes iterating naturally without being interrupted by a break."
    },
    {
      question: "Which structural pattern matching syntax was introduced in Python 3.10?",
      options: ["switch / case", "match / case", "select / when", "choose / branch"],
      correctAnswer: 1,
      explanation: "Python 3.10 introduced the 'match' and 'case' statements for pattern matching."
    },
    {
      question: "Which keyword defines a function in Python?",
      options: ["function", "fn", "def", "func"],
      correctAnswer: 2,
      explanation: "The 'def' keyword is used to define functions in Python."
    },
    {
      question: "What syntax is used for anonymous inline functions in Python?",
      options: ["lambda arguments: expression", "arrow => expression", "def(arguments) { expression }", "func: expression"],
      correctAnswer: 0,
      explanation: "The lambda keyword creates small anonymous functions: lambda x: x * 2."
    },
    {
      question: "What does *args signify in a Python function parameter definition?",
      options: ["Pointer dereference", "Arbitrary positional arguments packed into a tuple", "Arbitrary keyword arguments packed into a dictionary", "Required keyword arguments"],
      correctAnswer: 1,
      explanation: "*args collects excess positional arguments into a tuple."
    }
  ],

  "Python Full Course": [
    {
      question: "What data type is returned by default from Python's input() function?",
      options: ["int", "str", "object", "bytes"],
      correctAnswer: 1,
      explanation: "input() always returns a string (str), which must be cast if a number is needed."
    },
    {
      question: "How do you cast the string '120' to an integer in Python?",
      options: ["(int)'120'", "int('120')", "parse_int('120')", "to_int('120')"],
      correctAnswer: 1,
      explanation: "int('120') parses the string into an integer."
    },
    {
      question: "What is string interpolation using f-strings in modern Python?",
      options: ["f'Hello {name}'", "$'Hello {name}'", "string.format('Hello %name')", "'Hello ' + @name"],
      correctAnswer: 0,
      explanation: "f-strings (prefixed with f or F) allow inline expression interpolation: f'Hello {name}'."
    },
    {
      question: "Which operator checks if an element exists inside a list or collection in Python?",
      options: ["has", "exists", "in", "contains"],
      correctAnswer: 2,
      explanation: "The 'in' operator checks membership: 5 in [1, 2, 5]."
    },
    {
      question: "What block handles exceptions gracefully in Python?",
      options: ["try ... catch", "try ... except", "begin ... rescue", "attempt ... handle"],
      correctAnswer: 1,
      explanation: "Python uses 'try' and 'except' blocks for exception handling."
    },
    {
      question: "What does the len() function return when passed a string?",
      options: ["Byte size in RAM", "Number of characters in the string", "Word count", "Encoding format"],
      correctAnswer: 1,
      explanation: "len() returns the number of items in a container or characters in a string."
    },
    {
      question: "Which method converts all characters in a string to lowercase?",
      options: [".toLower()", ".toLowerCase()", ".lower()", ".casefold_only()"],
      correctAnswer: 2,
      explanation: "str.lower() returns a copy of the string with all cased characters converted to lowercase."
    },
    {
      question: "How do you open and automatically close a file safely in Python?",
      options: ["using open('f.txt') as f:", "with open('f.txt') as f:", "file.open('f.txt').auto_close()", "try(open('f.txt'))"],
      correctAnswer: 1,
      explanation: "The 'with' statement creates a context manager that guarantees closing of the file."
    },
    {
      question: "Which symbol is used for exponentiation (power) in Python?",
      options: ["^", "**", "^^", "exp()"],
      correctAnswer: 1,
      explanation: "** is the power operator in Python (e.g. 2 ** 3 == 8)."
    },
    {
      question: "What is the boolean evaluation of an empty string \"\" in Python?",
      options: ["True", "False", "None", "Undefined"],
      correctAnswer: 1,
      explanation: "Empty collections and strings evaluate to False in boolean contexts (falsy)."
    }
  ],

  "Data Structures": [
    {
      question: "Which of the following is an IMMUTABLE sequence data type in Python?",
      options: ["list", "tuple", "dict", "set"],
      correctAnswer: 1,
      explanation: "Tuples are immutable; once created, their elements cannot be modified or reassigned."
    },
    {
      question: "What is the time complexity of looking up a key in a standard Python dictionary on average?",
      options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
      correctAnswer: 2,
      explanation: "Python dictionaries use hash tables, giving average O(1) key lookups."
    },
    {
      question: "Which method appends an item to the end of an existing list in-place?",
      options: [".push()", ".append()", ".insertEnd()", ".add()"],
      correctAnswer: 1,
      explanation: "list.append(x) adds item x to the end of the list."
    },
    {
      question: "What does a Python 'set' guarantee about its elements?",
      options: ["Elements are kept in sorted order", "All elements are unique (no duplicates)", "Keys map to values", "Elements are immutable numbers only"],
      correctAnswer: 1,
      explanation: "A set is an unordered collection of unique elements."
    },
    {
      question: "What does [x**2 for x in range(5)] represent?",
      options: ["A generator expression", "A list comprehension", "A dictionary comprehension", "A lambda map"],
      correctAnswer: 1,
      explanation: "This is a list comprehension, generating [0, 1, 4, 9, 16]."
    },
    {
      question: "What dictionary method retrieves a value for a key without raising a KeyError if absent?",
      options: [".find()", ".get()", ".lookup()", ".fetch()"],
      correctAnswer: 1,
      explanation: "dict.get(key, default) returns default (None by default) instead of raising KeyError."
    },
    {
      question: "How do you obtain both the index and value when iterating over a list?",
      options: ["for i, val in enumerate(my_list):", "for i, val in indexed(my_list):", "for i, val in my_list.items():", "for i, val in zip(my_list):"],
      correctAnswer: 0,
      explanation: "enumerate() yields pairs of (index, item) during iteration."
    },
    {
      question: "Which method removes and returns the last item from a list?",
      options: [".shift()", ".pop()", ".removeLast()", ".extract()"],
      correctAnswer: 1,
      explanation: "list.pop() removes and returns the item at the specified position (defaults to the last item)."
    },
    {
      question: "What does the zip() function do when passed two lists of equal length?",
      options: ["Concatenates the lists end-to-end", "Pairs corresponding elements into tuples", "Calculates difference between lists", "Compresses them into a zip file"],
      correctAnswer: 1,
      explanation: "zip(list_a, list_b) aggregates elements from each iterable into tuples."
    },
    {
      question: "How do you slice a list to retrieve its elements in reverse order?",
      options: ["my_list[0:-1]", "my_list[::-1]", "my_list.reverse_slice()", "my_list[last:first]"],
      correctAnswer: 1,
      explanation: "my_list[::-1] uses a step of -1 to reverse the sequence."
    }
  ],

  "Classes and Objects": [
    {
      question: "What special method serves as the constructor/initializer in a Python class?",
      options: ["__construct__", "__init__", "constructor()", "__new__"],
      correctAnswer: 1,
      explanation: "__init__() is called when an instance of the class is created."
    },
    {
      question: "What is the conventional name for the first parameter of an instance method in Python?",
      options: ["this", "self", "me", "inst"],
      correctAnswer: 1,
      explanation: "'self' represents the instance of the class itself."
    },
    {
      question: "How is inheritance specified in a Python class definition?",
      options: ["class Dog extends Animal:", "class Dog(Animal):", "class Dog implements Animal:", "class Dog : Animal:"],
      correctAnswer: 1,
      explanation: "In Python, the parent class is passed in parentheses: class Dog(Animal):"
    },
    {
      question: "What function allows a child class to call a method from its parent class?",
      options: ["parent()", "super()", "base()", "ancestor()"],
      correctAnswer: 1,
      explanation: "super() returns a proxy object delegating method calls to parent or sibling classes."
    },
    {
      question: "What decorator turns a method into a read-only attribute getter?",
      options: ["@getter", "@attribute", "@property", "@field"],
      correctAnswer: 2,
      explanation: "The @property decorator allows accessing a method like a regular attribute."
    },
    {
      question: "Which magic method defines the informal, human-readable string representation of an object?",
      options: ["__repr__", "__str__", "__text__", "__display__"],
      correctAnswer: 1,
      explanation: "__str__ is called by str(obj) and print(obj) for user-friendly string display."
    },
    {
      question: "How is an attribute signaled as private/protected by Python convention?",
      options: ["private keyword", "Prefixed with an underscore (_ or __)", "# prefix", "Cannot be done in Python"],
      correctAnswer: 1,
      explanation: "A leading underscore (_var or __var for name mangling) indicates private or internal use."
    },
    {
      question: "What decorator is used to declare a method that belongs to the class rather than instances?",
      options: ["@classmethod", "@instance", "@staticvar", "@cls"],
      correctAnswer: 0,
      explanation: "@classmethod takes 'cls' as its first parameter instead of 'self'."
    },
    {
      question: "What is polymorphism in object-oriented programming with Python?",
      options: ["Creating multiple copies of the same class", "Different classes responding to the same interface or method call", "Compressing objects in memory", "Deleting unused objects"],
      correctAnswer: 1,
      explanation: "Polymorphism allows different types to be treated through the same interface or method signature."
    },
    {
      question: "Which built-in function checks whether an object is an instance of a specific class or tuple of classes?",
      options: ["is_a()", "instanceof()", "isinstance()", "check_type()"],
      correctAnswer: 2,
      explanation: "isinstance(object, classinfo) checks if an object is an instance of a class."
    }
  ],

  "Standard Library Overview": [
    {
      question: "Which module provides functions for interacting with the operating system filesystem and paths?",
      options: ["sys", "os", "env", "platform"],
      correctAnswer: 1,
      explanation: "The 'os' module (and 'pathlib') provides portable operating system dependent functionality."
    },
    {
      question: "Which module in Python is used to serialize and deserialize JSON data?",
      options: ["json", "simplejson", "pickle", "marshal"],
      correctAnswer: 0,
      explanation: "The built-in 'json' module provides dumps(), loads(), dump(), and load()."
    },
    {
      question: "What is the difference between json.dumps() and json.dump()?",
      options: ["dumps() writes to a file; dump() returns a string", "dumps() returns a string; dump() writes directly to a file-like stream", "They are exact synonyms", "dumps() encrypts the payload"],
      correctAnswer: 1,
      explanation: "json.dumps() converts a Python object to a JSON formatted string; json.dump() writes to a file object."
    },
    {
      question: "Which module contains mathematical functions like sqrt, sin, cos, and ceil?",
      options: ["calc", "math", "numeric", "algebra"],
      correctAnswer: 1,
      explanation: "The 'math' module provides access to underlying C library mathematical functions."
    },
    {
      question: "Which module provides classes for manipulating dates, times, and timedeltas?",
      options: ["time", "datetime", "calendar", "clock"],
      correctAnswer: 1,
      explanation: "The 'datetime' module supplies classes for manipulating dates and times."
    },
    {
      question: "Which standard library module handles regular expression operations?",
      options: ["regex", "re", "regexp", "patterns"],
      correctAnswer: 1,
      explanation: "The 're' module provides regular expression matching operations in Python."
    },
    {
      question: "Which module generates pseudo-random numbers and choices?",
      options: ["rand", "random", "chance", "dice"],
      correctAnswer: 1,
      explanation: "The 'random' module implements pseudo-random number generators for various distributions."
    },
    {
      question: "What does sys.argv contain in a running Python script?",
      options: ["Environment variables", "Command line arguments passed to the script", "All defined functions", "System CPU statistics"],
      correctAnswer: 1,
      explanation: "sys.argv is a list containing command-line arguments passed to the Python script."
    },
    {
      question: "Which standard library module provides structured logging with levels like INFO, WARNING, and ERROR?",
      options: ["logger", "loglib", "logging", "journal"],
      correctAnswer: 2,
      explanation: "The 'logging' module provides a flexible event logging system for applications."
    },
    {
      question: "Which module provides high-performance container data types like deque, Counter, and defaultdict?",
      options: ["containers", "collections", "structures", "datastruct"],
      correctAnswer: 1,
      explanation: "The 'collections' module implements specialized container datatypes."
    }
  ],

  // Graphic Design Track
  "Graphic Design Masterclass (Foundation)": [
    {
      question: "What is the primary objective of graphic design?",
      options: ["To decorate pages with complex illustrations", "To solve visual communication problems and convey a clear message", "To make everything look 3D", "To use as many fonts as possible"],
      correctAnswer: 1,
      explanation: "Graphic design is visual problem-solving to communicate intent and information clearly."
    },
    {
      question: "What are the core visual design elements?",
      options: ["Line, shape, color, typography, texture, space", "Pixels, vectors, megabytes, DPI", "Canvas, easel, acrylic, palette", "HTML, CSS, JavaScript, SQL"],
      correctAnswer: 0,
      explanation: "Line, shape, color, typography, texture, and space form the building blocks of visual design."
    },
    {
      question: "What does 'negative space' (or white space) accomplish in a layout?",
      options: ["Wastes valuable canvas area", "Provides breathing room, improves legibility, and establishes focus", "Indicates an unfinished design", "Reduces file size for web download"],
      correctAnswer: 1,
      explanation: "Negative space isolates focal points, provides breathing room, and enhances clarity."
    },
    {
      question: "What is visual balance in composition?",
      options: ["Distributing visual weight evenly across symmetrical or asymmetrical elements", "Making all text the exact same size", "Filling every corner of the canvas", "Using only complementary colors"],
      correctAnswer: 0,
      explanation: "Balance is the distribution of visual weight to achieve harmony and stability."
    },
    {
      question: "What is the difference between raster graphics and vector graphics?",
      options: ["Vectors are pixel-based; rasters are math-based", "Rasters are pixel-based and lose quality when scaled; vectors are formula-based and infinitely scalable", "Rasters cannot have color", "Vectors are only for print, never web"],
      correctAnswer: 1,
      explanation: "Rasters (e.g. JPEG, PNG) depend on pixels; vectors (e.g. SVG, AI) use mathematical curves that scale cleanly."
    },
    {
      question: "What standard color mode is used for digital screens?",
      options: ["CMYK", "RGB", "Pantone Spot", "Grayscale"],
      correctAnswer: 1,
      explanation: "RGB (Red, Green, Blue) is an additive color model used for screen displays."
    },
    {
      question: "What standard color mode is used for commercial physical printing?",
      options: ["RGB", "CMYK", "HEX", "HSL"],
      correctAnswer: 1,
      explanation: "CMYK (Cyan, Magenta, Yellow, Key/Black) is the subtractive color model for print."
    },
    {
      question: "What does DPI stand for in the context of print resolution?",
      options: ["Dots Per Inch", "Digital Pixel Index", "Display Pixels Illustrated", "Dynamic Precision Interface"],
      correctAnswer: 0,
      explanation: "DPI (Dots Per Inch) measures print resolution, with 300 DPI being the industry standard for print."
    },
    {
      question: "What is a 'design brief'?",
      options: ["A short invoice", "A foundational document outlining project goals, audience, timeline, and deliverables", "A summary of software keyboard shortcuts", "A legal trademark filing"],
      correctAnswer: 1,
      explanation: "A design brief defines the scope, target audience, core objectives, and deliverables."
    },
    {
      question: "What is a moodboard used for in the design process?",
      options: ["Tracking working hours", "Collecting visual references, textures, colors, and typography to establish art direction", "Calculating printer bleed", "Final client invoice"],
      correctAnswer: 1,
      explanation: "A moodboard aggregates visual inspiration to align the creative vision before detailed design begins."
    }
  ],

  "The Grid System & Layout Design": [
    {
      question: "What is the purpose of a grid system in layout design?",
      options: ["To constrain the designer from being creative", "To establish structural alignment, consistency, and visual order", "To convert graphics to 3D", "To compress image files"],
      correctAnswer: 1,
      explanation: "Grids establish underlying structure, alignment, rhythm, and proportional consistency across layouts."
    },
    {
      question: "What is the space between columns in a grid called?",
      options: ["Margin", "Gutter", "Alleyway", "Baseline"],
      correctAnswer: 1,
      explanation: "Gutters are the spaces between grid columns that separate content blocks."
    },
    {
      question: "What is the area between the outer edge of the page and the content area called?",
      options: ["Gutter", "Margin", "Bleed", "Trim"],
      correctAnswer: 1,
      explanation: "Margins define the outer border whitespace surrounding the layout grid."
    },
    {
      question: "Which grid structure is the most common industry standard for responsive web layouts?",
      options: ["3-column grid", "5-column grid", "12-column grid", "17-column grid"],
      correctAnswer: 2,
      explanation: "A 12-column grid is highly versatile because 12 divides evenly by 1, 2, 3, 4, and 6."
    },
    {
      question: "What is a 'modular grid'?",
      options: ["A grid composed of both vertical columns and horizontal rows creating a matrix of modules", "A grid made only of circles", "A grid without margins", "A grid that cannot be resized"],
      correctAnswer: 0,
      explanation: "Modular grids introduce horizontal flowlines to columns, creating rectangular zones (modules)."
    },
    {
      question: "What is the 'Golden Ratio' approximately equal to in classical design composition?",
      options: ["1:1", "1:1.618", "1:2.5", "1:3.1415"],
      correctAnswer: 1,
      explanation: "The Golden Ratio is roughly 1:1.618 (phi), representing balanced organic proportions."
    },
    {
      question: "What does the 'Rule of Thirds' suggest when composing visual layouts?",
      options: ["Divide the canvas into 3x3 equal parts and place points of interest along the lines or intersections", "Use only three colors in every design", "Limit layouts to three words", "Keep three inches of margin everywhere"],
      correctAnswer: 0,
      explanation: "The rule of thirds divides the canvas into a 3x3 grid, placing focal points on key intersections."
    },
    {
      question: "What is a 'baseline grid' primarily used for?",
      options: ["Aligning vertical typographic rhythm across paragraphs and columns", "Measuring screen brightness", "Color separation for printing", "Cropping bitmap images"],
      correctAnswer: 0,
      explanation: "A baseline grid aligns the bottom of text lines to maintain consistent vertical rhythm."
    },
    {
      question: "In print layouts, what is 'bleed'?",
      options: ["When ink runs and ruins paper", "Artwork extending beyond the trim edge to ensure no white edges remain after cutting", "The center fold of a magazine", "A high contrast shadow"],
      correctAnswer: 1,
      explanation: "Bleed extends artwork usually 1/8 inch (3mm) beyond the cut line to prevent unprinted borders after trimming."
    },
    {
      question: "What is 'hierarchy' in editorial page design?",
      options: ["Alphabetical order of all words", "Arranging elements so viewers naturally perceive their relative importance and order of reading", "Making every headline uppercase", "Using only monochromatic images"],
      correctAnswer: 1,
      explanation: "Visual hierarchy guides the viewer's eye through scale, contrast, weight, and positioning."
    }
  ],

  "Typography Essentials": [
    {
      question: "What is 'kerning' in typography?",
      options: ["Adjusting the spacing between a specific pair of adjacent characters", "The vertical space between lines of text", "The overall tracking across an entire block of text", "The thickness of a font stroke"],
      correctAnswer: 0,
      explanation: "Kerning adjusts the optical space between individual character pairs (e.g. 'AV' or 'To')."
    },
    {
      question: "What is 'leading' (line-height) in typography?",
      options: ["The distance between successive baselines of type", "The first word of a chapter", "The boldest font in a family", "The space between words"],
      correctAnswer: 0,
      explanation: "Leading refers to the vertical distance between lines of text, originally lead strips in letterpress."
    },
    {
      question: "What is 'tracking'?",
      options: ["Adjusting the uniform letter-spacing across a string, word, or block of text", "Tracking where fonts are downloaded from", "Underlining words for emphasis", "Animating text across a screen"],
      correctAnswer: 0,
      explanation: "Tracking applies uniform letter spacing across a whole selection or sentence."
    },
    {
      question: "What distinguishes a 'serif' typeface from a 'sans-serif' typeface?",
      options: ["Serifs have small decorative projections or feet finishing the strokes of letters", "Serifs are always italicized", "Sans-serifs can only be printed in black and white", "Serifs are strictly for computer code"],
      correctAnswer: 0,
      explanation: "Serifs are the small feet or stroke terminals found in classic typefaces like Times New Roman or Garamond."
    },
    {
      question: "What is a 'typographic scale'?",
      options: ["A ruler used to measure print books", "A proportional progression of font sizes (e.g. 12, 14, 16, 20, 24, 32, 48) maintaining visual harmony", "A device that weighs metal lead type", "The file size of an OpenType font"],
      correctAnswer: 1,
      explanation: "A typographic scale uses mathematical ratios to define harmonious heading and body font sizes."
    },
    {
      question: "What is an 'orphan' in typesetting?",
      options: ["A font that was deleted from the system", "A lone word or short line appearing at the top of a new column or page", "A character without a serif", "A missing glyph"],
      correctAnswer: 1,
      explanation: "An orphan is a short line or single word stranded at the top of a column or page."
    },
    {
      question: "What is an ideal line length (measure) for comfortable body text reading?",
      options: ["10-20 characters", "45-75 characters (around 10-12 words)", "150-200 characters", "The full width of any monitor"],
      correctAnswer: 1,
      explanation: "Research confirms 45-75 characters per line prevents reader eye fatigue when scanning back to the next line."
    },
    {
      question: "What is the 'x-height' of a typeface?",
      options: ["The height of lowercase letters like 'x', excluding ascenders and descenders", "The width of the capital letter X", "The point size multiplied by 2", "The slant angle of an italic font"],
      correctAnswer: 0,
      explanation: "The x-height measures the vertical height of lowercase letters without ascenders (like d) or descenders (like p)."
    },
    {
      question: "Why should you generally avoid pairing two typefaces from the exact same classification that look almost identical?",
      options: ["It wastes printer memory", "It creates visual conflict or looks like a mistake rather than intentional contrast", "It violates copyright law", "Browsers will refuse to load both"],
      correctAnswer: 1,
      explanation: "Font pairings thrive on deliberate contrast (e.g. geometric sans with transitional serif), not ambiguous similarities."
    },
    {
      question: "Which modern font file formats are standard for web deployment?",
      options: [".exe and .dll", ".woff and .woff2", ".bmp and .psd", ".swf and .fla"],
      correctAnswer: 1,
      explanation: "WOFF and WOFF2 (Web Open Font Format) provide optimized compression for modern browsers."
    }
  ],

  "Design Theory & Visual Hierarchy": [
    {
      question: "What is the primary factor that draws the viewer's eye first in a visual composition?",
      options: ["Scale and contrast", "File format", "Alphabetical order", "Canvas aspect ratio"],
      correctAnswer: 0,
      explanation: "High contrast in scale, value, or color immediately creates the initial focal point."
    },
    {
      question: "What is the Gestalt principle of 'Proximity'?",
      options: ["Elements placed close together are perceived as belonging to the same group", "All elements must be center-aligned", "Colors that are next to each other on the color wheel", "How close the monitor is to the user's face"],
      correctAnswer: 0,
      explanation: "Proximity states that objects near each other are cognitively grouped as related."
    },
    {
      question: "What reading pattern do web users commonly follow when scanning text-dense desktop layouts?",
      options: ["Z-pattern or F-pattern", "Circular pattern", "Bottom-to-top pattern", "Random diagonal jumps"],
      correctAnswer: 0,
      explanation: "Eyetracking studies demonstrate that readers scan in F-patterns (dense articles) or Z-patterns (landing pages)."
    },
    {
      question: "What is the Gestalt principle of 'Similarity'?",
      options: ["Visual elements sharing shape, color, or style are perceived as performing similar functions", "Using identical icons on every card", "Copying another company's logo", "Matching background to foreground"],
      correctAnswer: 0,
      explanation: "Similarity helps users intuitively recognize patterns, buttons, and content categories."
    },
    {
      question: "What does the Gestalt principle of 'Continuity' state?",
      options: ["The eye is compelled to move through one object and continue to another along a smooth line or curve", "Designs must never end", "Using the same font forever", "Repeating a logo continuously"],
      correctAnswer: 0,
      explanation: "Continuity directs visual navigation along paths, arrows, and aligned contours."
    },
    {
      question: "Why is high contrast between text and background critical?",
      options: ["To ensure accessibility and comfortable readability according to WCAG guidelines", "To make monitors consume less power", "To prevent file corruption", "To ensure text cannot be copied"],
      correctAnswer: 0,
      explanation: "Sufficient contrast (WCAG minimum 4.5:1 for body text) is vital for visual accessibility."
    },
    {
      question: "What is an 'asymmetrical' balance in layout design?",
      options: ["Balancing unequal visual elements with differing weights, sizes, and colors across the composition", "A design that is tilted sideways", "A layout with nothing on one side", "A layout using only odd numbers"],
      correctAnswer: 0,
      explanation: "Asymmetry creates dynamic tension by balancing dissimilar elements through position, scale, and color."
    },
    {
      question: "What does the term 'focal point' mean?",
      options: ["The center of a camera lens", "The primary area of interest that commands attention first in a design", "The smallest label in the footer", "The point where the canvas is folded"],
      correctAnswer: 1,
      explanation: "The focal point is the dominant element designed to capture the viewer's attention first."
    },
    {
      question: "What is visual rhythm in layout design?",
      options: ["Playing music while designing", "The repetition of elements (spacing, shapes, colors) with predictable variation creating flow", "Flashing banner animations", "Using only circular layouts"],
      correctAnswer: 1,
      explanation: "Visual rhythm guides the eye rhythmically across repeating cards, columns, and whitespace."
    },
    {
      question: "What is the consequence of having too many competing focal points on a single page?",
      options: ["Cognitive overload and lack of clarity on what action to take", "Faster reading speed", "Higher conversion rates", "Better search engine ranking"],
      correctAnswer: 0,
      explanation: "When everything is emphasized, nothing stands out, causing cognitive fatigue."
    }
  ]
};

export function getFallbackQuiz(title: string, description: string): QuizQuestion[] {
  // Check direct key
  if (TOPIC_QUIZZES[title]) {
    return TOPIC_QUIZZES[title];
  }

  // Check matching substring
  const match = Object.keys(TOPIC_QUIZZES).find(k => 
    title.toLowerCase().includes(k.toLowerCase()) || 
    k.toLowerCase().includes(title.toLowerCase())
  );
  if (match && TOPIC_QUIZZES[match]) {
    return TOPIC_QUIZZES[match];
  }

  // Generate a strictly topic-bound 10-question quiz based on the lecture title
  return [
    {
      question: `What is the primary conceptual focus of "${title}"?`,
      options: [
        `Mastering the foundational principles and technical workflows of ${title}`,
        `Replacing standard systems with unrelated legacy practices`,
        `Skipping core conventions in favor of unverified shortcuts`,
        `Analyzing unrelated historical developments`
      ],
      correctAnswer: 0,
      explanation: `The core objective is mastering the principles and technical workflows of ${title}.`
    },
    {
      question: `When applying "${title}" in a professional project, what is the best practice?`,
      options: [
        `Ignoring verified industry documentation and standards`,
        `Adhering strictly to official guidelines, clean architecture, and documented conventions`,
        `Deploying unvalidated implementations directly to production without testing`,
        `Relying purely on trial-and-error without structured planning`
      ],
      correctAnswer: 1,
      explanation: `Following official guidelines and clean conventions ensures reliability and maintainability.`
    },
    {
      question: `What deliverable directly demonstrates competence in "${title}"?`,
      options: [
        `A working code implementation, functional deliverable, or verified case study`,
        `A blank repository with only default templates`,
        `A random collection of unrelated links`,
        `An unsubstantiated list of theoretical claims`
      ],
      correctAnswer: 0,
      explanation: `Real-world competence is proven through verifiable code, functional milestones, or case studies.`
    },
    {
      question: `Which approach ensures optimal maintainability when working with ${title}?`,
      options: [
        `Hardcoding values and avoiding modular structure`,
        `Applying modular design, clear naming conventions, and separation of concerns`,
        `Consolidating all logic into a single unreadable monolithic block`,
        `Disabling error logging and automated validation`
      ],
      correctAnswer: 1,
      explanation: `Modular design and separation of concerns make implementations scalable and maintainable.`
    },
    {
      question: `Why is thorough testing and validation critical for ${title}?`,
      options: [
        `It catches bugs early, verifies edge cases, and guarantees predictable behavior`,
        `Testing has no impact on technical deliverables`,
        `It is only needed for massive multinational corporations`,
        `It eliminates the need for proper system architecture`
      ],
      correctAnswer: 0,
      explanation: `Testing verifies edge cases and prevents regressions before project delivery.`
    },
    {
      question: `What role does documentation play in mastering ${title}?`,
      options: [
        `It is redundant once initial implementation is complete`,
        `It serves as the definitive reference for syntax, constraints, and best practices`,
        `It should be avoided in favor of guesswork`,
        `It is only used by beginners`
      ],
      correctAnswer: 1,
      explanation: `Official documentation provides the authoritative reference for constraints and capabilities.`
    },
    {
      question: `How should errors or edge cases be addressed in ${title}?`,
      options: [
        `Suppressing all error messages silently`,
        `Using defensive validation, descriptive error handling, and robust fallbacks`,
        `Terminating the system without explanation on any fault`,
        `Ignoring user input constraints`
      ],
      correctAnswer: 1,
      explanation: `Robust systems use defensive validation and clear error handling.`
    },
    {
      question: `In a portfolio review, how should your work on "${title}" be presented?`,
      options: [
        `With context explaining the problem solved, technical decisions, and measurable outcomes`,
        `Without any explanation or screenshots`,
        `By claiming third-party templates as entirely your own`,
        `Only sharing raw unformatted source files`
      ],
      correctAnswer: 0,
      explanation: `Hiring managers look for the problem statement, technical rationale, and concrete deliverables.`
    },
    {
      question: `Which tool or workflow is indispensable when managing work related to ${title}?`,
      options: [
        `Version control (such as Git) for tracking changes, branching, and collaboration`,
        `Manual copy-pasting of zip files with date suffixes`,
        `Working directly on live production environments without backups`,
        `Storing sensitive tokens directly in public repositories`
      ],
      correctAnswer: 0,
      explanation: `Version control with Git is standard industry practice for tracking changes and collaboration.`
    },
    {
      question: `What is the immediate next step after validating conceptual understanding of "${title}"?`,
      options: [
        `Completing the hands-on Practical Task to apply knowledge in a real-world scenario`,
        `Skipping practical exercises and moving to unrelated topics`,
        `Waiting weeks before writing any code or practical work`,
        `Abandoning the curriculum`
      ],
      correctAnswer: 0,
      explanation: `Applying knowledge in a practical hands-on task cements mastery and earns the practical milestone points.`
    }
  ];
}
