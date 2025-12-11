export enum Role {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
  STAFF = 'STAFF'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  EXCUSED = 'EXCUSED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  grade: number;
  classSection: string; // e.g., "5-A"
  parentName: string;
  avatar: string;
}

export interface AttendanceRecord {
  studentId: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
}

export interface ClassStats {
  total: number;
  present: number;
  absent: number;
  late: number;
}

export type ViewState = 'DASHBOARD' | 'ATTENDANCE' | 'REPORTS' | 'SETTINGS';