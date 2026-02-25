// =====================================================
// GLOBAL VARIABLES
// =====================================================

let selectedExam = "";
let examQuestions = [];
let currentQuestionIndex = 0;
let timerInterval;
let totalTime = 0; // set per exam in startExam(): JEE/NEET 180 min, SSC 60 min
// Per-question timer (seconds) - separate from paper timer. JEE/NEET: 2 min per question; SSC: 1 min per question
const PER_QUESTION_TIME = {
    JEE: 2 * 60,   // 2 minutes per question (paper timer remains 180 min)
    NEET: 2 * 60,  // 2 minutes per question (paper timer remains 180 min)
    SSC: 1 * 60    // 1 minute per question
};
// Total paper duration per exam (seconds) - each exam is separate with its own timing
const EXAM_DURATION = {
    JEE: 180 * 60,   // 180 minutes
    NEET: 180 * 60,  // 180 minutes
    SSC: 60 * 60     // 1 hour
};

// Subject-wise sections for palette (start index inclusive, end exclusive)
const EXAM_SECTIONS = {
    JEE: [
        { name: "Physics", start: 0, end: 30 },
        { name: "Chemistry", start: 30, end: 60 },
        { name: "Mathematics", start: 60, end: 90 }
    ],
    NEET: [
        { name: "Biology", start: 0, end: 90 },
        { name: "Chemistry", start: 90, end: 135 },
        { name: "Physics", start: 135, end: 180 }
    ],
    SSC: [
        { name: "General Awareness", start: 0, end: 25 },
        { name: "Quantitative Aptitude", start: 25, end: 50 },
        { name: "English", start: 50, end: 75 },
        { name: "General Intelligence", start: 75, end: 100 }
    ]
};

let questionTimerInterval;
let questionTimeLeft = 0;
// Time spent per question (seconds) - set when leaving each question
let questionEnteredAt = 0; // timestamp when current question was loaded (for time tracking)


// =====================================================
// QUESTION GENERATOR
// =====================================================

const questionBank = {};

// JEE Questions
questionBank.JEE = [
    // ===== PHYSICS (Questions 1-30) =====
    {id: 1, question: "A ball is thrown vertically upward with initial velocity 20 m/s. The maximum height reached is (g = 10 m/s²):", options: ["10 m", "20 m", "30 m", "40 m"], correct: 1, userAnswer: null},
    {id: 2, question: "Two forces of 3N and 4N act at right angles. The resultant force is:", options: ["5N", "6N", "7N", "8N"], correct: 0, userAnswer: null},
    {id: 3, question: "If sin(θ) = 3/5, then cos(θ) is:", options: ["4/5", "3/4", "5/3", "√34/5"], correct: 0, userAnswer: null},
    {id: 4, question: "The coefficient of restitution for a perfectly elastic collision is:", options: ["0", "0.5", "1", ">1"], correct: 2, userAnswer: null},
    {id: 5, question: "A car moves with constant velocity. The net force acting on it is:", options: ["Zero", "Positive", "Negative", "Cannot determine"], correct: 0, userAnswer: null},
    {id: 6, question: "The SI unit of momentum is:", options: ["kg·m/s²", "kg·m/s", "N/s", "J·s"], correct: 1, userAnswer: null},
    {id: 7, question: "If an object falls freely for 5 seconds, the distance covered is (g = 10 m/s²):", options: ["50 m", "100 m", "125 m", "250 m"], correct: 2, userAnswer: null},
    {id: 8, question: "The angular velocity is related to linear velocity by:", options: ["v = ω/r", "v = ωr", "v = ω + r", "v = ω² r"], correct: 1, userAnswer: null},
    {id: 9, question: "The work done by friction is always:", options: ["Positive", "Negative", "Zero", "Depends on surface"], correct: 1, userAnswer: null},
    {id: 10, question: "A satellite in circular orbit has constant __________ but changing __________:", options: ["velocity; speed", "speed; velocity", "acceleration; force", "momentum; kinetic energy"], correct: 1, userAnswer: null},
    {id: 11, question: "The capacity of a body to do work is called:", options: ["Force", "Power", "Energy", "Momentum"], correct: 2, userAnswer: null},
    {id: 12, question: "Hooke's law states that stress is proportional to:", options: ["Strain", "Force", "Pressure", "Temperature"], correct: 0, userAnswer: null},
    {id: 13, question: "The frequency of a wave is 50 Hz. Its time period is:", options: ["0.02 s", "0.05 s", "50 s", "100 s"], correct: 0, userAnswer: null},
    {id: 14, question: "In simple harmonic motion, the acceleration is always directed towards:", options: ["Mean position", "Extreme position", "Fixed point", "Observer"], correct: 0, userAnswer: null},
    {id: 15, question: "The velocity of sound in air at 20°C is approximately:", options: ["300 m/s", "340 m/s", "440 m/s", "500 m/s"], correct: 1, userAnswer: null},
    {id: 16, question: "When light travels from a denser to a rarer medium, it:", options: ["Bends towards normal", "Bends away from normal", "Goes straight", "Reflects back"], correct: 1, userAnswer: null},
    {id: 17, question: "The focal length of a concave mirror is:", options: ["Always positive", "Always negative", "Can be both", "Zero"], correct: 1, userAnswer: null},
    {id: 18, question: "The SI unit of electric field is:", options: ["N/C", "C/N", "N·C", "C"], correct: 0, userAnswer: null},
    {id: 19, question: "Ohm's law states V = IR, where R is:", options: ["Resistance", "Reactance", "Reluctance", "Resistivity"], correct: 0, userAnswer: null},
    {id: 20, question: "The magnetic field inside a solenoid is:", options: ["Zero", "Uniform", "Non-uniform", "Depends on current"], correct: 1, userAnswer: null},
    {id: 21, question: "A transformer works on the principle of:", options: ["Self induction", "Mutual induction", "Electromagnetic induction", "Hysteresis"], correct: 2, userAnswer: null},
    {id: 22, question: "The de Broglie wavelength of a particle is given by λ =:", options: ["h/mv", "mv/h", "h·mv", "h/v"], correct: 0, userAnswer: null},
    {id: 23, question: "The ionization energy is the energy required to:", options: ["Form an ion", "Remove an electron", "Add an electron", "Break a bond"], correct: 1, userAnswer: null},
    {id: 24, question: "In nuclear fission, the nucleus breaks into:", options: ["Two equal parts", "Two unequal parts", "Three parts", "Electrons"], correct: 1, userAnswer: null},
    {id: 25, question: "The half-life of a radioactive element is:", options: ["Time to decay completely", "Time for half to decay", "Time for 75% to decay", "Constant for all elements"], correct: 1, userAnswer: null},
    {id: 26, question: "The thermal energy of an ideal gas depends on:", options: ["Pressure and volume", "Temperature only", "Pressure only", "Volume and temperature"], correct: 1, userAnswer: null},
    {id: 27, question: "Entropy is a measure of:", options: ["Order", "Disorder", "Energy", "Heat"], correct: 1, userAnswer: null},
    {id: 28, question: "The first law of thermodynamics is related to:", options: ["Heat and temperature", "Order and disorder", "Energy conservation", "Efficiency"], correct: 2, userAnswer: null},
    {id: 29, question: "If pressure increases, volume decreases at constant temperature (Boyle's Law). This is:", options: ["Direct proportion", "Inverse proportion", "No relation", "Exponential"], correct: 1, userAnswer: null},
    {id: 30, question: "The escape velocity from Earth's surface depends on:", options: ["Mass of object", "Radius of Earth", "Both mass and radius", "Neither"], correct: 1, userAnswer: null},

    // ===== CHEMISTRY (Questions 31-60) =====
    {id: 31, question: "The electron configuration of copper (Cu) is:", options: ["[Ar] 3d⁹ 4s²", "[Ar] 3d¹⁰ 4s¹", "[Ar] 3d⁸ 4s²", "[Ar] 3d¹⁰ 4s²"], correct: 1, userAnswer: null},
    {id: 32, question: "Which of the following is a covalent compound?", options: ["NaCl", "CO₂", "CaO", "MgCl₂"], correct: 1, userAnswer: null},
    {id: 33, question: "The oxidation state of S in H₂SO₄ is:", options: ["+4", "+5", "+6", "+3"], correct: 2, userAnswer: null},
    {id: 34, question: "In the reaction 2H₂ + O₂ → 2H₂O, hydrogen is:", options: ["Oxidized", "Reduced", "Hydrated", "Decomposed"], correct: 0, userAnswer: null},
    {id: 35, question: "The pH of a neutral solution is:", options: ["0", "7", "14", "1"], correct: 1, userAnswer: null},
    {id: 36, question: "Which element has the highest electronegativity?", options: ["Oxygen", "Chlorine", "Fluorine", "Nitrogen"], correct: 2, userAnswer: null},
    {id: 37, question: "The bond angle in CH₄ is:", options: ["90°", "109.5°", "120°", "180°"], correct: 1, userAnswer: null},
    {id: 38, question: "Hybridization of carbon in benzene (C₆H₆) is:", options: ["sp", "sp²", "sp³", "sp³d"], correct: 1, userAnswer: null},
    {id: 39, question: "The rate of reaction increases with:", options: ["Decrease in temperature", "Decrease in concentration", "Increase in temperature", "Decrease in surface area"], correct: 2, userAnswer: null},
    {id: 40, question: "A catalyst works by:", options: ["Increasing activation energy", "Decreasing activation energy", "Changing equilibrium", "Absorbing heat"], correct: 1, userAnswer: null},
    {id: 41, question: "The equilibrium constant Kc is dimensionless when:", options: ["All coefficients are 1", "Reactants equal products", "Δn = 0", "System is at equilibrium"], correct: 2, userAnswer: null},
    {id: 42, question: "Le Chatelier's principle states that a system shifts to:", options: ["Minimize volume", "Maximize temperature", "Counteract stress", "Increase pressure"], correct: 2, userAnswer: null},
    {id: 43, question: "The law of mass action applies to reactions at:", options: ["Room temperature", "Any temperature", "Equilibrium", "Initial state"], correct: 2, userAnswer: null},
    {id: 44, question: "Buffer solutions resist changes in:", options: ["Temperature", "Pressure", "pH", "Concentration"], correct: 2, userAnswer: null},
    {id: 45, question: "The solubility product Ksp increases with:", options: ["Decrease in temperature", "Increase in temperature", "Decrease in pressure", "No change with temperature"], correct: 1, userAnswer: null},
    {id: 46, question: "Molarity is defined as:", options: ["Moles per liter", "Grams per liter", "Moles per kg", "Grams per 100 mL"], correct: 0, userAnswer: null},
    {id: 47, question: "Standard electrode potential measures:", options: ["Electrode capacity", "Tendency to lose electrons", "Tendency to gain electrons", "Conductivity"], correct: 2, userAnswer: null},
    {id: 48, question: "In galvanic cells, oxidation occurs at the:", options: ["Cathode", "Anode", "Electrolyte", "Salt bridge"], correct: 1, userAnswer: null},
    {id: 49, question: "Faraday's law of electrolysis is used to:", options: ["Calculate pH", "Calculate current", "Calculate amount of substance", "Measure voltage"], correct: 2, userAnswer: null},
    {id: 50, question: "The reducing agent is the substance that:", options: ["Gains electrons", "Loses electrons", "Shares electrons", "Donates protons"], correct: 1, userAnswer: null},
    {id: 51, question: "Aromatic compounds are stable due to:", options: ["Single bonds", "Delocalized electrons", "Rotation", "Inductive effect"], correct: 1, userAnswer: null},
    {id: 52, question: "Alkanes are named using the prefix:", options: ["Alk-", "Alkan-", "Alk-en-", "Alk-yn-"], correct: 1, userAnswer: null},
    {id: 53, question: "The functional group in alcohols is:", options: ["-CHO", "-OH", "-COOH", "-NH₂"], correct: 1, userAnswer: null},
    {id: 54, question: "Esters are formed from the reaction of:", options: ["Alcohol + Alkene", "Acid + Alkane", "Acid + Alcohol", "Aldehyde + Alcohol"], correct: 2, userAnswer: null},
    {id: 55, question: "The IUPAC name of CH₃CH₂CHO is:", options: ["Propane", "Propanol", "Propanal", "Propene"], correct: 2, userAnswer: null},
    {id: 56, question: "Isomerism in alkenes is due to:", options: ["Different functional groups", "Different positions of double bond", "Different chains", "All of above"], correct: 2, userAnswer: null},
    {id: 57, question: "Which reaction is used to test for the presence of C=C?", options: ["Bromine water", "Tollens test", "Fehling test", "Ninhydrin test"], correct: 0, userAnswer: null},
    {id: 58, question: "Grignard reagent (RMgX) acts as a:", options: ["Nucleophile", "Electrophile", "Catalyst", "Oxidizing agent"], correct: 0, userAnswer: null},
    {id: 59, question: "The conjugate base of H₂PO₄⁻ is:", options: ["H₃PO₄", "HPO₄²⁻", "PO₄³⁻", "H⁺"], correct: 1, userAnswer: null},
    {id: 60, question: "Hydrolysis is a type of:", options: ["Condensation", "Decomposition", "Combination", "Substitution"], correct: 1, userAnswer: null},

    // ===== MATHEMATICS (Questions 61-90) =====
    {id: 61, question: "The value of log₁₀(1000) is:", options: ["1", "2", "3", "4"], correct: 2, userAnswer: null},
    {id: 62, question: "If log₂(x) = 5, then x is:", options: ["10", "25", "32", "64"], correct: 2, userAnswer: null},
    {id: 63, question: "The derivative of x³ + 2x² - 5x + 3 is:", options: ["3x² + 4x - 5", "3x² + 4x + 3", "x³ + 4x - 5", "3x + 4"], correct: 0, userAnswer: null},
    {id: 64, question: "The derivative of sin(x) is:", options: ["cos(x)", "-cos(x)", "sin(x)", "tan(x)"], correct: 0, userAnswer: null},
    {id: 65, question: "∫(2x + 3)dx equals:", options: ["x² + 3x + C", "2x² + 3x + C", "x² + 3 + C", "2x + 3 + C"], correct: 0, userAnswer: null},
    {id: 66, question: "∫₀¹ x² dx equals:", options: ["1/3", "1/2", "2/3", "1"], correct: 0, userAnswer: null},
    {id: 67, question: "The limit of sin(x)/x as x → 0 is:", options: ["0", "1", "∞", "undefined"], correct: 1, userAnswer: null},
    {id: 68, question: "If |x - 3| = 5, then x is:", options: ["-2 or 8", "-2 or -8", "2 or -8", "2 or 8"], correct: 0, userAnswer: null},
    {id: 69, question: "The solution set of x² - 5x + 6 = 0 is:", options: ["{2, 3}", "{1, 6}", "{2, 4}", "{3, 4}"], correct: 0, userAnswer: null},
    {id: 70, question: "The quadratic formula gives roots of ax² + bx + c = 0 as:", options: ["(-b ± √(b²-4ac))/2a", "(-b ± √(b²+4ac))/2a", "(b ± √(b²-4ac))/2a", "(-b ± √(4ac-b²))/2a"], correct: 0, userAnswer: null},
    {id: 71, question: "The sum of an arithmetic series with first term a, last term l, and n terms is:", options: ["n(a+l)/2", "n(a-l)/2", "2n(a+l)", "n²(a+l)/2"], correct: 0, userAnswer: null},
    {id: 72, question: "The sum to infinity of a G.P. with first term a and common ratio r (|r|<1) is:", options: ["a/(1-r)", "a/(1+r)", "ar/(1-r)", "a/(r-1)"], correct: 0, userAnswer: null},
    {id: 73, question: "The distance between points (1, 2) and (4, 6) is:", options: ["5", "7", "√26", "√13"], correct: 0, userAnswer: null},
    {id: 74, question: "The slope of line 3x + 4y = 12 is:", options: ["3/4", "-3/4", "4/3", "-4/3"], correct: 1, userAnswer: null},
    {id: 75, question: "The equation of a circle with center (h, k) and radius r is:", options: ["(x-h)² + (y-k)² = r", "(x-h)² + (y-k)² = r²", "(x+h)² + (y+k)² = r²", "x² + y² = r"], correct: 1, userAnswer: null},
    {id: 76, question: "The value of sin(π/6) is:", options: ["1/2", "√3/2", "1", "0"], correct: 0, userAnswer: null},
    {id: 77, question: "tan(π/4) equals:", options: ["0", "1", "√3", "1/√3"], correct: 1, userAnswer: null},
    {id: 78, question: "If cos(A) = 3/5, then sin(A) is (A in first quadrant):", options: ["4/5", "3/4", "5/3", "-4/5"], correct: 0, userAnswer: null},
    {id: 79, question: "sin(A+B) equals:", options: ["sin(A) + sin(B)", "sin(A)cos(B) + cos(A)sin(B)", "sin(A)cos(B) - cos(A)sin(B)", "cos(A+B)"], correct: 1, userAnswer: null},
    {id: 80, question: "The inverse of matrix [[1, 0], [0, 1]] is:", options: ["[[1, 0], [0, 1]]", "[[0, 1], [1, 0]]", "Does not exist", "[[1, 1], [1, 1]]"], correct: 0, userAnswer: null},
    {id: 81, question: "The determinant of [[a, b], [c, d]] is:", options: ["a + d", "ad - bc", "ad + bc", "a - d"], correct: 1, userAnswer: null},
    {id: 82, question: "nCr + nCr-1 equals:", options: ["nCr+1", "n+1Cr", "n+1Cr+1", "2nCr"], correct: 1, userAnswer: null},
    {id: 83, question: "The number of ways to arrange n different objects is:", options: ["n", "n!", "2ⁿ", "C(n,2)"], correct: 1, userAnswer: null},
    {id: 84, question: "The probability of an impossible event is:", options: ["0", "1", "0.5", "undefined"], correct: 0, userAnswer: null},
    {id: 85, question: "If P(A) = 0.4 and P(B) = 0.5, and A and B are independent, then P(A∩B) is:", options: ["0.9", "0.1", "0.2", "0.8"], correct: 2, userAnswer: null},
    {id: 86, question: "The mean of data 2, 4, 6, 8 is:", options: ["4", "5", "6", "7"], correct: 1, userAnswer: null},
    {id: 87, question: "The variance of a constant value is:", options: ["1", "0", "Undefined", "Constant"], correct: 1, userAnswer: null},
    {id: 88, question: "In complex numbers, i² equals:", options: ["1", "-1", "0", "i"], correct: 1, userAnswer: null},
    {id: 89, question: "The modulus of 3 + 4i is:", options: ["3", "4", "5", "7"], correct: 2, userAnswer: null},
    {id: 90, question: "The conjugate of a + bi is:", options: ["-a - bi", "a - bi", "-a + bi", "ai + b"], correct: 1, userAnswer: null},
];

// NEET - 180 Questions (Biology: 90, Chemistry: 45, Physics: 45)
questionBank.NEET = [
    // ===== BIOLOGY (Questions 1-90) =====
    {id: 1, question: "Which organelle is known as the 'powerhouse of the cell'?", options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"], correct: 1, userAnswer: null},
    {id: 2, question: "The vascular tissue that transports water in plants is:", options: ["Phloem", "Xylem", "Cambium", "Epidermis"], correct: 1, userAnswer: null},
    {id: 3, question: "DNA replication is a _________ process:", options: ["Semi-conservative", "Conservative", "Dispersive", "Non-directive"], correct: 0, userAnswer: null},
    {id: 4, question: "The basic unit of heredity is:", options: ["Chromosome", "Gene", "DNA", "Ribosome"], correct: 1, userAnswer: null},
    {id: 5, question: "Which of the following is an example of symbiosis?", options: ["Bees pollinating flowers", "Crocodile and plover bird", "Lion and zebra", "Fungi and algae"], correct: 3, userAnswer: null},
    {id: 6, question: "The enzyme that catalyzes the breakdown of glucose is:", options: ["Protease", "Lipase", "Amylase", "Phosphatase"], correct: 2, userAnswer: null},
    {id: 7, question: "How many chambers does the human heart have?", options: ["2", "3", "4", "5"], correct: 2, userAnswer: null},
    {id: 8, question: "The process of making proteins from mRNA is called:", options: ["Translation", "Transcription", "Replication", "Mutation"], correct: 0, userAnswer: null},
    {id: 9, question: "Which blood group is the universal donor?", options: ["A", "B", "AB", "O"], correct: 3, userAnswer: null},
    {id: 10, question: "Photosynthesis occurs in the _________ of the plant:", options: ["Roots", "Leaves", "Stem", "Flowers"], correct: 1, userAnswer: null},
    {id: 11, question: "The number of chromosomes in human cells is:", options: ["23", "46", "44", "48"], correct: 1, userAnswer: null},
    {id: 12, question: "Gregor Mendel's law of segregation involves:", options: ["One trait", "Two traits", "Three traits", "Four traits"], correct: 0, userAnswer: null},
    {id: 13, question: "Which hormone regulates blood glucose level?:", options: ["Glucagon", "Insulin", "Both A and B", "Adrenaline"], correct: 2, userAnswer: null},
    {id: 14, question: "The functional unit of kidney is:", options: ["Nephron", "Glomerulus", "Renal tubule", "Bowman's capsule"], correct: 0, userAnswer: null},
    {id: 15, question: "Tropism in plants is a response to:", options: ["Light", "Gravity", "Touch", "All of the above"], correct: 3, userAnswer: null},
    {id: 16, question: "Which organelle is the site of protein synthesis?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"], correct: 1, userAnswer: null},
    {id: 17, question: "The stage of meiosis where homologous chromosomes separate:", options: ["Meiosis I", "Meiosis II", "Prophase", "Anaphase"], correct: 0, userAnswer: null},
    {id: 18, question: "Starch is a polymer of:", options: ["Glucose", "Fructose", "Sucrose", "Galactose"], correct: 0, userAnswer: null},
    {id: 19, question: "The pH inside the stomach is:", options: ["1-2", "7", "8-9", "10"], correct: 0, userAnswer: null},
    {id: 20, question: "Which of the following is an excretory organ?", options: ["Liver", "Kidney", "Skin", "All of the above"], correct: 3, userAnswer: null},
    {id: 21, question: "Bacteria are prokaryotes because they lack:", options: ["Cell wall", "Ribosome", "Nucleus", "Flagella"], correct: 2, userAnswer: null},
    {id: 22, question: "The outermost layer of the eye is:", options: ["Cornea", "Sclera", "Iris", "Retina"], correct: 1, userAnswer: null},
    {id: 23, question: "Muscle contraction requires:", options: ["ATP only", "Calcium only", "Both ATP and calcium", "Glucose"], correct: 2, userAnswer: null},
    {id: 24, question: "The number of pairs of ribs in humans is:", options: ["10", "11", "12", "13"], correct: 2, userAnswer: null},
    {id: 25, question: "Phototropism is controlled by hormone:", options: ["Gibberellin", "Auxin", "Cytokinin", "Ethylene"], correct: 1, userAnswer: null},
    {id: 26, question: "The main constituent of cell membrane is:", options: ["Protein", "Carbohydrate", "Lipid", "Nucleic acid"], correct: 2, userAnswer: null},
    {id: 27, question: "Which part of brain controls balance and coordination?", options: ["Cerebrum", "Cerebellum", "Medulla", "Thalamus"], correct: 1, userAnswer: null},
    {id: 28, question: "Down's syndrome is caused by:", options: ["Extra chromosome 21", "Missing chromosome 21", "Extra chromosome 18", "Missing chromosome 18"], correct: 0, userAnswer: null},
    {id: 29, question: "The enzyme that cuts DNA is:", options: ["DNA polymerase", "Restriction enzyme", "Ligase", "Topoisomerase"], correct: 1, userAnswer: null},
    {id: 30, question: "Myopia is corrected by lens:", options: ["Convex", "Concave", "Cylindrical", "Bifocal"], correct: 1, userAnswer: null},
    {id: 31, question: "The valve between right atrium and ventricle is:", options: ["Tricuspid", "Bicuspid", "Semilunar", "Aortic"], correct: 0, userAnswer: null},
    {id: 32, question: "Capillaries are formed by:", options: ["Arteries", "Veins", "Arterioles and venules", "Lymph vessels"], correct: 2, userAnswer: null},
    {id: 33, question: "The enzyme pepsin works in:", options: ["Mouth", "Intestines", "Stomach", "Duodenum"], correct: 2, userAnswer: null},
    {id: 34, question: "White blood cells are involved in:", options: ["Oxygen transport", "Immunity", "Clotting", "Nutrition"], correct: 1, userAnswer: null},
    {id: 35, question: "The part of neuron that transmits impulses:", options: ["Dendrite", "Axon", "Soma", "Synapse"], correct: 1, userAnswer: null},
    {id: 36, question: "Antibodies are proteins produced by:", options: ["Red blood cells", "Platelets", "Plasma cells", "Lymphocytes"], correct: 2, userAnswer: null},
    {id: 37, question: "The process of seed germination requires:", options: ["Light", "This water", "Dormancy breaking", "Both B and C"], correct: 3, userAnswer: null},
    {id: 38, question: "Pollination by wind is called:", options: ["Anemophily", "Hydrophily", "Entomophily", "Ornithophily"], correct: 0, userAnswer: null},
    {id: 39, question: "Fruit is a ripened:", options: ["Ovary", "Seed", "Flower", "Ovule"], correct: 0, userAnswer: null},
    {id: 40, question: "The xylem tissue helps in:", options: ["Water transport", "Food transport", "Hormone transport", "Waste transport"], correct: 0, userAnswer: null},
    {id: 41, question: "Root hair is an extension of:", options: ["Epidermis", "Cortex", "Endodermis", "Xylem"], correct: 0, userAnswer: null},
    {id: 42, question: "Transpiration is the loss of water through:", options: ["Roots", "Leaves", "Stems", "Fruits"], correct: 1, userAnswer: null},
    {id: 43, question: "The process by which plants make their own food is:", options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"], correct: 1, userAnswer: null},
    {id: 44, question: "Chlorophyll is located in:", options: ["Cytoplasm", "Plastids", "Mitochondria", "Vacuole"], correct: 1, userAnswer: null},
    {id: 45, question: "C3 cycle is part of:", options: ["Dark reaction", "Light reaction", "Both", "Krebs cycle"], correct: 0, userAnswer: null},
    {id: 46, question: "The rate limiting enzyme in photosynthesis is:", options: ["RuBisCO", "PEP carboxylase", "Hexokinase", "ATP synthase"], correct: 0, userAnswer: null},
    {id: 47, question: "Aerobic respiration yields approximately _________ ATP per glucose:", options: ["30", "32", "36", "38"], correct: 3, userAnswer: null},
    {id: 48, question: "Glycolysis takes place in:", options: ["Mitochondria", "Cytoplasm", "Chloroplasts", "Golgi apparatus"], correct: 1, userAnswer: null},
    {id: 49, question: "The Krebs cycle occurs in:", options: ["Outer membrane", "Inner membrane", "Matrix", "Cristae"], correct: 2, userAnswer: null},
    {id: 50, question: "Fermentation produces:", options: ["Alcohol and CO₂", "Lactic acid", "Both A and B", "Water"], correct: 2, userAnswer: null},
    {id: 51, question: "The genetic code has _________ possible codons:", options: ["48", "61", "64", "128"], correct: 2, userAnswer: null},
    {id: 52, question: "Start codon is:", options: ["AUG", "UGA", "UAA", "UAG"], correct: 0, userAnswer: null},
    {id: 53, question: "tRNA reads the genetic code through:", options: ["Codon", "Anticodon", "Gene", "Promoter"], correct: 1, userAnswer: null},
    {id: 54, question: "Mutation is a change in:", options: ["Protein", "DNA sequence", "Chromosome number", "Allele frequency"], correct: 1, userAnswer: null},
    {id: 55, question: "Turner's syndrome involves:", options: ["45,XX", "47,XXX", "45,XO", "46,XY"], correct: 2, userAnswer: null},
    {id: 56, question: "Gene map is related with:", options: ["Physical distance", "Genetic distance", "Both A and B", "Mutation rate"], correct: 2, userAnswer: null},
    {id: 57, question: "DNA fingerprinting is used for:", options: ["Identification", "Treatment", "Prevention", "All"], correct: 0, userAnswer: null},
    {id: 58, question: "Plasmids are found in:", options: ["Nucleus", "Bacteria", "Mitochondria", "Ribosomes"], correct: 1, userAnswer: null},
    {id: 59, question: "A vector used in genetic engineering is:", options: ["Plasmid", "Virus", "Chromosome", "Both A and B"], correct: 3, userAnswer: null},
    {id: 60, question: "PCR is used to:", options: ["Cut DNA", "Amplify DNA", "Synthesize DNA", "Denature DNA"], correct: 1, userAnswer: null},
    {id: 61, question: "Biodiversity is highest in:", options: ["Temperate forest", "Tropical forest", "Desert", "Tundra"], correct: 1, userAnswer: null},
    {id: 62, question: "The process of succession changes:", options: ["Climate", "Species composition", "Soil", "All"], correct: 3, userAnswer: null},
    {id: 63, question: "Nitrogen fixation is done by:", options: ["Bacteria", "Fungi", "Algae", "Both A and C"], correct: 3, userAnswer: null},
    {id: 64, question: "Food chains are usually limited to _________ trophic levels:", options: ["2", "3-4", "5-6", "10"], correct: 1, userAnswer: null},
    {id: 65, question: "Biomagnification is an increase in:", options: ["Organism size", "Toxic concentration", "Population size", "Metabolism"], correct: 1, userAnswer: null},
    {id: 66, question: "Acid rain has pH:", options: ["Less than 5.6", "7", "More than 7", "Neutral"], correct: 0, userAnswer: null},
    {id: 67, question: "Ozone layer depletion is caused by:", options: ["CO₂", "CFCs", "Nitrogen oxides", "Methane"], correct: 1, userAnswer: null},
    {id: 68, question: "Eutrophication results in:", options: ["Algal bloom", "Oxygen depletion", "Fish death", "All"], correct: 3, userAnswer: null},
    {id: 69, question: "Deforestation leads to:", options: ["Soil erosion", "Climate change", "Habitat loss", "All"], correct: 3, userAnswer: null},
    {id: 70, question: "Conservation biology focuses on:", options: ["Protecting species", "Protecting ecosystems", "Protecting genes", "All"], correct: 3, userAnswer: null},
    {id: 71, question: "Biofertilizer includes:", options: ["Nitrogen-fixing bacteria", "Mycorrhizal fungi", "Phosphate solubilizing bacteria", "All"], correct: 3, userAnswer: null},
    {id: 72, question: "The most abundant protein in the human body is:", options: ["Keratin", "Collagen", "Hemoglobin", "Insulin"], correct: 1, userAnswer: null},
    {id: 73, question: "Myelin sheath is made of:", options: ["Protein", "Lipid", "Carbohydrate", "Nucleic acid"], correct: 1, userAnswer: null},
    {id: 74, question: "Bone matrix is composed of:", options: ["Calcium and phosphate", "Collagen", "Water", "All"], correct: 3, userAnswer: null},
    {id: 75, question: "The spinal cord contains _________ pairs of spinal nerves:", options: ["30", "31", "32", "33"], correct: 1, userAnswer: null},
    {id: 76, question: "Synapse transmits impulses via:", options: ["Electrical signal", "Neurotransmitters", "Direct contact", "Hormones"], correct: 1, userAnswer: null},
    {id: 77, question: "The refractory period prevents:", options: ["Muscle contraction", "Action potential reversal", "Impulse conduction", "Nerve stimulation"], correct: 2, userAnswer: null},
    {id: 78, question: "Resting membrane potential is approximately:", options: ["-70 mV", "+70 mV", "-50 mV", "0 mV"], correct: 0, userAnswer: null},
    {id: 79, question: "Schwann cells are found in:", options: ["CNS", "PNS", "Brain", "Spinal cord"], correct: 1, userAnswer: null},
    {id: 80, question: "Reflex arc does not involve:", options: ["Sensory neuron", "Motor neuron", "Spinal cord", "Brain"], correct: 3, userAnswer: null},
    {id: 81, question: "The cerebellum controls:", options: ["Speech", "Vision", "Muscle coordination", "Autonomic functions"], correct: 2, userAnswer: null},
    {id: 82, question: "Memory is stored in:", options: ["Cerebrum", "Cerebellum", "Medulla", "Thalamus"], correct: 0, userAnswer: null},
    {id: 83, question: "GABA neurotransmitter is:", options: ["Excitatory", "Inhibitory", "Modulatory", "Stimulatory"], correct: 1, userAnswer: null},
    {id: 84, question: "Thyroxine increases:", options: ["Metabolism", "Growth", "Development", "All"], correct: 3, userAnswer: null},
    {id: 85, question: "Parathyroid glands regulate:", options: ["Calcium levels", "Phosphate levels", "Both", "Glucose levels"], correct: 2, userAnswer: null},
    {id: 86, question: "LH and FSH are secreted by:", options: ["Thyroid", "Adrenal", "Pituitary", "Pancreas"], correct: 2, userAnswer: null},
    {id: 87, question: "Menopause signals the end of:", options: ["Puberty", "Reproduction", "Ovulation", "Menstruation"], correct: 3, userAnswer: null},
    {id: 88, question: "Fraternal twins are:", options: ["Identical", "Non-identical", "Clones", "Monozygotic"], correct: 1, userAnswer: null},
    {id: 89, question: "The embryonic membrane protecting the fetus is:", options: ["Chorion", "Amnion", "Allantois", "Yolk sac"], correct: 1, userAnswer: null},
    {id: 90, question: "Lactation is stimulated by:", options: ["Prolactin", "Oxytocin", "Estrogen", "Progesterone"], correct: 0, userAnswer: null},

    // ===== CHEMISTRY (Questions 91-135) =====
    {id: 91, question: "The oxidation state of Cl in ClO₄⁻ is:", options: ["+5", "+7", "+1", "+4"], correct: 1, userAnswer: null},
    {id: 92, question: "Which element has the lowest electronegativity?", options: ["Sodium", "Potassium", "Lithium", "Rubidium"], correct: 3, userAnswer: null},
    {id: 93, question: "Ionic compounds dissolve in:", options: ["Polar solvents", "Non-polar solvents", "Both", "Depends"], correct: 0, userAnswer: null},
    {id: 94, question: "The molecular geometry of NH₃ is:", options: ["Trigonal planar", "Tetrahedral", "Trigonal pyramidal", "Linear"], correct: 2, userAnswer: null},
    {id: 95, question: "Hydrogen bonding occurs between:", options: ["H and O", "H and N", "H and F", "All"], correct: 3, userAnswer: null},
    {id: 96, question: "Rate constant increases with:", options: ["Temperature", "Pressure", "Concentration", "Volume"], correct: 0, userAnswer: null},
    {id: 97, question: "Zero-order reaction rate depends on:", options: ["Reactant concentration", "Temperature", "Catalyst", "Nothing"], correct: 3, userAnswer: null},
    {id: 98, question: "The unit of rate constant for first-order reaction is:", options: ["mol/L/s", "L/mol/s", "s⁻¹", "mol·L⁻¹"], correct: 2, userAnswer: null},
    {id: 99, question: "Solubility product (Ksp) increases with:", options: ["Temperature increase", "Temperature decrease", "Pressure", "Volume"], correct: 0, userAnswer: null},
    {id: 100, question: "Henderson-Hasselbalch equation is used for:", options: ["Buffer", "Titration", "pH calculations", "All"], correct: 3, userAnswer: null},
    {id: 101, question: "Oxidizing agent is:", options: ["Reduced", "Oxidized", "Unchanged", "Neutralized"], correct: 0, userAnswer: null},
    {id: 102, question: "In galvanic cells, anode is:", options: ["Positive", "Negative", "Neutral", "Depends"], correct: 1, userAnswer: null},
    {id: 103, question: "Nernst equation relates:", options: ["E° and E", "Voltage and concentration", "Both", "Temp and pressure"], correct: 2, userAnswer: null},
    {id: 104, question: "Faraday constant is:", options: ["96500 C", "6.022×10²³", "1.6×10⁻¹⁹", "8.314"], correct: 0, userAnswer: null},
    {id: 105, question: "Alkene addition reaction is:", options: ["Nucleophilic", "Electrophilic", "Radical", "Redox"], correct: 1, userAnswer: null},
    {id: 106, question: "Markovnikov's rule applies to:", options: ["SN2", "Addition", "Elimination", "Substitution"], correct: 1, userAnswer: null},
    {id: 107, question: "Benzene undergoes:", options: ["Addition", "Substitution", "Elimination", "Oxidation"], correct: 1, userAnswer: null},
    {id: 108, question: "ortho-para directing groups in benzene are:", options: ["Electron withdrawing", "Electron donating", "Neutral", "Activating"], correct: 1, userAnswer: null},
    {id: 109, question: "Friedel-Crafts reaction occurs with:", options: ["Benzene", "Alkene", "Alkane", "Alkyne"], correct: 0, userAnswer: null},
    {id: 110, question: "Aldol condensation produces:", options: ["Ketone", "Aldehyde", "Alcohol + alkene", "Ester"], correct: 2, userAnswer: null},
    {id: 111, question: "Decarboxylation is removal of:", options: ["H", "OH", "CO₂", "CH₃"], correct: 2, userAnswer: null},
    {id: 112, question: "Mole fraction of A = nA/(nA + nB) applies to:", options: ["Pure substances", "Mixtures", "Solutions", "Suspensions"], correct: 2, userAnswer: null},
    {id: 113, question: "Colligative properties depend on:", options: ["Type of solute", "Solvent nature", "Number of particles", "Molarity"], correct: 2, userAnswer: null},
    {id: 114, question: "Osmotic pressure is given by:", options: ["π = M R T", "π = n/V R T", "π = C R T", "All"], correct: 2, userAnswer: null},
    {id: 115, question: "Isotonic solution has:", options: ["Same molarity", "Same osmotic pressure", "Same pH", "Same density"], correct: 1, userAnswer: null},
    {id: 116, question: "Alloys are made by:", options: ["Mixing metals", "Melting metals together", "Chemical bonding", "Physical bonding"], correct: 1, userAnswer: null},
    {id: 117, question: "Brass is an alloy of:", options: ["Cu + Zn", "Cu + Sn", "Fe + C", "Al + Mg"], correct: 0, userAnswer: null},
    {id: 118, question: "Corrosion is:", options: ["Oxidation", "Reduction", "Neutralization", "Combustion"], correct: 0, userAnswer: null},
    {id: 119, question: "Sacrificial anode protects by being:", options: ["Oxidized", "Reduced", "Inert", "Negative"], correct: 0, userAnswer: null},
    {id: 120, question: "Chelate complex has:", options: ["Monodentate ligands", "Bidentate ligands", "Polydentate ligands", "Neutral ligands"], correct: 2, userAnswer: null},
    {id: 121, question: "Crystal field splitting causes color due to:", options: ["Absorption", "Emission", "Reflection", "Refraction"], correct: 0, userAnswer: null},
    {id: 122, question: "Magnetic moment depends on:", options: ["Paired electrons", "Unpaired electrons", "Total electrons", "Core electrons"], correct: 1, userAnswer: null},
    {id: 123, question: "Lanthanides have electrons in:", options: ["d orbitals", "f orbitals", "p orbitals", "s orbitals"], correct: 1, userAnswer: null},
    {id: 124, question: "Down's process produces:", options: ["Chlorine", "Sodium", "Sodium chloride", "Hydrogen"], correct: 1, userAnswer: null},
    {id: 125, question: "Hall's process is used for:", options: ["Iron", "Aluminum", "Copper", "Gold"], correct: 1, userAnswer: null},
    {id: 126, question: "Haber process produces:", options: ["Ammonia", "Nitric acid", "Urea", "Ammonium nitrate"], correct: 0, userAnswer: null},
    {id: 127, question: "Contact process produces:", options: ["H₂SO₄", "HNO₃", "HCl", "H₃PO₄"], correct: 0, userAnswer: null},
    {id: 128, question: "Ostwald process is for:", options: ["HNO₃", "H₂SO₄", "HCl", "H₃PO₄"], correct: 0, userAnswer: null},
    {id: 129, question: "Polymer formed by condensation is:", options: ["Addition polymer", "Condensation polymer", "Linear", "Branched"], correct: 1, userAnswer: null},
    {id: 130, question: "PVC is a polymer of:", options: ["Ethane", "Ethene", "Vinyl chloride", "Benzene"], correct: 2, userAnswer: null},
    {id: 131, question: "Terylene is a:", options: ["Polyester", "Polyamide", "Polyether", "Polystyrene"], correct: 0, userAnswer: null},
    {id: 132, question: "Cross-linking in polymers causes:", options: ["Flexibility", "Rigidity", "Softness", "Elasticity"], correct: 1, userAnswer: null},
    {id: 133, question: "Isomerism happens when compounds have:", options: ["Different formula", "Same formula, different structure", "Different atomic mass", "Different valency"], correct: 1, userAnswer: null},
    {id: 134, question: "Enantiomers have _________ optical activity:", options: ["Same", "Opposite", "Zero", "Variable"], correct: 1, userAnswer: null},
    {id: 135, question: "Racemic mixture is:", options: ["Pure enantiomer", "Optically active", "Optically inactive", "Crystalline"], correct: 2, userAnswer: null},

    // ===== PHYSICS (Questions 136-180) =====
    {id: 136, question: "Relative density is the ratio of:", options: ["Mass to volume", "Density to density of water", "Weight to volume", "Density to air"], correct: 1, userAnswer: null},
    {id: 137, question: "Pressure is force per unit:", options: ["Length", "Area", "Volume", "Time"], correct: 1, userAnswer: null},
    {id: 138, question: "Pascal's law is about:", options: ["Pressure transmission", "Buoyancy", "Fluid flow", "Surface tension"], correct: 0, userAnswer: null},
    {id: 139, question: "Archimedes' principle relates to:", options: ["Pressure", "Buoyancy", "Density", "Gravity"], correct: 1, userAnswer: null},
    {id: 140, question: "One Pascal = _________ N/m²:", options: ["1", "10", "100", "1000"], correct: 0, userAnswer: null},
    {id: 141, question: "Barometer measures:", options: ["Velocity", "Pressure", "Density", "Temperature"], correct: 1, userAnswer: null},
    {id: 142, question: "Surface tension causes:", options: ["Ripples", "Meniscus", "Boiling", "Mixing"], correct: 1, userAnswer: null},
    {id: 143, question: "Viscosity is property of:", options: ["Liquids only", "Gases only", "Both liquids and gases", "Solids"], correct: 2, userAnswer: null},
    {id: 144, question: "Stokes law applies to:", options: ["Large spheres", "Small spheres", "Flat surface", "Turbulent flow"], correct: 1, userAnswer: null},
    {id: 145, question: "Continuity equation is based on:", options: ["Energy conservation", "Mass conservation", "Momentum conservation", "Charge conservation"], correct: 1, userAnswer: null},
    {id: 146, question: "Bernoulli's theorem relates:", options: ["Pressure and height", "Pressure and velocity", "Pressure, velocity and height", "Energy and distance"], correct: 2, userAnswer: null},
    {id: 147, question: "Temperature is measure of:", options: ["Heat", "Thermal energy", "Molecular motion", "Calories"], correct: 2, userAnswer: null},
    {id: 148, question: "Specific heat is energy per unit _________ per kelvin:", options: ["Mass", "Volume", "Area", "Length"], correct: 0, userAnswer: null},
    {id: 149, question: "Latent heat is required for:", options: ["Temperature change", "Phase change", "Kinetic energy", "Potential energy"], correct: 1, userAnswer: null},
    {id: 150, question: "The greenhouse effect is caused by:", options: ["CO₂", "CH₄", "N₂O", "All"], correct: 3, userAnswer: null},
    {id: 151, question: "Wien's law relates wavelength and:", options: ["Frequency", "Temperature", "Speed", "Energy"], correct: 1, userAnswer: null},
    {id: 152, question: "Stefan-Boltzmann law: Power = _________ T⁴:", options: ["σ A", "σ e A", "σ A e", "σ T A"], correct: 1, userAnswer: null},
    {id: 153, question: "Black body radiation is absorbed by color:", options: ["White", "Black", "Red", "Yellow"], correct: 1, userAnswer: null},
    {id: 154, question: "Planck's constant is approximately:", options: ["6.62×10⁻³⁴ J·s", "6.62×10⁻²⁷ J·s", "6.62×10⁻²⁹ J·s", "6.62×10⁻³¹ J·s"], correct: 0, userAnswer: null},
    {id: 155, question: "Photoelectric effect was explained by:", options: ["Newton", "Einstein", "Planck", "Bohr"], correct: 1, userAnswer: null},
    {id: 156, question: "Work function is:", options: ["Energy absorbed", "Energy released", "Minimum energy to remove electron", "Maximum energy"], correct: 2, userAnswer: null},
    {id: 157, question: "Einstein's photoelectric equation: hf = _________ + KE:", options: ["W", "φ", "Both W and φ", "E"], correct: 2, userAnswer: null},
    {id: 158, question: "Photon has energy = _________ frequency:", options: ["Equals", "Proportional to", "Inversely proportional to", "Independent of"], correct: 1, userAnswer: null},
    {id: 159, question: "Compton effect involves:", options: ["Photon-electron collision", "Photon-photon collision", "Electron-electron collision", "Photon-nucleus collision"], correct: 0, userAnswer: null},
    {id: 160, question: "X-rays are produced by:", options: ["Electrons hitting metal", "Radioactivity", "Light passing through glass", "Heat"], correct: 0, userAnswer: null},
    {id: 161, question: "Bragg's law: 2d sinθ = _________ λ:", options: ["n", "2n", "n/2", "n²"], correct: 0, userAnswer: null},
    {id: 162, question: "Rutherford scattering involves:", options: ["Alpha particles", "Beta particles", "Gamma rays", "Neutrons"], correct: 0, userAnswer: null},
    {id: 163, question: "Nuclear binding energy represents:", options: ["Repulsive force", "Attractive force", "Mass defect energy", "Stability measure"], correct: 2, userAnswer: null},
    {id: 164, question: "Mass defect is difference between:", options: ["Initial and final mass", "Actual and theoretical mass", "Mass of nucleus and sum of nucleons", "Atomic mass and atomic number"], correct: 2, userAnswer: null},
    {id: 165, question: "Unstable nucleus undergoes:", options: ["Alpha decay", "Beta decay", "Gamma decay", "All"], correct: 3, userAnswer: null},
    {id: 166, question: "Half-life is time for _________ atoms to decay:", options: ["All", "Half", "3/4", "1/4"], correct: 1, userAnswer: null},
    {id: 167, question: "Decay constant λ is related to half-life by:", options: ["λ = t¹/₂/ln2", "λ = ln2/t¹/₂", "λ = t¹/₂", "λ = ln(t¹/₂)"], correct: 1, userAnswer: null},
    {id: 168, question: "Activity is measured in:", options: ["Gray", "Becquerel", "Sievert", "Curie"], correct: 1, userAnswer: null},
    {id: 169, question: "Becquerel (Bq) is _________ decays per second:", options: ["1", "10", "100", "1000"], correct: 0, userAnswer: null},
    {id: 170, question: "In nuclear fission, energy is released due to:", options: ["Mass", "Volume", "Pressure", "Temperature"], correct: 0, userAnswer: null},
    {id: 171, question: "Critical mass is minimum mass for:", options: ["Explosion", "Chain reaction", "Decay", "Stability"], correct: 1, userAnswer: null},
    {id: 172, question: "Nuclear fusion occurs at:", options: ["Low temperature", "High temperature", "Any temperature", "Absolute zero"], correct: 1, userAnswer: null},
    {id: 173, question: "The sun's energy comes from:", options: ["Fission", "Fusion", "Chemical reaction", "Combustion"], correct: 1, userAnswer: null},
    {id: 174, question: "Enrico Fermi paradox is about:", options: ["Extraterrestial life", "Time dilation", "Quantum mechanics", "Relativity"], correct: 0, userAnswer: null},
    {id: 175, question: "Pair production requires:", options: ["One photon", "Two photons", "Photon energy > 2mc²", "Electron and positron"], correct: 2, userAnswer: null},
    {id: 176, question: "Annihilation occurs when:", options: ["Matter meets antimatter", "Objects collide", "Heat is applied", "Light passes"], correct: 0, userAnswer: null},
    {id: 177, question: "Antimatter particles have _________ charge as matter:", options: ["Same", "Opposite", "Zero", "Variable"], correct: 1, userAnswer: null},
    {id: 178, question: "Positron is antimatter counterpart of:", options: ["Proton", "Electron", "Neutron", "Photon"], correct: 1, userAnswer: null},
    {id: 179, question: "Lepton number is conserved in:", options: ["Decay", "Reactions", "Both", "Neither"], correct: 2, userAnswer: null},
    {id: 180, question: "CP symmetry violation is important in:", options: ["Cosmology", "Particle physics", "Both", "Quantum mechanics"], correct: 2, userAnswer: null},
];

// SSC CGL - 100 Questions (GK, Aptitude, English, Reasoning)
questionBank.SSC = [
    // ===== GENERAL KNOWLEDGE & AWARENESS (Questions 1-25) =====
    {id: 1, question: "Who is the current Prime Minister of India?", options: ["Rajiv Gandhi", "Narendra Modi", "Manmohan Singh", "Atal Bihari Vajpayee"], correct: 1, userAnswer: null},
    {id: 2, question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correct: 2, userAnswer: null},
    {id: 3, question: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], correct: 1, userAnswer: null},
    {id: 4, question: "Who was the first President of India?", options: ["Dr. Rajendra Prasad", "Dr. S. Radhakrishnan", "Zakir Hussain", "Varahagiri Venkataraman"], correct: 0, userAnswer: null},
    {id: 5, question: "The Great Wall of China was built by:", options: ["Ming Dynasty", "Qin Dynasty", "Han Dynasty", "Zhou Dynasty"], correct: 0, userAnswer: null},
    {id: 6, question: "Which river is called the 'Lifeline of Egypt'?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1, userAnswer: null},
    {id: 7, question: "Mahatma Gandhi was assassinated in:", options: ["1945", "1946", "1947", "1948"], correct: 3, userAnswer: null},
    {id: 8, question: "The highest mountain peak in the world is:", options: ["K2", "Mount Everest", "Kangchenjunga", "Kanchenjunga"], correct: 1, userAnswer: null},
    {id: 9, question: "India's independence day is celebrated on:", options: ["Aug 15", "Jan 26", "Nov 26", "Oct 2"], correct: 0, userAnswer: null},
    {id: 10, question: "Which is the largest ocean in the world?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3, userAnswer: null},
    {id: 11, question: "Nobel Prize is awarded by:", options: ["Sweden", "United Nations", "UNESCO", "ICRC"], correct: 0, userAnswer: null},
    {id: 12, question: "The currency of Japan is:", options: ["Won", "Yuan", "Yen", "Peso"], correct: 2, userAnswer: null},
    {id: 13, question: "Which country has the Great Barrier Reef?", options: ["USA", "Australia", "Antarctica", "Norway"], correct: 1, userAnswer: null},
    {id: 14, question: "The United Nations has _________ permanent members:", options: ["3", "5", "7", "10"], correct: 1, userAnswer: null},
    {id: 15, question: "The Statue of Liberty is located in:", options: ["Washington", "New York", "Boston", "Chicago"], correct: 1, userAnswer: null},
    {id: 16, question: "Albert Einstein was born in:", options: ["Austria", "Germany", "Switzerland", "Poland"], correct: 1, userAnswer: null},
    {id: 17, question: "The Taj Mahal was built by:", options: ["Akbar", "Shah Jahan", "Jahangir", "Aurangzeb"], correct: 1, userAnswer: null},
    {id: 18, question: "Which is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1, userAnswer: null},
    {id: 19, question: "The national animal of India is:", options: ["Lion", "Tiger", "Leopard", "Bear"], correct: 1, userAnswer: null},
    {id: 20, question: "World War II ended in:", options: ["1943", "1944", "1945", "1946"], correct: 2, userAnswer: null},
    {id: 21, question: "The Suez Canal connects:", options: ["Atlantic and Pacific", "Mediterranean and Red Sea", "Black Sea and Aegean", "North Sea and Baltic"], correct: 1, userAnswer: null},
    {id: 22, question: "The Indian Constitution was adopted on:", options: ["Jan 26, 1950", "Aug 15, 1947", "Nov 26, 1949", "Dec 31, 1951"], correct: 2, userAnswer: null},
    {id: 23, question: "Which is the longest river in India?", options: ["Brahmaputra", "Indus", "Ganges", "Narmada"], correct: 2, userAnswer: null},
    {id: 24, question: "The FIFA World Cup is held every _________ years:", options: ["2", "3", "4", "5"], correct: 2, userAnswer: null},
    {id: 25, question: "Which planet is known as the 'Red Planet'?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1, userAnswer: null},

    // ===== QUANTITATIVE APTITUDE (Questions 26-50) =====
    {id: 26, question: "15% of 200 is:", options: ["20", "30", "40", "50"], correct: 1, userAnswer: null},
    {id: 27, question: "What is the square root of 144?", options: ["10", "11", "12", "13"], correct: 2, userAnswer: null},
    {id: 28, question: "The least Common Multiple of 12 and 18 is:", options: ["24", "36", "48", "60"], correct: 1, userAnswer: null},
    {id: 29, question: "What is 25% of 400?", options: ["50", "75", "100", "125"], correct: 2, userAnswer: null},
    {id: 30, question: "If x + 5 = 12, then x =:", options: ["6", "7", "8", "9"], correct: 1, userAnswer: null},
    {id: 31, question: "The average of 10, 20, 30, 40, 50 is:", options: ["25", "30", "35", "40"], correct: 1, userAnswer: null},
    {id: 32, question: "25 + 25 × 2 - 10 =:", options: ["40", "50", "65", "90"], correct: 2, userAnswer: null},
    {id: 33, question: "30% of 150 is:", options: ["30", "45", "60", "75"], correct: 1, userAnswer: null},
    {id: 34, question: "What is the greatest common divisor of 24 and 36?:", options: ["6", "8", "12", "24"], correct: 2, userAnswer: null},
    {id: 35, question: "The cube root of 27 is:", options: ["2", "3", "4", "5"], correct: 1, userAnswer: null},
    {id: 36, question: "If 2x = 10, then x =:", options: ["3", "4", "5", "6"], correct: 2, userAnswer: null},
    {id: 37, question: "50% of 80 is:", options: ["30", "40", "50", "60"], correct: 1, userAnswer: null},
    {id: 38, question: "The sum of angles in a triangle is:", options: ["90°", "180°", "270°", "360°"], correct: 1, userAnswer: null},
    {id: 39, question: "Area of a circle = πr². If r = 7, area is approximately:", options: ["154", "308", "450", "616"], correct: 0, userAnswer: null},
    {id: 40, question: "12.5% of 400 is:", options: ["25", "50", "75", "100"], correct: 1, userAnswer: null},
    {id: 41, question: "Simple interest for 5 years at 10% on Rs. 1000 is:", options: ["400", "500", "600", "700"], correct: 1, userAnswer: null},
    {id: 42, question: "The perimeter of a square with side 5 cm is:", options: ["10 cm", "15 cm", "20 cm", "25 cm"], correct: 2, userAnswer: null},
    {id: 43, question: "3² × 2² =:", options: ["18", "24", "36", "48"], correct: 2, userAnswer: null},
    {id: 44, question: "1/2 + 1/4 + 1/4 =:", options: ["0.5", "1", "1.5", "2"], correct: 1, userAnswer: null},
    {id: 45, question: "If x = 2 and y = 3, then x² + y² =:", options: ["11", "12", "13", "14"], correct: 2, userAnswer: null},
    {id: 46, question: "4⁰ =:", options: ["0", "1", "4", "16"], correct: 1, userAnswer: null},
    {id: 47, question: "√36 + √64 =:", options: ["10", "12", "14", "16"], correct: 2, userAnswer: null},
    {id: 48, question: "20% more than 100 is:", options: ["110", "120", "130", "140"], correct: 1, userAnswer: null},
    {id: 49, question: "1/3 + 2/3 =:", options: ["1/3", "2/3", "1", "2/6"], correct: 2, userAnswer: null},
    {id: 50, question: "If a number is multiplied by 5 and 10 is added, result is 60. The number is:", options: ["10", "20", "30", "40"], correct: 0, userAnswer: null},

    // ===== ENGLISH VOCABULARY & GRAMMAR (Questions 51-75) =====
    {id: 51, question: "Synonym of 'Generous' is:", options: ["Stingy", "Benevolent", "Timid", "Selfish"], correct: 1, userAnswer: null},
    {id: 52, question: "Antonym of 'Brave' is:", options: ["Bold", "Courageous", "Cowardly", "Fearless"], correct: 2, userAnswer: null},
    {id: 53, question: "The opposite of 'Success' is:", options: ["Failure", "Defeat", "Loss", "All"], correct: 3, userAnswer: null},
    {id: 54, question: "Fill in the blank: 'He is _________ honest person':", options: ["a", "an", "the", "no article"], correct: 1, userAnswer: null},
    {id: 55, question: "'She goes to school everyday' - 'everyday' is a/an:", options: ["Noun", "Verb", "Adjective", "Adverb"], correct: 3, userAnswer: null},
    {id: 56, question: "Correct spelling:", options: ["Ocassion", "Occasion", "Ocassoin", "Occassion"], correct: 1, userAnswer: null},
    {id: 57, question: "Choose the correct form: 'He _________ completed his work':", options: ["had", "have", "has", "are"], correct: 2, userAnswer: null},
    {id: 58, question: "I have _________ seen this movie before:", options: ["ever", "never", "already", "yet"], correct: 2, userAnswer: null},
    {id: 59, question: "Plural of 'Child' is:", options: ["Childes", "Childs", "Children", "Childern"], correct: 2, userAnswer: null},
    {id: 60, question: "Synonym of 'Beautiful' is:", options: ["Ugly", "Attractive", "Boring", "Dull"], correct: 1, userAnswer: null},
    {id: 61, question: "Antonym of 'Happy' is:", options: ["Joyful", "Sad", "Cheerful", "Pleased"], correct: 1, userAnswer: null},
    {id: 62, question: "The word 'Run' is a:", options: ["Noun", "Verb", "Adjective", "Pronoun"], correct: 1, userAnswer: null},
    {id: 63, question: "'He is taller than me' - correct form is:", options: ["He is taller than I", "He is taller than me", "He is tallest than I", "He is tall than me"], correct: 0, userAnswer: null},
    {id: 64, question: "One word for 'A person who loves books' is:", options: ["Bibliophile", "Geologist", "Botanist", "Astronomer"], correct: 0, userAnswer: null},
    {id: 65, question: "Opposite of 'Expand' is:", options: ["Increase", "Shrink", "Grow", "Stretch"], correct: 1, userAnswer: null},
    {id: 66, question: "'Silent' and 'Listen' are _________ of each other:", options: ["Synonyms", "Antonyms", "Anagrams", "Homonyms"], correct: 2, userAnswer: null},
    {id: 67, question: "Correct sentence:", options: ["She dont like coffee", "She doesn't likes coffee", "She doesn't like coffee", "She don't like coffee"], correct: 2, userAnswer: null},
    {id: 68, question: "Verb of 'Beauty' is:", options: ["Beautify", "Beautied", "Beautifed", "Beautifying"], correct: 0, userAnswer: null},
    {id: 69, question: "The word 'Run' in 'The color has run' is a:", options: ["Noun", "Verb", "Adjective", "Adverb"], correct: 1, userAnswer: null},
    {id: 70, question: "Meaning of 'Benevolent' is:", options: ["Kind", "Cruel", "Bitter", "Angry"], correct: 0, userAnswer: null},
    {id: 71, question: "Correct spelling:", options: ["Definite", "Definitly", "Difinate", "Definitly"], correct: 0, userAnswer: null},
    {id: 72, question: "'She is very _________ in mathematics':", options: ["good", "better", "well", "best"], correct: 0, userAnswer: null},
    {id: 73, question: "Plural of 'Ox' is:", options: ["Oxes", "Oxs", "Oxen", "Ox"], correct: 2, userAnswer: null},
    {id: 74, question: "One word for 'Fear of water' is:", options: ["Acrophobia", "Aquaphobia", "Claustrophobia", "Agoraphobia"], correct: 1, userAnswer: null},
    {id: 75, question: "Which is correctly spelled:", options: ["Recieve", "Receipt", "Receite", "Reciet"], correct: 1, userAnswer: null},

    // ===== REASONING & LOGIC (Questions 76-100) =====
    {id: 76, question: "In the series 2, 4, 6, 8, ?, the missing number is:", options: ["9", "10", "11", "12"], correct: 1, userAnswer: null},
    {id: 77, question: "If APPLE = 16, then KITE =:", options: ["20", "25", "30", "35"], correct: 1, userAnswer: null},
    {id: 78, question: "Complete the series: 5, 10, 15, 20, ?:", options: ["22", "25", "30", "35"], correct: 1, userAnswer: null},
    {id: 79, question: "Complete the series: 1, 1, 2, 3, 5, 8, ?:", options: ["10", "11", "12", "13"], correct: 3, userAnswer: null},
    {id: 80, question: "If all birds can fly, and sparrows are birds, then:", options: ["Sparrows can fly", "Sparrows cannot fly", "Sparrows might fly", "Unknown"], correct: 0, userAnswer: null},
    {id: 81, question: "Odd one out: Apple, Banana, Cat, Mango:", options: ["Apple", "Banana", "Cat", "Mango"], correct: 2, userAnswer: null},
    {id: 82, question: "In the series: 2, 6, 12, 20, ?, the next number is:", options: ["28", "30", "32", "36"], correct: 2, userAnswer: null},
    {id: 83, question: "Which word is opposite to 'Start'?:", options: ["Begin", "Commence", "End", "Initiate"], correct: 2, userAnswer: null},
    {id: 84, question: "If 5 + 3 = 16, 7 + 4 = 33, then 9 + 6 = ?:", options: ["45", "54", "63", "72"], correct: 2, userAnswer: null},
    {id: 85, question: "Friday is after Thursday, and Thursday is after Wednesday. What day comes before Friday?:", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], correct: 3, userAnswer: null},
    {id: 86, question: "Complete the analogy: Cat : Kitten :: Dog : ?:", options: ["Puppy", "Cub", "Pup", "Child"], correct: 0, userAnswer: null},
    {id: 87, question: "In the pattern: A1B2C3D4, what comes next?:", options: ["E5F6", "E5", "E6", "E7"], correct: 0, userAnswer: null},
    {id: 88, question: "Odd one out: Red, Blue, Sweet, Green:", options: ["Red", "Blue", "Sweet", "Green"], correct: 2, userAnswer: null},
    {id: 89, question: "Which number comes next in: 100, 90, 81, 73, 66, 60, ?:", options: ["55", "56", "57", "58"], correct: 0, userAnswer: null},
    {id: 90, question: "Complete the series: 1, 4, 9, 16, 25, ?:", options: ["30", "35", "36", "40"], correct: 2, userAnswer: null},
    {id: 91, question: "If WATER = 60, then DUST =:", options: ["42", "50", "56", "60"], correct: 0, userAnswer: null},
    {id: 92, question: "In the series Z, X, V, T, ?, the missing letter is:", options: ["R", "S", "Q", "P"], correct: 0, userAnswer: null},
    {id: 93, question: "Complete: Book is to Reading as Piano is to ?:", options: ["Music", "Playing", "Sound", "Instrument"], correct: 1, userAnswer: null},
    {id: 94, question: "Odd one out: Walk, Jump, Run, Sleep:", options: ["Walk", "Jump", "Run", "Sleep"], correct: 3, userAnswer: null},
    {id: 95, question: "If North = Up, then South = ?:", options: ["Down", "Left", "Right", "Above"], correct: 0, userAnswer: null},
    {id: 96, question: "Complete: Sun is to Day as Moon is to ?:", options: ["Night", "Morning", "Evening", "Twilight"], correct: 0, userAnswer: null},
    {id: 97, question: "In the series: 10, 20, 30, 40, 50, ?, what comes next?:", options: ["55", "60", "65", "70"], correct: 1, userAnswer: null},
    {id: 98, question: "Which is different: Horse, Donkey, Mule, Cow:", options: ["Horse", "Donkey", "Mule", "Cow"], correct: 3, userAnswer: null},
    {id: 99, question: "If the day before yesterday was Friday, what day is tomorrow?:", options: ["Sunday", "Monday", "Tuesday", "Wednesday"], correct: 1, userAnswer: null},
    {id: 100, question: "Complete the series: A, B, D, G, K, ?:", options: ["M", "N", "O", "P"], correct: 2, userAnswer: null},
];


// =====================================================
// CUSTOM EXAM MANAGEMENT
// =====================================================

let questionCount = 1;

function openCustomExamForm(){
    questionCount = 1;
    document.getElementById("customExamModal").style.display = "block";
    document.getElementById("questionsContainer").innerHTML = "";
    document.getElementById("customExamName").value = "";
    addQuestionField();
}

function closeCustomExamForm(){
    document.getElementById("customExamModal").style.display = "none";
}

function addQuestionField(){
    
    let qDiv = document.createElement("div");
    qDiv.id = `question-${questionCount}`;
    qDiv.style.cssText = "border:1px solid #ccc; padding:15px; margin:15px 0; border-radius:8px;";
    
    qDiv.innerHTML = `
        <h4>Question ${questionCount}</h4>
        <label>Question Text: 
            <input type="text" id="qtext-${questionCount}" placeholder="Enter question" 
                   style="width:100%; padding:8px; margin:5px 0;">
        </label>
        
        <label>Option A: <input type="text" id="opt-${questionCount}-0" placeholder="Option A" style="width:100%; padding:8px; margin:5px 0;"></label>
        <label>Option B: <input type="text" id="opt-${questionCount}-1" placeholder="Option B" style="width:100%; padding:8px; margin:5px 0;"></label>
        <label>Option C: <input type="text" id="opt-${questionCount}-2" placeholder="Option C" style="width:100%; padding:8px; margin:5px 0;"></label>
        <label>Option D: <input type="text" id="opt-${questionCount}-3" placeholder="Option D" style="width:100%; padding:8px; margin:5px 0;"></label>
        
        <label>Correct Answer: 
            <select id="correct-${questionCount}" style="padding:8px; margin:5px 0;">
                <option value="0">A</option>
                <option value="1">B</option>
                <option value="2">C</option>
                <option value="3">D</option>
            </select>
        </label>
        
        <button onclick="removeQuestionField(${questionCount})" style="background:#ff9800; color:white; margin-top:10px;">Remove</button>
    `;
    
    document.getElementById("questionsContainer").appendChild(qDiv);
    questionCount++;
}

function removeQuestionField(qNum){
    let qDiv = document.getElementById(`question-${qNum}`);
    if(qDiv) qDiv.remove();
}

function createCustomExam(){
    
    let examName = document.getElementById("customExamName").value.trim();
    
    if(!examName){
        alert("Please enter an exam name!");
        return;
    }
    
    let customQuestions = [];
    let qNum = 1;
    
    while(document.getElementById(`qtext-${qNum}`) !== null){
        
        let questionText = document.getElementById(`qtext-${qNum}`).value.trim();
        let opt0 = document.getElementById(`opt-${qNum}-0`).value.trim();
        let opt1 = document.getElementById(`opt-${qNum}-1`).value.trim();
        let opt2 = document.getElementById(`opt-${qNum}-2`).value.trim();
        let opt3 = document.getElementById(`opt-${qNum}-3`).value.trim();
        let correctAns = parseInt(document.getElementById(`correct-${qNum}`).value);
        
        // Validate question
        if(!questionText || !opt0 || !opt1 || !opt2 || !opt3){
            alert(`Question ${qNum}: Please fill all fields!`);
            return;
        }
        
        customQuestions.push({
            id: qNum,
            question: questionText,
            options: [opt0, opt1, opt2, opt3],
            correct: correctAns,
            userAnswer: null
        });
        
        qNum++;
    }
    
    if(customQuestions.length === 0){
        alert("Please add at least one question!");
        return;
    }
    
    // Add to questionBank
    questionBank[examName] = customQuestions;
    
    alert(`✅ Exam "${examName}" created with ${customQuestions.length} questions!`);
    
    closeCustomExamForm();
    
    // Start the exam immediately
    startExam(examName);
}


// =====================================================
// START EXAM
// =====================================================

function startExam(examName){

    selectedExam = examName;
    examQuestions = questionBank[examName];
    currentQuestionIndex = 0;
    // Reset state for all questions
    examQuestions.forEach(q => {
        q.userAnswer = null;
        q.markForReview = false;
        q.timeSpent = 0;
    });

    // Set paper duration for this exam only (JEE 180 min, NEET 180 min, SSC 1 hour)
    totalTime = EXAM_DURATION[examName] != null ? EXAM_DURATION[examName] : 60 * 60;

    document.getElementById("examSelection").style.display="none";
    document.getElementById("testArea").style.display="block";

    document.getElementById("examTitle").innerText =
        examName + " Mock Test";

    startTimer();
    createPalette();
    // Defer so testArea is in the DOM before we fill question/options
    setTimeout(function(){ loadQuestion(); }, 0);
}


// =====================================================
// TIMER
// =====================================================


function updatePaperTimerDisplay(){
    let hours = Math.floor(totalTime / 3600);
    let minutes = Math.floor((totalTime % 3600) / 60);
    let seconds = totalTime % 60;
    let pad = n => n < 10 ? '0' + n : n;
    let timerText = hours > 0
        ? `Paper: ${hours}:${pad(minutes)}:${pad(seconds)}`
        : `Paper: ${minutes}:${pad(seconds)}`;
    let el = document.getElementById("timer");
    if(el) el.innerText = timerText;
}

function startTimer(){

    updatePaperTimerDisplay(); // show 3:00:00 or 1:00:00 as soon as test starts

    timerInterval = setInterval(()=>{
        totalTime--;
        updatePaperTimerDisplay();

        if(totalTime < 0){
            clearInterval(timerInterval);
            if(questionTimerInterval) clearInterval(questionTimerInterval);
            submitTest();
        }

    },1000);
}
function stopQuestionTimer(){
    if(questionTimerInterval){
        clearInterval(questionTimerInterval);
        questionTimerInterval = null;
    }
}

function startQuestionTimer(){
    stopQuestionTimer();
    let perQ = PER_QUESTION_TIME[selectedExam];
    let qTimerWrap = document.getElementById("questionTimerWrap");
    let qTimerEl = document.getElementById("questionTimer");
    if(perQ === undefined){
        if(qTimerWrap) qTimerWrap.style.display = "none";
        return; // custom exam: no per-question timer
    }
    if(perQ === 0){
        if(qTimerWrap) qTimerWrap.style.display = "none";
        return;
    }
    if(qTimerWrap) qTimerWrap.style.display = "";
    questionTimeLeft = perQ;
    if(!qTimerEl) return;
    function tick(){
        let m = Math.floor(questionTimeLeft/60);
        let s = questionTimeLeft%60;
        qTimerEl.innerText = `Question: ${m}:${s<10?'0':''}${s}`;
        questionTimeLeft--;
        if(questionTimeLeft < 0){
            stopQuestionTimer();
            qTimerEl.innerText = "Question: 0:00";
            if(currentQuestionIndex < examQuestions.length - 1){
                currentQuestionIndex++;
                startQuestionTimer();
                loadQuestion();
            }
        }
    }
    tick();
    questionTimerInterval = setInterval(tick, 1000);
}



// =====================================================
// LOAD QUESTION
// =====================================================
function recordTimeSpentForCurrentQuestion(){
    var q = examQuestions[currentQuestionIndex];
    if (!q) return;
    if (questionEnteredAt > 0)
        q.timeSpent = Math.round((Date.now() - questionEnteredAt) / 1000);
    questionEnteredAt = 0;
}
function loadQuestion(){
    recordTimeSpentForCurrentQuestion();
    let q = examQuestions[currentQuestionIndex];
    if (!q) return;
    questionEnteredAt = Date.now();
    // Restart per-question timer when navigating (JEE/NEET: 2 min per question; SSC: 1 min per question)
    startQuestionTimer();

    let sectionLabel = "";
    let sections = EXAM_SECTIONS[selectedExam];
    if(sections){
        for(let s of sections){
            if(currentQuestionIndex >= s.start && currentQuestionIndex < s.end){
                sectionLabel = s.name + " — ";
                break;
            }
        }
    }
    // Per-question timer is shown for JEE/NEET (2 min) and SSC (1 min) via startQuestionTimer()

    let questionEl = document.getElementById("question");
    let optionsEl = document.getElementById("options");
    if (questionEl) questionEl.innerText = sectionLabel + "Q" + (currentQuestionIndex+1) + ". " + q.question;

    let optionsHTML = "";
    q.options.forEach(function(opt, index){
        let checked = q.userAnswer === index ? "checked" : "";
        optionsHTML += "<label><input type=\"radio\" name=\"option\" value=\"" + index + "\" " + checked + " onchange=\"saveAnswer(" + index + ")\">" + opt + "</label><br><br>";
    });
    if (optionsEl) optionsEl.innerHTML = optionsHTML;
    // Update Mark for Review button state
    let reviewBtn = document.getElementById("markReviewBtn");
    if(reviewBtn){
        reviewBtn.textContent = q.markForReview ? "✓ Unmark Review" : "Mark for Review";
        reviewBtn.classList.toggle("marked", !!q.markForReview);
    }

    updatePalette();
    toggleButtons();
}


// =====================================================
// AUTO SAVE ANSWER
// =====================================================

function saveAnswer(optionIndex){
    examQuestions[currentQuestionIndex].userAnswer=optionIndex;
    updatePalette();
}

function toggleMarkForReview(){
    let q = examQuestions[currentQuestionIndex];
    if(!q) return;
    q.markForReview = !q.markForReview;
    let reviewBtn = document.getElementById("markReviewBtn");
    if(reviewBtn){
        reviewBtn.textContent = q.markForReview ? "✓ Unmark Review" : "Mark for Review";
        reviewBtn.classList.toggle("marked", !!q.markForReview);
    }
    updatePalette();

}


// =====================================================
// NEXT / PREVIOUS
// =====================================================

function nextQuestion(){
    recordTimeSpentForCurrentQuestion();
    if(currentQuestionIndex < examQuestions.length-1){
        currentQuestionIndex++;
        loadQuestion();
    }
}

function prevQuestion(){
    recordTimeSpentForCurrentQuestion();
    if(currentQuestionIndex>0){
        currentQuestionIndex--;
        loadQuestion();
    }
}


// =====================================================
// QUESTION PALETTE
// =====================================================

function createPalette(){

    let paletteHTML="";
    let sections = EXAM_SECTIONS[selectedExam];

    if(sections){
        sections.forEach(sec=>{
            paletteHTML += `<div class="palette-section-label">${sec.name}</div><div class="palette-section">`;
            for(let i = sec.start; i < sec.end && i < examQuestions.length; i++){
                paletteHTML += `<button onclick="jumpToQuestion(${i})" id="p${i}" class="palette-btn">${i+1}</button>`;
            }
            paletteHTML += "</div>";
        });
    } else {
        paletteHTML += '<div class="palette-section">';
        examQuestions.forEach((q,index)=>{
            paletteHTML += `<button onclick="jumpToQuestion(${index})" id="p${index}" class="palette-btn">${index+1}</button>`;
        });
        paletteHTML += "</div>";
    }

    document.getElementById("palette").innerHTML=paletteHTML;
    updatePalette();
}

function updatePalette(){

    examQuestions.forEach((q,index)=>{

        let btn=document.getElementById(`p${index}`);
        if(!btn) return;

        btn.className = "palette-btn";
        if(q.userAnswer !== null){
            btn.classList.add("attempted");  // green
        } else {
            btn.classList.add("not-attempted"); // red
        }
        if(q.markForReview){
            btn.classList.add("review");
        }
    });
}

function jumpToQuestion(index){
    recordTimeSpentForCurrentQuestion();
    currentQuestionIndex=index;
    loadQuestion();
}


// =====================================================
// SHOW SUBMIT BUTTON AT END
// =====================================================

function toggleButtons(){

    if(currentQuestionIndex === examQuestions.length-1){
        document.getElementById("submitBtn").style.display="inline";
    }
}


// =====================================================
// RESULT & ANALYSIS
// =====================================================

var ANALYSIS_STORAGE_KEY = "mockTestAnalysisHistory";
var GAMIFICATION_STORAGE_KEY = "mockTestGamification";

var XP_FOR_ANALYSIS = 50;
var XP_FOR_REVIEW = 20;
var XP_FOR_PLAN = 30;
var XP_LEVELS = [
    { level: 1, xp: 0, title: "Starter" },
    { level: 2, xp: 100, title: "Getting started" },
    { level: 3, xp: 250, title: "Consistent learner" },
    { level: 4, xp: 450, title: "Momentum builder" },
    { level: 5, xp: 700, title: "Rank challenger" },
    { level: 6, xp: 1000, title: "Improving" },
    { level: 7, xp: 1500, title: "Steady performer" },
    { level: 8, xp: 2100, title: "Selection ready" },
    { level: 9, xp: 2800, title: "Elite aspirant" },
    { level: 10, xp: 3500, title: "Top ranker" }
];

function getGamification(){
    var raw = localStorage.getItem(GAMIFICATION_STORAGE_KEY);
    if(!raw) return {
        streak: 0,
        lastScoreByExam: {},
        lastSectionStatsByExam: {},
        badges: [],
        totalXp: 0,
        dailyMission: null,
        claimedXp: {},
        analysisXpClaimedFor: null
    };
    var g = JSON.parse(raw);
    g.lastScoreByExam = g.lastScoreByExam || {};
    g.lastSectionStatsByExam = g.lastSectionStatsByExam || {};
    g.badges = g.badges || [];
    g.claimedXp = g.claimedXp || {};
    return g;
}

function saveGamification(g){
    localStorage.setItem(GAMIFICATION_STORAGE_KEY, JSON.stringify(g));
}

function getLevelFromXP(totalXp){
    var level = 1;
    var title = "Starter";
    for(var i = XP_LEVELS.length - 1; i >= 0; i--){
        if(totalXp >= XP_LEVELS[i].xp){
            level = XP_LEVELS[i].level;
            title = XP_LEVELS[i].title;
            break;
        }
    }
    var nextXP = 3500;
    for(var j = 0; j < XP_LEVELS.length; j++){
        if(XP_LEVELS[j].xp > totalXp){ nextXP = XP_LEVELS[j].xp; break; }
    }
    return { level: level, title: title, nextXP: nextXP };
}
function getTodayStr(){
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
}

function getDailyMission(){
    var today = getTodayStr();
    var weakTopics = ["Physics", "Chemistry", "Mathematics", "Biology", "General Awareness", "Quantitative Aptitude", "English", "General Intelligence"];
    var tasks = [
        "Solve 5 weak topic questions",
        "Review mistakes from last mock",
        "Maintain accuracy > 70% in practice",
        "Complete one 7-day plan step",
        "Spend 30 min on weakest subject"
    ];
    var missionTasks = [
        { id: "weak5", text: "Solve 5 weak topic questions", xp: 25 },
        { id: "review", text: "Review mistakes", xp: 20 },
        { id: "accuracy70", text: "Maintain accuracy > 70%", xp: 30 }
    ];
    return { date: today, missionText: "Today's mission: solve 5 weak topic questions, review mistakes, and maintain accuracy > 70%.", tasks: missionTasks, completed: {} };
}

function getSectionForQuestionIndex(idx){
    var sections = EXAM_SECTIONS[selectedExam];
    if(!sections) return "General";
    for(var i = 0; i < sections.length; i++){
        if(idx >= sections[i].start && idx < sections[i].end)
            return sections[i].name;
    }
    return "General";
}

function submitTest(){

    clearInterval(timerInterval);
    stopQuestionTimer();
    recordTimeSpentForCurrentQuestion();

    var score = 0, correct = 0, wrong = 0, unattempted = 0;
    examQuestions.forEach(function(q){
        if(q.userAnswer === q.correct){
            score += 4;
            correct++;
        } else if(q.userAnswer !== null){
            score -= 1;
            wrong++;
        } else
            unattempted++;
    });

    var totalQ = examQuestions.length;
    var maxScore = totalQ * 4;
    var accuracy = totalQ > 0 ? (correct / totalQ * 100) : 0;

    // Section-wise stats
    var sectionMap = {};
    var sections = EXAM_SECTIONS[selectedExam];
    if(sections){
        sections.forEach(function(sec){
            sectionMap[sec.name] = { name: sec.name, correct: 0, total: 0, wrong: 0, totalTime: 0 };
        });
    }
    examQuestions.forEach(function(q, idx){
        var secName = getSectionForQuestionIndex(idx);
        if(!sectionMap[secName]) sectionMap[secName] = { name: secName, correct: 0, total: 0, wrong: 0, totalTime: 0 };
        sectionMap[secName].total++;
        if(q.userAnswer === q.correct) sectionMap[secName].correct++;
        else if(q.userAnswer !== null) sectionMap[secName].wrong++;
        sectionMap[secName].totalTime += (q.timeSpent || 0);
    });
    var sectionStats = [];
    for(var k in sectionMap){
        var s = sectionMap[k];
        s.accuracy = s.total > 0 ? (s.correct / s.total * 100) : 0;
        s.avgTime = s.total > 0 ? Math.round(s.totalTime / s.total) : 0;
        if(s.accuracy >= 70) s.strength = "strong";
        else if(s.accuracy >= 40) s.strength = "average";
        else s.strength = "weak";
        sectionStats.push(s);
    }
    // Weakest subject (lowest accuracy)
    var weakestSubject = sectionStats.length ? sectionStats[0] : null;
    sectionStats.forEach(function(s){
        if(s.total > 0 && (!weakestSubject || s.accuracy < weakestSubject.accuracy))
            weakestSubject = s;
    });

    // Time per question (for display)
    var timePerQuestion = examQuestions.map(function(q, i){
        return { index: i + 1, sec: getSectionForQuestionIndex(i), time: q.timeSpent || 0 };
    });
    var perQLimit = PER_QUESTION_TIME[selectedExam] || 120;
    var overTimeCount = timePerQuestion.filter(function(t){ return t.time > perQLimit; }).length;
    var underTimeCount = timePerQuestion.filter(function(t){ return t.time < perQLimit * 0.5 && t.time > 0; }).length;

    // Time management summary
    var totalTimeSpent = timePerQuestion.reduce(function(acc, t){ return acc + t.time; }, 0);
    var timeMgmtText = "Total time spent: " + Math.floor(totalTimeSpent/60) + " min " + (totalTimeSpent%60) + " sec. ";
    if(overTimeCount > 0) timeMgmtText += overTimeCount + " question(s) took longer than recommended. ";
    if(underTimeCount > 0) timeMgmtText += underTimeCount + " question(s) were answered very quickly—consider reviewing. ";

    // Mistake analysis
    var mistakeSummary = { wrong: wrong, skipped: unattempted };

    // 7-day improvement plan (personalized)
    var plan7Day = [];
    var weakTopics = sectionStats.filter(function(s){ return s.strength === "weak"; });
    
    if(weakestSubject){
        plan7Day.push({ day: 1, text: "Focus on " + weakestSubject.name + ": Revise key concepts and do 15-20 practice questions." });
        plan7Day.push({ day: 2, text: "Continue " + weakestSubject.name + ": Solve previous year questions from this topic." });
    } else {
        plan7Day.push({ day: 1, text: "Full revision: Revise all sections and note down weak points." });
        plan7Day.push({ day: 2, text: "Mixed practice: 25 questions from each section with time limit." });
    }
    var secondWeak = weakTopics.filter(function(s){ return weakestSubject && s.name !== weakestSubject.name; })[0];
    if(secondWeak){
        plan7Day.push({ day: 3, text: "Start " + secondWeak.name + ": Study for 1.5 hours and attempt a short test." });
        plan7Day.push({ day: 4, text: "Practice " + secondWeak.name + " mixed with " + (weakestSubject ? weakestSubject.name : "weak topic") + " revision." });
    } else {
        plan7Day.push({ day: 3, text: "Full-length mock test to apply " + (weakestSubject ? weakestSubject.name : "weak areas") + " improvement." });
        plan7Day.push({ day: 4, text: "Analyze mock and revise incorrect answers." });
    }
    plan7Day.push({ day: 5, text: "Time management practice: Solve 30 questions with a strict 2-min per question limit." });
    plan7Day.push({ day: 6, text: "Mixed revision: All subjects, focus on formulas and quick recall." });
    plan7Day.push({ day: 7, text: "Final full mock test. Compare with previous attempt for improvement check." });
    
    // Time efficiency: % of questions answered within recommended time (or within 120% of limit)
    var timeLimitOk = totalQ > 0 ? timePerQuestion.filter(function(t){ return t.time <= perQLimit * 1.2 && t.time > 0; }).length : 0;
    var timeEfficiency = totalQ > 0 ? Math.round((timeLimitOk / totalQ) * 100) : 100;

    // Competitive Reality Simulator: predicted percentile & "serious aspirants" (computed after selection probability)
    var scoreRatio = maxScore > 0 ? score / maxScore : 0;
    var difficultyAdjustedScore = Math.round(score + (weakTopics.length * 2));
    var predictedPercentile = Math.min(99, Math.max(1, Math.round(scoreRatio * 85 + (accuracy / 100) * 10)));
    var rankVsLastYear = predictedPercentile >= 72 ? "Above last year cut-off trend" : (predictedPercentile >= 54 ? "Close to last year trend" : "Below last year trend – push harder");
    
    // Save to history
    var result = {
        exam: selectedExam,
        date: Date.now(),
        score: score, correct: correct, wrong: wrong, unattempted: unattempted,
        total: totalQ, accuracy: accuracy, maxScore: maxScore,
        sectionStats: sectionStats,
        timePerQuestion: timePerQuestion,
        timeEfficiency: timeEfficiency
    };
    var history = JSON.parse(localStorage.getItem(ANALYSIS_STORAGE_KEY) || "[]");
    history.push(result);
    while(history.length > 50) history.shift();
    localStorage.setItem(ANALYSIS_STORAGE_KEY, JSON.stringify(history));
    // Rank (vs own history for this exam): "Better than X% of your past attempts"
    var examHistory = history.filter(function(h){ return h.exam === selectedExam; });
    var rankPercentile = 50;
    var rankLabel = "First attempt";
    if(examHistory.length >= 2){
        var sorted = examHistory.slice().sort(function(a,b){ return a.score - b.score; });
        var rankIdx = sorted.findIndex(function(r){ return r.date === result.date; });
        if(rankIdx >= 0) rankPercentile = Math.round((rankIdx / (sorted.length - 1)) * 100);
        rankLabel = "Better than " + rankPercentile + "% of your past " + examHistory.length + " attempts";
    }

    // Selection probability: average score (last 5), accuracy, consistency (inverse of std), improvement trend
    var last5 = examHistory.slice(-5);
    var avgScore = last5.length ? last5.reduce(function(a,b){ return a + b.score; }, 0) / last5.length : score;
    var avgAcc = last5.length ? last5.reduce(function(a,b){ return a + b.accuracy; }, 0) / last5.length : accuracy;
    var variance = 0;
    if(last5.length >= 2){
        last5.forEach(function(r){ variance += (r.score - avgScore) * (r.score - avgScore); });
        variance = variance / last5.length;
    }
    var consistency = variance > 0 ? Math.max(0, 100 - Math.sqrt(variance) * 2) : 100;
    var improvement = 0;
    if(last5.length >= 2) improvement = Math.max(0, (last5[last5.length-1].score - last5[0].score) / Math.max(1, maxScore) * 100);
    var selectionProbability = (avgScore / maxScore * 30) + (avgAcc * 0.35) + (consistency * 0.2) + (Math.min(improvement * 2, 15));
    selectionProbability = Math.round(Math.min(99, Math.max(1, selectionProbability)));
    var seriousAspirantsPercent = Math.min(95, Math.max(5, Math.round(predictedPercentile + improvement * 0.3)));

    var competitiveResult = "Today you performed better than " + seriousAspirantsPercent + "% of serious aspirants.";
    var competitiveStats = [
        { label: "Predicted percentile", value: predictedPercentile + "%" },
        { label: "Rank vs last year", value: rankVsLastYear },
        { label: "Difficulty adjusted score", value: difficultyAdjustedScore + " / " + maxScore }
    ];

    var motivational = getMotivationalQuote(accuracy, score, maxScore, selectionProbability, examHistory);
    // Gamification: streak, badges, XP
    var g = getGamification();
    var prevScore = g.lastScoreByExam[selectedExam];
    if(prevScore != null){
        if(score >= prevScore) g.streak = (g.streak || 0) + 1;
        else g.streak = 0;
    } else {
        g.streak = (g.streak || 0) + 1;
    }
    g.lastScoreByExam[selectedExam] = score;
    var prevSectionStats = g.lastSectionStatsByExam[selectedExam] || [];
    g.lastSectionStatsByExam[selectedExam] = sectionStats.map(function(s){ return { name: s.name, accuracy: s.accuracy, strength: s.strength }; });
    prevSectionStats.forEach(function(prev){
        var curr = sectionStats.find(function(c){ return c.name === prev.name; });
        if(curr && prev.strength === "weak" && (curr.strength === "average" || curr.strength === "strong")){
            g.badges = g.badges || [];
            g.badges.push({ topic: prev.name, fromAcc: Math.round(prev.accuracy), toAcc: Math.round(curr.accuracy), date: Date.now() });
        }
    });
    if(!g.analysisXpClaimedFor || g.analysisXpClaimedFor !== result.date){
        g.totalXp = (g.totalXp || 0) + XP_FOR_ANALYSIS;
        g.analysisXpClaimedFor = result.date;
    }
    var today = getTodayStr();
    if(!g.dailyMission || g.dailyMission.date !== today) g.dailyMission = getDailyMission();
    g.dailyMission.completed = g.dailyMission.completed || {};
    if(accuracy >= 70) g.dailyMission.completed.accuracy70 = true;
    saveGamification(g);

    // Show analysis UI
    document.getElementById("testArea").style.display = "none";
    document.getElementById("analysisArea").style.display = "block";
    renderAnalysis({
        exam: selectedExam,
        score: score, correct: correct, wrong: wrong, unattempted: unattempted,
        total: totalQ, accuracy: accuracy, maxScore: maxScore,
        sectionStats: sectionStats,
        weakestSubject: weakestSubject,
        timePerQuestion: timePerQuestion,
        timeMgmtText: timeMgmtText,
        perQLimit: perQLimit,
        mistakeSummary: mistakeSummary,
        plan7Day: plan7Day,
        rankPercentile: rankPercentile,
        rankLabel: rankLabel,
        selectionProbability: selectionProbability,
        history: history,
        examHistory: examHistory,
        timeEfficiency: timeEfficiency,
        competitiveResult: competitiveResult,
        competitiveStats: competitiveStats,
        predictedPercentile: predictedPercentile,
        difficultyAdjustedScore: difficultyAdjustedScore,
        motivationalQuote: motivational.quote,
        motivationalSub: motivational.sub,
        gamification: g
    });
}
function getMotivationalQuote(accuracy, score, maxScore, selectionProbability, examHistory){
    var scorePct = maxScore > 0 ? (score / maxScore * 100) : 0;
    var quotes = [];
    if(selectionProbability >= 72){
        quotes = [
            { q: "You're on track! Consistency like this leads to selection.", sub: "Keep taking mocks and maintain this level." },
            { q: "Strong performance. You're building the right habits for exam day.", sub: "Focus on weak topics to push into the top tier." }
        ];
    } else if(selectionProbability >= 54){
        quotes = [
            { q: "You're in the improvement zone. Speed and accuracy will get you to the green zone.", sub: "Practice time-bound sets daily." },
            { q: "Every mock is a step forward. Identify one area to improve this week.", sub: "Small gains compound into selection." }
        ];
    } else {
        quotes = [
            { q: "Every expert was once a beginner. Your next attempt will be better.", sub: "Revise weak topics and try again – consistency beats talent." },
            { q: "The fact that you're analyzing your performance puts you ahead of many. Keep going.", sub: "Use the 7-day plan and track improvement." }
        ];
    }
    if(accuracy >= 80) quotes.push({ q: "Outstanding accuracy! You're not guessing – you know your stuff.", sub: "Work on speed to attempt more in the same time." });
    if(examHistory && examHistory.length >= 3){
        var last3 = examHistory.slice(-3);
        var trend = last3[last3.length-1].score - last3[0].score;
        if(trend > 0) quotes.push({ q: "Your scores are rising. Improvement is the best motivation.", sub: "One more week of this trend and you'll be in the green zone." });
    }
    var idx = Math.floor(Math.random() * quotes.length) % quotes.length;
    return quotes[idx] || { q: "Believe in the process. Your effort will show on result day.", sub: "Stay consistent." };
}

function getSimilarPracticeQuestions(sectionName, excludeIndices, count){
    var sections = EXAM_SECTIONS[selectedExam];
    if(!sections || !questionBank[selectedExam]) return [];
    var bank = questionBank[selectedExam];
    var sec = sections.find(function(s){ return s.name === sectionName; });
    if(!sec) return [];
    var out = [];
    for(var i = sec.start; i < sec.end && out.length < count; i++){
        if(excludeIndices.indexOf(i) >= 0) continue;
        out.push({ index: i + 1, question: bank[i] });
    }
    return out.slice(0, count);
}

function renderAnalysis(data){
    document.getElementById("analysisExamLabel").textContent = data.exam + " Mock Test – Analysis";
    var g = data.gamification || getGamification();
    var levelInfo = getLevelFromXP(g.totalXp || 0);

    document.getElementById("streakValue").textContent = g.streak || 0;
    document.getElementById("levelValue").textContent = levelInfo.level;
    document.getElementById("levelTitle").textContent = levelInfo.title;
    document.getElementById("xpCurrent").textContent = g.totalXp || 0;
    document.getElementById("xpNext").textContent = levelInfo.nextXP;
    var currentLvl = XP_LEVELS.filter(function(l){ return l.level === levelInfo.level; })[0];
    var prevLvlXp = currentLvl ? currentLvl.xp : 0;
    var xpProgress = 0;
    if(levelInfo.level >= 10) xpProgress = 100;
    else if(levelInfo.nextXP > prevLvlXp) xpProgress = ((g.totalXp || 0) - prevLvlXp) / (levelInfo.nextXP - prevLvlXp) * 100;
    document.getElementById("xpBarFill").style.width = Math.min(100, Math.max(0, xpProgress)) + "%";
    document.getElementById("dailyMissionText").textContent = (g.dailyMission && g.dailyMission.missionText) || getDailyMission().missionText;
    var tasksHtml = "";
    (g.dailyMission && g.dailyMission.tasks || getDailyMission().tasks).forEach(function(t){
        var done = (g.dailyMission && g.dailyMission.completed && g.dailyMission.completed[t.id]);
        if(t.id === "accuracy70" && data.accuracy >= 70) done = true;
        var doneClass = done ? " done" : "";
        tasksHtml += '<div class="mission-task' + doneClass + '">' + (done ? "✓ " : "○ ") + t.text + " (+" + (t.xp || 0) + " XP)</div>";
    });
    document.getElementById("dailyMissionTasks").innerHTML = tasksHtml || "";

    var badgesHtml = "";
    (g.badges || []).slice().reverse().slice(0, 10).forEach(function(b){
        badgesHtml += '<div class="badge-item"><span class="badge-icon">🏆</span> <strong>' + b.topic + ' recovery</strong> – accuracy increased from ' + b.fromAcc + '% to ' + b.toAcc + '%</div>';
    });
    document.getElementById("badgesContainer").innerHTML = badgesHtml || "<p class='no-badges'>Complete mocks and improve weak topics to earn badges.</p>";

    var today = getTodayStr();
    var claimedReview = (g.claimedXp || {}).review === today;
    var claimedPlan = (g.claimedXp || {}).plan === today;
    var btnReview = document.getElementById("btnReviewedMistakes");
    var btnPlan = document.getElementById("btnFollowedPlan");
    if(btnReview){ btnReview.textContent = claimedReview ? "Reviewed my mistakes ✓ (+20 XP)" : "I reviewed my mistakes (+20 XP)"; btnReview.disabled = claimedReview; }
    if(btnPlan){ btnPlan.textContent = claimedPlan ? "Followed plan step ✓ (+30 XP)" : "I followed today's plan step (+30 XP)"; btnPlan.disabled = claimedPlan; }
    // Probability meter
    var pct = data.selectionProbability || 0;
    document.getElementById("probabilityMeterFill").style.width = pct + "%";
    document.getElementById("probabilityValue").textContent = pct + "%";
    document.getElementById("probabilityLabel").textContent = "Current selection chance – 72% = on track, 54% = improve speed, 38% = risk zone.";

    // Competitive Reality Simulator
    document.getElementById("competitiveResult").textContent = data.competitiveResult || "Today you performed better than 50% of serious aspirants.";
    var cStatsHtml = "";
    (data.competitiveStats || []).forEach(function(s){
        cStatsHtml += '<div class="competitive-stat"><strong>' + s.label + ":</strong> " + s.value + "</div>";
    });
    document.getElementById("competitiveStats").innerHTML = cStatsHtml || "";

    // AI Motivational Engine
    document.getElementById("motivationalQuote").textContent = data.motivationalQuote || "Keep going. Your effort matters.";
    document.getElementById("motivationalSub").textContent = data.motivationalSub || "";

    // Summary
    var html = "";
    html += '<div class="summary-stat"><span class="num">' + data.score + '</span><span class="lbl">Score</span></div>';
    html += '<div class="summary-stat"><span class="num">' + data.correct + '</span><span class="lbl">Correct</span></div>';
    html += '<div class="summary-stat"><span class="num">' + data.wrong + '</span><span class="lbl">Wrong</span></div>';
    html += '<div class="summary-stat"><span class="num">' + data.unattempted + '</span><span class="lbl">Skipped</span></div>';
    html += '<div class="summary-stat"><span class="num">' + data.accuracy.toFixed(1) + '%</span><span class="lbl">Accuracy</span></div>';
    document.getElementById("summaryStats").innerHTML = html;

    // Rank
    document.getElementById("rankValue").textContent = data.rankLabel || "—";
    document.getElementById("rankDesc").textContent = "Based on your " + data.exam + " mock history. More attempts = better rank insight.";
    // Heatmap
    var heatHtml = "";
    (data.sectionStats || []).forEach(function(s){
        heatHtml += '<div class="heatmap-item ' + s.strength + '">' + s.name + '<br><small>' + s.correct + '/' + s.total + ' (' + s.accuracy.toFixed(0) + '%)</small></div>';
    });
    document.getElementById("heatmapContainer").innerHTML = heatHtml || "<p>No section data</p>";

    // Weakest subject
    var weakContent = document.getElementById("weakestSubjectContent");
    if(data.weakestSubject){
        weakContent.innerHTML = '<div class="weakest-badge">' + data.weakestSubject.name + ' – ' + data.weakestSubject.accuracy.toFixed(1) + '% accuracy</div><p style="margin-top:10px;">Focus your next revision here.</p>';
    } else {
        weakContent.innerHTML = "<p>All sections performed well.</p>";
    }

    // Similar practice questions (for weak topics)
    var practiceHtml = "";
    var weakSections = (data.sectionStats || []).filter(function(s){ return s.strength === "weak"; });
    var secStarts = {};
    (EXAM_SECTIONS[data.exam] || []).forEach(function(sec){ secStarts[sec.name] = sec.start; });
    weakSections.forEach(function(sec){
        var similar = getSimilarPracticeQuestions(sec.name, [], 3);
        similar.forEach(function(item){
            var q = item.question;
            practiceHtml += '<div class="practice-q"><div class="topic">' + sec.name + '</div><div class="qtext">Q' + item.index + '. ' + q.question + '</div><div class="opts">' + (q.options ? q.options.join(" | ") : "") + '</div></div>';
        });
    });
    document.getElementById("practiceQuestionsContainer").innerHTML = practiceHtml || "<p>No weak topics, or no similar questions available.</p>";

    // Time per question
    var timeList = "";
    (data.timePerQuestion || []).forEach(function(t){
        var cls = t.time > data.perQLimit ? "time-q-item slow" : (t.time > 0 && t.time < data.perQLimit * 0.5 ? "time-q-item fast" : "time-q-item");
        timeList += '<div class="' + cls + '">Q' + t.index + ' (' + t.sec + ') <span>' + (t.time >= 60 ? Math.floor(t.time/60) + "m " : "") + (t.time % 60) + "s</span></div>";
    });
    document.getElementById("timePerQuestionList").innerHTML = timeList || "<p>No time data</p>";

    document.getElementById("timeMgmtContent").innerHTML = "<p>" + (data.timeMgmtText || "No time analysis.") + "</p>";

    // Mistake analysis
    var m = data.mistakeSummary || {};
    document.getElementById("mistakeAnalysisContent").innerHTML =
        '<div class="mistake-row"><div class="mistake-box wrong">Wrong: ' + (m.wrong || 0) + '</div><div class="mistake-box skipped">Skipped: ' + (m.skipped || 0) + '</div></div>';

    // 7-day plan
    var planHtml = "";
    (data.plan7Day || []).forEach(function(p){
        planHtml += '<div class="plan-day"><strong>Day ' + p.day + '</strong>: ' + p.text + '</div>';
    });
    document.getElementById("sevenDayPlanList").innerHTML = planHtml || "<p>No plan generated.</p>";
    // Performance graph: score trend, accuracy, time efficiency (3 metrics)
    drawPerformanceGraph(data.examHistory || [], data.maxScore || 400);

}

function drawPerformanceGraph(examHistory, maxScore){
    var canvas = document.getElementById("performanceGraph");
    if(!canvas) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    var arr = examHistory.slice(-10);
    maxScore = maxScore || 400;
    if(arr.length === 0){ ctx.fillStyle = "#999"; ctx.font = "14px Arial"; ctx.fillText("Attempt more mocks to see trend", w/2 - 80, h/2); return; }
    var pad = { left: 50, right: 20, top: 30, bottom: 50 };
    var chartW = w - pad.left - pad.right;
    var chartH = h - pad.top - pad.bottom;
    var n = arr.length;
    var step = n > 1 ? chartW / (n - 1) : chartW;
    var maxVal = 100;

    function yPos(val){ return pad.top + chartH - (val / maxVal) * chartH; }
    function xPos(i){ return pad.left + i * step; }

    // Grid lines
    ctx.strokeStyle = "#eee";
    ctx.lineWidth = 1;
    for(var p = 0; p <= 100; p += 25){
        var y = yPos(p);
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(w - pad.right, y);
        ctx.stroke();
    }
    ctx.fillStyle = "#999";
    ctx.font = "10px Arial";
    ctx.fillText("100", pad.left - 22, pad.top + 4);
    ctx.fillText("0", pad.left - 10, h - pad.bottom + 4);

    // Normalize score to 0-100 for comparison with accuracy and time efficiency
    var scoreNorm = function(r){ return maxScore > 0 ? (r.score / maxScore * 100) : 0; };
    var acc = function(r){ return r.accuracy != null ? r.accuracy : 0; };
    var timeEff = function(r){ return r.timeEfficiency != null ? r.timeEfficiency : 50; };
    // Draw 3 lines
    var colors = ["#2a5298", "#4caf50", "#ff9800"];
    var series = [
        { data: arr.map(scoreNorm), label: "Score %" },
        { data: arr.map(acc), label: "Accuracy %" },
        { data: arr.map(timeEff), label: "Time eff. %" }
    ];
    series.forEach(function(s, si){
        ctx.strokeStyle = colors[si];
        ctx.lineWidth = 2.5;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.beginPath();
        for(var i = 0; i < s.data.length; i++){
            var x = xPos(i);
            var y = yPos(Math.min(100, Math.max(0, s.data[i])));
            if(i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    });

    // Attempt labels on X
    ctx.fillStyle = "#333";
    ctx.font = "11px Arial";
    arr.forEach(function(r, i){
        ctx.fillText("#" + (i + 1), xPos(i) - 6, h - pad.bottom + 20);
    });
    
}
function claimXP(type){
    var g = getGamification();
    var today = getTodayStr();
    g.claimedXp = g.claimedXp || {};
    if(type === "review" && g.claimedXp.review !== today){
        g.totalXp = (g.totalXp || 0) + XP_FOR_REVIEW;
        g.claimedXp.review = today;
        if(g.dailyMission && g.dailyMission.date === today){ g.dailyMission.completed = g.dailyMission.completed || {}; g.dailyMission.completed.review = true; }
        saveGamification(g);
        updateGamificationUI();
        var btn = document.getElementById("btnReviewedMistakes");
        if(btn){ btn.textContent = "Reviewed my mistakes ✓ (+20 XP)"; btn.disabled = true; }
    }
    if(type === "plan" && g.claimedXp.plan !== today){
        g.totalXp = (g.totalXp || 0) + XP_FOR_PLAN;
        g.claimedXp.plan = today;
        saveGamification(g);
        updateGamificationUI();
        var btn = document.getElementById("btnFollowedPlan");
        if(btn){ btn.textContent = "Followed plan step ✓ (+30 XP)"; btn.disabled = true; }
    }
}

function updateGamificationUI(){
    var g = getGamification();
    var levelInfo = getLevelFromXP(g.totalXp || 0);
    document.getElementById("streakValue").textContent = g.streak || 0;
    document.getElementById("levelValue").textContent = levelInfo.level;
    document.getElementById("levelTitle").textContent = levelInfo.title;
    document.getElementById("xpCurrent").textContent = g.totalXp || 0;
    document.getElementById("xpNext").textContent = levelInfo.nextXP;
    var currentLvl = XP_LEVELS.filter(function(l){ return l.level === levelInfo.level; })[0];
    var prevLvlXp = currentLvl ? currentLvl.xp : 0;
    var xpProgress = levelInfo.level >= 10 ? 100 : (levelInfo.nextXP > prevLvlXp ? ((g.totalXp || 0) - prevLvlXp) / (levelInfo.nextXP - prevLvlXp) * 100 : 0);
    document.getElementById("xpBarFill").style.width = Math.min(100, Math.max(0, xpProgress)) + "%";
}
function backToHomeFromAnalysis(){
    document.getElementById("analysisArea").style.display = "none";
    document.getElementById("examSelection").style.display = "flex";
}
