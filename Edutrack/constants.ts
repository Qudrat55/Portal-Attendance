import { Role, Student, AttendanceStatus } from './types';

export const MOCK_USERS = [
  {
    id: 'u1',
    name: 'Sarah Principal',
    email: 'admin@edutrack.com',
    role: Role.ADMIN,
    avatar: 'https://picsum.photos/id/1/200/200'
  },
  {
    id: 'u2',
    name: 'Mr. John Anderson',
    email: 'teacher@edutrack.com',
    role: Role.TEACHER,
    avatar: 'https://picsum.photos/id/2/200/200'
  },
  {
    id: 'u3',
    name: 'Mrs. Emily Davis',
    email: 'parent@edutrack.com',
    role: Role.PARENT,
    avatar: 'https://picsum.photos/id/3/200/200'
  }
];

export const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: 'Liam Johnson', grade: 2, classSection: '2-A', parentName: 'Emily Davis', avatar: 'https://picsum.photos/id/10/200/200' },
  { id: 's2', name: 'Olivia Smith', grade: 2, classSection: '2-A', parentName: 'Mark Smith', avatar: 'https://picsum.photos/id/11/200/200' },
  { id: 's3', name: 'Noah Williams', grade: 2, classSection: '2-A', parentName: 'Jenny Williams', avatar: 'https://picsum.photos/id/12/200/200' },
  { id: 's4', name: 'Emma Brown', grade: 8, classSection: '8-B', parentName: 'David Brown', avatar: 'https://picsum.photos/id/13/200/200' },
  { id: 's5', name: 'Ava Jones', grade: 8, classSection: '8-B', parentName: 'Sarah Jones', avatar: 'https://picsum.photos/id/14/200/200' },
  { id: 's6', name: 'William Garcia', grade: 8, classSection: '8-B', parentName: 'Maria Garcia', avatar: 'https://picsum.photos/id/15/200/200' },
];

export const MOCK_ATTENDANCE_HISTORY = [
  { date: 'Mon', present: 95, absent: 2, late: 3 },
  { date: 'Tue', present: 92, absent: 5, late: 3 },
  { date: 'Wed', present: 98, absent: 1, late: 1 },
  { date: 'Thu', present: 88, absent: 10, late: 2 },
  { date: 'Fri', present: 94, absent: 4, late: 2 },
];

export const RECENT_ACTIVITIES = [
  { id: 1, text: 'Attendance for Class 5-A marked by Mr. Anderson', time: '10 mins ago' },
  { id: 2, text: 'Leave request approved for Jane Doe (Staff)', time: '1 hour ago' },
  { id: 3, text: 'Automated SMS sent to 5 parents', time: '2 hours ago' },
];