import React from 'react';
import { User, Role } from '../types';
import { Users, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { RECENT_ACTIVITIES } from '../constants';

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
          {trend && <p className="text-xs text-green-600 mt-2 font-medium">{trend}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Welcome back, {user.name.split(' ')[0]}!</h2>
        <p className="text-gray-500 text-sm">Here's what's happening at school today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value="1,240" 
          icon={Users} 
          color="bg-blue-500" 
          trend="+12 new admissions"
        />
        <StatCard 
          title="Present Today" 
          value="94%" 
          icon={CheckCircle} 
          color="bg-green-500" 
          trend="+2% from yesterday"
        />
        <StatCard 
          title="Late Arrivals" 
          value="24" 
          icon={Clock} 
          color="bg-yellow-500" 
          trend="-5 from yesterday"
        />
        <StatCard 
          title="Absent/Leave" 
          value="45" 
          icon={AlertCircle} 
          color="bg-red-500"
          trend="Within normal range"
        />
      </div>

      {/* Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800">Recent Activity</h3>
          </div>
          <div className="p-6 space-y-6">
            {RECENT_ACTIVITIES.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-indigo-500 shrink-0"></div>
                <div>
                  <p className="text-sm text-gray-800 font-medium">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions / Notices */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800">Notices</h3>
          </div>
          <div className="p-6">
            <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 mb-4">
              <h4 className="text-sm font-bold text-yellow-800 mb-1">Staff Meeting</h4>
              <p className="text-xs text-yellow-700">Today at 3:00 PM in the Conference Hall.</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <h4 className="text-sm font-bold text-blue-800 mb-1">System Update</h4>
              <p className="text-xs text-blue-700">Maintenance scheduled for Saturday night.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};