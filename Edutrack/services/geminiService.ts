import { GoogleGenAI } from "@google/genai";
import { AttendanceRecord, Student } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateAttendanceInsights = async (
  students: Student[],
  attendanceData: AttendanceRecord[],
  historyData: any[]
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment variable to enable AI insights.";
  }

  try {
    const prompt = `
      You are an expert Education Data Analyst for a school.
      
      Analyze the following summary data:
      Total Students: ${students.length}
      Recent Attendance Trends (Last 5 days): ${JSON.stringify(historyData)}
      Current Marked Records: ${JSON.stringify(attendanceData.slice(0, 10))}... (truncated for brevity)
      
      Provide 3 concise, actionable insights or predictions. 
      Focus on:
      1. Identifying potential attendance drops.
      2. Suggesting interventions for "At Risk" patterns (e.g., consecutive absences).
      3. Overall school health sentiment.
      
      Format the output as a Markdown list. Keep it professional and encouraging.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on simple analytics
      }
    });

    return response.text || "No insights could be generated at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate AI insights due to a connection error.";
  }
};