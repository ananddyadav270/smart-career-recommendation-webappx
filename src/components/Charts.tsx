import { useState } from "react";

interface DonutChartData {
  name: string;
  value: number;
}

interface DonutChartProps {
  data: DonutChartData[];
  theme: "light" | "dark";
}

export function DonutChart({ data, theme }: DonutChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  
  const total = data.reduce((acc, item) => acc + item.value, 0);
  let currentAngle = 0;

  const colors = [
    "stroke-violet-500",
    "stroke-indigo-500",
    "stroke-cyan-500",
    "stroke-amber-500",
    "stroke-rose-500",
    "stroke-emerald-500"
  ];
  const fillColors = [
    "bg-violet-500",
    "bg-indigo-500",
    "bg-cyan-500",
    "bg-amber-500",
    "bg-rose-500",
    "bg-emerald-500"
  ];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-around p-4 gap-4">
      {/* Chart Canvas */}
      <div className="relative w-48 h-48">
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {data.map((item, idx) => {
            const percentage = (item.value / (total || 1)) * 100;
            const strokeDasharray = `${percentage} ${100 - percentage}`;
            const strokeDashoffset = -currentAngle;
            currentAngle += percentage;

            const isHovered = hoveredIdx === idx;

            return (
              <circle
                key={item.name}
                cx="50"
                cy="50"
                r="38"
                fill="transparent"
                className={`transition-all duration-300 ${colors[idx % colors.length]} ${
                  isHovered ? "stroke-[10px]" : "stroke-[8px]"
                }`}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                pathLength="100"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
          {/* Inner space */}
          <circle
            cx="50"
            cy="50"
            r="30"
            fill={theme === "dark" ? "#1e293b" : "#ffffff"}
            className="transition-colors duration-300"
          />
        </svg>

        {/* Dynamic score indicator inside donut hole */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className={`text-2xl font-black ${theme === "dark" ? "text-slate-100" : "text-slate-900"}`}>
            {total}
          </span>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Catalog paths</span>
        </div>
      </div>

      {/* Legend list */}
      <div className="flex flex-col justify-center space-y-2">
        {data.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div
              key={item.name}
              className={`flex items-center gap-2 p-1.5 rounded-lg transition-all ${
                isHovered ? "bg-slate-50 dark:bg-slate-800 scale-102 font-semibold" : ""
              }`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <span className={`w-3 h-3 rounded-full ${fillColors[idx % fillColors.length]}`} />
              <div className="flex flex-col leading-none">
                <span className={`text-xs ${theme === "dark" ? "text-slate-200" : "text-slate-800"}`}>
                  {item.name}
                </span>
                <span className="text-[11px] text-slate-400">
                  {item.value} paths ({percentage}%)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface BarChartData {
  range: string;
  count: number;
}

interface BarChartProps {
  data: BarChartData[];
  theme: "light" | "dark";
}

export function BarChart({ data, theme }: BarChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxVal = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="p-4 space-y-4">
      <div className="h-44 flex items-end justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
        {data.map((item, idx) => {
          const heightPercent = (item.count / maxVal) * 100;
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={item.range}
              className="group flex flex-col items-center flex-1 mx-2 relative cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Tooltip */}
              {isHovered && (
                <div className="absolute bottom-full mb-2 bg-slate-900 text-white text-[10px] py-1 px-2 rounded-md shadow-lg z-10 whitespace-nowrap animate-fade-in font-mono">
                  Paths: {item.count}
                </div>
              )}

              {/* Dynamic bar */}
              <div
                style={{ height: `${Math.max(heightPercent, 12)}%` }}
                className={`w-full rounded-t-lg transition-all duration-300 bg-gradient-to-t ${
                  isHovered
                    ? "from-violet-600 to-indigo-500 scale-x-105 shadow-md shadow-indigo-600/20"
                    : "from-indigo-500 to-indigo-400 opacity-85"
                }`}
              />
            </div>
          );
        })}
      </div>

      <div className="flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 capitalize">
        {data.map((item) => (
          <div key={item.range} className="flex-1 text-center min-w-0 px-1 truncate" title={item.range}>
            {item.range}
          </div>
        ))}
      </div>
    </div>
  );
}

interface MatchCircleProps {
  percentage: number;
  size?: number;
}

export function MatchCircle({ percentage, size = 100 }: MatchCircleProps) {
  const strokeWidth = size / 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          className="text-slate-100 dark:text-slate-800"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="url(#matchGrad)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
        <defs>
          <linearGradient id="matchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{percentage}%</span>
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Match</span>
      </div>
    </div>
  );
}
