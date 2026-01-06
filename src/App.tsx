import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import StudentManagement from './components/Students/StudentManagement';
import TeacherManagement from './components/Teachers/TeacherManagement';
import CourseManagement from './components/Courses/CourseManagement';
import FeeManagement from './components/Fees/FeeManagement';
import SalaryManagement from './components/Salaries/SalaryManagement';
import Reports from './components/Reports/Reports';
import { 
  Student, 
  Teacher, 
  Course, 
  FeePayment, 
  SalaryPayment,
  DashboardStats 
} from './types';
import { 
  mockStudents, 
  mockTeachers, 
  mockCourses, 
  mockFeePayments, 
  mockSalaryPayments 
} from './data/mockData';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers);
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [feePayments, setFeePayments] = useState<FeePayment[]>(mockFeePayments);
  const [salaryPayments, setSalaryPayments] = useState<SalaryPayment[]>(mockSalaryPayments);

  // Calculate dashboard stats
  const dashboardStats: DashboardStats = {
    totalStudents: students.length,
    totalTeachers: teachers.length,
    totalCourses: courses.length,
    totalRevenue: feePayments.reduce((sum, payment) => sum + payment.amount, 0),
    pendingFees: students.reduce((sum, student) => sum + (student.totalFees - student.paidFees), 0),
    pendingSalaries: teachers.filter(t => t.salaryStatus === 'pending').reduce((sum, teacher) => sum + teacher.salary, 0),
    monthlyRevenue: feePayments
      .filter(p => new Date(p.paymentDate).getMonth() === new Date().getMonth())
      .reduce((sum, payment) => sum + payment.amount, 0),
    monthlyExpenses: salaryPayments
      .filter(p => new Date(p.paymentDate).getMonth() === new Date().getMonth())
      .reduce((sum, payment) => sum + payment.amount, 0)
  };

  // Student management handlers
  const handleAddStudent = (student: Omit<Student, 'id'>) => {
    const newStudent = { ...student, id: Date.now() } as Student;
    setStudents(prev => [...prev, newStudent]);
  };

  const handleUpdateStudent = (id: number, updatedData: Partial<Student>) => {
    setStudents(prev => prev.map(student => 
      student.id === id ? { ...student, ...updatedData } : student
    ));
  };

  const handleDeleteStudent = (id: number) => {
    setStudents(prev => prev.filter(student => student.id !== id));
  };

  const handleUpdateStudentFees = (studentId: number, paidAmount: number) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        const updatedStudent = { ...student, paidFees: paidAmount };
        if (updatedStudent.paidFees >= updatedStudent.totalFees) {
          updatedStudent.feeStatus = 'paid';
        }
        return updatedStudent;
      }
      return student;
    }));
  };

  // Teacher management handlers
  const handleAddTeacher = (teacher: Omit<Teacher, 'id'>) => {
    const newTeacher = { ...teacher, id: Date.now() } as Teacher;
    setTeachers(prev => [...prev, newTeacher]);
  };

  const handleUpdateTeacher = (id: number, updatedData: Partial<Teacher>) => {
    setTeachers(prev => prev.map(teacher => 
      teacher.id === id ? { ...teacher, ...updatedData } : teacher
    ));
  };

  const handleDeleteTeacher = (id: number) => {
    setTeachers(prev => prev.filter(teacher => teacher.id !== id));
  };

  const handleUpdateTeacherSalary = (teacherId: number, lastSalaryDate: string) => {
    setTeachers(prev => prev.map(teacher => 
      teacher.id === teacherId 
        ? { ...teacher, lastSalaryDate, salaryStatus: 'paid' } 
        : teacher
    ));
  };

  // Course management handlers
  const handleAddCourse = (course: Omit<Course, 'id'>) => {
    const newCourse = { ...course, id: Date.now() } as Course;
    setCourses(prev => [...prev, newCourse]);
  };

  const handleUpdateCourse = (id: number, updatedData: Partial<Course>) => {
    setCourses(prev => prev.map(course => 
      course.id === id ? { ...course, ...updatedData } : course
    ));
  };

  const handleDeleteCourse = (id: number) => {
    setCourses(prev => prev.filter(course => course.id !== id));
  };

  // Fee management handlers
  const handleRecordFeePayment = (payment: Omit<FeePayment, 'id'>) => {
    const newPayment = { ...payment, id: Date.now() } as FeePayment;
    setFeePayments(prev => [...prev, newPayment]);
  };

  // Salary management handlers
  const handlePaySalary = (payment: Omit<SalaryPayment, 'id'>) => {
    const newPayment = { ...payment, id: Date.now() } as SalaryPayment;
    setSalaryPayments(prev => [...prev, newPayment]);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard stats={dashboardStats} />;
      case 'students':
        return (
          <StudentManagement
            students={students}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        );
      case 'teachers':
        return (
          <TeacherManagement
            teachers={teachers}
            onAddTeacher={handleAddTeacher}
            onUpdateTeacher={handleUpdateTeacher}
            onDeleteTeacher={handleDeleteTeacher}
          />
        );
      case 'courses':
        return (
          <CourseManagement
            courses={courses}
            teachers={teachers}
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
          />
        );
      case 'fees':
        return (
          <FeeManagement
            students={students}
            feePayments={feePayments}
            onRecordPayment={handleRecordFeePayment}
            onUpdateStudentFees={handleUpdateStudentFees}
          />
        );
      case 'salaries':
        return (
          <SalaryManagement
            teachers={teachers}
            salaryPayments={salaryPayments}
            onPaySalary={handlePaySalary}
            onUpdateTeacherSalary={handleUpdateTeacherSalary}
          />
        );
      case 'reports':
        return (
          <Reports
            students={students}
            teachers={teachers}
            feePayments={feePayments}
            salaryPayments={salaryPayments}
          />
        );
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Settings</h1>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">Settings page is under development.</p>
            </div>
          </div>
        );
      default:
        return <Dashboard stats={dashboardStats} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;