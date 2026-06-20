export interface SyllabusTopic {
  name: string;
  subtopics: string[];
}

export interface SyllabusSubject {
  name: string;
  topics: SyllabusTopic[];
}

export const EXAM_LIST = [
  "UPSC CSE",
  "SSC CGL",
  "JEE Main & Advanced",
  "NEET",
  "GATE Computer Science",
  "CAT",
  "Banking Exams"
];

export const SYLLABUS_DATABASE: Record<string, SyllabusSubject[]> = {
  "UPSC CSE": [
    {
      name: "Indian Polity & Governance",
      topics: [
        { name: "Constitutional Framework", subtopics: ["Historical Background", "Making of the Constitution", "Preamble", "Union and its Territory", "Citizenship", "Fundamental Rights", "DPSP", "Fundamental Duties"] },
        { name: "System of Government", subtopics: ["Parliamentary System", "Federal System", "Centre-State Relations", "Inter-State Relations", "Emergency Provisions"] },
        { name: "Central Government", subtopics: ["President", "Vice-President", "Prime Minister", "Central Council of Ministers", "Parliament", "Supreme Court"] },
        { name: "State Government", subtopics: ["Governor", "Chief Minister", "State Council of Ministers", "State Legislature", "High Court", "Subordinate Courts"] },
        { name: "Local Government", subtopics: ["Panchayati Raj", "Municipalities"] }
      ]
    },
    {
      name: "History of India & National Movement",
      topics: [
        { name: "Ancient Indian History", subtopics: ["Harappan Civilization", "Vedic Period", "Buddhism and Jainism", "Mauryan Empire", "Gupta Age", "Harsha & Post-Gupta"] },
        { name: "Medieval Indian History", subtopics: ["Tripartite Struggle", "Delhi Sultanate", "Mughal Empire", "Vijayanagara & Bahmani", "Maratha Confederacy"] },
        { name: "Modern Indian History", subtopics: ["Advent of Europeans", "British Consolidation", "Revolt of 1857", "Socio-Religious Movements", "Indian National Congress Formation"] },
        { name: "Indian National Movement", subtopics: ["Moderate and Extremist Phases", "Gandhian Era (1915-1947)", "Peasant & Tribal Movements", "Revolutionary Activities", "Partition & Independence"] }
      ]
    },
    {
      name: "Geography",
      topics: [
        { name: "Physical Geography (Global)", subtopics: ["Geomorphology & Earth Interior", "Climatology & Winds", "Oceanography & Currents", "Biogeography & Soils"] },
        { name: "Indian Physical Geography", subtopics: ["Physiographic Divisions", "Drainage Systems & Rivers", "Monsoon & Climate", "Natural Vegetation & Wildlife"] },
        { name: "Economic & Human Geography", subtopics: ["Agriculture & Irrigation", "Mineral & Energy Resources", "Industries Location", "Population & Urbanization"] }
      ]
    },
    {
      name: "Indian Economy",
      topics: [
        { name: "National Income Accounting", subtopics: ["GD, GNP, NNP", "Inflation & Indices (CPI, WPI)", "Business Cycles"] },
        { name: "Monetary & Fiscal Policy", subtopics: ["RBI & Banking System", "Monetary Policy Committee", "Union Budgeting", "Taxation System (GST)"] },
        { name: "Sectors of Indian Economy", subtopics: ["Agriculture & Land Reforms", "Industrial Policy & MSME", "Services Sector", "External Sector & BOP", "Poverty & Demographics"] }
      ]
    },
    {
      name: "Environment and Ecology",
      topics: [
        { name: "General Ecology", subtopics: ["Ecosystem Functions", "Food Chains & Food Webs", "Ecological Pyramid", "Nutrient Cycles"] },
        { name: "Biodiversity", subtopics: ["IUCN & Endangered Species", "National Parks & Sanctuaries", "Wetlands & Ramsar Sites", "Hotspots in India"] },
        { name: "Climate Change & Pollution", subtopics: ["Greenhouse Effect", "Global Warming & Protocols (Kyoto, Paris)", "Air & Water Pollution Acts"] }
      ]
    }
  ],
  "SSC CGL": [
    {
      name: "Quantitative Aptitude",
      topics: [
        { name: "Arithmetic", subtopics: ["Ratio and Proportion", "Percentage", "Profit and Loss", "Simple and Compound Interest", "Time and Work", "Speed, Time and Distance", "Averages", "Mixture and Alligation"] },
        { name: "Algebra & Number System", subtopics: ["Basic Algebraic Identities", "LCM and HCF", "Surds and Indices", "Decimal Fractions"] },
        { name: "Geometry & Mensuration", subtopics: ["Triangles Congruence & Similarity", "Circles & Tangents", "Quadrilaterals", "Prism, Pyramid, Cone, Sphere"] },
        { name: "Trigonometry & Heights", subtopics: ["Trigonometric Ratios", "Trigonometric Identities", "Heights and Distances"] }
      ]
    },
    {
      name: "General Intelligence & Reasoning",
      topics: [
        { name: "Verbal Reasoning", subtopics: ["Analogy & Classification", "Coding-Decoding", "Blood Relations", "Syllogism", "Series Completion", "Direction Sense", "Venn Diagrams"] },
        { name: "Non-Verbal Reasoning", subtopics: ["Paper Folding & Cutting", "Mirror & Water Images", "Embedded Figures", "Pattern Completion", "Dice & Cubes"] }
      ]
    },
    {
      name: "English Language & Comprehension",
      topics: [
        { name: "Grammar & Vocabulary", subtopics: ["Error Spotting", "Fill in the Blanks", "Synonyms & Antonyms", "Idioms & Phrases", "One Word Substitution", "Active and Passive Voice", "Direct and Indirect Speech"] },
        { name: "Comprehension Ability", subtopics: ["Cloze Test", "Sentence Re-arrangement", "Reading Comprehension Passages"] }
      ]
    },
    {
      name: "General Awareness",
      topics: [
        { name: "General Science", subtopics: ["Physics Mechanics & Optics", "Chemistry Periodic Table & Gas Laws", "Biology Human Body & Plant Kingdom"] },
        { name: "Social Sciences", subtopics: ["History (Ancient, Medieval, Modern)", "Geography (Indian & World)", "Indian Economy Indicators", "Polity & Constitution"] },
        { name: "Static GK & Current Affairs", subtopics: ["Books and Authors", "Awards and Honors", "Sports & Sports Terms", "National & International Events"] }
      ]
    }
  ],
  "JEE Main & Advanced": [
    {
      name: "Mathematics",
      topics: [
        { name: "Algebra", subtopics: ["Quadratic Equations", "Complex Numbers", "Matrices & Determinants", "Probability", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series"] },
        { name: "Calculus", subtopics: ["Limits, Continuity & Differentiability", "Application of Derivatives", "Indefinite & Definite Integrals", "Differential Equations", "Area under Curves"] },
        { name: "Coordinate Geometry", subtopics: ["Straight Lines", "Circles", "Parabola, Ellipse & Hyperbola"] },
        { name: "Trigonometry & Vectors", subtopics: ["Trigonometric Equations", "Inverse Trigonometric Functions", "3D Geometry", "Vector Algebra"] }
      ]
    },
    {
      name: "Physics",
      topics: [
        { name: "Mechanics", subtopics: ["Kinematics & Laws of Motion", "Work, Energy & Power", "Rotational Motion", "Gravitation", "Properties of Solids & Fluids"] },
        { name: "Thermodynamics & Waves", subtopics: ["Thermal Properties of Matter", "Laws of Thermodynamics", "Kinetic Theory of Gases", "Simple Harmonic Motion", "Sound Waves & Doppler Effect"] },
        { name: "Electromagnetism", subtopics: ["Electrostatics", "Current Electricity", "Magnetic Effects of Current", "Electromagnetic Induction & AC"] },
        { name: "Optics & Modern Physics", subtopics: ["Ray Optics & Wave Optics", "Dual Nature of Matter & Radiation", "Atoms and Nuclei", "Semiconductor Electronics"] }
      ]
    },
    {
      name: "Chemistry",
      topics: [
        { name: "Physical Chemistry", subtopics: ["Some Basic Concepts", "Atomic Structure", "Chemical Bonding & Molecular Structure", "Thermodynamics & Equilibrium", "Chemical Kinetics", "Solutions & Electrochemistry"] },
        { name: "Inorganic Chemistry", subtopics: ["Periodic Table & Properties", "s-Block & p-Block Elements", "d-Block & f-Block Elements", "Coordination Compounds", "Metallurgy Processes"] },
        { name: "Organic Chemistry", subtopics: ["General Organic Chemistry (GOC)", "Hydrocarbons", "Haloalkanes and Haloarenes", "Alcohols, Phenols & Ethers", "Aldehydes, Ketones & Carboxylic Acids", "Biomolecules & Polymers"] }
      ]
    }
  ],
  "NEET": [
    {
      name: "Biology (Botany & Zoology)",
      topics: [
        { name: "Diversity of Living Organisms", subtopics: ["Five Kingdom Classification", "Plant Kingdom", "Animal Kingdom Structure"] },
        { name: "Structural Organization & Cell", subtopics: ["Anatomy of Flowering Plants", "Cell: The Unit of Life", "Biomolecules", "Cell Cycle and Cell Division"] },
        { name: "Plant Physiology", subtopics: ["Photosynthesis in Higher Plants", "Respiration in Plants", "Plant Growth and Development"] },
        { name: "Human Physiology", subtopics: ["Breathing & Exchange of Gases", "Body Fluids and Circulation", "Locomotion and Movement", "Neural Control & Chemical Coordination"] },
        { name: "Genetics & Biotechnology", subtopics: ["Principles of Inheritance & Variation", "Molecular Basis of Inheritance", "Biotechnology Principles", "Biotechnology Applications"] },
        { name: "Ecology & Environment", subtopics: ["Organisms and Populations", "Ecosystem Structure", "Biodiversity & Conservation"] }
      ]
    },
    {
      name: "Physics",
      topics: [
        { name: "Mechanics & Fluid Statics", subtopics: ["Dimensional Analysis", "Motion in 1D & 2D", "Newton's Laws", "Circular Motion", "Surface Tension & Viscosity"] },
        { name: "Heat & Electrodynamics", subtopics: ["Calorimetry", "Coulomb's Law", "Ohm's Law & Circuit Analysis", "Ampere's Law & Magnetism"] },
        { name: "Modern Physics", subtopics: ["Nuclei & Photoelectric Effect", "X-Rays", "Logic Gates & Diodes"] }
      ]
    },
    {
      name: "Chemistry",
      topics: [
        { name: "Organic Reactions & Names", subtopics: ["Hydrocarbons Basics", "Aldol & Cannizzaro Reactions", "Polymers & Environmental Chemistry"] },
        { name: "Inorganic Coordination & Bonds", subtopics: ["VSEPR Theory", "Coordination Number & Isomerism", "Ores extraction"] },
        { name: "Physical Calculations", subtopics: ["Stoichiometry", "pH Calculation", "Galvanic & Electrolytic Cells", "Arrhenius Equation"] }
      ]
    }
  ],
  "GATE Computer Science": [
    {
      name: "Theoretical Computer Science",
      topics: [
        { name: "Mathematical Logic & Discrete Maths", subtopics: ["Propositional and First-Order Logic", "Sets, Relations, Functions", "Groups & Partial Orders", "Combinatorics & Generating Functions", "Graph Theory: Connectivity & Coloring"] },
        { name: "Theory of Computation", subtopics: ["Regular Expressions & Finite Automata", "Context-Free Grammars & PDA", "Turing Machines & Undecidability"] },
        { name: "Engineering Mathematics", subtopics: ["Linear Algebra: Eigenvalues & Matrices", "Calculus: Limits & Integration", "Probability: Random Variables & Distributions"] }
      ]
    },
    {
      name: "Systems & Architecture",
      topics: [
        { name: "Digital Logic", subtopics: ["Boolean Algebra & Logic Gates", "Combinational Circuits (Mux, Decoders)", "Sequential Circuits (Flip-Flops, Counters)"] },
        { name: "Computer Organization & Architecture", subtopics: ["Machine Instructions & Addressing Modes", "ALU, Data-Path & Control Unit", "Instruction Pipelining", "Memory Hierarchy: Cache & Virtual Memory", "I/O Interface & DMA"] },
        { name: "Operating Systems", subtopics: ["Processes, Threads & CPU Scheduling", "Process Synchronization & Semaphores", "Deadlocks & Avoidance", "Memory Management: Paging & Segmentation", "File Systems & Disk Scheduling"] }
      ]
    },
    {
      name: "Software & Programming",
      topics: [
        { name: "Programming & Data Structures", subtopics: ["C Programming Concepts", "Recursion & Parameter Passing", "Arrays, Stacks, Queues, Linked Lists", "Trees & Binary Search Trees", "Binary Heaps & Graphs Representation"] },
        { name: "Algorithms", subtopics: ["Searching & Sorting Algorithms", "Asymptotic Time & Space Complexity", "Algorithm Design: Greedy & Dynamic Programming", "Graph Traversal (BFS, DFS)", "Shortest Paths (Dijkstra, Bellman-Ford)"] },
        { name: "Compiler Design", subtopics: ["Lexical Analysis & Parsing", "Syntax-Directed Translation", "Intermediate Code Generation & Optimization"] }
      ]
    },
    {
      name: "Databases & Networks",
      topics: [
        { name: "Database Management Systems", subtopics: ["ER Model & Relational Schema", "Relational Algebra & Tuple Calculus", "SQL Queries", "Database Design: Normal Forms (1NF, 2NF, 3NF, BCNF)", "Transactions, Concurrency (2PL, Acid)"] },
        { name: "Computer Networks", subtopics: ["OSI & TCP/IP Layer Architectures", "Data Link Layer: Framing & Sliding Window", "Network Layer: Routing (IPv4, IPv6, Subnetting)", "Transport Layer: TCP/UDP Flow & Congestion", "Application Layer: HTTP, DNS, SMTP"] }
      ]
    }
  ],
  "CAT": [
    {
      name: "Verbal Ability & Reading Comprehension (VARC)",
      topics: [
        { name: "Reading Comprehension", subtopics: ["Fact-Based Reading Passages", "Opinion-Based Analytical Passages", "Tone and Theme Extraction"] },
        { name: "Verbal Ability", subtopics: ["Parajumbles (Inherent Flow)", "Out of Context Sentence", "Paragraph Summary", "Sentence Completion"] }
      ]
    },
    {
      name: "Data Interpretation & Logical Reasoning (DILR)",
      topics: [
        { name: "Data Interpretation", subtopics: ["Bar Charts and Line Graphs", "Pie Charts and Scatter Plots", "Venn Diagrams & Set Relations", "Caselets & Dense Tables", "Radar and Net Graphs"] },
        { name: "Logical Reasoning", subtopics: ["Linear & Circular Arrangements", "Matrix Arrangements & Seating Grid", "Team Selection & Constraints", "Binary Logic (Truth-Tellers & Liars)", "Networks & Game Theory Tournament"] }
      ]
    },
    {
      name: "Quantitative Ability (QA)",
      topics: [
        { name: "Arithmetic Section", subtopics: ["Profit-Loss-Discount", "Percentages, Ratios", "TSD (Time-Speed-Distance, Trains, Escalators)", "Averages, Mixtures & Alligations", "Time, Work, Pipes & Cisterns"] },
        { name: "Algebra & Number Systems", subtopics: ["Logarithms & Exponents", "Linear & Quadratic Equations", "Inequalities & Modulus Graphs", "Surds, Indices & LCM/HCF Remainder Theorems"] },
        { name: "Modern Maths & Geometry", subtopics: ["Permutations, Combinations & Probability", "Sequences, Series & Progression AP/GP", "Circles, Triangles, Coordinate Mensuration"] }
      ]
    }
  ],
  "Banking Exams": [
    {
      name: "Reasoning Ability",
      topics: [
        { name: "Puzzles & Seating Arrangement", subtopics: ["Linear and Floor-Based Puzzles", "Circular & Square Seating arrangements", "Tabulation & Box Puzzles"] },
        { name: "Logical Logical Reasoning", subtopics: ["Syllogisms (Only a few cases)", "Inequalities", "Coding-Decoding (New Pattern)", "Blood Relations & Direction Sense", "Data Sufficiency", "Input-Output Arrangements"] }
      ]
    },
    {
      name: "Quantitative Aptitude",
      topics: [
        { name: "Data Interpretation", subtopics: ["Tabular DI & Bar Graph", "Line & Pie DI", "Missing DI & Caselets", "Probability & Quantity Comparisons"] },
        { name: "Arithmetic Word Problems", subtopics: ["Profit and Loss", "Simple and Compound Interest (Annual/Half)", "Averages, Ages & Partnership", "Time and Distance, Boats, Pipes"] },
        { name: "Speed Mathematics", subtopics: ["Simplification and Approximation", "Missing & Wrong Number Series", "Quadratic Equations Comparisons"] }
      ]
    },
    {
      name: "English Language",
      topics: [
        { name: "Reading & Cloze", subtopics: ["Reading Comprehension", "Cloze Test (Grammar and Context)", "Error Detection & Correction"] },
        { name: "Verbal Skills", subtopics: ["Sentence Rearrangement (Parajumble)", "Double Fillers & Starters", "Idioms usage"] }
      ]
    },
    {
      name: "General & Financial Awareness",
      topics: [
        { name: "Financial & Banking Awareness", subtopics: ["History of Indian Banking", "RBI and its Functions", "Monetary Policy & Inflation Instruments", "Basel Norms & Deposit Schemes", "Financial Markets: Capital and Money Market"] },
        { name: "Current Affairs & Schemes", subtopics: ["Latest Government Policies", "MoUs and Summits", "Defense exercises & Awards"] }
      ]
    }
  ]
};
