import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { Career, User, AssessmentFormInput, AssessmentResult, ChatMessage, ContactMessage, SystemStats } from "./src/types";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent required header
const geminiApiKey = process.env.GEMINI_API_KEY || "";
let ai: GoogleGenAI | null = null;
if (geminiApiKey) {
  ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  console.log("Gemini SDK successfully initialized.");
} else {
  console.log("No GEMINI_API_KEY found, running on robust rule-based engine.");
}

// Stateful Database Store
const DATA_FILE = path.join(process.cwd(), "db_store.json");

interface DatabaseSchema {
  users: User[];
  passwords: Record<string, string>; // userId -> hashed_password
  careers: Career[];
  assessments: Record<string, AssessmentResult[]>; // userId -> assessments
  contacts: ContactMessage[];
}

const DEFAULT_CAREERS: Career[] = [
  // --- Post 10th Pathways (Represented as stream-specific post-10th guidance) ---
  {
    id: "post10_science",
    title: "Science Stream Pathway (Post 10th Focus)",
    stream: "Science",
    category: "Engineering",
    description: "Perfect path for students who love logical inquiry, numbers, and physical sciences. This path prepares you for highly technical domains such as AI Engineering, Quantum Computing, Surgical Medicine, and Biotech research.",
    requiredSkills: ["Mathematics", "Logical Inquiry", "Hypothesis Testing", "Scientific Rigor", "Problem Solving"],
    averageSalary: "₹12L - 30L / yr",
    futureDemand: "Very High",
    requiredEducation: "11th & 12th Science Stream (PCM / PCB), followed by BTech / MBBS / BSc study",
    difficulty: "Advanced",
    growthIndex: 98,
    roadmapSteps: [
      "Securing standard 10th Class Board Examination completion criteria",
      "Opt for PCM (Non-Medical) or PCB (Medical) stream in 11th & 12th grade",
      "Focus heavily on systemic foundations of Algebra, Mechanics, and Molecular chemistry",
      "Prepare for rigorous entrance exams like JEE (Engineering) or NEET (Medical)",
      "Secure high-percentile admission in premier universities (IIT, AIIMS, BITS, etc.)",
      "Undergo extensive clinical/technical internships to graduate as an elite professional"
    ],
    jobOpportunities: ["Software Architect", "AI Research Specialist", "Lead Surgeon", "Biotech Systems Director"],
    certifications: ["JEE/NEET High Ranker Cert", "State Science Olympiad Recognition"],
    colleges: ["IIT Bombay", "AIIMS New Delhi", "BITS Pilani", "IISC Bangalore"]
  },
  {
    id: "post10_commerce",
    title: "Commerce Stream Pathway (Post 10th Focus)",
    stream: "Commerce",
    category: "Finance",
    description: "Highly matches students interested in corporate trade, auditing registers, economic frameworks, and startup management. This pathway drives towards Chartered Accountancy, Investment Banking, and FinTech.",
    requiredSkills: ["Quantitative Reasoning", "Double-entry Logic", "Accountancy", "Analytical Auditing", "Economics"],
    averageSalary: "₹10L - 24L / yr",
    futureDemand: "High",
    requiredEducation: "11th & 12th Commerce with Applied Math, followed by BCom Hons / CA / BBA",
    difficulty: "Intermediate",
    growthIndex: 92,
    roadmapSteps: [
      "Securing standard 10th Class Board Examination completion criteria",
      "Choose Commerce Stream with core Math/Accountancy in 11th & 12th grade",
      "Build immaculate foundations in microeconomics, taxation principles, and commercial laws",
      "Register with the Institute of Chartered Accountants (ICAI) or pursue corporate law tests",
      "Complete a rigorous Bachelor's (BCom Honours) or BBA in leading finance academies",
      "Qualify professional credentials to serve as Chief Financial Advisors or Investment Leads"
    ],
    jobOpportunities: ["Chartered Accountant (CA)", "Financial Analyst", "Investment Portfolio Manager", "CFO Advisor"],
    certifications: ["ICAI Chartered Certificate", "CFA Level 1 Candidate Badge"],
    colleges: ["SRCC Delhi", "LSU Commerce", "St. Xavier's College", "IIM Ahmedabad"]
  },
  {
    id: "post10_arts",
    title: "Arts & Humanities Pathway (Post 10th Focus)",
    stream: "Arts",
    category: "Creative Arts",
    description: "Designed for individuals who express strong creative aesthetics, human psychological understanding, language arts, and public policy interest. This guides you towards Civil Services (UPSC), Legal advocacy, or UI/UX Design.",
    requiredSkills: ["Empathetic UI Design", "Qualitative Analysis", "Critical Reading", "Civic Policy Understanding", "Essay Writing"],
    averageSalary: "₹8L - 18L / yr",
    futureDemand: "High",
    requiredEducation: "11th & 12th Arts Stream, followed by BA Psychology / BA LLB / BDes",
    difficulty: "Intermediate",
    growthIndex: 89,
    roadmapSteps: [
      "Securing standard 10th Class Board Examination completion criteria",
      "Choose Humanities / Arts Stream with subjects like Psychology & Sociology",
      "Develop exemplary written presentation skills and deep reading habits for public essays",
      "Apply for CLAT (Law) or NID/NIFT (Design) or secure top psychology undergrad seats",
      "Participate actively in client internship roles or legislative general studies programs",
      "Attain licenses from Bar Counsel / RCI or clear UPSC selection to assume administrative authority"
    ],
    jobOpportunities: ["UI/UX Consultant", "Licensed Counselor", "Public relations Chief", "Civil Services Magistrate"],
    certifications: ["RCI Counselor License", "Bar Council of India Enrollment"],
    colleges: ["National Institute of Design (NID)", "National Law School (NLSIU)", "Lady Shri Ram College", "JNU"]
  },

  // --- 12th Science / Undergraduate PCM/PCB/PCMB Paths ---
  {
    id: "sci_pcm_ai",
    title: "Software Architect & AI Specialist (PCM/PCMB)",
    stream: "Science",
    category: "Modern Tech",
    description: "Apply complex data structures, neural networks, and cloud infrastructure to architect state-of-the-art AI systems and enterprise SaaS. This elite career track features geometric growth parameters tracking global software spending.",
    requiredSkills: ["Python Programming", "Linear Algebra", "Data Structures", "Cloud Hosting (AWS)", "SQL"],
    averageSalary: "₹12L - 28L / yr",
    futureDemand: "Very High",
    requiredEducation: "BTech / BE Computer Science or BCA with Cloud Specialization",
    difficulty: "Advanced",
    growthIndex: 98,
    roadmapSteps: [
      "Excel in 12th PCM / PCMB Boards and prepare extensively for JEE Main/BITSAT",
      "Secure Computer Science BTech admissions in top engineering academies",
      "Build a pristine personal portfolio on GitHub hosting real full-stack deployments",
      "Complete cloud engineering certifications (AWS Developer Associate or GCP Architect)",
      "Secure high-percentile SDE internships, leading to lead developer positions"
    ],
    jobOpportunities: ["AI/ML Solutions Lead", "Backend Systems Engineer", "DevOps Cloud Architect", "Fullstack Systems Builder"],
    certifications: ["AWS Certified Developer Associate", "TensorFlow Certified Developer"],
    colleges: ["IIT Bombay", "BITS Pilani", "NIT Trichy", "Stanford University"]
  },
  {
    id: "sci_pcb_medical",
    title: "Clinical Medical Specialist & Surgeon (PCB/PCMB)",
    stream: "Science",
    category: "Healthcare",
    description: "Diagnose human organic pathology, perform clinical surgical interventions, and oversee advanced critical therapeutic guidelines. Medicine represents an evergreen, deeply prestigious, and resilient career choice.",
    requiredSkills: ["Organic Pathology", "Surgical Hand-Eye Coordination", "Clinical Diagnostics", "Empathy", "Resilience"],
    averageSalary: "₹15L - 45L / yr",
    futureDemand: "Very High",
    requiredEducation: "MBBS Undergraduate Program followed by MD/MS Specialization",
    difficulty: "Advanced",
    growthIndex: 97,
    roadmapSteps: [
      "Ace 12th PCB boards and prepare intensely for NEET-UG examination",
      "Secure high national rank to confirm clinical admissions at premier government medical setups",
      "Complete 5.5 years MBBS modules including hands-on clinical physical rotatory internships",
      "Succeed in PG exams to specialize in Cardiology, Neurosurgery, or Pediatrics and complete residency",
      "Gain official council licenses to consult or launch private clinical diagnostic centers"
    ],
    jobOpportunities: ["Senior Consultant Physician", "Cardiothoracic Surgeon", "Pediatrician", "Clinical Health Director"],
    certifications: ["Medical Council of India Registration", "Board Certified Specialist Designation"],
    colleges: ["AIIMS New Delhi", "Christian Medical College (CMC) Vellore", "JIPMER Pondicherry"]
  },
  {
    id: "sci_pcm_aviation",
    title: "Commercial Pilot & Aviation Specialist (PCM)",
    stream: "Science",
    category: "Engineering",
    description: "Fly modern jet fleets, navigate trans-continental flight paths, and coordinate heavy aviation operations. Requires specialized physical and spatial skills accompanied by rigorous meteorological knowledge.",
    requiredSkills: ["Aircraft Navigation", "Meteorological Analysis", "Spatial Intelligence", "Stamina", "DGCA Regulations"],
    averageSalary: "₹18L - 36L / yr",
    futureDemand: "High",
    requiredEducation: "Flight Academy CPL Program & DGCA Ground Schooling",
    difficulty: "Advanced",
    growthIndex: 94,
    roadmapSteps: [
      "Acquire strong scores in 12th PCM (Math and Physics are legally mandatory)",
      "Secure DGCA Class 2 and Class 1 medical fitness selection clearances",
      "Pass DGCA Navigation, Meteorology, and Air Regulations theory papers in Ground school",
      "Complete 200 hours flight instructional logs including single & multi-engine ratings",
      "Complete Airbus/Boeing Type Ratings & successfully apply to commercial airlines"
    ],
    jobOpportunities: ["Airline First Officer", "Pilot Captain", "Aviation Technical Consultant", "DGCA Safety Officer"],
    certifications: ["DGCA Commercial Pilot License (CPL)", "Instrument Rating (IR) Badge"],
    colleges: ["Indira Gandhi Rashtriya Uran Akademi (IGRUA)", "National Flying Training Institute (NFTI)", "CAE Oxford Aviation"]
  },
  {
    id: "sci_pcb_biotech",
    title: "Biotechnology & Geneticist Expert (PCB/PCMB)",
    stream: "Science",
    category: "Healthcare",
    description: "Consult in genetic therapies, mRNA vaccine discovery, food bio-fortification, and CRISPR gene splicing. High demand in active global pharmaceuticals and bio-industrial manufacturing sectors.",
    requiredSkills: ["CRISPR Modelling", "Molecular Pathology", "Quantitative Research", "Lab Diagnostics", "Statistical R"],
    averageSalary: "₹6L - 15L / yr",
    futureDemand: "High",
    requiredEducation: "BTech Biotechnology or BSc Genetics / Microbiology",
    difficulty: "Advanced",
    growthIndex: 91,
    roadmapSteps: [
      "Secure 12th PCB/PCMB with high ranks, register for national CUET or institute entrances",
      "Enroll in double-major Biotechnology sciences in first-tier universities",
      "Gain extensive physical lab internships mastering gene sequence modeling and lab safety",
      "Pursue post-graduate MSc / PhD research papers focusing on longevity or immunology",
      "Apply to research research groups or diagnostic pharma companies (Biocon, Pfizer, Serum Institute)"
    ],
    jobOpportunities: ["Genetic Engineer", "Pharma Formulation Analyst", "Clinical Drug Discovery Lead", "Immunologist Researcher"],
    certifications: ["Certified Bio-Safety Inspector License", "Lab Chemist Affiliation"],
    colleges: ["IIT Madras", "Jawaharlal Nehru University", "Biocon Academy", "University of Cambridge"]
  },

  // --- 12th Commerce Paths ---
  {
    id: "comm_ca",
    title: "Chartered Accountant (CA - Financial Auditor)",
    stream: "Commerce",
    category: "Finance",
    description: "Evaluate corporate taxes, manage statutory audit compliance, structure company mergers, and establish micro-economic balance sheet control. This prestigious path holds immense legal authority.",
    requiredSkills: ["Corporate Auditing", "Double-Entry Bookkeeping", "Direct & Indirect Taxes", "Excel Financials", "Company Law"],
    averageSalary: "₹10L - 25L / yr",
    futureDemand: "High",
    requiredEducation: "ICAI Professional CA Credentials with Articleship Training",
    difficulty: "Advanced",
    growthIndex: 93,
    roadmapSteps: [
      "Pass 12th Commerce boards and register for ICAI Foundation Exam",
      "Pass CA Intermediate Exam chapters covering Advanced Accounts and Corporate Costing",
      "Register and complete 3 full years of mandatory Articleship under a practicing CA",
      "Excel in CA Final Papers focusing on International Taxation and Strategic Audit",
      "Attain official ICAI fellowship and start a private corporate consulting practice"
    ],
    jobOpportunities: ["Statutory Auditor", "Tax Litigation Specialist", "Investment Compliance VP", "M&A Corporate Advisor"],
    certifications: ["Chartered Accountant (ICAI License)", "DISA (Diploma in System Audit)"],
    colleges: ["The Institute of Chartered Accountants of India (ICAI)", "SRCC Delhi", "FMS Delhi"]
  },
  {
    id: "comm_invest_bank",
    title: "Investment Banker & Private Equity Lead",
    stream: "Commerce",
    category: "Finance",
    description: "Structure giant mergers, manage Initial Public Offerings (IPOs) on public index markets, and evaluate capitalization models to boost institutional yield. Highly competitive with elite compensation packages.",
    requiredSkills: ["DCF Financial Modelling", "Corporate Valuation", "Capital Structuring", "Negotiation", "Pitch Drafting"],
    averageSalary: "₹14L - 40L / yr",
    futureDemand: "High",
    requiredEducation: "Bachelor's inside Finance/BCom followed by IIM MBA or CFA Charter",
    difficulty: "Advanced",
    growthIndex: 96,
    roadmapSteps: [
      "Acquire high percentages in 12th Commerce and enroll in high-reputation undergraduate courses",
      "Gain deep command of balance sheets and global market indexes",
      "Prepare for CAT examination to secure admission inside tier-1 MBA Finance programs",
      "Register and pass CFA level 1 and 2 exams during university semesters",
      "Gain summer internship slots inside global investment houses (Goldman Sachs, JP Morgan)"
    ],
    jobOpportunities: ["M&A Analyst Associate", "Venture Capital Dealmaker", "Equity Research Consultant", "Sovereign Fund Advisor"],
    certifications: ["CFA (Chartered Financial Analyst)", "FRM (Financial Risk Manager)"],
    colleges: ["IIM Ahmedabad", "LSE London", "SRCC Delhi", "Wharton Business School"]
  },
  {
    id: "comm_analytics",
    title: "Business Analyst & FinTech Consultant",
    stream: "Commerce",
    category: "Business",
    description: "Translate commercial performance telemetry, user flows, and enterprise ledgers into actionable visualization maps inside Tableau, PowerBI, and SQL databases. Serves as the prime strategic bridge.",
    requiredSkills: ["SQL Database Queries", "PowerBI & Tableau", "Corporate Strategy", "Product Diagnostics", "A/B Testing"],
    averageSalary: "₹7L - 16L / yr",
    futureDemand: "Very High",
    requiredEducation: "BBA / BMS in Analytics, or BCom with Data Science Certifications",
    difficulty: "Intermediate",
    growthIndex: 95,
    roadmapSteps: [
      "Pass 12th Commerce with Applied Math or Computer Application options",
      "Acquire Bachelor's in Business Administration (BBA) with statistics components",
      "Master industry-standard analytical databases (SQL, Excel macros, Tableau)",
      "Build mock business diagnostic dashboards addressing supply chain or sales drops",
      "Complete corporate product management internships to enter active SaaS teams"
    ],
    jobOpportunities: ["Business Intelligence Consultant", "Product Analyst Lead", "Strategic Operations Lead", "SaaS Growth Director"],
    certifications: ["Google Advanced Data Analytics Certificate", "Tableau Certified Desktop Specialist"],
    colleges: ["Symbiosis Pune", "Narsee Monjee (NMIMS) Mumbai", "Shaheed Sukhdev College of Business Studies"]
  },

  // --- 12th Arts/Humanities Paths ---
  {
    id: "arts_upsc",
    title: "Civil Servant & Geopolitical Diplomat (UPSC)",
    stream: "Arts",
    category: "Public Service",
    description: "Hold supreme administrative authority over entire municipal districts, lead law enforcement registries, or formulate active sovereign policies. Deeply respected public pathway.",
    requiredSkills: ["General Studies", "Geopolitics & History", "Public Essay Drafting", "Crisis Control", "Administrative Law"],
    averageSalary: "₹8L - 15L / yr",
    futureDemand: "High",
    requiredEducation: "Undergraduate degree in any major followed by CLAT or Civil Exams",
    difficulty: "Advanced",
    growthIndex: 91,
    roadmapSteps: [
      "Select Arts / Humanities stream for 12th boards to build severe history and political bases",
      "Pursue solid BA graduation in Geography, Political Science, or Public Administration",
      "Engage in structured 2-year preparation for the UPSC Civil Services Examination",
      "Build exemplary test mock answer metrics for written Mains papers",
      "Clear final UPSC public board interview panels to secure IAS/IFS/IPS rank cadres"
    ],
    jobOpportunities: ["District Administrative Magistrate", "Ministry Under Secretary", "Foreign Diplomat Officer", "Assistant Commissioner"],
    certifications: ["Union Public Service Commission Selection Rank Cadre"],
    colleges: ["Delhi University (DU)", "Jawaharlal Nehru University (JNU)", "LSR College"]
  },
  {
    id: "arts_law",
    title: "Corporate Advocate & Legal Counsel",
    stream: "Arts",
    category: "Public Service",
    description: "Advise giant organizations on contractual disputes, intellectual properties, international trade rules, and compliance frameworks. Great intellectual authority with prestigious global compensation.",
    requiredSkills: ["Contractual Legislation", "Litigation Drafting", "Case Precedents", "Oral Advocacy", "Critical Analytical Logic"],
    averageSalary: "₹8L - 22L / yr",
    futureDemand: "High",
    requiredEducation: "Integrated 5-Year BA-LLB Program at top National Law Schools",
    difficulty: "Advanced",
    growthIndex: 93,
    roadmapSteps: [
      "Crack the national CLAT (Common Law Admission Test) with supreme percentile right after 12th",
      "Enroll in BA LLB Integrated honors program across Tier-1 Law Universities",
      "Complete active court and corporate law firm physical training internships during semesters",
      "Aping prestigious moot-court legal presentation trials to maximize standing",
      "Succeed in the All India Bar Exam (AIBE) to enroll as licensed practicing corporate advocate"
    ],
    jobOpportunities: ["Mergers & Acquisitions Associate", "IP Legal Director", "Public Prosecutor Advocate", "Judicial Magistrate Officer"],
    certifications: ["Bar Council of India License to Practice", "AIBE Selection Certification"],
    colleges: ["National Law School of India (NLSIU) Bangalore", "NALSAR Hyderabad", "NLU Delhi"]
  },
  {
    id: "arts_psychology",
    title: "Clinical Psychologist & Counselor",
    stream: "Arts",
    category: "Healthcare",
    description: "Run advanced behavioral diagnostic counseling, help clients evaluate trauma, design corporate mental-health models, and lead therapeutic clinics. High expansion matching post-pandemic corporate welfare metrics.",
    requiredSkills: ["Behavioral Psychotherapy", "Active Listening", "Clinical Evaluation", "Trauma Counseling", "Interpersonal Communication"],
    averageSalary: "₹5L - 12L / yr",
    futureDemand: "Very High",
    requiredEducation: "BA/BSc Psychology, followed by MA (Clinical) and MPhil licensed study",
    difficulty: "Intermediate",
    growthIndex: 90,
    roadmapSteps: [
      "Complete 12th Arts with Psychology elective and enroll in major degree programs",
      "Secure BA / BSc Honors Psychology from standard high-percentile universities",
      "Pass university entrances to secure MA or MSc in Clinical / Applied Psychology",
      "Secure a Rehabilitation Council of India (RCI) recognized MPhil in Clinical Psychology",
      "Undergo extensive hospital residencies before launching private consultancies or corporate counseling units"
    ],
    jobOpportunities: ["Licensed Clinical Psychologist", "Corporate Wellness Consultant", "Therapeutic Advisor", "School Counselor Director"],
    certifications: ["Rehabilitation Council of India (RCI) License", "Cognitive Behavioral Therapy (CBT) Practitioner Certificate"],
    colleges: ["TISS Mumbai", "Christ University Bangalore", "Lady Shri Ram College Delhi"]
  },

  // --- Diploma Paths ---
  {
    id: "dip_industrial_automation",
    title: "Industrial Automation & Site Robotics Engineer",
    stream: "Diploma",
    category: "Engineering",
    description: "Install, program, and maintain modern automated production lines, IoT robotics, PLC panels, and mechanical grids inside corporate manufacturing conglomerates. Immediate high-density technical placement.",
    requiredSkills: ["PLC & SCADA Programming", "Robotics Calibration", "AutoCAD Blueprints", "HVAC Grids", "Circuit Diagnostics"],
    averageSalary: "₹4L - 9L / yr",
    futureDemand: "High",
    requiredEducation: "State Polytechnic Engineering Diploma or Lateral BTech (LEET)",
    difficulty: "Intermediate",
    growthIndex: 88,
    roadmapSteps: [
      "Complete State Polytechnic Engineering Diploma with Mechanical or Electrical focus",
      "Gain specialized physical training in PLC/SCADA automated equipment networks",
      "Pass boiler or electrical licensing exams or enter BTech via lateral entry exams (LEET)",
      "Secure site associate placements managing advanced robotic assembly cells",
      "Scale to lead automation inspector or chief site operations planner"
    ],
    jobOpportunities: ["Junior site Automation Architect", "SCADA Network Specialist", "Robotic Calibration Lead", "Chief Boiler Operator"],
    certifications: ["State Grid Electrical License", "Advanced CAD Drafting Specialist"],
    colleges: ["Government Polytechnic Chapters", "National Power Training Institute", "LEET Lateral Colleges"]
  }
];

// Helper to Hash Password using standard Node.js pbkdf2
const PASS_SALT = "guidance_salt_2026_super_string";
function hashPassword(password: string): string {
  return crypto.pbkdf2Sync(password, PASS_SALT, 1000, 64, "sha512").toString("hex");
}

// Stateless cryptographic JWT Sign/Verify
const JWT_SECRET = process.env.JWT_SECRET || "guidance_secret_key_998811";
function generateToken(payload: object): string {
  const header = { alg: "HS256", typ: "JWT" };
  const encodedHeader = Buffer.from(JSON.stringify(header)).toString("base64url");
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", JWT_SECRET)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest("base64url");
  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

function verifyToken(token: string): any {
  try {
    const [encodedHeader, encodedPayload, signature] = token.split(".");
    const calculatedSignature = crypto.createHmac("sha256", JWT_SECRET)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest("base64url");
    if (signature !== calculatedSignature) return null;
    return JSON.parse(Buffer.from(encodedPayload, "base64url").toString());
  } catch (e) {
    return null;
  }
}

// Read database utility
function getDB(): DatabaseSchema {
  if (!fs.existsSync(DATA_FILE)) {
    const defaultData: DatabaseSchema = {
      users: [
        { id: "admin", name: "Career Admin", email: "admin@guidance.com", role: "admin" },
        { id: "student", name: "John Student", email: "student@guidance.com", role: "student", education: "12th", stream: "Science", interests: ["Coding", "Mathematics"], skills: ["Python", "Problem Solving"] }
      ],
      passwords: {
        "admin": hashPassword("admin123"),
        "student": hashPassword("student123")
      },
      careers: DEFAULT_CAREERS,
      assessments: {
        "student": [
          {
            id: "assess_init",
            timestamp: new Date().toISOString(),
            userInput: {
              education: "12th",
              stream: "Science",
              marks: "85",
              favoriteSubjects: ["Mathematics", "Physics"],
              interests: ["Coding", "Logic Puzzles"],
              skills: ["Python", "Analytical Reasoning"],
              hobbies: ["Cyber Forums", "Gaming"],
              careerGoals: ["Become an AI Architect"],
              workStyle: "Remote",
              jobPreference: "Private",
              salaryExpectation: "Very High"
            },
            recommendedCareers: [
              { careerId: "sci_pcm_ai", matchPercentage: 92, reason: "Your alignment with Coding, Python, and remote working makes you a superb Software Engineer match." },
              { careerId: "sci_pcm_aviation", matchPercentage: 88, reason: "Mathematics favorites paired with analytical reasoning sets you perfectly for High Demand Data Science disciplines." }
            ],
            aiCounselorComment: "Excellent core strengths. You have a profound natural aptitude for abstract reasoning. Software or Data disciplines will suit you immensely."
          }
        ]
      },
      contacts: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2), "utf-8");
    return defaultData;
  }
  try {
    const fileContent = fs.readFileSync(DATA_FILE, "utf-8");
    const parsed = JSON.parse(fileContent);
    // Overwrite careers with code-defined DEFAULT_CAREERS to ensure schema updates apply dynamically!
    parsed.careers = DEFAULT_CAREERS;
    return parsed;
  } catch (error) {
    console.error("Error reading database, resetting...", error);
    return { users: [], passwords: {}, careers: DEFAULT_CAREERS, assessments: {}, contacts: [] };
  }
}

// Write database utility
function saveDB(db: DatabaseSchema) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (error) {
    console.error("Error saving database file:", error);
  }
}

// Middleware to authorize using cryptographic tokens
function authenticateToken(req: any, res: any, next: any) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access token required" });

  const payload = verifyToken(token);
  if (!payload) return res.status(403).json({ error: "Invalid or expired token" });

  req.user = payload;
  next();
}

// --- API ROUTES ---

// Authenticate / Register
app.post("/api/auth/signup", (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Missing required signup details." });
  }

  const db = getDB();
  const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: "Email already registered." });
  }

  const userId = "u_" + crypto.randomUUID().substring(0, 8);
  const newUser: User = {
    id: userId,
    name,
    email,
    role: role === "admin" ? "admin" : "student",
    savedCareers: []
  };

  db.users.push(newUser);
  db.passwords[userId] = hashPassword(password);
  saveDB(db);

  const token = generateToken({ id: newUser.id, email: newUser.email, role: newUser.role });
  res.json({ token, user: newUser });
});

// Login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const db = getDB();
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials." });
  }

  const hashed = hashPassword(password);
  if (db.passwords[user.id] !== hashed) {
    return res.status(401).json({ error: "Invalid credentials." });
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });
  res.json({ token, user });
});

// Profile / Me Fetcher
app.get("/api/auth/me", authenticateToken, (req: any, res: any) => {
  const db = getDB();
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: "User not found." });
  res.json(user);
});

// Profile updater
app.put("/api/auth/profile", authenticateToken, (req: any, res: any) => {
  const { name, education, stream, marks, interests, skills, goals } = req.body;
  const db = getDB();
  const index = db.users.findIndex(u => u.id === req.user.id);
  if (index === -1) return res.status(404).json({ error: "User not found." });

  const updatedUser = {
    ...db.users[index],
    name: name || db.users[index].name,
    education: education || db.users[index].education,
    stream: stream || db.users[index].stream,
    marks: marks || db.users[index].marks,
    interests: interests || db.users[index].interests,
    skills: skills || db.users[index].skills,
    goals: goals || db.users[index].goals
  };

  db.users[index] = updatedUser;
  saveDB(db);
  res.json(updatedUser);
});

// Catalog Careers Directory
app.get("/api/careers", (req, res) => {
  const db = getDB();
  res.json(db.careers);
});

// Administrative ADD career
app.post("/api/careers", authenticateToken, (req: any, res: any) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Forbidden. Admin privilege required." });
  }
  const care = req.body;
  if (!care.title || !care.stream || !care.category || !care.description) {
    return res.status(400).json({ error: "Missing required core details for the course catalog." });
  }

  const db = getDB();
  const newCareer: Career = {
    id: "c_" + crypto.randomUUID().substring(0, 8),
    title: care.title,
    stream: care.stream,
    category: care.category,
    description: care.description,
    requiredSkills: care.requiredSkills || [],
    averageSalary: care.averageSalary || "$80,000",
    futureDemand: care.futureDemand || "Medium",
    requiredEducation: care.requiredEducation || "Undergraduate Degree",
    difficulty: care.difficulty || "Intermediate",
    growthIndex: Number(care.growthIndex) || 80,
    roadmapSteps: care.roadmapSteps || ["Acquire core skills", "Gain certification", "Internship"],
    jobOpportunities: care.jobOpportunities || ["Associate Officer", "Operations Consultant"],
    certifications: care.certifications || [],
    colleges: care.colleges || []
  };

  db.careers.push(newCareer);
  saveDB(db);
  res.json(newCareer);
});

// Administrative EDIT Career
app.put("/api/careers/:id", authenticateToken, (req: any, res: any) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Forbidden. Admin privilege required." });
  }
  const { id } = req.params;
  const data = req.body;

  const db = getDB();
  const idx = db.careers.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: "Career not found in the catalogs." });

  db.careers[idx] = {
    ...db.careers[idx],
    ...data
  };

  saveDB(db);
  res.json(db.careers[idx]);
});

// Administrative DELETE Career
app.delete("/api/careers/:id", authenticateToken, (req: any, res: any) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Forbidden. Admin privilege required." });
  }
  const { id } = req.params;
  const db = getDB();
  const lengthBefore = db.careers.length;
  db.careers = db.careers.filter(c => c.id !== id);

  if (db.careers.length === lengthBefore) {
    return res.status(404).json({ error: "Career path not found." });
  }

  saveDB(db);
  res.json({ success: true, message: "Career successfully deleted." });
});

// Save / Favorite Actions
app.post("/api/save-career", authenticateToken, (req: any, res: any) => {
  const { careerId } = req.body;
  if (!careerId) return res.status(400).json({ error: "careerId required." });

  const db = getDB();
  const userIdx = db.users.findIndex(u => u.id === req.user.id);
  if (userIdx === -1) return res.status(404).json({ error: "User not found." });

  const user = db.users[userIdx];
  if (!user.savedCareers) {
    user.savedCareers = [];
  }

  const indexSaved = user.savedCareers.indexOf(careerId);
  if (indexSaved > -1) {
    user.savedCareers.splice(indexSaved, 1); // remove if exists
  } else {
    user.savedCareers.push(careerId); // add if not
  }

  db.users[userIdx] = user;
  saveDB(db);
  res.json({ savedCareers: user.savedCareers });
});

// Intelligent assessment handler
app.post("/api/assess", authenticateToken, async (req: any, res: any) => {
  const input: AssessmentFormInput = req.body;
  if (!input.education) {
    return res.status(400).json({ error: "A valid education level must be provided." });
  }

  console.log("Processing career assessment for user: ", req.user.id, input);
  const db = getDB();

  // 1. Dynamic filtering of careers based on education level and stream to prevent mixed results
  const catalog = db.careers;
  let relevantCareers = [];

  const streamNormalized = input.stream ? input.stream.toLowerCase() : "";

  if (input.education === "10th") {
    // Recommend post-10th stream choices (Science, Commerce, Arts)
    relevantCareers = catalog.filter(c => c.id.startsWith("post10_"));
  } else if (input.education === "Diploma") {
    // Recommend Diploma paths or general paths
    relevantCareers = catalog.filter(c => c.id.startsWith("dip_") || c.stream.toLowerCase() === "diploma" || c.stream === "Any");
  } else if (input.education === "12th" || input.education === "Undergraduate") {
    if (streamNormalized.includes("science")) {
      // Differentiate Science Subcategories: PCM (Non-Medical) vs PCB (Medical) vs PCMB (General)
      if (streamNormalized.includes("medical") && !streamNormalized.includes("non")) {
        // PCB - Medical, Biotechnology, Clinic, Psychology
        relevantCareers = catalog.filter(c => 
          c.id === "sci_pcb_medical" || 
          c.id === "sci_pcb_biotech" || 
          c.id === "arts_psychology" || 
          c.stream === "Science" || 
          c.stream === "Any"
        );
      } else if (streamNormalized.includes("non-medical") || streamNormalized.includes("pcm")) {
        // PCM - Software, AI, Aviation, Business Analytics
        relevantCareers = catalog.filter(c => 
          c.id === "sci_pcm_ai" || 
          c.id === "sci_pcm_aviation" || 
          c.id === "comm_analytics" || 
          c.stream === "Science" || 
          c.stream === "Any"
        );
      } else {
        // PCMB / General Science
        relevantCareers = catalog.filter(c => 
          c.id.startsWith("sci_") || 
          c.stream === "Science" || 
          c.stream === "Any"
        );
      }
    } else if (streamNormalized.includes("commerce")) {
      // Commerce: CA, Investment Banking, Business Analytics
      relevantCareers = catalog.filter(c => 
        c.id.startsWith("comm_") || 
        c.stream === "Commerce" || 
        c.stream === "Any"
      );
    } else if (streamNormalized.includes("arts") || streamNormalized.includes("humanities")) {
      // Arts: Civil Services, Corporate Law, Psychology
      relevantCareers = catalog.filter(c => 
        c.id.startsWith("arts_") || 
        c.stream === "Arts" || 
        c.stream === "Any"
      );
    } else {
      relevantCareers = catalog.filter(c => c.stream === "Any");
    }
  } else {
    relevantCareers = catalog;
  }

  // Fallback in case relevancy filters are completely empty:
  if (relevantCareers.length === 0) {
    relevantCareers = catalog;
  }

  // Rule-Based Robust fallback algorithm
  const computedMatches = [];

  for (const career of relevantCareers) {
    let score = 60; // baseline

    // Favorite subjects matching
    if (input.favoriteSubjects && input.favoriteSubjects.length > 0) {
      const matchCount = input.favoriteSubjects.filter(sub => 
        career.description.toLowerCase().includes(sub.toLowerCase()) ||
        career.title.toLowerCase().includes(sub.toLowerCase()) ||
        career.requiredSkills.some(rs => rs.toLowerCase().includes(sub.toLowerCase())) ||
        career.requiredEducation.toLowerCase().includes(sub.toLowerCase())
      ).length;
      score += matchCount * 12;
    }

    // Skills check matching
    if (input.skills && input.skills.length > 0) {
      const skillCount = input.skills.filter(sk => 
        career.requiredSkills.some(cs => cs.toLowerCase().includes(sk.toLowerCase()))
      ).length;
      score += skillCount * 14;
    }

    // Interests check
    if (input.interests && input.interests.length > 0) {
      const interestCount = input.interests.filter(int => 
        career.description.toLowerCase().includes(int.toLowerCase()) ||
        career.title.toLowerCase().includes(int.toLowerCase()) ||
        career.requiredSkills.some(rs => rs.toLowerCase().includes(int.toLowerCase()))
      ).length;
      score += interestCount * 10;
    }

    // Filter by style of working/Gov/Private match
    if (input.jobPreference === "Government" && (career.category === "Public Service" || career.id.includes("upsc"))) {
      score += 15;
    }
    if (input.jobPreference === "Private" && (career.category === "Finance" || career.category === "Modern Tech")) {
      score += 10;
    }

    if (score > 100) score = 100;
    if (score < 40) score = 40;

    // custom dynamic reasoning detailing exactly why they match
    let customReasonStr = `Perfect fit. Matches your academic level (${input.education})`;
    if (input.stream) {
      customReasonStr += ` and selected stream study in ${input.stream}`;
    }
    const matchingSkills = input.skills ? input.skills.filter(sk => career.requiredSkills.some(cs => cs.toLowerCase().includes(sk.toLowerCase()))) : [];
    if (matchingSkills.length > 0) {
      customReasonStr += `, leveraging your hands-on competencies in ${matchingSkills.join(", ")}`;
    }
    const matchingSubs = input.favoriteSubjects ? input.favoriteSubjects.filter(sub => career.description.toLowerCase().includes(sub.toLowerCase()) || career.title.toLowerCase().includes(sub.toLowerCase())) : [];
    if (matchingSubs.length > 0) {
      customReasonStr += `, alignment with your high score subjects: ${matchingSubs.join(", ")}`;
    }
    customReasonStr += `. This perfectly paves the path to achieve your explicit goal to: ${input.careerGoals[0] || "excel professionally"}.`;

    computedMatches.push({
      careerId: career.id,
      matchPercentage: Math.round(score),
      reason: customReasonStr,
      customRoadmap: career.roadmapSteps
    });
  }

  // Sort by highest match percentages
  computedMatches.sort((a, b) => b.matchPercentage - a.matchPercentage);
  const finalMatches = computedMatches.slice(0, 3);

  const studentUserObj = db.users.find(u => u.id === req.user.id);
  const studentName = studentUserObj ? studentUserObj.name : "Student";

  let initialAiComment = `Hello ${studentName}! Your profile shows exciting potential. Based on your completed education in ${input.education}${input.stream ? ` (${input.stream} stream)` : ""}, you are best matched with dedicated tracks that emphasize your specific subject interests in ${input.favoriteSubjects.join(", ") || "analytical frameworks"}.`;

  // Enrich with live Gemini AI if API secret is accessible
  if (ai) {
    try {
      console.log("Calling Gemini 3.5 Flash for personalized assessment counseling...");
      const systemGuide = `You are the lead academic counseling scholar, Dr. Sarah.
You provide highly encouraging, pristine, professional career assessments separately based on the student's exact education level and stream.
Do NOT mix career fields.
If student completed 10th: guide them on their major stream suitability (Science, Commerce, Arts) and why it is recommended based on their passions, subjects, difficulty, and opportunities.
If student completed 12th Science: guide them on scientific and engineering specializations (specifying whether PCM math paths like AI/piloting or PCB medicine/biotech suits them based on subjects/skills).
If student completed 12th Commerce: focus on professional finance, analytics or accounting paths.
If student completed 12th Arts: guide them on legal, psychological or public services UPSC pathways.
Always speak directly to the student in a highly encouraging, sophisticated 200-word response. Ensure your tone is educational, motivating, and helpful.`;
      
      const prompt = `Critique this student profile for academic placement:
      Student Name: ${studentName}
      Current Education Completed: ${input.education}
      Active Stream / Class Focus: ${input.stream || 'N/A'}
      Percentage Score Obtained: ${input.marks}%
      Subjects Loved: ${input.favoriteSubjects.join(", ")}
      Interests Covered: ${input.interests.join(", ")}
      Practical Strengths: ${input.skills.join(", ")}
      Hobbies Pursued: ${input.hobbies.join(", ")}
      Dream Career Goals: ${input.careerGoals.join(", ")}
      Workplace Style: ${input.workStyle}
      Sector Preference: ${input.jobPreference}
      Salary Expectations Level: ${input.salaryExpectation}

      We matched them with these stream-specific options:
      ${finalMatches.map((m, idx) => {
        const det = catalog.find(c => c.id === m.careerId);
        return `${idx + 1}. Career ID: ${m.careerId} - Title: "${det?.title}" (Score: ${m.matchPercentage}%)`;
      }).join("\n")}

      Evaluate their performance. Respond with a JSON object containing EXACTLY two properties:
      1. 'counselorComment' (string containing your highly personalized direct 200-word academic mentoring critique addressing them by name, matching their current class and stream context precisely without mixing unneeded fields)
      2. 'reasons' (array of strings, same length and order as final matches, giving specific academic and skill-based reasons why these options are matches, replacing standard ones).

      Return ONLY valid raw JSON. No markdown code blocks, no other text outside raw JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemGuide,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              counselorComment: { type: Type.STRING },
              reasons: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["counselorComment", "reasons"]
          }
        }
      });

      const responseText = response.text || "";
      console.log("Gemini responded:", responseText);
      const aiResponse = JSON.parse(responseText.trim());

      if (aiResponse.counselorComment) {
        initialAiComment = aiResponse.counselorComment;
      }
      if (Array.isArray(aiResponse.reasons)) {
        for (let i = 0; i < finalMatches.length; i++) {
          if (aiResponse.reasons[i]) {
            finalMatches[i].reason = aiResponse.reasons[i];
          }
        }
      }
    } catch (aiError) {
      console.error("Gemini assessment failed, defaulting gracefully to rule heuristics:", aiError);
    }
  }

  const result: AssessmentResult = {
    id: "assess_" + crypto.randomUUID().substring(0, 8),
    timestamp: new Date().toISOString(),
    userInput: input,
    recommendedCareers: finalMatches,
    aiCounselorComment: initialAiComment
  };

  if (!db.assessments[req.user.id]) {
    db.assessments[req.user.id] = [];
  }
  db.assessments[req.user.id].push(result);

  // Auto update user demographics based on last assessment for robust UX profiles
  const uIdx = db.users.findIndex(u => u.id === req.user.id);
  if (uIdx > -1) {
    db.users[uIdx].education = input.education;
    db.users[uIdx].stream = input.stream;
    db.users[uIdx].marks = input.marks;
    db.users[uIdx].interests = input.interests;
    db.users[uIdx].skills = input.skills;
    db.users[uIdx].goals = input.careerGoals;
  }

  saveDB(db);
  res.json(result);
});

// Counselor AI Chatbot assistant with history context
app.post("/api/chat", async (req, res) => {
  const { messages }: { messages: ChatMessage[] } = req.body;
  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: "Messages payload required." });
  }

  const lastMessage = messages[messages.length - 1].text;
  console.log("Conversing with AI Counselor. Query: ", lastMessage);

  let assistantText = "";

  if (ai) {
    try {
      const db = getDB();
      const catalogInfo = db.careers.map(c => `- ${c.title} (Average Salary: ${c.averageSalary}, Category: ${c.category}, Future demand: ${c.futureDemand})`).join("\n");

      const sysPersona = `You are academic-advisor 'Dr. Sarah', a premium AI Student counselor at the leading EdTech platform.
      You help students after 10th and 12th find their dream study paths.
      Be warm, encouraging, specific, clear, and highly organized with Bullet points.
      Refer to the following available career portfolio where appropriate to recommend actual catalog plans:
      ${catalogInfo}`;

      // Ensure messages alternate: user, model, user, model...
      const normalizedContents: any[] = [];
      for (const msg of messages) {
        const role = msg.sender === "user" ? "user" : "model";
        const text = msg.text || "";
        if (!text.trim()) continue;

        if (normalizedContents.length > 0 && normalizedContents[normalizedContents.length - 1].role === role) {
          normalizedContents[normalizedContents.length - 1].parts[0].text += "\n" + text;
        } else {
          normalizedContents.push({
            role,
            parts: [{ text }]
          });
        }
      }

      // Set tool Search grounding to generate dynamic real-time insights for college matching and scholarship exams!
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: normalizedContents,
        config: {
          systemInstruction: sysPersona,
          tools: [{ googleSearch: {} }],
        }
      });

      assistantText = response.text || "I apologize, I'm experiencing some difficulties formulating a guidance response. Let's redirect our attention to your favorite subject disciplines!";
    } catch (e) {
      console.error("Gemini Counselor Chatbot failed, switching to smart rule bot:", e);
      assistantText = "I see! To provide the best path, can you tell me more about whether you prefer creative arts, analytical programming, or medical healthcare fields? We also recommend checking the assessment page to run our multi-category scanner!";
    }
  } else {
    // Generous rule-based counselor response
    const msgLower = lastMessage.toLowerCase();
    if (msgLower.includes("commerce") || msgLower.includes("ca") || msgLower.includes("finance")) {
      assistantText = "Fascinating choice! Commerce and financial management offer stellar growth. You can explore a professional career in **Chartered Accountancy (CA)** or **Investment Banking**. Focus heavily on Economics and Accountancy during high school!";
    } else if (msgLower.includes("science") || msgLower.includes("code") || msgLower.includes("tech") || msgLower.includes("computer")) {
      assistantText = "Technology has an ever-growing demands index. Pursuing a **BTech** or **BCA/BSc IT** sets you up beautifully for software engineering, data science, or cyber security disciplines. Make sure to build a strong base in logical problem solving!";
    } else if (msgLower.includes("art") || msgLower.includes("creat") || msgLower.includes("design")) {
      assistantText = "The creative economy is booming! If you enjoy visual layout formatting, investigate modern **UI/UX Product Design** or digital communication packages. Your artistic skills are massive business assets in SaaS industries.";
    } else if (msgLower.includes("government") || msgLower.includes("public") || msgLower.includes("polic") || msgLower.includes("ias")) {
      assistantText = "Serving the nation through **Civil Services** or district administrations is incredibly prestigious. We recommend working on comprehensive general syllabus directories, modern historical archives, and global political frameworks.";
    } else {
      assistantText = "Hello! I am Dr. Sarah, your career advisor. Whether you are confused about selecting Science, Commerce, or Arts after 10th/12th, let's look at your natural strengths. What is your favorite school subject?";
    }
  }

  const reply: ChatMessage = {
    id: "reply_" + crypto.randomUUID().substring(0, 8),
    sender: "assistant",
    text: assistantText,
    timestamp: new Date().toISOString()
  };

  res.json(reply);
});

// Dashboard aggregates + Recommendation histories
app.get("/api/dashboard", authenticateToken, (req: any, res: any) => {
  const db = getDB();
  const userId = req.user.id;
  const user = db.users.find(u => u.id === userId);

  if (!user) return res.status(404).json({ error: "User not found." });

  // Get user assessments
  const userAssessments = db.assessments[userId] || [];
  
  // Calculate analytics for Admin users
  const adminStats: SystemStats = {
    userCount: db.users.length,
    recommendationCount: Object.values(db.assessments).reduce((acc, curr) => acc + curr.length, 0),
    careerCount: db.careers.length,
    popularCategories: [
      { name: "Modern Tech", value: db.careers.filter(c => c.category === "Modern Tech").length },
      { name: "Finance", value: db.careers.filter(c => c.category === "Finance").length },
      { name: "Healthcare", value: db.careers.filter(c => c.category === "Healthcare").length },
      { name: "Creative Arts", value: db.careers.filter(c => c.category === "Creative Arts").length },
      { name: "Public Service", value: db.careers.filter(c => c.category === "Public Service").length }
    ],
    salaryDistribution: [
      { range: "Below $80k", count: 2 },
      { range: "$80k - $120k", count: 4 },
      { range: "Above $120k", count: 2 }
    ]
  };

  res.json({
    user,
    assessments: userAssessments,
    savedCareerIds: user.savedCareers || [],
    stats: req.user.role === "admin" ? adminStats : undefined
  });
});

// Contact submissions
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill out all mandatory contact fields." });
  }

  const db = getDB();
  const newContact: ContactMessage = {
    id: "con_" + crypto.randomUUID().substring(0, 8),
    name,
    email,
    subject: subject || "Info Query",
    message,
    timestamp: new Date().toISOString(),
    status: "Unread"
  };

  db.contacts.push(newContact);
  saveDB(db);
  res.json({ success: true, message: "Thank you for reaching out. A career advisor will email you back shortly!" });
});

// Admin contact viewer
app.get("/api/admin/contacts", authenticateToken, (req: any, res: any) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Unauthorized access path." });
  }
  const db = getDB();
  res.json(db.contacts);
});

// Admin mark message read
app.put("/api/admin/contacts/:id", authenticateToken, (req: any, res: any) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Unauthorized access path." });
  const { id } = req.params;
  const db = getDB();
  const idx = db.contacts.findIndex(c => c.id === id);
  if (idx > -1) {
    db.contacts[idx].status = req.body.status || "Read";
    saveDB(db);
  }
  res.json({ success: true, contacts: db.contacts });
});

// Serve frontend assets and listen securely
async function startBootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting securely on port ${PORT}`);
  });
}

startBootstrap();
