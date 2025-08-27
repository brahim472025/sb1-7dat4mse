export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'teacher' | 'parent';
  phone?: string;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  classId: string;
  parentId: string;
  grade: string;
  section: string;
  studentNumber: string;
}

export interface Class {
  id: string;
  name: string;
  grade: string;
  section: string;
  teacherId: string;
  students: Student[];
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  notes?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  maxScore: number;
  type: 'quiz' | 'exam' | 'homework' | 'project';
  date: string;
  notes?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'image' | 'file';
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'success' | 'warning' | 'error';
  userId: string;
  read: boolean;
  timestamp: string;
}

export interface Homework {
  id: string;
  title: string;
  description: string;
  subject: string;
  classId: string;
  teacherId: string;
  dueDate: string;
  createdAt: string;
}