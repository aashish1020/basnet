export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  enrollmentDate: string;
  class: string;
  guardianName: string;
  guardianPhone: string;
  feeStatus: 'paid' | 'pending' | 'overdue';
  totalFees: number;
  paidFees: number;
}

export interface Teacher {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  joinDate: string;
  subject: string;
  qualification: string;
  salary: number;
  lastSalaryDate: string;
  salaryStatus: 'paid' | 'pending';
}

export interface Course {
  id: number;
  name: string;
  code: string;
  description: string;
  duration: string;
  fees: number;
  teacherId?: number;
  teacherName?: string;
  students: number;
}

export interface FeePayment {
  id: number;
  studentId: number;
  studentName: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  description: string;
}

export interface SalaryPayment {
  id: number;
  teacherId: number;
  teacherName: string;
  amount: number;
  paymentDate: string;
  month: string;
  year: number;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalCourses: number;
  totalRevenue: number;
  pendingFees: number;
  pendingSalaries: number;
  monthlyRevenue: number;
  monthlyExpenses: number;
}