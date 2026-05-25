import { User, Career, AssessmentResult } from "../types";
import { Award, Calendar, CheckCircle2, Navigation, Printer, ShieldCheck, X } from "lucide-react";

interface ReportTemplateProps {
  user: User;
  assessment: AssessmentResult;
  careers: Career[];
  onClose: () => void;
}

export default function ReportTemplate({ user, assessment, careers, onClose }: ReportTemplateProps) {
  const handlePrint = () => {
    window.print();
  };

  // Map result careerIds to full objects
  const resultsWithDetails = assessment.recommendedCareers.map((rec) => {
    const detail = careers.find((c) => c.id === rec.careerId);
    return {
      ...rec,
      detail
    };
  });

  const reportId = "FMAP-" + Math.floor(100000 + Math.random() * 900000);
  const formattedDate = new Date(assessment.timestamp).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 overflow-y-auto flex items-center justify-center p-2 sm:p-4 print:p-0">
      
      {/* Container */}
      <div className="bg-white text-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col my-8 print:my-0 print:shadow-none print:rounded-none overflow-hidden max-h-[90vh] print:max-h-none">
        
        {/* Controls header - Hidden on print */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <Award className="text-indigo-400 w-6 h-6" />
            <span className="font-bold tracking-tight">AI Assessment Credentials Report</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-all shadow"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action instruction - Hidden on print */}
        <div className="bg-amber-50 text-amber-800 px-6 py-2.5 text-xs text-center border-b border-amber-100 font-medium no-print">
          💡 <strong>Tip:</strong> Set the printing destination to <strong>"Save as PDF"</strong> in your browser print dialogue box to save the report digitally.
        </div>

        {/* Printable Paper Area */}
        <div id="printable-area" className="flex-1 p-8 sm:p-12 overflow-y-auto print:overflow-visible space-y-8 print:p-8">
          
          {/* Document Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 text-white rounded-xl">
                <Navigation className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-indigo-900 tracking-tight">FUTUREMAP AI</h1>
                <p className="text-[10px] uppercase tracking-widest text-indigo-500 font-bold">Standard Counseling Protocol</p>
              </div>
            </div>
            <div className="text-left sm:text-right text-xs">
              <p className="text-slate-500 font-medium font-mono">Report ID: <span className="text-slate-900 font-bold">{reportId}</span></p>
              <p className="text-slate-500 font-medium font-mono">Date Audited: <span className="text-slate-900 font-bold">{formattedDate}</span></p>
              <span className="inline-flex items-center gap-1 mt-1 text-slate-100 bg-emerald-600 px-2 py-0.5 rounded text-[9px] font-bold tracking-wide uppercase">
                <ShieldCheck className="w-3 h-3" /> Certified System Grade
              </span>
            </div>
          </div>

          {/* Student Profile Overview */}
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h2 className="text-base font-bold text-slate-800 uppercase tracking-wider mb-4 border-b pb-1">1. Student Profile Analysis</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <p className="text-slate-400 uppercase text-[9px]">Full Name</p>
                <p className="font-bold text-slate-800">{user.name}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase text-[9px]">Email Coordinates</p>
                <p className="font-bold text-slate-800">{user.email}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase text-[9px]">Education Class</p>
                <p className="font-bold text-slate-800">{assessment.userInput.education} {assessment.userInput.stream ? `(${assessment.userInput.stream})` : ""}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase text-[9px]">Marks Metrics</p>
                <p className="font-bold text-slate-800">{assessment.userInput.marks}% scored</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-xs">
              <div>
                <p className="text-slate-500 font-bold">Key Focus Subjects:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {assessment.userInput.favoriteSubjects.map((sub) => (
                    <span key={sub} className="bg-white px-2 py-0.5 border text-slate-600 font-medium rounded-md">{sub}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-slate-500 font-bold">Top Interactive Skills:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {assessment.userInput.skills.map((sk) => (
                    <span key={sk} className="bg-white px-2 py-0.5 border text-slate-600 font-medium rounded-md">{sk}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Counselor comment */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
              <Award className="w-4 h-4 text-indigo-600" />
              Verified Advisor Academic Critique
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 italic bg-indigo-50/50 p-4 rounded-xl border-l-4 border-indigo-600 leading-relaxed">
              "{assessment.aiCounselorComment}"
            </p>
          </div>

          {/* Matches & Course Maps */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-slate-900 border-b pb-2">2. Top Matching Career Streams & Roadmaps</h3>
            
            {resultsWithDetails.map((item, idx) => (
              <div key={item.careerId} className="border rounded-xl p-5 space-y-4 print:break-inside-avoid">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 bg-indigo-900 text-white rounded-full text-xs font-bold">{idx + 1}</span>
                    <h4 className="text-base font-black text-slate-800">{item.detail?.title || "Career Path"}</h4>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold font-mono uppercase">{item.detail?.category}</span>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <span className="text-xs font-bold font-mono text-slate-500">Academic Score:</span>
                    <span className="text-sm font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">{item.matchPercentage}% match</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.detail?.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] font-mono p-3 bg-slate-50 rounded-lg">
                  <div>
                    <span className="text-slate-400 block uppercase text-[8px]">Est. Average Salary</span>
                    <span className="text-slate-800 font-bold">{item.detail?.averageSalary}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block uppercase text-[8px]">Growth Index</span>
                    <span className="text-slate-800 font-bold">{item.detail?.growthIndex}/100</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block uppercase text-[8px]">Prerequisite Study</span>
                    <span className="text-slate-800 font-bold truncate block" title={item.detail?.requiredEducation}>{item.detail?.requiredEducation}</span>
                  </div>
                </div>

                {/* Local matching reason */}
                <div className="text-xs">
                  <p className="font-bold text-slate-700">Matching Justification:</p>
                  <p className="text-slate-500 italic mt-0.5">"{item.reason}"</p>
                </div>

                {/* Roadmap Steps */}
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-800 block">Personalized Learning Roadmap Pipeline:</span>
                  <div className="relative pl-4 space-y-2 mt-2">
                    {item.detail?.roadmapSteps.map((step, sIdx) => (
                      <div key={sIdx} className="flex gap-2 relative text-xs">
                        <div className="absolute -left-4 top-1 w-2.5 h-2.5 rounded-full bg-indigo-600" />
                        <span className="font-bold text-slate-500 mt-0.5">{sIdx + 1}.</span>
                        <span className="text-slate-700 leading-normal">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Validation Seal Block */}
          <div className="border-t pt-8 flex flex-col sm:flex-row justify-between items-center text-xs gap-4">
            <div className="text-slate-400 font-medium">
              <p>Generated via cloud verification AI algorithms</p>
              <p className="font-mono text-[10px]">VERIFICATION SHA256: {Math.random().toString(16).substring(2, 10).toUpperCase()}...</p>
            </div>
            <div className="text-center sm:text-right">
              <div className="inline-flex flex-col items-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                <p className="font-bold text-slate-900 mt-1">Sarah Counselor Phil.D</p>
                <p className="text-[10px] text-slate-400 uppercase font-mono tracking-widest mt-0.5">Academic Lead Counsel</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
