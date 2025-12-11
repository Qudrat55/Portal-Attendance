import React, { useState, useEffect } from 'react';
import { Student, AttendanceRecord, AttendanceStatus, Role } from '../types';
import { MOCK_STUDENTS } from '../constants';
import { Check, X, Clock, Calendar, Save, Filter } from 'lucide-react';

interface AttendanceModuleProps {
  role: Role;
}

export const AttendanceModule: React.FC<AttendanceModuleProps> = ({ role }) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState<string>('2-A');
  const [records, setRecords] = useState<Record<string, AttendanceStatus>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Filter students based on selection
  const students = MOCK_STUDENTS.filter(s => s.classSection === selectedClass);
  const isElementary = parseInt(selectedClass.split('-')[0]) <= 5;

  // Initialize records to PRESENT by default when class changes
  useEffect(() => {
    const initial: Record<string, AttendanceStatus> = {};
    students.forEach(s => {
      initial[s.id] = AttendanceStatus.PRESENT;
    });
    setRecords(initial);
  }, [selectedClass]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setRecords(prev => ({ ...prev, [studentId]: status }));
  };

  const handleBulkAction = (status: AttendanceStatus) => {
    const updated: Record<string, AttendanceStatus> = {};
    students.forEach(s => {
      updated[s.id] = status;
    });
    setRecords(updated);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Attendance Sheet</h2>
          <p className="text-gray-500 text-sm">Mark daily attendance for students</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent text-sm text-gray-700 outline-none"
            />
          </div>
          
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="bg-transparent text-sm text-gray-700 outline-none cursor-pointer"
            >
              <option value="2-A">Class 2-A (Elementary)</option>
              <option value="8-B">Class 8-B (Secondary)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-600">Bulk Actions:</span>
        <div className="flex gap-2">
          <button onClick={() => handleBulkAction(AttendanceStatus.PRESENT)} className="text-xs px-3 py-1.5 bg-green-50 text-green-700 rounded-md hover:bg-green-100 font-medium">Mark All Present</button>
          <button onClick={() => handleBulkAction(AttendanceStatus.ABSENT)} className="text-xs px-3 py-1.5 bg-red-50 text-red-700 rounded-md hover:bg-red-100 font-medium">Mark All Absent</button>
        </div>
      </div>

      {/* Student List */}
      <div className="grid gap-4">
        {students.map((student) => (
          <div key={student.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h3 className="font-semibold text-gray-800">{student.name}</h3>
                <p className="text-xs text-gray-500">Roll ID: #{student.id.toUpperCase()}</p>
              </div>
            </div>

            {/* Attendance Controls - Adapts to Grade Level */}
            <div className="flex items-center gap-2">
              {isElementary ? (
                // Elementary UI: Playful, large visuals
                <>
                  <button 
                    onClick={() => handleStatusChange(student.id, AttendanceStatus.PRESENT)}
                    className={`p-3 rounded-full transition-all ${records[student.id] === AttendanceStatus.PRESENT ? 'bg-green-100 ring-2 ring-green-500 scale-110' : 'bg-gray-50 grayscale hover:grayscale-0'}`}
                    title="Present"
                  >
                    <span className="text-2xl">😊</span>
                  </button>
                  <button 
                     onClick={() => handleStatusChange(student.id, AttendanceStatus.LATE)}
                     className={`p-3 rounded-full transition-all ${records[student.id] === AttendanceStatus.LATE ? 'bg-yellow-100 ring-2 ring-yellow-500 scale-110' : 'bg-gray-50 grayscale hover:grayscale-0'}`}
                     title="Late"
                  >
                    <span className="text-2xl">🏃</span>
                  </button>
                  <button 
                     onClick={() => handleStatusChange(student.id, AttendanceStatus.ABSENT)}
                     className={`p-3 rounded-full transition-all ${records[student.id] === AttendanceStatus.ABSENT ? 'bg-red-100 ring-2 ring-red-500 scale-110' : 'bg-gray-50 grayscale hover:grayscale-0'}`}
                     title="Absent"
                  >
                    <span className="text-2xl">🤒</span>
                  </button>
                </>
              ) : (
                // Secondary UI: Standardized buttons
                <>
                  <button 
                    onClick={() => handleStatusChange(student.id, AttendanceStatus.PRESENT)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${records[student.id] === AttendanceStatus.PRESENT ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    Present
                  </button>
                  <button 
                    onClick={() => handleStatusChange(student.id, AttendanceStatus.LATE)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${records[student.id] === AttendanceStatus.LATE ? 'bg-yellow-500 text-white border-yellow-500' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    Late
                  </button>
                  <button 
                    onClick={() => handleStatusChange(student.id, AttendanceStatus.ABSENT)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${records[student.id] === AttendanceStatus.ABSENT ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    Absent
                  </button>
                   <button 
                    onClick={() => handleStatusChange(student.id, AttendanceStatus.EXCUSED)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${records[student.id] === AttendanceStatus.EXCUSED ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    Excused
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Action */}
      <div className="sticky bottom-4 flex justify-end">
        <button 
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full shadow-lg transition-all transform hover:scale-105 disabled:opacity-70 disabled:scale-100"
        >
          {isSubmitting ? (
             <Clock className="w-5 h-5 animate-spin" />
          ) : (
             <Save className="w-5 h-5" />
          )}
          {isSubmitting ? 'Submitting...' : 'Save Attendance'}
        </button>
      </div>
      
      {showSuccess && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl animate-bounce flex items-center gap-2 z-50">
          <Check className="w-5 h-5" />
          Attendance Saved Successfully!
        </div>
      )}
    </div>
  );
};