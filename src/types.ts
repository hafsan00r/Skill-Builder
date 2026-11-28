export type StepType = 'video' | 'doc' | 'project' | 'quiz';

export interface PracticalTask {
  id?: string;
  title: string;
  description: string;
  instructions: string;
  deliverable: string;
  isCompleted: boolean;
  submissionText?: string;
  completedAt?: string;
}

export interface Step {
  id: string;
  title: string;
  description: string;
  url: string;
  type: StepType;
  isCompleted: boolean;
  quizPassed?: boolean;
  quizScore?: number;
  projectUrl?: string;
  projectBased?: boolean;
  practicalTask?: PracticalTask;
}

export interface Roadmap {
  id: string;
  userId: string;
  track: string;
  isJobReadyMode?: boolean;
  steps: Step[];
  updatedAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  totalPoints: number;
  currentRoadmapId: string | null;
  joinedAt: string;
  photoURL?: string;
  quizScores?: { [stepId: string]: number }; // score as percentage
}

export const TRACKS = [
  "Python Mastery",
  "Graphic Design",
  "SEO Specialist",
  "Entrepreneurship",
  "Linux Admin",
  "Digital Marketing",
  "C++ Developer",
  "Cyber Security"
];

export const INITIAL_COURSES = {
  "Python Mastery": {
    steps: [
      {
        id: 'p0',
        title: 'The Python Tutorial (Start Here)',
        type: 'doc' as StepType,
        url: 'https://docs.python.org/3/tutorial/index.html',
        description: 'The starting point for the official Python tutorial.',
        practicalTask: {
          title: 'Practical Task: Python Environment & Interactive CLI',
          description: 'Set up your local Python environment and execute a script demonstrating variable handling and formatted console I/O.',
          instructions: '1. Verify Python 3 is installed (run python3 --version).\n2. Write a script that prompts for a user name and target weekly study hours, calculates monthly hours, and prints an f-string summary table.\n3. Verify execution without errors.',
          deliverable: 'Paste your working Python code snippet and the console output execution log.',
          isCompleted: false
        }
      },
      {
        id: 'p1',
        title: 'Python Control Flow',
        type: 'doc' as StepType,
        url: 'https://docs.python.org/3/tutorial/controlflow.html',
        description: 'Official Python tutorial on blocks, if statements, and loops.',
        practicalTask: {
          title: 'Practical Task: Robust Input Validator & Number Evaluator',
          description: 'Build a CLI program that evaluates numeric inputs using while loops, match/case (or if/elif/else), and break/continue statements.',
          instructions: '1. Create a loop that continuously accepts input until the user enters "exit".\n2. Categorize numbers (prime, even, odd, out-of-bounds) using control flow branching.\n3. Implement defensive input checking using try/except to guard against ValueError.',
          deliverable: 'Submit your completed Python script implementing control flow branching.',
          isCompleted: false
        }
      },
      {
        id: 'p2',
        title: 'Python Full Course',
        type: 'video' as StepType,
        url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
        description: 'Comprehensive beginners video course for Python basics.',
        practicalTask: {
          title: 'Practical Task: Multi-Function Text Analysis Utility',
          description: 'Create a standalone Python command line utility that analyzes text files or input strings for word frequency, character counts, and sentence structure.',
          instructions: '1. Define clean modular functions with docstrings.\n2. Count total words, unique words, and identify the top 3 most frequent words.\n3. Format results into a clean text report.',
          deliverable: 'Provide the script source code and sample output run on a paragraph of text.',
          isCompleted: false
        }
      },
      {
        id: 'p3',
        title: 'Data Structures',
        type: 'doc' as StepType,
        url: 'https://docs.python.org/3/tutorial/datastructures.html',
        description: 'Handling lists, dictionaries, and advanced data types.',
        practicalTask: {
          title: 'Practical Task: In-Memory Record Management System',
          description: 'Implement a structured record manager for students or inventory using lists of dictionaries, set operations for unique tags, and list comprehensions.',
          instructions: '1. Represent each record as a dict with id, name, category, and score/price.\n2. Write functions to add, filter using list comprehensions, and calculate statistical medians/averages.\n3. Use set operations to find common tags across records.',
          deliverable: 'Paste your data structures implementation demonstrating CRUD operations and comprehensions.',
          isCompleted: false
        }
      },
      {
        id: 'p4',
        title: 'Classes and Objects',
        type: 'doc' as StepType,
        url: 'https://docs.python.org/3/tutorial/classes.html',
        description: 'Grasping object-oriented programming with Python classes.',
        practicalTask: {
          title: 'Practical Task: Object-Oriented Banking Transaction System',
          description: 'Design an object-oriented class hierarchy with an Account base class, SavingsAccount subclass, and Transaction audit log.',
          instructions: '1. Use __init__ for instance initialization and define methods for deposit(), withdraw(), and audit().\n2. Use @property for balance access with balance validation.\n3. Implement __str__ for human-readable account summaries.',
          deliverable: 'Submit your OOP class hierarchy with test instantiations and transactions.',
          isCompleted: false
        }
      },
      {
        id: 'p5',
        title: 'Standard Library Overview',
        type: 'doc' as StepType,
        url: 'https://docs.python.org/3/tutorial/stdlib.html',
        description: 'Exploring the massive built-in power of Python.',
        practicalTask: {
          title: 'Practical Task: Automated File & JSON Data Processor',
          description: 'Build an automated backup and audit script using Python standard libraries (os, pathlib, json, datetime).',
          instructions: '1. Scan a mock directory for files, gather metadata (file size, modified timestamp).\n2. Serialize the metadata into a formatted backup report in JSON.\n3. Include basic error handling and logging via the logging module.',
          deliverable: 'Paste your automation script source code along with the generated JSON output sample.',
          isCompleted: false
        }
      }
    ]
  },
  "Graphic Design": {
    steps: [
      {
        id: 'g0',
        title: 'Graphic Design Masterclass (Foundation)',
        type: 'video' as StepType,
        url: 'https://www.youtube.com/watch?v=qU-47K6G0k4&list=PLoIsaEnkof6uykVKLv5r5Raz7pANG7ZZg',
        description: 'Your core foundation. Watch this complete series to understand professional design workflows from start to finish.',
        practicalTask: {
          title: 'Practical Task: Creative Design Brief & Moodboard',
          description: 'Formulate a comprehensive design brief and assemble a visual moodboard for a modern, sustainable brand concept.',
          instructions: '1. Choose a brand concept (e.g., sustainable apparel, eco-friendly cafe, tech startup).\n2. Define target audience personas, brand values, tone of voice, and deliverables.\n3. Curate a moodboard with color direction, imagery styles, and typography inspirations.',
          deliverable: 'Provide a written design brief summary and descriptions/links to your moodboard elements.',
          isCompleted: false
        }
      },
      {
        id: 'g1',
        title: 'Design Theory & Visual Hierarchy',
        type: 'doc' as StepType,
        url: 'https://design.tutsplus.com/articles/the-7-step-guide-to-becoming-a-graphic-designer--cms-34351',
        description: 'Deep dive into the laws of visual communication and how to lead a viewer\'s eye.',
        practicalTask: {
          title: 'Practical Task: Visual Hierarchy Poster / Landing Wireframe',
          description: 'Design a visual hierarchy specification defining focal point, secondary elements, and tertiary details.',
          instructions: '1. Create a 3-tier hierarchy hierarchy plan (Primary Call to Action, Secondary supporting details, Footer info).\n2. Apply the Gestalt principle of Proximity and Contrast to ensure effortless scanning.\n3. Document the typographic and scale decisions made.',
          deliverable: 'Submit your visual hierarchy plan detailing font sizes, spatial relationships, and contrast values.',
          isCompleted: false
        }
      },
      {
        id: 'g2',
        title: 'Color Theory & Psychology',
        type: 'doc' as StepType,
        url: 'https://www.interaction-design.org/literature/topics/color-theory',
        description: 'Learn how to use color palettes to evoke specific emotional responses in your audience.',
        practicalTask: {
          title: 'Practical Task: Brand Color System & Accessibility Matrix',
          description: 'Build a production-ready 5-color brand palette with HEX, RGB, CMYK values, and WCAG AA contrast verification.',
          instructions: '1. Select 1 primary dominant color, 1 secondary accent, and 3 neutrals (light, mid, dark).\n2. Calculate contrast ratios between text and background pairings using WCAG guidelines (minimum 4.5:1).\n3. Document emotional psychology rationale for the selected tones.',
          deliverable: 'Submit the color palette specification sheet (HEX, RGB, CMYK values, contrast scores, and usage rules).',
          isCompleted: false
        }
      },
      {
        id: 'g4',
        title: 'Mastering Adobe Photoshop',
        type: 'video' as StepType,
        url: 'https://www.youtube.com/playlist?list=PL2V6mU9N_tB99LzR8VIn1p9vLp7T_4R3G',
        description: 'Comprehensive Photoshop training for photo editing, retouching, and digital painting.',
        practicalTask: {
          title: 'Practical Task: Non-Destructive Product Retouch & Composite',
          description: 'Plan and execute a non-destructive image composite workflow using adjustment layers, layer masks, and smart objects.',
          instructions: '1. Isolate a product subject cleanly using pen tool or selection masks.\n2. Apply Curves and Color Balance adjustment layers clipped to the subject.\n3. Match ambient shadows and lighting temperature with the background canvas.',
          deliverable: 'Detail the step-by-step layer stack structure and masking techniques utilized.',
          isCompleted: false
        }
      },
      {
        id: 'g5',
        title: 'The Grid System & Layout Design',
        type: 'doc' as StepType,
        url: 'https://www.interaction-design.org/literature/topics/grid-systems',
        description: 'Master the structural "skeleton" of design to create balanced and organized layouts using grids.',
        practicalTask: {
          title: 'Practical Task: 12-Column Editorial Grid Architecture',
          description: 'Construct a 12-column modular grid wireframe for an editorial magazine layout or desktop SaaS homepage.',
          instructions: '1. Establish page margins (outer padding), column widths, and gutter dimensions (e.g. 24px).\n2. Position hero headlines, multi-column body paragraphs, and visual assets along modular baselines.\n3. Verify that elements align strictly to grid guides.',
          deliverable: 'Submit your grid specification outline detailing column spans, gutter widths, and layout alignment rules.',
          isCompleted: false
        }
      },
      {
        id: 'g6',
        title: 'Typography Essentials',
        type: 'doc' as StepType,
        url: 'https://fonts.google.com/knowledge',
        description: 'Understand font pairing, hierarchy, and how typography defines brand personality.',
        practicalTask: {
          title: 'Practical Task: Brand Typographic Scale & Pairing Guide',
          description: 'Create an industry-standard typographic scale specification pairing a distinctive heading font with a legible body font.',
          instructions: '1. Select one display/heading typeface and one body typeface.\n2. Define a mathematical type scale (e.g. 1.25 Major Third: 16px, 20px, 25px, 31px, 39px, 48px).\n3. Specify line-height (leading), letter-spacing (tracking), and maximum line width (65-75ch).',
          deliverable: 'Submit your complete typography style sheet with font names, sizing scale, line heights, and usage rules.',
          isCompleted: false
        }
      },
      {
        id: 'g7',
        title: 'Branding & Identity Systems',
        type: 'doc' as StepType,
        url: 'https://99designs.com/blog/logo-branding/what-is-branding/',
        description: 'How to build cohesive visual identities that go beyond just a logo.',
        practicalTask: {
          title: 'Practical Task: Comprehensive Brand Identity Guidelines',
          description: 'Compile a Brand Identity Standards document covering logo clear space, color variations, iconography, and incorrect usage examples.',
          instructions: '1. Outline logo variations (primary horizontal, secondary stacked, monochrome mark).\n2. Define clear-space exclusion zones and minimum reproduction sizes.\n3. Document at least 4 "Do Not" misuse examples (e.g. stretching, unapproved color pairing).',
          deliverable: 'Submit the structured outline or PDF summary of your Brand Guidelines document.',
          isCompleted: false
        }
      },
      {
        id: 'g9',
        title: 'Freelancing & Finding Clients',
        type: 'doc' as StepType,
        url: 'https://design.tutsplus.com/articles/how-to-start-a-freelance-graphic-design-business--cms-24239',
        description: 'How to build your business, price your work, and manage design clients successfully.',
        practicalTask: {
          title: 'Practical Task: Freelance Client Proposal & Rate Card',
          description: 'Draft a client project proposal template including scope of work, revision terms, payment milestones, and value-based pricing.',
          instructions: '1. Write an executive summary and project scope description for a brand identity package.\n2. Detail deliverables, schedule milestones, and revision limits (e.g. 2 rounds included).\n3. Structure a 50% deposit / 50% completion payment schedule.',
          deliverable: 'Submit your client proposal and contract terms template.',
          isCompleted: false
        }
      },
      {
        id: 'g10',
        title: 'Final Portfolio: Brand Identity',
        type: 'project' as StepType,
        url: 'https://www.behance.net/',
        description: 'Compile your best work into a professional brand identity package on Behance.',
        practicalTask: {
          title: 'Practical Task: Case Study Portfolio Presentation',
          description: 'Structure and publish an end-to-end design case study showcasing problem statement, process sketches, color/type decisions, and mockup applications.',
          instructions: '1. Prepare high-resolution mockups (stationery, digital apps, outdoor signage).\n2. Write a case study narrative explaining the client challenge and strategic creative solution.\n3. Assemble images into a Behance project or web portfolio page.',
          deliverable: 'Submit your portfolio case study link and project summary narrative.',
          isCompleted: false
        }
      }
    ]
  },
  "SEO Specialist": {
    steps: [
      {
        id: 's1',
        title: 'SEO Strategy Playlist',
        type: 'video' as StepType,
        url: 'https://www.youtube.com/watch?v=ESkjP4Gg3TQ&list=PLoIsaEnkof6vmnmhg9jLiJMIdM-ymnoYE',
        description: 'Learn how to rank websites and drive organic traffic.',
        practicalTask: {
          title: 'Practical Task: Keyword Intent Research Matrix',
          description: 'Conduct keyword research identifying high-value commercial, informational, and transactional keywords with search volume and intent classification.',
          instructions: '1. Select a niche business.\n2. Find 15 keywords categorized by search intent (Informational, Commercial, Transactional).\n3. Prioritize targets by keyword difficulty and business potential.',
          deliverable: 'Submit your 15-keyword intent matrix with suggested page title tags and H1 headings.',
          isCompleted: false
        }
      },
      {
        id: 's2',
        title: 'The SEO Guide',
        type: 'doc' as StepType,
        url: 'https://moz.com/beginners-guide-to-seo',
        description: 'Deep dive into technical and content SEO.',
        practicalTask: {
          title: 'Practical Task: On-Page Technical SEO Audit',
          description: 'Perform a full on-page and technical SEO audit on a sample website covering meta tags, core web vitals, schema markup, and internal linking.',
          instructions: '1. Audit title tag lengths (50-60 chars) and meta descriptions (150-160 chars).\n2. Check image alt tags, canonical tags, and mobile friendliness.\n3. Recommend schema.org JSON-LD structured data implementation.',
          deliverable: 'Submit the technical SEO audit report with prioritized recommendations.',
          isCompleted: false
        }
      }
    ]
  },
  "Entrepreneurship": {
    steps: [
      {
        id: 'e1',
        title: 'Social Entrepreneurship',
        type: 'doc' as StepType,
        url: 'https://www.life-global.org/course/318-social-entrepreneurship',
        description: 'How to build and manage a business with a social mission.',
        practicalTask: {
          title: 'Practical Task: Social Enterprise Theory of Change',
          description: 'Articulate the problem, target beneficiaries, direct intervention, and long-term measurable social impact indicators.',
          instructions: '1. Identify an underserved community or environmental challenge.\n2. Draft a Theory of Change connecting activities to measurable outputs and outcomes.\n3. Describe the revenue model sustaining the enterprise.',
          deliverable: 'Submit your Theory of Change framework and revenue model summary.',
          isCompleted: false
        }
      },
      {
        id: 'e2',
        title: 'Business Strategy Foundation',
        type: 'doc' as StepType,
        url: 'https://www.strategyzer.com/canvas/business-model-canvas',
        description: 'Visualizing and testing business models.',
        practicalTask: {
          title: 'Practical Task: 9-Block Business Model Canvas',
          description: 'Develop a complete Business Model Canvas outlining value proposition, customer segments, channels, cost structure, and revenue streams.',
          instructions: '1. Complete all 9 blocks of the Strategyzer Business Model Canvas.\n2. Detail unique value proposition vs existing market alternatives.\n3. Identify the highest-risk assumption and design a validation experiment.',
          deliverable: 'Submit the completed Business Model Canvas breakdown and validation plan.',
          isCompleted: false
        }
      }
    ]
  },
  "Linux Admin": {
    steps: [
      {
        id: 'l1',
        title: 'Introduction to Linux',
        type: 'doc' as StepType,
        url: 'https://training.linuxfoundation.org/training/introduction-to-linux/',
        description: 'The official introductory course by the Linux Foundation.',
        practicalTask: {
          title: 'Practical Task: Linux Directory Navigation & User Permissions',
          description: 'Practice fundamental Linux terminal commands for file management, piping, and permission security (chmod, chown).',
          instructions: '1. Create a structured directory hierarchy (/projects/web/{logs,src,config}).\n2. Set octal permissions (750 for scripts, 640 for config files).\n3. Demonstrate grep, pipes (|), and output redirection (>>).',
          deliverable: 'Paste your terminal command log showing file operations and ls -la permissions.',
          isCompleted: false
        }
      },
      {
        id: 'l2',
        title: 'Linux Survival Practice',
        type: 'doc' as StepType,
        url: 'https://linuxsurvival.com/',
        description: 'Interactive command line tutorials for Linux mastery.',
        practicalTask: {
          title: 'Practical Task: Automated Bash Server Health & Log Monitoring Script',
          description: 'Write a shell script that checks disk space, CPU load, and monitors log files for error keywords, writing alerts to an incident file.',
          instructions: '1. Use df -h, uptime, and free -m to collect metrics.\n2. Set threshold logic (e.g. disk > 80% triggers alert).\n3. Add crontab scheduling instructions for hourly execution.',
          deliverable: 'Submit your bash script source code and output test execution log.',
          isCompleted: false
        }
      }
    ]
  },
  "C++ Developer": {
    steps: [
      {
        id: 'c1',
        title: 'C++ Programming Book',
        type: 'doc' as StepType,
        url: 'https://invent.ilmkidunya.com/images/Section/7.pdf',
        description: 'A comprehensive guide and reference for C++ development.',
        practicalTask: {
          title: 'Practical Task: Memory Management & Pointers Implementation',
          description: 'Demonstrate pointer arithmetic, dynamic heap allocation with new/delete, and smart pointers (std::unique_ptr) to prevent memory leaks.',
          instructions: '1. Create a dynamic array allocation using raw pointers and verify manual deallocation.\n2. Refactor using std::unique_ptr and std::make_unique.\n3. Compile with -Wall -Wextra and verify clean execution.',
          deliverable: 'Paste the C++ source code demonstrating safe pointer usage and memory allocation.',
          isCompleted: false
        }
      },
      {
        id: 'c2',
        title: 'C++ Full Course',
        type: 'video' as StepType,
        url: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
        description: 'Video introduction to object-oriented programming in C++.',
        practicalTask: {
          title: 'Practical Task: Polymorphic Entity System',
          description: 'Construct a C++ class hierarchy using pure virtual functions (interfaces), derived classes, and virtual destructors.',
          instructions: '1. Define an abstract base class Entity with virtual void render() const = 0.\n2. Implement derived classes Player and Obstacle.\n3. Demonstrate runtime polymorphism using a vector of std::unique_ptr<Entity>.',
          deliverable: 'Submit your C++ header and cpp files with polymorphic test output.',
          isCompleted: false
        }
      }
    ]
  },
  "Cyber Security": {
    steps: [
      {
        id: 'cs1',
        title: 'Cybersecurity Awareness',
        type: 'doc' as StepType,
        url: 'https://www.life-global.org/course/346-introduction-to-cybersecurity-awareness',
        description: 'Essential security training for digital citizens.',
        practicalTask: {
          title: 'Practical Task: Organizational Security Threat Model',
          description: 'Perform a STRIDE threat modeling assessment on an authentication workflow, detailing mitigation strategies for credential attacks.',
          instructions: '1. Analyze threat vectors (Phishing, Brute Force, Credential Stuffing).\n2. Define enterprise password complexity and Multi-Factor Authentication (MFA) policies.\n3. Document incident response protocols for compromised credentials.',
          deliverable: 'Submit your STRIDE threat matrix and corporate security policy proposal.',
          isCompleted: false
        }
      },
      {
        id: 'cs2',
        title: 'Security for Software Managers',
        type: 'doc' as StepType,
        url: 'https://training.linuxfoundation.org/training/security-for-software-development-managers-lfd125/',
        description: 'Ensuring security in professional software environments.',
        practicalTask: {
          title: 'Practical Task: Secure SDLC Vulnerability Checklist',
          description: 'Design a security pipeline checklist integrating SAST (Static Analysis), DAST (Dynamic Analysis), and Dependency Scanning into CI/CD.',
          instructions: '1. Define security gates for PR reviews and code merges.\n2. Specify secret scanning mechanisms to prevent credential leaks in Git.\n3. Establish patching SLAs for critical vs moderate CVEs.',
          deliverable: 'Submit your Secure SDLC pipeline checklist and incident escalation matrix.',
          isCompleted: false
        }
      },
      {
        id: 'cs3',
        title: 'XSS Defense',
        type: 'video' as StepType,
        url: 'https://training.linuxfoundation.org/express-learning/xss-exploits-and-defenses-lfel1010/',
        description: 'Technical workshop on preventing cross-site scripting.',
        practicalTask: {
          title: 'Practical Task: XSS Prevention & Content Security Policy (CSP)',
          description: 'Analyze reflected and stored XSS vectors, and write a strict HTTP Content Security Policy (CSP) header configuration.',
          instructions: '1. Demonstrate context-aware output encoding (HTML, JavaScript, Attribute contexts).\n2. Draft a restrictive CSP header with script-src, object-src, and default-src directives.\n3. Explain how HttpOnly and SameSite cookie flags protect session integrity.',
          deliverable: 'Submit the CSP header configuration and context-sensitive encoding code snippets.',
          isCompleted: false
        }
      }
    ]
  },
  "Digital Marketing": {
    steps: [
      {
        id: 'dm1',
        title: 'Marketing Analytics',
        type: 'doc' as StepType,
        url: 'https://analytics.google.com/analytics/academy/course/6',
        description: 'Data-driven marketing certification by Google.',
        practicalTask: {
          title: 'Practical Task: Full-Funnel KPI & Attribution Model',
          description: 'Build a marketing attribution model calculating CAC (Customer Acquisition Cost), LTV (Lifetime Value), and conversion rates across funnel stages.',
          instructions: '1. Model Top-of-Funnel (awareness), Middle-of-Funnel (consideration), and Bottom-of-Funnel (purchase).\n2. Calculate blended CAC vs paid acquisition CAC.\n3. Formulate data-backed recommendations to reduce churn by 15%.',
          deliverable: 'Submit the marketing analytics model summary with formulas and strategic recommendations.',
          isCompleted: false
        }
      },
      {
        id: 'dm2',
        title: 'Content Strategy',
        type: 'doc' as StepType,
        url: 'https://blog.hubspot.com/marketing',
        description: 'Mastering inbound marketing and content distribution.',
        practicalTask: {
          title: 'Practical Task: 30-Day Multi-Channel Content Calendar',
          description: 'Develop a 30-day omnichannel content distribution calendar featuring pillar content pieces, social syndication, and email newsletters.',
          instructions: '1. Define 3 core content pillars addressing buyer pain points.\n2. Schedule 1 major pillar asset (e.g. whitepaper or deep-dive article) and 12 derivative social posts.\n3. Specify conversion goals and UTM tagging conventions for tracking.',
          deliverable: 'Submit your 30-day editorial calendar table with headlines, channels, and UTM tracking parameters.',
          isCompleted: false
        }
      }
    ]
  }
};
