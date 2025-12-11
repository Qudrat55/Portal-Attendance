import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Sparkles, Loader2 } from 'lucide-react';
import { MOCK_ATTENDANCE_HISTORY, MOCK_STUDENTS } from '../constants';
import { generateAttendanceInsights } from '../services/geminiService';
import ReactMarkdown from 'react-markdown'; // Ensure this is available or render simple text
// Note: Since I cannot install new packages, I will render simple text processing for markdown or assume it's text. 
// I'll stick to simple text rendering to be safe.

const COLORS = ['#4F46E5', '#EF4444', '#F59E0B', '#3B82F6'];

export const ReportsModule: React.FC = () => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const pieData = [
    { name: 'Present', value: 85 },
    { name: 'Absent', value: 5 },
    { name: 'Late', value: 8 },
    { name: 'Excused', value: 2 },
  ];

  const handleGenerateInsights = async () => {
    setIsLoadingAi(true);
    // Passing mock data representing current state
    const insights = await generateAttendanceInsights(
      MOCK_STUDENTS,
      [], // current day records would go here
      MOCK_ATTENDANCE_HISTORY
    );
    setAiInsight(insights);
    setIsLoadingAi(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Analytics & Reports</h2>
          <p className="text-gray-500 text-sm">School-wide performance metrics</p>
        </div>
      </div>

      {/* AI Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            <h3 className="text-xl font-bold">EduTrack AI Assistant</h3>
          </div>
          
          {!aiInsight && !isLoadingAi && (
            <div>
              <p className="mb-4 text-indigo-100 max-w-xl">
                Use our advanced Gemini-powered AI to analyze attendance patterns, identify at-risk students, and get actionable suggestions for improvement.
              </p>
              <button 
                onClick={handleGenerateInsights}
                className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold shadow hover:bg-indigo-50 transition-colors"
              >
                Generate Insights
              </button>
            </div>
          )}

          {isLoadingAi && (
            <div className="flex flex-col items-center justify-center py-6">
              <Loader2 className="w-10 h-10 animate-spin text-white mb-3" />
              <p className="animate-pulse">Analyzing school data...</p>
            </div>
          )}

          {aiInsight && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="prose prose-invert max-w-none text-sm">
                <pre className="whitespace-pre-wrap font-sans">{aiInsight}</pre>
              </div>
              <button 
                onClick={() => setAiInsight(null)}
                className="mt-4 text-xs text-indigo-200 hover:text-white underline"
              >
                Clear
              </button>
            </div>
          )}
        </div>
        
        {/* Decorative Background Circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-48 h-48 rounded-full bg-purple-500/30 blur-2xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h4 className="font-semibold text-gray-700 mb-6">Weekly Attendance Trend</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_ATTENDANCE_HISTORY}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} domain={[80, 100]} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="present" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorPresent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h4 className="font-semibold text-gray-700 mb-6">Today's Distribution</h4>
          <div className="h-64 w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index]}}></div>
                <span className="text-xs text-gray-600">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};