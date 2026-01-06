import { Student, Teacher, Course, FeePayment, SalaryPayment } from '../types';

export const mockStudents: Student[] = [
  {
    id: 1,
    firstName: "Alice",
    lastName: "Johnson",
    email: "alice.johnson@email.com",
    phone: "555-0101",
    dateOfBirth: "2005-03-15",
    address: "123 Main St, Anytown, USA",
    enrollmentDate: "2024-01-15",
    class: "Grade 10",
    guardianName: "Robert Johnson",
    guardianPhone: "555-0102",
    feeStatus: "paid",
    totalFees: 5000,
    paidFees: 5000
  },
  {
    id: 2,
    firstName: "Bob",
    lastName: "Smith",
    email: "bob.smith@email.com",
    phone: "555-0201",
    dateOfBirth: "2004-07-22",
    address: "456 Oak Ave, Anytown, USA",
    enrollmentDate: "2024-01-16",
    class: "Grade 11",
    guardianName: "Mary Smith",
    guardianPhone: "555-0202",
    feeStatus: "pending",
    totalFees: 5500,
    paidFees: 2750
  },
  {
    id: 3,
    firstName: "Carol",
    lastName: "Davis",
    email: "carol.davis@email.com",
    phone: "555-0301",
    dateOfBirth: "2006-11-08",
    address: "789 Pine Rd, Anytown, USA",
    enrollmentDate: "2024-01-17",
    class: "Grade 9",
    guardianName: "James Davis",
    guardianPhone: "555-0302",
    feeStatus: "overdue",
    totalFees: 4500,
    paidFees: 1500
  }
];

export const mockTeachers: Teacher[] = [
  {
    id: 1,
    firstName: "Dr. Sarah",
    lastName: "Wilson",
    email: "sarah.wilson@school.edu",
    phone: "555-1001",
    dateOfBirth: "1985-04-12",
    address: "321 University Ave, Anytown, USA",
    joinDate: "2020-08-15",
    subject: "Mathematics",
    qualification: "PhD in Mathematics",
    salary: 6000,
    lastSalaryDate: "2024-01-31",
    salaryStatus: "paid"
  },
  {
    id: 2,
    firstName: "Mr. John",
    lastName: "Brown",
    email: "john.brown@school.edu",
    phone: "555-1002",
    dateOfBirth: "1978-09-25",
    address: "654 Academic Blvd, Anytown, USA",
    joinDate: "2018-06-01",
    subject: "English Literature",
    qualification: "Masters in English",
    salary: 5500,
    lastSalaryDate: "2024-01-31",
    salaryStatus: "paid"
  },
  {
    id: 3,
    firstName: "Ms. Emily",
    lastName: "Chen",
    email: "emily.chen@school.edu",
    phone: "555-1003",
    dateOfBirth: "1990-12-03",
    address: "987 Science St, Anytown, USA",
    joinDate: "2022-01-10",
    subject: "Computer Science",
    qualification: "Masters in Computer Science",
    salary: 6500,
    lastSalaryDate: "2024-01-15",
    salaryStatus: "pending"
  }
];

export const mockCourses: Course[] = [
  {
    id: 1,
    name: "Advanced Mathematics",
    code: "MATH301",
    description: "Advanced calculus and linear algebra for high school students",
    duration: "1 Year",
    fees: 1200,
    teacherId: 1,
    teacherName: "Dr. Sarah Wilson",
    students: 25
  },
  {
    id: 2,
    name: "English Literature",
    code: "ENG201",
    description: "Classic and modern literature analysis and writing",
    duration: "1 Year",
    fees: 1000,
    teacherId: 2,
    teacherName: "Mr. John Brown",
    students: 30
  },
  {
    id: 3,
    name: "Computer Programming",
    code: "CS101",
    description: "Introduction to programming concepts and web development",
    duration: "6 Months",
    fees: 1500,
    teacherId: 3,
    teacherName: "Ms. Emily Chen",
    students: 20
  }
];

export const mockFeePayments: FeePayment[] = [
  {
    id: 1,
    studentId: 1,
    studentName: "Alice Johnson",
    amount: 5000,
    paymentDate: "2024-01-15",
    paymentMethod: "Bank Transfer",
    description: "Annual Fees Payment"
  },
  {
    id: 2,
    studentId: 2,
    studentName: "Bob Smith",
    amount: 2750,
    paymentDate: "2024-01-16",
    paymentMethod: "Credit Card",
    description: "First Semester Fees"
  }
];

export const mockSalaryPayments: SalaryPayment[] = [
  {
    id: 1,
    teacherId: 1,
    teacherName: "Dr. Sarah Wilson",
    amount: 6000,
    paymentDate: "2024-01-31",
    month: "January",
    year: 2024
  },
  {
    id: 2,
    teacherId: 2,
    teacherName: "Mr. John Brown",
    amount: 5500,
    paymentDate: "2024-01-31",
    month: "January",
    year: 2024
  }
];