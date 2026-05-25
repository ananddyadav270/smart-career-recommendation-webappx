import React, { useState } from "react";
import { 
  Compass, 
  BookOpen, 
  BrainCircuit, 
  GraduationCap, 
  CheckCircle, 
  Send, 
  Award, 
  ArrowRight, 
  Star, 
  Sparkles, 
  TrendingUp, 
  Activity, 
  Cpu, 
  Briefcase, 
  Landmark, 
  Scale, 
  Brain, 
  Layers, 
  ShieldCheck, 
  Timer,
  ChevronRight,
  BookMarked
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PageProps {
  setPath: (pwd: string) => void;
  theme: 'light' | 'dark';
}

// Full interactive parameters for stream-specific career guides.
interface SubPathway {
  id: string;
  name: string;
  exams: string[];
  skills: string[];
  courses: string[];
  certs: string[];
  salaries: string;
  growth: number;
  colleges: string[];
  nodes: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

interface InteractiveStream {
  streamId: string;
  title: string;
  tagline: string;
  suitabilityText: string;
  whyRecommended: string;
  compatibleSubjects: string[];
  subPathways: SubPathway[];
}

const STREAM_GUIDE_DATA: InteractiveStream[] = [
  {
    streamId: "post10",
    title: "🎯 After 10th Guidance Hub",
    tagline: "Which core stream is suitable for your natural brain wiring?",
    suitabilityText: "Evaluate Science, Commerce or Arts streams right after your 10th board exams. Identify which core physical studies or regulatory mechanics match your mental stamina.",
    whyRecommended: "Recommended for students crossing their primary secondary stage. Avoid peer pressure and parental biases by executing clear preference tests.",
    compatibleSubjects: ["Mathematics", "Science Theory", "Commercial Trade", "Social Civics", "Language Arts"],
    subPathways: [
      {
        id: "post10_sci",
        name: "IIT JEE & Medical Clinical Stream (Science)",
        exams: ["IIT JEE", "NEET-UG", "Olympiads", "CUET-UG"],
        skills: ["Hypothesis Formulation", "Nonlinear Algebra", "Inter-molecular Logic", "Spatial Recall"],
        courses: ["11th & 12th Physics/Chemistry/Maths (PCM) or PCB (Biology)"],
        certs: ["State Talent Search Certificate", "National Cyber Olympiad Medalist"],
        salaries: "Starting: ₹8L - 15L / yr | Senior Peak: ₹45L+",
        growth: 98,
        colleges: ["IIT Madras", "AIIMS New Delhi", "BITS Pilani", "Delhi Public Schools"],
        nodes: [
          "10th Board Completion (minimum 75%)",
          "Opt PCM or PCB elective streams in high school",
          "Register for premier JEE or NEET training chapters",
          "Aim for national merit rosters on competitive examinations",
          "Secure admissions at Top tier Medical/Engineering colleges"
        ],
        difficulty: "Advanced"
      },
      {
        id: "post10_comm",
        name: "Financial Auditing & Company Accounts (Commerce)",
        exams: ["ICAI Foundation", "CUET Commerce", "SET Business"],
        skills: ["Double entry auditing", "Sovereign taxation logic", "Macroeconomics", "Corporate Accounting"],
        courses: ["11th & 12th Commerce with Applied Mathematics"],
        certs: ["ICAI Foundation Clearance Certificate", "Financial Markets Basics Portfolio"],
        salaries: "Starting: ₹6L - 12L / yr | Senior Peak: ₹32L+",
        growth: 92,
        colleges: ["SRCC Delhi", "LSR College", "St. Xavier's Mumbai", "Christ University"],
        nodes: [
          "10th standard board completion criteria",
          "Opt Commerce stream with applied math or economics",
          "Analyze ledger books, corporate law, and commercial geography in 11th/12th",
          "Succeed in premier finance bachelor course entrances (CUET, IPMAT)",
          "Step into CA registration or elite MBA finance paths"
        ],
        difficulty: "Intermediate"
      },
      {
        id: "post10_arts",
        name: "Humane Sciences & Global Communications (Arts)",
        exams: ["CLAT Integrated Law", "CUET Humanities", "NID/NIFT Design Entrance"],
        skills: ["Creative Typography", "Geopolitical Contextualization", "Human Psycho-diagnostics", "Essay Modeling"],
        courses: ["11th & 12th Arts Stream with Sociology and Psychology Electives"],
        certs: ["Geopolitical Essay Badges", "Creative Design Portfolio"],
        salaries: "Starting: ₹5L - 10L / yr | Senior Peak: ₹25L+",
        growth: 88,
        colleges: ["Lady Shri Ram Delhi", "NID Ahmedabad", "TISS Mumbai", "Jawaharlal Nehru University"],
        nodes: [
          "10th school exams with general study certificate",
          "Choose humanities with History, Psychology, and Political Science",
          "Cultivate high-level critical thinking, reading speed and civic studies",
          "Prepare for national law CLAT or elite design academy tests",
          "Qualify for premier counselor, diplomat or advocate positions"
        ],
        difficulty: "Intermediate"
      }
    ]
  },
  {
    streamId: "science12",
    title: "🔬 After 12th Science Focus",
    tagline: "Highly detailed separate pathways for PCM, PCB, and PCMB groups.",
    suitabilityText: "Are you a Non-Medical (PCM) coder or clinical Medical (PCB) explorer? Let's chart your transition straight to corporate tech hubs, diagnostic labs, or commercial cockpits.",
    whyRecommended: "Perfect for students pursuing active physical sciences with core quantitative problem-solving habits.",
    compatibleSubjects: ["Coding", "Surgical Hand Practice", "Mathematics", "Aviation Physics", "Biology Sciences"],
    subPathways: [
      {
        id: "sci_pcm_tech",
        name: "Software Architecture & AI Engineering (PCM/PCMB)",
        exams: ["JEE Advanced", "BITSAT", "MHT-CET", "VITEEE"],
        skills: ["Python/TS Systems", "Data Structures", "TensorFlow Neural Networks", "Docker Deployment"],
        courses: ["BTech Computer Science", "BSc AI & Machine Learning", "Integrated MTech Data Science"],
        certs: ["AWS Cloud Architect", "Professional Scrum Master", "Google AI Professional Developer"],
        salaries: "Starting: ₹12L - 24L / yr | Senior Peak: ₹65L+",
        growth: 98,
        colleges: ["IIT Bombay", "BITS Pilani", "IIT Kharagpur", "NIT Trichy"],
        nodes: [
          "12th Physics, Chemistry, Math board criteria",
          "Prepare for JEE Main/Advanced with high physical stamina",
          "Enroll in highly technical BTech CS courses in elite universities",
          "Contribute to real open-source systems on GitHub during semesters",
          "Graduate directly into lead engineering roles"
        ],
        difficulty: "Advanced"
      },
      {
        id: "sci_pcb_med",
        name: "Clinical Medical Specialist & Organ Surgeon (PCB/PCMB)",
        exams: ["NEET-UG", "AIIMS PG Exam", "DNB Residency Tests"],
        skills: ["Anatomical Diagnostics", "Precision Surgical Crafts", "Clinical Empathy", "Therapeutic Prescription"],
        courses: ["MBBS (Bachelor of Medicine & Surgery) followed by MS/MD Specialization"],
        certs: ["State Medical Council Registration", "Advanced Cardiac Life Support Certificate"],
        salaries: "Starting: ₹15L - 30L / yr | Senior Peak: ₹90L+",
        growth: 97,
        colleges: ["AIIMS New Delhi", "CMC Vellore", "JIPMER Pondicherry", "KGMU Lucknow"],
        nodes: [
          "Complete 12th PCB with high Biology score",
          "Clear national NEET-UG in top 1 percentile of applicants",
          "Master 5.5 years MBBS modules with real medical internships",
          "Pass post-graduate MS/MD papers in cardiology/surgery specialization",
          "Secure physical state practice licensure and launch diagnostic units"
        ],
        difficulty: "Advanced"
      },
      {
        id: "sci_pcm_pilot",
        name: "Commercial Flight Pilot & Aviation Navigator (PCM)",
        exams: ["DGCA Board Ground Papers", "WPC Flight Radio License Examination"],
        skills: ["Aircraft Spatial Awareness", "Meteorological Radar Reading", "DGCA Air Regulations", "Physical Stamina"],
        courses: ["Student Pilot License (SPL) → Commercial Pilot License (CPL) Training"],
        certs: ["DGCA Class 1 Medical Clearance", "Multi-Engine Flight Instrument Rating"],
        salaries: "Starting: ₹18L - 32L / yr | Senior Peak: ₹75L+",
        growth: 94,
        colleges: ["IGRUA Uttar Pradesh", "NFTI Gondia", "CAE Oxford Aviation Academy"],
        nodes: [
          "Complete 12th standard PCM with minimum 60% scores",
          "Clear DGCA physical Class II and Class I medical selection exams",
          "Join certified Flying School & log 200 hours flight flight time",
          "Pass mandatory navigation, meteorology and air rules theoretical papers",
          "Acquire Type Rating certification for Airbus/Boeing fleets"
        ],
        difficulty: "Advanced"
      },
      {
        id: "sci_pcb_biotech",
        name: "Biotechnologist & Gene Splicing Specialist (PCB/PCMB)",
        exams: ["CUET Postgrad", "IIT JAM", "GAT-B Biotechnology Exam"],
        skills: ["CRISPR Sequencing", "Cellular Assays", "Biochemical Lab Procedures", "Bioinformatics R stats"],
        courses: ["BTech/BSc Biotechnology", "MSc Human Genetics", "PhD Cellular Immunotherapies"],
        certs: ["Certified Lab Chemist License", "Recombinant DNA Biosafety Badge"],
        salaries: "Starting: ₹6L - 14L / yr | Senior Peak: ₹38L+",
        growth: 92,
        colleges: ["IIT Madras", "Vellore Institute of Technology", "Biocon Academy Pune"],
        nodes: [
          "12th Class PCB Boards with high biology scoring",
          "Enroll in BTech Biotech or double-major genomics undergraduate degrees",
          "Gain hand-on research internships at active pharmaceutical hubs",
          "Publish research journals concerning bio-fortification or immunology",
          "Step into executive formulation roles at Biocon, Pfizer or Serum Institute"
        ],
        difficulty: "Advanced"
      }
    ]
  },
  {
    streamId: "commerce12",
    title: "📈 After 12th Commerce Group",
    tagline: "Uncompromising tracks for CA, Investment Banking, and FinTech operations.",
    suitabilityText: "Manage corporate ledger accounts, asset valuation projections, or global currency markets with extreme regulatory precision.",
    whyRecommended: "Recommended for commerce graduates with strong analytical minds who want high-yield corporate careers in finance and commercial operations.",
    compatibleSubjects: ["Mathematics", "Commercial Trade", "Logic", "Taxation", "Double-entry Logic"],
    subPathways: [
      {
        id: "comm_ca_prof",
        name: "Chartered Accountant (CA - Fiscal Auditor)",
        exams: ["ICAI Foundation Exam", "ICAI Inter", "ICAI Final Papers"],
        skills: ["Statutory Auditing", "Macro taxation law", "Financial cost structuring", "Excel Accounting Models"],
        courses: ["ICAI professional syllabus completed alongside BCom Honours degree"],
        certs: ["ICAI fellowship member seal", "Information System Audit (DISA) Cert"],
        salaries: "Starting: ₹10L - 22L / yr | Senior Peak: ₹55L+",
        growth: 93,
        colleges: ["Institute of Chartered Accountants of India", "SRCC Delhi", "St. Xavier's Mumbai"],
        nodes: [
          "Graduate 12th Commerce and pass ICAI Foundation chapters",
          "Pass CA Intermediate Exam covering cost management, corporate law and auditing",
          "Register and complete standard 3-year physical Articleship under a certified CA",
          "Score top ranks in final ICAI exam papers including International Taxations",
          "Receive active membership credentials and join high-caliber audit boards"
        ],
        difficulty: "Advanced"
      },
      {
        id: "comm_ib",
        name: "Investment Banker & Corporate M&A Specialist",
        exams: ["CFA Level 1 & 2", "CAT (For Tier-1 MBA Admission)"],
        skills: ["DCF Financial Modeling", "Pitch book drafting", "Corporate valuations", "LBO structure modeling"],
        courses: ["BBA Finance", "Bachelor of Business Studies (BBS)", "MBA Finance from top-tier schools"],
        certs: ["Chartered Financial Analyst (CFA) Charter", "Financial Risk Manager (FRM) License"],
        salaries: "Starting: ₹14L - 35L / yr | Senior Peak: ₹80L+",
        growth: 96,
        colleges: ["IIM Ahmedabad", "LSE London", "Wharton Business School", "FMS Delhi"],
        nodes: [
          "Complete 12th Commerce with applied math and excel skills",
          "Enroll in pristine BBA/BCom honors at highly ranked academies",
          "Clear CFA Level 1 exams during final years of undergraduate studies",
          "Aim for national 99+ percentiles in CAT tests to secure IIM credentials",
          "Join elite global investment hubs (Goldman Sachs, Morgan Stanley) as pricing analyst"
        ],
        difficulty: "Advanced"
      },
      {
        id: "comm_analytics_tech",
        name: "Business Intelligence & FinTech Business Analyst",
        exams: ["SET Symbiosis", "CUET Management", "IPM-AT (LIM Indore)"],
        skills: ["SQL database queries", "Tableau visualizations", "A/B Testing methods", "Product Strategy metrics"],
        courses: ["BMS in Business Analytics", "BBA Digital Commerce", "PGDM Fintech Management"],
        certs: ["Google Advanced Data Analytics Specialized Certificate", "Tableau Certified Desktop Specialist"],
        salaries: "Starting: ₹7L - 16L / yr | Senior Peak: ₹38L+",
        growth: 95,
        colleges: ["Shaheed Sukhdev College of Business Studies", "NMIMS Mumbai", "SCMS Pune"],
        nodes: [
          "Graduate high school with commerce or computer applications basics",
          "Enroll in business analytics or marketing analytics honors degrees",
          "Build interactive mock business dashboards tracking live company sales data",
          "Implement predictive database structures for cloud-hosted commerce clients",
          "Transition into junior product analytics leads inside active SaaS organizations"
        ],
        difficulty: "Intermediate"
      }
    ]
  },
  {
    streamId: "arts12",
    title: "🎨 After 12th Arts / Humanities",
    tagline: "Resilient administrative, legal, and therapeutic channels.",
    suitabilityText: "Solve complex social equations, manage sovereign administrative districts, defend contractual rights, or provide clinical behavioral diagnostics.",
    whyRecommended: "Specially crafted for individuals interested in creative design, policy studies, human behavioral therapies, and high-stakes advocacy.",
    compatibleSubjects: ["Social Civics", "Language Arts", "Human Psycho-diagnostics", "Creative Spatials"],
    subPathways: [
      {
        id: "arts_upsc_serv",
        name: "Civil Servant & Sovereign Geopolitical Diplomat (IAS / IFS)",
        exams: ["UPSC Civil Services Prelims", "UPSC Mains Papers", "IAS Panel Personality Interview"],
        skills: ["General Studies context", "Governance policies drafting", "Disaster mitigation management", "Ethical reasoning"],
        courses: ["BA Honours in Political Science / History / Public Administration"],
        certs: ["Sovereign civil state posting cadre certification"],
        salaries: "Starting: ₹8L - 14L / yr | Senior Peak: Prestigious power + high state housing",
        growth: 91,
        colleges: ["Delhi University (DU)", "JNU New Delhi", "Lady Shri Ram Delhi"],
        nodes: [
          "Graduate 12th arts with deep knowledge of history, geophysics and economy",
          "Complete regular undergraduate bachelor's degree at standard colleges",
          "Dedicate 1 - 2 years of strict newspaper analysis and essay preparation",
          "Successfully clear multi-stage UPSC Preliminary and written Mains examinations",
          "Pass final panel physical assessment and join LBSNAA Training Academy"
        ],
        difficulty: "Advanced"
      },
      {
        id: "arts_law_firm",
        name: "Corporate Litigation Advocate & Legal Counsel",
        exams: ["CLAT LLB Exam", "All India Bar Exam (AIBE)", "LSAT Professional Evaluation"],
        skills: ["Contractual litigation drafting", "Constitutional statutes reading", "Public argumentation logic", "Bargaining"],
        courses: ["Integrated 5-Year BA-LLB Honours Program"],
        certs: ["Bar Council of India licensing seal", "Corporate compliance auditor credential"],
        salaries: "Starting: ₹8L - 20L / yr | Senior Peak: ₹55L+",
        growth: 93,
        colleges: ["National Law School (NLSIU) Bangalore", "NALSAR Hyderabad", "NLU Delhi", "SYM Law Pune"],
        nodes: [
          "Crack CLAT after 12th grade exams with elite national ranks",
          "Enroll in BA-LLB program and participate in prestigious moot-courts",
          "Gain legal internships at leading law cabinets (Shardul Amarchand, AZB Partners)",
          "Pass standard All India Bar Exam (AIBE) immediately post graduation",
          "Assume legal council roles advising giant tech and financial banks"
        ],
        difficulty: "Advanced"
      },
      {
        id: "arts_psych",
        name: "Clinical Psychotherapist & Behavioral Therapist",
        exams: ["CUET PG Clinical Psychology", "RCI licensing audits", "TISS Entrances"],
        skills: ["Cognitive Behavioral Therapy (CBT)", "Active counseling", "Trauma recovery analysis", "Symptomatology grids"],
        courses: ["BA Psychology Honors", "MA Clinical Psychology", "MPhil under RCI clinical boards"],
        certs: ["Rehabilitation Council of India License to Practice", "Certified CBT Advisor"],
        salaries: "Starting: ₹5L - 11L / yr | Senior Peak: ₹28L+",
        growth: 90,
        colleges: ["Tata Institute of Social Sciences (TISS)", "Lady Shri Ram College", "Christ University"],
        nodes: [
          "Complete 12th with psychology fundamentals and score high rank",
          "Graduate with BA or BSc honors in Clinical Psychology",
          "Complete post-graduate clinical studies featuring dedicated medical camps",
          "Secure the mandatory Rehabilitation Council of India licensing credentials",
          "Initiate private therapeutic consultancies or lead tech corporate mental wellness programs"
        ],
        difficulty: "Intermediate"
      }
    ]
  },
  {
    streamId: "diploma",
    title: "⚙️ Diploma & Industrial Automation",
    tagline: "State polytechnic entries, SCADA systems, and LEET lateral academic routes.",
    suitabilityText: "Get trained in real-world automation mechanics, robotic system calibration, and IoT hardware deployment straight after 10th or 12th class.",
    whyRecommended: "Accelerated, job-first engineering and automation pathways for high-density placement.",
    compatibleSubjects: ["Systems Automation", "Coding", "Mathematics", "Aviation Physics"],
    subPathways: [
      {
        id: "dip_automation_robot",
        name: "Industrial Site Automation & Robotic System Inspector",
        exams: ["State Polytechnic Entrance Tests", "Lateral Entry engineering exams (LEET)"],
        skills: ["PLC & SCADA coding", "Electric mesh calibration", "AutoCAD drafting", "Mechanical machinery maintenance"],
        courses: ["Polytechnic Engineering Diploma (Mechanical / Electrical / Electronics)"],
        certs: ["State Power Grid Electrical Supervision Certificate", "Advanced CAD Design Modeler"],
        salaries: "Starting: ₹4L - 9L / yr | Senior Peak: ₹24L+",
        growth: 88,
        colleges: ["Government Polytechnic chapters", "Pusa Polytechnic Institute Delhi", "NPTI"],
        nodes: [
          "Conclude 10th or 12th class and apply for polytechnic college lists",
          "Sustain 3 years of rigorous laboratory lessons inside mechanical machinery cells",
          "Undertake professional field internships at automated production assembly factories",
          "Pass corporate boiler or high-tension electrical supervisory licenses",
          "Acquire lateral BTech engineering admissions via LEET exams to jump straight to third-year level"
        ],
        difficulty: "Intermediate"
      }
    ]
  }
];

export function LandingPage({ setPath, theme }: PageProps) {
  const [stats] = useState([
    { number: "24,000+", label: "Counselor Audits", color: "text-red-500" },
    { number: "99.4%", label: "Course Alignment", color: "text-green-500" },
    { number: "5 Core", label: "Custom Portals", color: "text-orange-500" },
    { number: "Gemini AI", label: "Decision Engine", color: "text-yellow-500" }
  ]);

  // Premium state managers for the "Aptitude Matcher Sandbox Console"
  const [activeStreamTab, setActiveStreamTab] = useState<string>("post10");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [showSandboxResult, setShowSandboxResult] = useState<boolean>(false);

  // Subject matching calculation logic
  const handleToggleSubject = (subject: string) => {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(selectedSubjects.filter(sub => sub !== subject));
    } else {
      setSelectedSubjects([...selectedSubjects, subject]);
    }
    setShowSandboxResult(true);
  };

  const getMatchedStreamResult = () => {
    if (selectedSubjects.length === 0) return "Select subjects below to see real-time stream forecasting!";
    const mathematics = selectedSubjects.includes("Mathematics");
    const coding = selectedSubjects.includes("Coding");
    const biology = selectedSubjects.includes("Biology Sciences") || selectedSubjects.includes("Surgical Hand Practice");
    const trade = selectedSubjects.includes("Commercial Trade") || selectedSubjects.includes("Double-entry Logic") || selectedSubjects.includes("Taxation");
    const politics = selectedSubjects.includes("Social Civics") || selectedSubjects.includes("Language Arts");
    const automation = selectedSubjects.includes("Systems Automation") || selectedSubjects.includes("Aviation Physics");

    if (mathematics && coding) {
      return "🎯 Stream Recommendation: 12th Science (PCM) with Computers. Recommended because of your mathematical alignment. Perfect candidate for Software Engineering, Cybernetics, or Aerospace Systems.";
    }
    if (biology) {
      return "🎯 Stream Recommendation: 12th Science (PCB) with Physical Biology. Recommended due to surgical interest. Perfect for Clinical Medicine, Genetics, or Immunotherapeutic Surgery.";
    }
    if (trade) {
      return "🎯 Stream Recommendation: 12th Commerce with Applied Math. Recommended because of double-entry analytical posture. Perfect for Corporate Mergers, Chartered Accounting, or FinTech Analytics.";
    }
    if (politics) {
      return "🎯 Stream Recommendation: 12th Arts / Humanities with Law. Recommended due to governance/sociology posture. Perfect for Integrated BA-LLB, Civil Services (UPSC), or Psychology fields.";
    }
    if (automation) {
      return "🎯 Stream Recommendation: Polytechnic Automation Diploma. Recommended due to practical systems layout focus. Perfect for Industrial Robotics, IoT Engineering, or Lateral entry (LEET) slots.";
    }
    return "💡 Generalist Alignment: You display comfortable balanced posture. Take our full AI assessment to run clinical cognitive mapping against 150+ career endpoints!";
  };

  const currentlySelectedStreamData = STREAM_GUIDE_DATA.find(s => s.streamId === activeStreamTab) || STREAM_GUIDE_DATA[0];

  return (
    <div className="space-y-24 py-12 overflow-hidden">
      {/* Premium Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10 py-16 relative" id="hero-banner">
        {/* Intricately layered ambient glows matching red, orange, and yellow */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-red-500/5 via-orange-500/5 to-yellow-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-100/90 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl text-[11px] font-extrabold uppercase tracking-widest text-slate-805 dark:text-slate-350 border border-slate-200/50 dark:border-slate-800/50 shadow-sm"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          COUNSELOR-APPROVED BLUEPRINT ENGINE
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-7xl font-black tracking-tight text-black dark:text-white max-w-5xl mx-auto leading-none font-display uppercase"
        >
          Stop guessing. <br />
          Map your future with <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent font-extrabold" style={{ backgroundImage: "linear-gradient(to right, #ef4444, #f97316, #eab308)" }}>precision AI</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-base sm:text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed"
        >
          A completely bespoke, clinical-grade career mapping playground. Specifically engineered separately for students post-10th and 12th class (Science, Commerce, Arts, Diploma) to bypass peer pressure.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto"
        >
          <button
            onClick={() => setPath("assessment")}
            id="hero-cta-assess"
            className="w-full sm:w-auto px-8 py-4 bg-black text-white dark:bg-white dark:text-black hover:opacity-90 rounded-xl font-black text-xs uppercase tracking-wider transition-all hover:shadow-xl hover:shadow-orange-500/10 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            Start Free AI Assessment
            <ArrowRight className="w-4 h-4 text-orange-500" />
          </button>
          <button
            onClick={() => setPath("chat")}
            className="w-full sm:w-auto px-10 py-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900/60 dark:hover:bg-slate-800 text-slate-805 dark:text-slate-200 rounded-xl font-black text-xs uppercase tracking-wider border border-slate-200 dark:border-slate-800 transition-all text-center cursor-pointer"
          >
            Ask Dr. Sarah Bot
          </button>
        </motion.div>

        {/* High-End Bento Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-16 max-w-5xl mx-auto border-t border-slate-200/55 dark:border-slate-900/50"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 bg-white dark:bg-black/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-900 rounded-2xl shadow-sm text-left relative overflow-hidden group hover:border-orange-500/30 transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/5 to-transparent rounded-bl-full pointer-events-none" />
              <p className={`text-2xl sm:text-3.5xl font-extrabold ${stat.color} font-display leading-none`}>{stat.number}</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* CORE LIVE CAREER PORTAL CABINET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="interactive-portal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200/50 dark:border-slate-900">
          <div className="space-y-2">
            <div className="inline-flex gap-1.5 items-center px-3 py-1 bg-red-100/80 dark:bg-red-950/20 text-red-650 dark:text-red-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-red-200/30">
              <Sparkles className="w-3 h-3 text-red-500 animate-pulse" />
              EXPLORE ACTIVE STREAMS WITHOUT NOISE
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-black dark:text-white font-display uppercase leading-none">
              Interactive Career Hub
            </h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-md text-xs sm:text-sm">
            Toggle high school categories or diplomas to dynamically audit certified entrance exam paths, starting salaries, and micro-skills required by industry leads.
          </p>
        </div>

        {/* Beautiful Swiss-Modern Segmented Stream Tabs */}
        <div className="flex flex-wrap gap-2 p-2 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-900 max-w-4xl mx-auto justify-center">
          {STREAM_GUIDE_DATA.map((stream) => (
            <button
              key={stream.streamId}
              onClick={() => {
                setActiveStreamTab(stream.streamId);
              }}
              className={`px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeStreamTab === stream.streamId
                  ? "bg-black text-white dark:bg-white dark:text-black shadow-lg shadow-black/10"
                  : "text-slate-500 hover:text-black dark:hover:text-white"
              }`}
            >
              {stream.streamId === "post10" && <GraduationCap className="w-4 h-4 text-red-500" />}
              {stream.streamId === "science12" && <Cpu className="w-4 h-4 text-green-500" />}
              {stream.streamId === "commerce12" && <TrendingUp className="w-4 h-4 text-orange-500" />}
              {stream.streamId === "arts12" && <Scale className="w-4 h-4 text-yellow-500" />}
              {stream.streamId === "diploma" && <Layers className="w-4 h-4 text-violet-500" />}
              <span>{stream.title.split(" ").slice(1).join(" ")}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Panel with slide-up motion */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeStreamTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-100/50 dark:bg-[#070707] border border-slate-200/50 dark:border-slate-900 p-6 sm:p-10 rounded-3xl relative"
          >
            {/* Left Column Overview */}
            <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div>
                  <span className="text-[9px] bg-red-100 text-red-700 dark:bg-red-950/20 dark:text-red-400 px-2.5 py-1 rounded-lg font-extrabold uppercase tracking-widest border border-red-200/30">
                    CORE STRATEGY
                  </span>
                  <h3 className="text-2xl font-black text-black dark:text-white mt-3 font-display uppercase">{currentlySelectedStreamData.title}</h3>
                  <p className="text-xs text-orange-500 font-extrabold tracking-wider uppercase mt-1 italic">{currentlySelectedStreamData.tagline}</p>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {currentlySelectedStreamData.suitabilityText}
                </p>

                <div className="p-4 bg-white dark:bg-black border border-slate-200/50 dark:border-slate-900 rounded-2xl relative">
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                  <span className="flex items-center gap-1.5 text-[10px] font-black text-yellow-600 dark:text-yellow-400 uppercase tracking-widest leading-none mb-2">
                    <BrainCircuit className="w-4 h-4 text-yellow-500" />
                    Advisor Academic Opinion
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed italic">"{currentlySelectedStreamData.whyRecommended}"</p>
                </div>
              </div>

              {/* Dynamic Sandbox Matcher widget embedded with a designer dark card look */}
              <div className="p-6 bg-black text-white rounded-2xl border border-slate-800 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-orange-400 uppercase tracking-widest font-extrabold">Aptitude Matcher Box</span>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Toggle your natural subjects below to simulate matching paths stream-by-stream:
                </p>
                
                <div className="flex flex-wrap gap-1.5">
                  {["Mathematics", "Science Theory", "Biology Sciences", "Commercial Trade", "Social Civics", "Language Arts", "Surgical Hand Practice", "Systems Automation", "Aviation Physics", "Double-entry Logic", "Coding"].map((sub) => {
                    const isSelected = selectedSubjects.includes(sub);
                    return (
                      <button
                        key={sub}
                        onClick={() => handleToggleSubject(sub)}
                        className={`px-2.5 py-1 rounded-lg text-[9px] font-extrabold transition-all duration-200 uppercase tracking-wider cursor-pointer ${
                          isSelected 
                            ? "bg-gradient-to-r from-red-500 to-orange-500 text-white border border-transparent shadow-md" 
                            : "bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800"
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>

                {showSandboxResult && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] font-semibold text-slate-200 leading-normal"
                  >
                    {getMatchedStreamResult()}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Right Column Pathways Details with clean bento layout */}
            <div className="lg:col-span-8 space-y-8">
              <div className="flex items-center justify-between border-b border-slate-205/50 dark:border-slate-905 pb-3" style={{ borderColor: "rgba(51, 65, 85, 0.2)" }}>
                <span className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-orange-500" />
                  Verified Career Sub-Tracks ({currentlySelectedStreamData.subPathways.length})
                </span>
                <span className="text-[10px] font-mono bg-slate-200 dark:bg-slate-900 text-slate-500 px-2 py-0.5 rounded font-bold">
                  ACTIVE BLUEPRINTS
                </span>
              </div>

              <div className="space-y-6">
                {currentlySelectedStreamData.subPathways.map((pathway, idx) => (
                  <div 
                    key={pathway.id} 
                    className="bg-white dark:bg-[#0c0c0e] border border-slate-200/50 dark:border-[#1e1e24] p-6 sm:p-8 rounded-2xl space-y-6 transition-all hover:border-orange-500/30 group shadow-sm hover:shadow-xl"
                  >
                  {/* Pathway Title Header badge */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-slate-100 dark:border-slate-850">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 flex items-center justify-center bg-indigo-600 text-white font-mono text-[10px] font-extrabold rounded">
                          {idx + 1}
                        </span>
                        <h5 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white capitalize">{pathway.name}</h5>
                      </div>
                      <div className="flex flex-wrap gap-2 text-[9px] uppercase tracking-wider font-extrabold font-mono text-slate-400">
                        <span>Difficulty: <span className="text-indigo-600 dark:text-indigo-400">{pathway.difficulty}</span></span>
                        <span>•</span>
                        <span>Growth Vector: <span className="text-green-500">{pathway.growth}/100</span></span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-[8px] uppercase tracking-widest text-slate-400 block font-bold">Salary Range</span>
                      <span className="text-xs font-mono font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1 rounded">
                        {pathway.salaries}
                      </span>
                    </div>
                  </div>

                  {/* Core layout grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Mandatory Entrance Exams</span>
                        <div className="flex flex-wrap gap-1">
                          {pathway.exams.map(exam => (
                            <span key={exam} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono px-2 py-0.5 rounded text-[10px] font-semibold uppercase">{exam}</span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Required Competencies</span>
                        <div className="flex flex-wrap gap-1">
                          {pathway.skills.map(sk => (
                            <span key={sk} className="bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-mono px-2 py-0.5 rounded text-[10px] font-medium border border-indigo-50">{sk}</span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Key Curriculums & Bachelor Degrees</span>
                        <p className="text-slate-600 dark:text-slate-300 italic font-semibold">{pathway.courses.join(", ")}</p>
                      </div>

                      <div>
                        <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Highly Placed Target Colleges</span>
                        <div className="text-slate-500 italic max-w-sm">{pathway.colleges.join(" • ")}</div>
                      </div>
                    </div>

                    {/* Step-by-Step Chrono Roadmap (Node Timeline) */}
                    <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-100 dark:border-slate-850">
                      <span className="text-[9px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block mb-3 flex items-center gap-1">
                        <Timer className="w-3.5 h-3.5" />
                        Accurate Timeline Roadmap
                      </span>

                      <div className="relative border-l-2 border-indigo-200 dark:border-slate-800 ml-2 space-y-4 pl-4 py-1">
                        {pathway.nodes.map((node, nodeIdx) => (
                          <div key={nodeIdx} className="relative">
                            {/* Neon Indicator Dot */}
                            <span className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-indigo-500 ring-4 ring-white dark:ring-slate-950" />
                            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                              <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 font-mono uppercase mr-1">Steps [{nodeIdx + 1}]</span>
                              {node}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>

      {/* Testimonials */}
      <section className="bg-slate-50 dark:bg-slate-900/40 py-12 border-y border-slate-100 dark:border-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-1">
            <span className="text-[8px] font-bold px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full uppercase tracking-widest">Active Verification logs</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display">Alumni Correlation Cases</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-850">
              <div className="flex text-amber-500 mb-2 gap-0.5"><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /></div>
              <p className="text-xs italic text-slate-500 dark:text-slate-400 leading-relaxed">"I was deeply confused after 10th class on whether to choose Commerce or Science, having interest in math but not core biology. FutureMap suggested Computer Architecture which fits perfectly!"</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-xs font-mono">AY</div>
                <div className="leading-none"><p className="text-xs font-bold text-slate-800 dark:text-slate-200">Anant Yadav</p><p className="text-[9px] text-slate-400 font-medium">CSE Student, BITS</p></div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-850">
              <div className="flex text-amber-500 mb-2 gap-0.5"><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /></div>
              <p className="text-xs italic text-slate-500 dark:text-slate-400 leading-relaxed">"The PDF roadmap report is literally a game changer. I printed and framed my computer analytics progress chart. This acts as my daily blueprint to study TypeScript!"</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs font-mono">RD</div>
                <div className="leading-none"><p className="text-xs font-bold text-slate-800 dark:text-slate-200">Reena Das</p><p className="text-[9px] text-slate-400 font-medium">UI/UX Designer Apprentice</p></div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-850">
              <div className="flex text-amber-500 mb-2 gap-0.5"><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /></div>
              <p className="text-xs italic text-slate-500 dark:text-slate-400 leading-relaxed">"Having a live Gemini counselor chatbot accessible 24/7 answered my specific questions about the difficulty levels of competitive CA examinations and direct ACCA programs."</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-xs font-mono">KP</div>
                <div className="leading-none"><p className="text-xs font-bold text-slate-800 dark:text-slate-200">Karan Patel</p><p className="text-[9px] text-slate-400 font-medium">Financial Analyst, ICAI</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage({ setPath, theme }: PageProps) {
  const ideologies = [
    {
      icon: <BookOpen className="w-6 h-6 text-red-500" />,
      title: "The Career Dilemma",
      desc: "Every year, millions of high schoolers cross key academic junctions (10th/12th grade exams) without adequate counsel. Peer pressure, parental expectations, and confusing advertising lead students into unsuited career packages. We aim to cure this with rigorous rule-based catalogs matched to live artificial intelligence filters.",
      tag: "transparency"
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-orange-500" />,
      title: "How Gemini AI Elevates Guidance",
      desc: "Standard guidance packages rely on outdated tests. Our system queries high-fidelity Google Gemini engines in real-time, matching student marks, favorite subjects, and hobbies against real global jobs directories. We then generate a personalized timeline mapping standard courses from high school straight into senior executive internships.",
      tag: "cognitive math"
    },
    {
      icon: <Award className="w-6 h-6 text-green-500" />,
      title: "Rigorous Swiss-Modern Principles",
      desc: "We operate on continuous transparency, database precision, premium UI, and lightweight code execution. Whether you use our robust rule fallback or our full Gemini assessment pipeline, our systems stay fast, responsive, and 100% focused on student success.",
      tag: "industry ready"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-20 animate-fade-in text-slate-800 dark:text-slate-200">
      <div className="text-center space-y-4">
        <div className="inline-flex gap-1 items-center px-3 py-1 bg-gradient-to-r from-red-500/10 to-orange-500/10 text-orange-600 dark:text-orange-400 rounded-full text-[10px] font-extrabold uppercase tracking-widest border border-orange-500/20">
          PHILOSOPHY
        </div>
        <h1 className="text-3xl sm:text-6xl font-black text-black dark:text-white font-display uppercase tracking-tight leading-none">
          Our Guidance <br />
          <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(to right, #ef4444, #f97316, #eab308)" }}>Ideology</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-xs sm:text-base leading-relaxed">
          Designed by software and education veterans to eliminate academic confusion and streamline modern, high-percentile professional roadmap planning for students globally.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ideologies.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="p-8 bg-white dark:bg-black/30 border border-slate-200/50 dark:border-slate-900 rounded-3xl relative overflow-hidden flex flex-col justify-between group hover:border-orange-500/30 transition-all duration-300 shadow-sm"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-orange-500/5 to-transparent rounded-bl-3xl pointer-events-none" />
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 inline-block rounded-2xl border border-slate-200 dark:border-slate-900">
                {item.icon}
              </div>
              <h3 className="text-lg font-extrabold text-black dark:text-white uppercase font-display leading-tight">{item.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                {item.desc}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-900 flex justify-between items-center">
              <span className="text-[10px] font-mono text-slate-400 font-extrabold uppercase tracking-widest">POSTURE {idx + 1}</span>
              <span className="text-[9px] font-mono text-orange-500 bg-orange-50 dark:bg-orange-950/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">{item.tag}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ContactPage({ theme }: { theme: 'light' | 'dark' }) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Submission failed");

      setSuccessMsg(data.message);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (e: any) {
      setErrorMsg(e.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16 space-y-12 animate-fade-in text-slate-850 dark:text-slate-200">
      <div className="text-center space-y-3">
        <div className="inline-flex gap-1 items-center px-3 py-1 bg-red-100/80 dark:bg-red-950/20 text-red-650 dark:text-red-400 rounded-full text-[10px] font-extrabold uppercase tracking-widest border border-red-200/20">
          SECURE COMMUNICATIONS
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-black dark:text-white font-display uppercase tracking-tight leading-none">Connect with Counselors</h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Submit your queries directly to our board-certified academic auditors or seek human advisor consultations.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <form onSubmit={handleSubmit} className="bg-white dark:bg-black/40 border border-slate-200/50 dark:border-slate-900 p-8 shadow-2xl rounded-3xl space-y-6">
          
          {successMsg && (
            <div className="p-4 rounded-2xl text-center text-xs font-black bg-green-500/10 text-green-500 border border-green-500/20 animate-pulse">
              {successMsg}
            </div>
          )}

          {errorMsg && (
            <div className="p-4 rounded-2xl text-center text-xs font-black bg-red-500/10 text-red-500 border border-red-500/20">
              {errorMsg}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-50 dark:bg-[#070707] border border-slate-200 dark:border-slate-900 rounded-2xl p-4 text-xs font-bold focus:border-orange-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="John Doe"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">Email Coordinates *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-slate-50 dark:bg-[#070707] border border-slate-200 dark:border-slate-900 rounded-2xl p-4 text-xs font-bold focus:border-orange-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="john@example.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">Subject Topic</label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full bg-slate-50 dark:bg-[#070707] border border-slate-200 dark:border-slate-900 rounded-2xl p-4 text-xs font-bold focus:border-orange-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="Career mapping inquiry, scholarship exam..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">Message Details *</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-slate-50 dark:bg-[#070707] border border-slate-200 dark:border-slate-900 rounded-2xl p-4 text-xs font-bold focus:border-orange-500 outline-none transition-all placeholder:text-slate-400 leading-relaxed"
              placeholder="My child is in 10th and gets anxious with biochemistry..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-black text-white dark:bg-white dark:text-black hover:opacity-90 font-black tracking-wider uppercase text-[10px] rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 rounded-full border-2 border-slate-300 border-t-black dark:border-t-white animate-spin" />
            ) : (
              <>
                Send Secure Coordinates <Send className="w-4 h-4 text-orange-500" />
              </>
            )}
          </button>

        </form>
      </motion.div>
    </div>
  );
}
