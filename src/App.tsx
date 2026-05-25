import React, { useState, useEffect, useRef } from "react";
import Markdown from "react-markdown";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ReportTemplate from "./components/ReportTemplate";
import { DonutChart, BarChart, MatchCircle } from "./components/Charts";
import { LandingPage, AboutPage, ContactPage } from "./components/Pages";
import { User, Career, AssessmentFormInput, AssessmentResult, ChatMessage, ContactMessage } from "./types";
import { 
  Compass, 
  HelpCircle, 
  User as UserIcon, 
  Settings, 
  Heart, 
  TrendingUp, 
  Plus, 
  Trash2, 
  ArrowRight, 
  Sparkles,
  ClipboardList,
  GraduationCap,
  Download,
  Mail,
  Users,
  Award,
  BookOpen,
  MessageSquare,
  Search,
  SlidersHorizontal,
  FolderOpen,
  Check,
  ChevronRight,
  RefreshCw,
  ExternalLink,
  Brain,
  Layers
} from "lucide-react";

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const cached = localStorage.getItem("theme");
    return (cached === "dark" || cached === "light") ? cached : "light";
  });

  const [path, setPath] = useState<string>("home");
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [user, setUser] = useState<User | null>(null);
  const [careers, setCareers] = useState<Career[]>([]);

  // Assessment flow states
  const [assessmentStep, setAssessmentStep] = useState<number>(1);
  const [assessmentForm, setAssessmentForm] = useState<AssessmentFormInput>({
    education: "10th",
    stream: "Science",
    marks: "80",
    favoriteSubjects: ["Mathematics", "Physics"],
    interests: ["Coding", "Graphic Layouts"],
    skills: ["Python", "Analytical Reasoning"],
    hobbies: ["Cyber Forums", "Video Design"],
    careerGoals: ["Graduate under modern computer specialization"],
    workStyle: "Remote",
    jobPreference: "Private",
    salaryExpectation: "High"
  });
  const [isAssessing, setIsAssessing] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);

  // Active user dashboard statistics
  const [dashboardData, setDashboardData] = useState<{
    assessments: AssessmentResult[];
    savedIds: string[];
    stats?: {
      userCount: number;
      recommendationCount: number;
      careerCount: number;
      popularCategories: { name: string; value: number }[];
      salaryDistribution: { range: string; count: number }[];
    }
  }>({ assessments: [], savedIds: [] });

  // Counselor chatbot states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: "wel", sender: "assistant", text: "Hello! I am Dr. Sarah, your AI Counsel Lead. Whether you are in 10th or 12th class, I can answer your queries about high school streams, salary indexes, college plans, and custom learning templates. Feel free to type anything or choose a suggestion context below!", timestamp: new Date().toISOString() }
  ]);
  const [userMessage, setUserMessage] = useState("");
  const [isChatting, setIsChatting] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Comparison feature
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showComparisonSheet, setShowComparisonSheet] = useState(false);

  // Filter and search catalog
  const [careerSearch, setCareerSearch] = useState("");
  const [careerStreamFilter, setCareerStreamFilter] = useState("All");
  const [careerCategoryFilter, setCareerCategoryFilter] = useState("All");

  // Admin section catalog management forms
  const [adminContacts, setAdminContacts] = useState<ContactMessage[]>([]);
  const [isAddingCareer, setIsAddingCareer] = useState(false);
  const [adminForm, setAdminForm] = useState<Partial<Career>>({
    title: "",
    stream: "Any",
    category: "Modern Tech",
    description: "",
    requiredSkills: [],
    averageSalary: "$85,000",
    futureDemand: "Medium",
    requiredEducation: "Undergraduate Degree",
    difficulty: "Intermediate",
    growthIndex: 80,
    roadmapSteps: [],
    jobOpportunities: [],
    certifications: [],
    colleges: []
  });
  const [editingCareerId, setEditingCareerId] = useState<string | null>(null);

  // Authenticators form state
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Active certification PDF report modal state
  const [selectedReportResult, setSelectedReportResult] = useState<AssessmentResult | null>(null);

  // Theme Sync effect
  useEffect(() => {
    localStorage.setItem("theme", theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Initial catalog load
  useEffect(() => {
    fetchCareers();
  }, []);

  // Sync authentication context on boot
  useEffect(() => {
    if (token) {
      fetchCurrentUser();
    } else {
      setUser(null);
    }
  }, [token]);

  // Fetch Dashboard details when student profile is logged in
  useEffect(() => {
    if (user) {
      fetchDashboard();
      if (user.role === "admin") {
        fetchAdminContacts();
      }
    }
  }, [user]);

  // Handle chatbot automatic scrolling to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  const fetchCareers = async () => {
    try {
      const res = await fetch("/api/careers");
      if (res.ok) {
        const data = await res.json();
        setCareers(data);
      }
    } catch (e) {
      console.error("Failed to load catalog data", e);
    }
  };

  const fetchCurrentUser = async () => {
    try {
      const res = await fetch("/api/auth/me", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      } else {
        localStorage.removeItem("token");
        setToken(null);
      }
    } catch (e) {
      console.error("Auth me check failed", e);
    }
  };

  const fetchDashboard = async () => {
    try {
      const res = await fetch("/api/dashboard", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setDashboardData({
          assessments: data.assessments || [],
          savedIds: data.savedCareerIds || [],
          stats: data.stats
        });
      }
    } catch (e) {
      console.error("Dashboard retrieval failed", e);
    }
  };

  const fetchAdminContacts = async () => {
    try {
      const res = await fetch("/api/admin/contacts", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAdminContacts(data);
      }
    } catch (e) {
      console.error("Contacts retrieval failed", e);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: authEmail, password: authPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login credentials failed");

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      setPath("dashboard");
      setAuthPassword("");
    } catch (err: any) {
      setAuthError(err.message || "An unexpected error occurred.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: authName, email: authEmail, password: authPassword, role: "student" })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration details rejected");

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      setPath("dashboard");
      setAuthPassword("");
      setAuthName("");
    } catch (err: any) {
      setAuthError(err.message || "An unexpected error occurred.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setDashboardData({ assessments: [], savedIds: [] });
    setPath("home");
  };

  // assessment triggers
  const executeAssessment = async () => {
    if (!user) {
      setPath("login");
      return;
    }
    setIsAssessing(true);
    try {
      const res = await fetch("/api/assess", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(assessmentForm)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Evaluation failed.");

      setAssessmentResult(data);
      setPath("assessment-results");
      fetchDashboard(); // Refresh statistics dynamically
    } catch (e) {
      console.error("Core assessment scanner error", e);
    } finally {
      setIsAssessing(false);
    }
  };

  // chatbot chat submits
  const postChatMessage = async (txt?: string) => {
    const messageToSend = txt || userMessage;
    if (!messageToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: "u_" + Date.now(),
      sender: "user",
      text: messageToSend,
      timestamp: new Date().toISOString()
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setRawUserMsg("");
    setIsChatting(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...chatMessages, userMsg] })
      });
      const data = await res.json();
      if (res.ok) {
        setChatMessages((prev) => [...prev, data]);
      }
    } catch (e) {
      console.error("Counselor bot transaction collapsed", e);
    } finally {
      setIsChatting(false);
    }
  };

  const [rawUserMsg, setRawUserMsg] = useState("");

  const handleSelectPrebuiltChat = (prompt: string) => {
    postChatMessage(prompt);
  };

  const handleToggleSaveCareer = async (careerId: string) => {
    if (!user) {
      setPath("login");
      return;
    }
    try {
      const res = await fetch("/api/save-career", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ careerId })
      });
      const data = await res.json();
      if (res.ok) {
        setDashboardData((prev) => ({
          ...prev,
          savedIds: data.savedCareers || []
        }));
      }
    } catch (e) {
      console.log(e);
    }
  };

  // Administrative catalog management
  const handleAddCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingCareerId ? "PUT" : "POST";
      const url = editingCareerId ? `/api/careers/${editingCareerId}` : "/api/careers";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(adminForm)
      });

      if (res.ok) {
        fetchCareers();
        setIsAddingCareer(false);
        setEditingCareerId(null);
        setAdminForm({
          title: "",
          stream: "Any",
          category: "Modern Tech",
          description: "",
          requiredSkills: [],
          averageSalary: "$85,000",
          futureDemand: "Medium",
          requiredEducation: "Undergraduate Degree",
          difficulty: "Intermediate",
          growthIndex: 80,
          roadmapSteps: [],
          jobOpportunities: [],
          certifications: [],
          colleges: []
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteCareer = async (id: string) => {
    if (!confirm("Confirm deleting this career catalog item permanently?")) return;
    try {
      const res = await fetch(`/api/careers/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (res.ok) {
        fetchCareers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditCareerClick = (career: Career) => {
    setEditingCareerId(career.id);
    setAdminForm({ ...career });
    setIsAddingCareer(true);
  };

  const handleMarkContactRead = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: "Resolved" })
      });
      if (res.ok) {
        fetchAdminContacts();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Compare toggling handler
  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      const idx = prev.indexOf(id);
      if (idx > -1) {
        return prev.filter(cId => cId !== id);
      }
      if (prev.length >= 2) {
        alert("You can select up to 2 careers to perform an advanced side-by-side comparison matrix!");
        return prev;
      }
      return [...prev, id];
    });
  };

  // Form selections templates
  const subjectOptions = ["Mathematics", "Physics", "Chemistry", "Biology", "Accountancy", "Economics", "History", "Political Science", "Social Science", "Digital Arts", "General English"];
  const skillTagsOptions = ["Python", "Analytical Reasoning", "Excel Accounting", "Taxation Principles", "Clinical Anatomy", "User Research Layouts", "Public Policy Analysis", "Logic Solvers", "Negotiation", "Figma", "Creative Writing"];
  const hobbiesTagsOptions = ["Gaming", "Writing Essays", "Tech Forums", "Investing", "Volunteer Services", "Academic Journals", "Visual Photography", "Robotic Tinkering"];

  const toggleFormArray = (field: "favoriteSubjects" | "skills" | "interests" | "hobbies", item: string) => {
    setAssessmentForm((prev) => {
      const targetArr = prev[field] || [];
      const updated = targetArr.includes(item)
        ? targetArr.filter(i => i !== item)
        : [...targetArr, item];
      return {
        ...prev,
        [field]: updated
      };
    });
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"
    }`}>
      
      {/* Dynamic Report overlay */}
      {selectedReportResult && (
        <ReportTemplate
          user={user || { id: "anon", name: "Guest Student", email: "guest@edu.org", role: "student" }}
          assessment={selectedReportResult}
          careers={careers}
          onClose={() => setSelectedReportResult(null)}
        />
      )}

      {/* Primary Startup Navbar */}
      <Header
        currentPath={path}
        setPath={setPath}
        user={user}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Secondary comparison drawer - Visible on screen bottom if items selected */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 right-4 z-40 max-w-sm w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-xl space-y-3 no-print">
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Comparison Deck ({compareIds.length}/2)</span>
            <button
              onClick={() => { setCompareIds([]); setShowComparisonSheet(false); }}
              className="text-[10px] text-slate-400 hover:text-slate-600 font-bold"
            >
              Clear
            </button>
          </div>
          <div className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
            {compareIds.map((id) => {
              const car = careers.find(c => c.id === id);
              return <p key={id} className="truncate font-semibold flex items-center gap-1">📍 {car?.title}</p>;
            })}
          </div>
          <button
            onClick={() => setShowComparisonSheet(true)}
            className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
            disabled={compareIds.length < 2}
          >
            {compareIds.length < 2 ? "Select one more career" : "Compare Side-by-Side"}
          </button>
        </div>
      )}

      {/* Comparison Overlay Sheet Modals */}
      {showComparisonSheet && compareIds.length === 2 && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto no-print">
          <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl p-6 sm:p-8 relative space-y-6">
            <button
              onClick={() => setShowComparisonSheet(false)}
              className="absolute top-4 right-4 p-1.5 border hover:bg-slate-100 rounded-lg dark:text-white"
            >
              Close
            </button>
            <div className="text-center space-y-1 text-slate-800 dark:text-slate-200">
              <span className="text-[10px] bg-indigo-50 text-indigo-600 px-3 py-1 font-bold rounded-full uppercase">Advanced Comparison Sheet</span>
              <h2 className="text-xl sm:text-2xl font-black">Career Analytics Contrast Model</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t pt-4">
              {compareIds.map((id, idx) => {
                const car = careers.find(c => c.id === id);
                if (!car) return null;
                return (
                  <div key={id} className={`p-4 rounded-2xl space-y-4 border ${idx === 0 ? "border-violet-200 bg-violet-50/10" : "border-indigo-200 bg-indigo-50/10"}`}>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs bg-indigo-600 text-white w-5 h-5 flex items-center justify-center rounded-full font-bold">{idx + 1}</span>
                      <h3 className="font-bold text-slate-900 dark:text-white truncate" title={car.title}>{car.title}</h3>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">{car.description}</p>
                    <div className="space-y-2 text-xs font-mono">
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase">Est. Base Salary</span>
                        <span className="text-slate-800 dark:text-slate-100 font-bold">{car.averageSalary}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase">Growth Vector index</span>
                        <span className="text-slate-800 dark:text-slate-100 font-bold">{car.growthIndex}/100</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase">Pre-requisite academic</span>
                        <span className="text-slate-800 dark:text-slate-100 font-bold truncate block">{car.requiredEducation}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase">Difficulty Tier</span>
                        <span className="text-slate-800 dark:text-slate-100 font-bold">{car.difficulty}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase">Future Demand index</span>
                        <span className="text-slate-800 dark:text-slate-100 font-bold">{car.futureDemand}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Primary Layout Router Container */}
      <main className="flex-grow">
        
        {/* Route Index: HOME */}
        {path === "home" && <LandingPage setPath={setPath} theme={theme} />}

        {/* Route Index: ABOUT */}
        {path === "about" && <AboutPage setPath={setPath} theme={theme} />}

        {/* Route Index: CONTACT */}
        {path === "contact" && <ContactPage theme={theme} />}

        {/* Route Index: LOGIN */}
        {path === "login" && (
          <div className="max-w-md mx-auto px-4 py-16 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-6 rounded-xl shadow-md space-y-4">
              <div className="text-center space-y-1">
                <Compass className="w-8 h-8 text-indigo-600 mx-auto" />
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">Sign In coordinates</h1>
                <p className="text-xs text-slate-400">Unlock custom Gemini assessments, progress metrics, and PDF credential files.</p>
              </div>

              {authError && <div className="p-3.5 rounded-xl text-xs font-semibold bg-red-50 text-red-600 dark:bg-red-950/20 text-center">{authError}</div>}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Email Coordinates *</label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="student@guidance.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Password Credentials *</label>
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  {authSubmitting ? "Processing..." : "Decrypt Credentials"}
                </button>
              </form>

              <div className="pt-2 text-center text-xs space-y-2 border-t text-slate-400">
                <p>Don't have a profile yet? <span onClick={() => setPath("signup")} className="text-indigo-600 font-bold hover:underline cursor-pointer">Register Free Coordinates</span></p>
                <div className="text-[11px] bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border space-y-1 mt-2 text-left">
                  <p className="font-bold text-slate-500">Fast Demo accounts:</p>
                  <p>🔑 Student profile: <strong className="text-indigo-600">student@guidance.com</strong> / student123</p>
                  <p>🔑 Administrator: <strong className="text-rose-600">admin@guidance.com</strong> / admin123</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Route Index: SIGNUP */}
        {path === "signup" && (
          <div className="max-w-md mx-auto px-4 py-16 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 sm:p-6 rounded-xl shadow-md space-y-4">
              <div className="text-center space-y-1">
                <Compass className="w-8 h-8 text-indigo-600 mx-auto animate-spin" />
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">Register Free Profile</h1>
                <p className="text-xs text-slate-400">Establish standard student credentials and link with customized catalogs.</p>
              </div>

              {authError && <div className="p-3.5 rounded-xl text-xs font-semibold bg-red-50 text-red-600 dark:bg-red-950/20 text-center">{authError}</div>}

              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="John Student"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Email Coordinates *</label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="student@example.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-400 block mb-1">Set Password Criteria *</label>
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  {authSubmitting ? "Registering..." : "Provision New Profile"}
                </button>
              </form>

              <div className="pt-2 text-center text-xs border-t text-slate-400">
                <p>Already registered? <span onClick={() => setPath("login")} className="text-indigo-600 font-bold hover:underline cursor-pointer">Sign In here</span></p>
              </div>
            </div>
          </div>
        )}

        {/* Route Index: CAREERS DIRECTORY */}
        {path === "careers" && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white">Professional Career Catalogue</h1>
              <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base">Filter salaries, academic prerequisite degrees, difficulty metrics, and growth indices side-by-side.</p>
            </div>

            {/* Filter controls */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3.5 rounded-xl flex flex-col md:flex-row items-center gap-3.5 text-xs font-bold uppercase tracking-wider">
              <div className="flex-1 w-full relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Query titles, required skills, or categories..."
                  value={careerSearch}
                  onChange={(e) => setCareerSearch(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400 uppercase text-xs tracking-wider"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <select
                  value={careerStreamFilter}
                  onChange={(e) => setCareerStreamFilter(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-950 border p-2.5 rounded-xl uppercase tracking-wider outline-none text-slate-500"
                >
                  <option value="All">All Streams</option>
                  <option value="Science">Science</option>
                  <option value="Commerce">Commerce</option>
                  <option value="Arts">Arts</option>
                  <option value="Any">Any stream</option>
                </select>

                <select
                  value={careerCategoryFilter}
                  onChange={(e) => setCareerCategoryFilter(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-950 border p-2.5 rounded-xl uppercase tracking-wider outline-none text-slate-500"
                >
                  <option value="All">All Categories</option>
                  <option value="Modern Tech">Modern Tech</option>
                  <option value="Finance">Finance</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Creative Arts">Creative Arts</option>
                  <option value="Public Service">Public Service</option>
                </select>
              </div>
            </div>

            {/* Catalog Grid list */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careers
                .filter(car => {
                  const mSearch = !careerSearch || car.title.toLowerCase().includes(careerSearch.toLowerCase()) || car.requiredSkills.some(s => s.toLowerCase().includes(careerSearch.toLowerCase()));
                  const mStream = careerStreamFilter === "All" || car.stream === "Any" || car.stream === careerStreamFilter;
                  const mCat = careerCategoryFilter === "All" || car.category === careerCategoryFilter;
                  return mSearch && mStream && mCat;
                })
                .map((car) => {
                  const isSaved = dashboardData.savedIds.includes(car.id);
                  const isCompared = compareIds.includes(car.id);
                  return (
                    <div key={car.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-xl space-y-3.5 hover:border-indigo-100 dark:hover:border-indigo-900 transition-all relative flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start gap-2">
                          <span className="px-2.5 py-1 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider rounded-lg">
                            {car.category}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">Stream: {car.stream}</span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white capitalize">{car.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">{car.description}</p>
                        
                        <div className="flex flex-wrap gap-1">
                          {car.requiredSkills.map((sk) => (
                            <span key={sk} className="text-[9px] font-bold font-mono bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500">
                              {sk}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-1 pt-2 border-t text-[10px] uppercase font-bold tracking-wider text-slate-400">
                          <div>
                            <span className="block text-[8px] text-slate-400 uppercase">Avg Salary</span>
                            <span className="text-slate-900 dark:text-white font-mono">{car.averageSalary}</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-400 uppercase">Demand</span>
                            <span className="text-slate-900 dark:text-white font-mono">{car.futureDemand}</span>
                          </div>
                          <div>
                            <span className="block text-[8px] text-slate-400 uppercase">Growth vector</span>
                            <span className="text-indigo-600 dark:text-indigo-400 font-black">{car.growthIndex}/100</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-4 border-t no-print">
                        <button
                          onClick={() => handleToggleSaveCareer(car.id)}
                          className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-xl border transition-all ${
                            isSaved 
                              ? "bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/20" 
                              : "border-slate-200 hover:bg-slate-100 text-slate-500"
                          }`}
                        >
                          {isSaved ? "Saved" : "Save Path"}
                        </button>

                        <button
                          onClick={() => handleToggleCompare(car.id)}
                          className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-xl border transition-all ${
                            isCompared 
                              ? "bg-indigo-600 border-indigo-600 text-white" 
                              : "border-slate-200 hover:bg-slate-100 text-slate-500"
                          }`}
                        >
                          {isCompared ? "Remove Comp" : "Compare"}
                        </button>

                        <button
                          onClick={() => {
                            setAssessmentForm(prev => ({
                              ...prev,
                              careerGoals: [car.title]
                            }));
                            setPath("assessment");
                          }}
                          className="py-2 text-[10px] font-black uppercase tracking-wider rounded-xl bg-slate-900 hover:bg-indigo-600 text-white dark:bg-slate-250 dark:text-slate-950 text-center transition-all"
                        >
                          Assess For
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Route Index: CAREER ASSESSMENT PROCESSOR FORM */}
        {path === "assessment" && (
          <div className="max-w-xl mx-auto px-4 py-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-[10px] px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full uppercase tracking-wider font-extrabold">Active Assessment Board</span>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white">Gemini Interactive Counseling Form</h1>
              <p className="text-sm text-slate-500">Provide education statistics and personal values to generate your standard PDF course roadmap report.</p>
            </div>

            {/* Steps indicator */}
            <div className="flex justify-between items-center text-xs font-mono mb-4 text-slate-400">
              <span className={assessmentStep === 1 ? "text-indigo-600 font-bold" : ""}>1. Academic Baseline</span>
              <span className="w-12 h-px bg-slate-200" />
              <span className={assessmentStep === 2 ? "text-indigo-600 font-bold" : ""}>2. Profile Attributes</span>
              <span className="w-12 h-px bg-slate-200" />
              <span className={assessmentStep === 3 ? "text-indigo-600 font-bold" : ""}>3. Future Expectations</span>
            </div>

            <div className="bg-white dark:bg-slate-900 border p-6 rounded-3xl space-y-6 shadow-sm">
              
              {/* Step 1: Baseline */}
              {assessmentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b">Step 1: High School Milestones</h3>
                  
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Current Academic Class *</label>
                    <select
                      value={assessmentForm.education}
                      onChange={(e) => setAssessmentForm({ ...assessmentForm, education: e.target.value as any })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border p-3 rounded-xl text-sm"
                    >
                      <option value="10th">10th Class</option>
                      <option value="12th">12th Class</option>
                      <option value="Undergraduate">Undergraduate Study</option>
                      <option value="Diploma">Diploma Program</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Active Study stream (if 12th/UG/Dip) *</label>
                    <select
                      value={assessmentForm.stream}
                      onChange={(e) => setAssessmentForm({ ...assessmentForm, stream: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border p-3 rounded-xl text-sm"
                    >
                      <option value="Science">Science (General)</option>
                      <option value="Science Non-Medical">Science (PCM Math)</option>
                      <option value="Science Medical">Science (PCB Bio)</option>
                      <option value="Commerce">Commerce Core</option>
                      <option value="Arts">Humanities / Arts</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Estimated Marks Percentage (%) *</label>
                    <input
                      type="number"
                      min="35"
                      max="100"
                      value={assessmentForm.marks}
                      onChange={(e) => setAssessmentForm({ ...assessmentForm, marks: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border p-3 rounded-xl text-sm font-mono"
                      placeholder="e.g. 85"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Favorite High School Subjects (Multi-select)</label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {subjectOptions.map((sub) => {
                        const isSelected = assessmentForm.favoriteSubjects.includes(sub);
                        return (
                          <button
                            key={sub}
                            onClick={() => toggleFormArray("favoriteSubjects", sub)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                              isSelected 
                                ? "bg-indigo-600 border-indigo-600 text-white" 
                                : "bg-slate-50 border-slate-200 text-slate-500"
                            }`}
                          >
                            {sub}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Attributes */}
              {assessmentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b">Step 2: Interactive Attributes</h3>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Practical Strengths / Skills</label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {skillTagsOptions.map((sk) => {
                        const isSel = assessmentForm.skills.includes(sk);
                        return (
                          <button
                            key={sk}
                            onClick={() => toggleFormArray("skills", sk)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                              isSel ? "bg-indigo-600 border-indigo-600 text-white" : "bg-slate-50 border-slate-200 text-slate-500"
                            }`}
                          >
                            {sk}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Personal Interests & Hobbies</label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {hobbiesTagsOptions.map((hb) => {
                        const isSel = assessmentForm.hobbies.includes(hb);
                        return (
                          <button
                            key={hb}
                            onClick={() => toggleFormArray("hobbies", hb)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                              isSel ? "bg-indigo-600 border-indigo-600 text-white" : "bg-slate-50 border-slate-200 text-slate-500"
                            }`}
                          >
                            {hb}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Target Career Goal coordinates</label>
                    <input
                      type="text"
                      value={assessmentForm.careerGoals[0] || ""}
                      onChange={(e) => setAssessmentForm({ ...assessmentForm, careerGoals: [e.target.value] })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border p-3 rounded-xl text-sm"
                      placeholder="e.g. Become a cybersecurity officer, design mobile applications..."
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Expectations */}
              {assessmentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b">Step 3: Industry Coordinates</h3>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Preferred Style of Working</label>
                    <select
                      value={assessmentForm.workStyle}
                      onChange={(e) => setAssessmentForm({ ...assessmentForm, workStyle: e.target.value as any })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border p-3 rounded-xl text-sm"
                    >
                      <option value="Remote">100% Remote Canvas</option>
                      <option value="Hybrid">Hybrid Office / Remote</option>
                      <option value="Office">Physical Capital Office</option>
                      <option value="Field Work">Active Field Research</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Preferred Work Sector</label>
                    <select
                      value={assessmentForm.jobPreference}
                      onChange={(e) => setAssessmentForm({ ...assessmentForm, jobPreference: e.target.value as any })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border p-3 rounded-xl text-sm"
                    >
                      <option value="Private">High Demand SaaS Private Sector</option>
                      <option value="Government">Sovereign / Public Official Roles</option>
                      <option value="Entrepreneurship">Independent Venture / Startup Build</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">Starting Salary Horizon expectations</label>
                    <select
                      value={assessmentForm.salaryExpectation}
                      onChange={(e) => setAssessmentForm({ ...assessmentForm, salaryExpectation: e.target.value as any })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border p-3 rounded-xl text-sm"
                    >
                      <option value="Moderate">Moderate Security Package</option>
                      <option value="High">High-Percentile Income</option>
                      <option value="Very High">Top-Tier Elite Compensations</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Navigation CTA controls */}
              <div className="flex justify-between items-center pt-4 border-t">
                {assessmentStep > 1 ? (
                  <button
                    onClick={() => setAssessmentStep(prev => prev - 1)}
                    className="px-4 py-2.5 outline-none hover:bg-slate-100 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500"
                  >
                    Previous Step
                  </button>
                ) : (
                  <div />
                )}

                {assessmentStep < 3 ? (
                  <button
                    onClick={() => setAssessmentStep(prev => prev + 1)}
                    className="px-6 py-2.5 bg-slate-900 border text-white dark:bg-slate-100 dark:text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={executeAssessment}
                    id="btn-assess-submit"
                    disabled={isAssessing}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-slate-950 hover:text-white dark:hover:bg-slate-100 text-white dark:hover:text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow"
                  >
                    {isAssessing ? (
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 border-t-indigo-600 animate-spin" />
                    ) : (
                      <>
                        Simulate AI Counsel <Sparkles className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Route Index: ASSESSMENT EVALUATION RESULTS */}
        {path === "assessment-results" && assessmentResult && (
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-fade-in text-slate-800 dark:text-slate-200">
            <div className="text-center space-y-2">
              <span className="text-[9px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">Assessment Diagnostic Active</span>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white capitalize">Personalized Pathway Architecture</h1>
              <p className="text-sm text-slate-500">Based on standard academic inputs and rule-based heuristics enriched via Google Gemini AI models.</p>
            </div>

            {/* Custom AI Counselor Header box */}
            <div className="bg-gradient-to-tr from-violet-600/5 to-indigo-600/5 border border-indigo-100 dark:border-indigo-950 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-600 text-white rounded-2xl">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 dark:text-white">AI Counselor Academic Critique</h3>
                  <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Direct feed via Dr. Sarah</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 italic">
                "{assessmentResult.aiCounselorComment}"
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setSelectedReportResult(assessmentResult)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/10 uppercase tracking-wide"
                >
                  <Download className="w-4 h-4" />
                  Generate Printable PDF Report
                </button>
              </div>
            </div>

            {/* Match Cards */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Match Rank allocations</h3>

              {assessmentResult.recommendedCareers.map((rec, idx) => {
                const careerDetail = careers.find(c => c.id === rec.careerId);
                return (
                  <div key={rec.careerId} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between transform transition-all hover:scale-101 shadow-sm">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 flex items-center justify-center bg-indigo-900 text-white rounded-full text-xs font-black">{idx + 1}</span>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">{careerDetail?.title || "Recommended Stream"}</h4>
                        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded text-slate-500 uppercase font-bold tracking-wider">{careerDetail?.category}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{careerDetail?.description}</p>
                      
                      <div className="text-xs p-3 bg-slate-50 dark:bg-slate-950/50 rounded-xl space-y-1">
                        <p className="font-bold text-slate-600">Guidance Explanation:</p>
                        <p className="text-slate-500 italic mt-0.5">"{rec.reason}"</p>
                      </div>

                      {/* Colleges and Scholarships extra items */}
                      {careerDetail?.colleges && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                          <div>
                            <span className="text-slate-400 font-bold block text-[9px] uppercase tracking-wider">Top Global Universities:</span>
                            <span className="text-slate-700 dark:text-slate-300 italic">{careerDetail.colleges.slice(0, 3).join(", ")}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block text-[9px] uppercase tracking-wider">Certificates of note:</span>
                            <span className="text-slate-700 dark:text-slate-300 italic">{careerDetail.certifications.slice(0, 2).join(", ") || "Standard Licensures"}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center gap-4 border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100 w-full sm:w-auto">
                      <MatchCircle percentage={rec.matchPercentage} size={90} />
                      <button
                        onClick={() => {
                          setCompareIds([rec.careerId]);
                          setPath("careers");
                        }}
                        className="py-1.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[10px] w-full text-center transition-all font-bold uppercase tracking-widest block"
                      >
                        Explore details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center pt-4">
              <button
                onClick={() => setPath("assessment")}
                className="flex items-center gap-1.5 px-4 py-2 border hover:bg-slate-100 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Re-Run Assessment Metrics <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Route Index: COUNSELOR AI CHATBOT ASSISTANT */}
        {path === "chat" && (
          <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 flex flex-col h-[78vh] justify-between">
            <div className="text-center space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-1">Counselor chatbot Sarah</h1>
              </div>
              <p className="text-xs text-slate-400">Live counseling, scholarship directories, stream selections instantly grounded via search.</p>
            </div>

            {/* Chat Messages flow box */}
            <div className="flex-1 overflow-y-auto border p-4 rounded-3xl bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-850 space-y-4 shadow-inner min-h-[300px]">
              {chatMessages.map((msg) => {
                const isAssistant = msg.sender === "assistant";
                return (
                  <div key={msg.id} className={`flex ${isAssistant ? "justify-start" : "justify-end"} animate-fade-in`}>
                    <div className={`p-4 rounded-2xl max-w-[80%] space-y-1.5 ${
                      isAssistant 
                        ? "bg-slate-50 dark:bg-slate-800 border-l-4 border-indigo-600 text-slate-800 dark:text-slate-100 shadow-sm" 
                        : "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                    }`}>
                      {isAssistant ? (
                        <div className="markdown-body">
                          <Markdown>{msg.text}</Markdown>
                        </div>
                      ) : (
                        <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      )}
                      <span className={`text-[9px] block text-right font-mono mt-1 ${isAssistant ? "text-slate-400" : "text-indigo-200"}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isChatting && (
                <div className="flex justify-start">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Suggestion tags chips */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mr-1">Suggested advice:</span>
              <button
                onClick={() => handleSelectPrebuiltChat("What option should I choose after 10th science vs commerce?")}
                className="text-[10px] bg-slate-50 hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-slate-750 p-2 border border-slate-200 dark:border-slate-700 rounded-xl font-bold font-mono text-slate-500"
              >
                10th Science vs Commerce
              </button>
              <button
                onClick={() => handleSelectPrebuiltChat("What is the average syllabus scope for CA?")}
                className="text-[10px] bg-slate-50 hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-slate-750 p-2 border border-slate-200 dark:border-slate-700 rounded-xl font-bold font-mono text-slate-500"
              >
                Chartered Accountancy
              </button>
              <button
                onClick={() => handleSelectPrebuiltChat("How do I gain active UX design certificates?")}
                className="text-[10px] bg-slate-50 hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-slate-750 p-2 border border-slate-200 dark:border-slate-700 rounded-xl font-bold font-mono text-slate-500"
              >
                UX Design Certifications
              </button>
            </div>

            {/* Form submit query */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Submit your questions, e.g. What is the scope of AI Speciality?"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && postChatMessage()}
                className="flex-grow bg-white dark:bg-slate-905 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm transition-all"
              />
              <button
                onClick={() => postChatMessage()}
                className="p-4 bg-indigo-600 hover:bg-slate-900 text-white rounded-2xl font-bold shadow shadow-indigo-600/10"
              >
                Consult
              </button>
            </div>
          </div>
        )}

        {/* Route Index: USER DASHBOARD */}
        {path === "dashboard" && user && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 text-slate-800 dark:text-slate-200 animate-fade-in pb-16">
            
            {/* Greeting */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-6">
              <div className="space-y-1">
                <span className="text-[10px] px-2.5 py-0.5 bg-indigo-50 text-indigo-600 rounded uppercase font-bold tracking-wider">Active Workspace panel</span>
                <h1 className="text-3xl font-black text-slate-950 dark:text-white capitalize">Welcome, {user.name}</h1>
                <p className="text-slate-500 text-xs sm:text-sm">Manage educational audits, saved credentials, and administrator overrides from one single hub.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPath("assessment")}
                  id="dash-cta-assess"
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow"
                >
                  New Assessment
                </button>
              </div>
            </div>

            {/* Profile specifications card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl space-y-4 shadow-sm">
                <h3 className="text-base font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2 border-b pb-1">Academic Credentials</h3>
                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase">Education Level</span>
                    <span className="text-slate-800 dark:text-slate-100 font-bold">{user.education || "Unsubmitted"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase">Background Stream</span>
                    <span className="text-slate-800 dark:text-slate-100 font-bold">{user.stream || "Unsubmitted"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase">Est. Percentile / Marks</span>
                    <span className="text-slate-800 dark:text-slate-100 font-bold">{user.marks ? `${user.marks}%` : "Unsubmitted"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase text-slate-500 font-bold block pb-1">Primary Interests:</span>
                    <div className="flex flex-wrap gap-1">
                      {user.interests && user.interests.length > 0 ? (
                        user.interests.map(i => <span key={i} className="bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded text-[10px] text-slate-600">{i}</span>)
                      ) : (
                        <span className="text-slate-400 italic">No values declared</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Assessment reports overview history */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl space-y-4 shadow-sm">
                <h3 className="text-base font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2 border-b pb-1">Verification History Log</h3>
                
                {dashboardData.assessments.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 space-y-3">
                    <ClipboardList className="w-10 h-10 mx-auto opacity-50 text-indigo-600" />
                    <p className="text-xs">No counselor assessments recorded yet for this criteria profile.</p>
                    <button
                      onClick={() => setPath("assessment")}
                      className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl text-xs font-bold"
                    >
                      Run credentials audit
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {dashboardData.assessments.map((a) => (
                      <div key={a.id} className="border p-4 rounded-2xl flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-xs">
                        <div className="space-y-1">
                          <p className="font-bold text-slate-900 dark:text-white">Audit ID: {a.id.toUpperCase()}</p>
                          <p className="text-[10px] text-slate-400 font-mono">Date: {new Date(a.timestamp).toLocaleString()}</p>
                          <div className="flex gap-2 text-[10px] pt-1">
                            {a.recommendedCareers.map((rec) => {
                              const titleExt = careers.find(c => c.id === rec.careerId)?.title;
                              return <span key={rec.careerId} className="bg-indigo-50 dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 font-bold px-1.5 py-0.5 rounded">{titleExt || "Catalog"}</span>;
                            })}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedReportResult(a)}
                            className="bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 p-2 text-[10px] font-bold uppercase rounded-lg shadow-sm"
                          >
                            PDF Certification
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Saved Careers Portfolio Grid */}
            <div className="space-y-4">
              <h3 className="text-base font-bold uppercase tracking-wider">My Saved Course Blueprints</h3>
              {dashboardData.savedIds.length === 0 ? (
                <div className="p-8 border border-dashed rounded-3xl text-center text-slate-400 text-xs">
                  No catalog items starred. Navigate to the Careers Catalog folder to save options!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {careers
                    .filter((car) => dashboardData.savedIds.includes(car.id))
                    .map((car) => (
                      <div key={car.id} className="bg-white dark:bg-slate-900 border p-5 rounded-2xl space-y-3 relative">
                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase rounded block w-max">{car.category}</span>
                        <h4 className="font-extrabold text-slate-900 dark:text-white">{car.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{car.description}</p>
                        
                        <div className="flex justify-between items-center pt-2 border-t text-[10px] font-mono text-slate-400">
                          <span>Est Salary: {car.averageSalary}</span>
                          <span onClick={() => handleToggleSaveCareer(car.id)} className="text-red-500 font-bold hover:underline cursor-pointer uppercase text-[9px] tracking-wider">Remove</span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Admin Metrics Dashboard view */}
            {user.role === "admin" && dashboardData.stats && (
              <div className="border-t pt-8 space-y-8">
                <div className="text-center space-y-1">
                  <span className="text-[10px] bg-rose-100 text-rose-800 px-3 py-1 rounded-full uppercase font-black">Admin Insights Panel</span>
                  <h2 className="text-2xl font-black">Multi-Campus Global Operations Analytics</h2>
                </div>

                {/* Dashboard stats cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                  <div className="bg-white dark:bg-slate-900 border p-5 rounded-3xl shadow-sm">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Total Registered Students</p>
                    <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{dashboardData.stats.userCount}</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border p-5 rounded-3xl shadow-sm">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Total Audits Processed</p>
                    <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{dashboardData.stats.recommendationCount}</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border p-5 rounded-3xl shadow-sm">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Catalog Modules Listed</p>
                    <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{dashboardData.stats.careerCount}</p>
                  </div>
                </div>

                {/* Charts panels */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white dark:bg-slate-900 border p-6 rounded-3xl space-y-4">
                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 border-b pb-1">Popular Catalog Categories</h4>
                    <DonutChart data={dashboardData.stats.popularCategories} theme={theme} />
                  </div>
                  <div className="bg-white dark:bg-slate-900 border p-6 rounded-3xl space-y-4">
                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 border-b pb-1">Expected Career Starting Salaries</h4>
                    <BarChart data={dashboardData.stats.salaryDistribution} theme={theme} />
                  </div>
                </div>

                {/* Administration Contacts submissions */}
                <div className="bg-white dark:bg-slate-900 border p-6 rounded-3xl space-y-4">
                  <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 border-b pb-1">Active Contact Queries Submissions</h4>
                  {adminContacts.length === 0 ? (
                    <p className="text-xs text-slate-400">No student queries registered under file indices.</p>
                  ) : (
                    <div className="space-y-3">
                      {adminContacts.map((c) => (
                        <div key={c.id} className="border p-4 rounded-xl flex items-start justify-between gap-4 text-xs">
                          <div className="space-y-1 text-left">
                            <p className="font-bold text-slate-900 dark:text-white">Subject: {c.subject} ({c.name})</p>
                            <p className="text-[10px] text-slate-400 font-mono">Date: {new Date(c.timestamp).toLocaleString()}</p>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic">"{c.message}"</p>
                            <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-mono">Reply address: {c.email}</p>
                          </div>
                          <div>
                            {c.status === "Unread" ? (
                              <button
                                onClick={() => handleMarkContactRead(c.id)}
                                className="bg-indigo-50 border text-indigo-600 px-2 py-1 rounded text-[10px] font-bold font-mono"
                              >
                                Mark Resolved
                              </button>
                            ) : (
                              <span className="text-emerald-600 font-bold">Resolved</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        )}

        {/* Route Index: ADMIN PANEL DIRECT PATHWAY CATALOG MANAGER */}
        {path === "admin" && user?.role === "admin" && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in text-slate-800 dark:text-slate-200">
            <div className="text-center space-y-1">
              <span className="text-[10px] bg-rose-100 text-rose-800 px-3 py-1 rounded-full uppercase font-bold">Catalog Dashboard Master</span>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white">Administrative Course Controls</h1>
              <p className="text-sm text-slate-500">Formulate new high-quality blueprints, edit prerequisites, customize syllabus roadmaps, or delete items cleanly.</p>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => {
                  setEditingCareerId(null);
                  setAdminForm({
                    title: "",
                    stream: "Any",
                    category: "Modern Tech",
                    description: "",
                    requiredSkills: [],
                    averageSalary: "$85,000",
                    futureDemand: "Medium",
                    requiredEducation: "Undergraduate Degree",
                    difficulty: "Intermediate",
                    growthIndex: 80,
                    roadmapSteps: ["Acquire foundation concepts", "Build interactive portfolio", "Secure apprenticeship"],
                    jobOpportunities: ["Associate Officer", "Operations Consultant"],
                    certifications: [],
                    colleges: []
                  });
                  setIsAddingCareer(!isAddingCareer);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow"
              >
                {isAddingCareer ? "Cancel Form" : "Create New Catalog"}
              </button>
            </div>

            {/* Catalog add/edit form */}
            {isAddingCareer && (
              <form onSubmit={handleAddCareer} className="bg-white dark:bg-slate-900 border p-6 rounded-3xl space-y-4 max-w-2xl mx-auto font-medium text-xs">
                <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2 pb-1 border-b">
                  {editingCareerId ? "Update Existing Blueprint" : "Initialize New Career Module"}
                </h3>

                <div>
                  <label className="text-slate-400 block mb-1 font-bold">Career/Course Title *</label>
                  <input
                    type="text"
                    required
                    value={adminForm.title}
                    onChange={(e) => setAdminForm({ ...adminForm, title: e.target.value })}
                    className="w-full bg-slate-50 border p-3 rounded-xl text-sm dark:bg-slate-950"
                    placeholder="e.g. Cognitive AI System Engineer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1">Background Stream Prerequisite *</label>
                    <select
                      value={adminForm.stream}
                      onChange={(e) => setAdminForm({ ...adminForm, stream: e.target.value as any })}
                      className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950 text-sm"
                    >
                      <option value="Any">Any Stream</option>
                      <option value="Science">Science (PCB/PCM)</option>
                      <option value="Commerce">Commerce</option>
                      <option value="Arts">Humanities / Arts</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Catalog Category *</label>
                    <select
                      value={adminForm.category}
                      onChange={(e) => setAdminForm({ ...adminForm, category: e.target.value as any })}
                      className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950 text-sm"
                    >
                      <option value="Modern Tech">Modern Tech</option>
                      <option value="Finance">Finance</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Creative Arts">Creative Arts</option>
                      <option value="Public Service">Public Service</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Long description coordinates *</label>
                  <textarea
                    required
                    rows={4}
                    value={adminForm.description}
                    onChange={(e) => setAdminForm({ ...adminForm, description: e.target.value })}
                    className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950 text-sm"
                    placeholder="Describe specific roles, responsibilities, and future landscape parameters..."
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-2">Estimated Starting Salary</label>
                    <input
                      type="text"
                      value={adminForm.averageSalary}
                      onChange={(e) => setAdminForm({ ...adminForm, averageSalary: e.target.value })}
                      className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-2">Growth Index (1-100)</label>
                    <input
                      type="number"
                      value={adminForm.growthIndex}
                      onChange={(e) => setAdminForm({ ...adminForm, growthIndex: Number(e.target.value) })}
                      className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-2">Difficulty Scale</label>
                    <select
                      value={adminForm.difficulty}
                      onChange={(e) => setAdminForm({ ...adminForm, difficulty: e.target.value as any })}
                      className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Skills required (comma separated)</label>
                  <input
                    type="text"
                    onChange={(e) => setAdminForm({ ...adminForm, requiredSkills: e.target.value.split(",").map(s => s.trim()) })}
                    value={adminForm.requiredSkills?.join(", ")}
                    className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950"
                    placeholder="Python, Statistics, Empathy..."
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Syllabus steps (comma-separated lists)</label>
                  <input
                    type="text"
                    onChange={(e) => setAdminForm({ ...adminForm, roadmapSteps: e.target.value.split(",").map(s => s.trim()) })}
                    value={adminForm.roadmapSteps?.join(", ")}
                    className="w-full bg-slate-50 border p-3 rounded-xl dark:bg-slate-950"
                    placeholder="Gain standard diploma, Secure internships..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-750 text-white font-bold rounded-xl shadow uppercase text-xs"
                >
                  {editingCareerId ? "Update Module Specifications" : "Commit Module To Database"}
                </button>
              </form>
            )}

            {/* List catalog in active admin directory table */}
            <div className="bg-white dark:bg-slate-900 border rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto text-xs font-mono text-left">
                <table className="w-full min-w-[700px]">
                  <thead className="bg-slate-50 dark:bg-slate-800 text-slate-400 uppercase font-black">
                    <tr>
                      <th className="p-4 border-b">Title Map</th>
                      <th className="p-4 border-b">Prerequisite</th>
                      <th className="p-4 border-b">Category</th>
                      <th className="p-4 border-b">Starting Salary</th>
                      <th className="p-4 border-b text-center">Operation Settings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {careers.map((car) => (
                      <tr key={car.id} className="border-b transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
                        <td className="p-4 font-bold text-slate-900 dark:text-white">{car.title}</td>
                        <td className="p-4">{car.stream}</td>
                        <td className="p-4 uppercase">{car.category}</td>
                        <td className="p-4 font-bold text-indigo-600 dark:text-indigo-400">{car.averageSalary}</td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleEditCareerClick(car)}
                            className="px-2.5 py-1.5 border border-amber-200 text-amber-600 rounded-lg hover:bg-amber-50 mr-2 uppercase tracking-wide font-black"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteCareer(car.id)}
                            className="px-2.5 py-1.5 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 uppercase tracking-wide font-black"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Primary Startup Footer Footer details */}
      <Footer theme={theme} />

    </div>
  );
}
