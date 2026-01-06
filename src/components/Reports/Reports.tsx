import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Download, Calendar } from 'lucide-react';
import { Student, Teacher, FeePayment, SalaryPayment } from '../../types';

interface ReportsProps {
  students: Student[];
  teachers: Teacher[];
  feePayments: FeePayment[];
  salaryPayments: SalaryPayment[];
}

const Reports: React.FC<ReportsProps> = ({
  students,
  teachers,
  feePayments,
  salaryPayments
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const calculateFinancialData = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Monthly Revenue (Fee payments in current month)
    const monthlyFeeRevenue = feePayments
      .filter(payment => {
        const paymentDate = new Date(payment.paymentDate);
        return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
      })
      .reduce((sum, payment) => sum + payment.amount, 0);

    // Monthly Expenses (Salary payments in current month)
    const monthlyExpenses = salaryPayments
      .filter(payment => {
        const paymentDate = new Date(payment.paymentDate);
        return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
      })
      .reduce((sum, payment) => sum + payment.amount, 0);

    // Total pending fees
    const pendingFees = students.reduce((sum, student) => {
      return sum + (student.totalFees - student.paidFees);
    }, 0);

    // Fee collection rate
    const totalFees = students.reduce((sum, student) => sum + student.totalFees, 0);
    const totalPaid = students.reduce((sum, student) => sum + student.paidFees, 0);
    const collectionRate = totalFees > 0 ? (totalPaid / totalFees) * 100 : 0;

    return {
      monthlyFeeRevenue,
      monthlyExpenses,
      pendingFees,
      collectionRate,
      netProfit: monthlyFeeRevenue - monthlyExpenses
    };
  };

  const getStudentStatusStats = () => {
    const stats = students.reduce(
      (acc, student) => {
        acc[student.feeStatus]++;
        return acc;
      },
      { paid: 0, pending: 0, overdue: 0 }
    );
    return stats;
  };

  const getTeacherStats = () => {
    const totalSalary = teachers.reduce((sum, teacher) => sum + teacher.salary, 0);
    const averageSalary = teachers.length > 0 ? totalSalary / teachers.length : 0;
    
    const subjects = teachers.reduce((acc: Record<string, number>, teacher) => {
      acc[teacher.subject] = (acc[teacher.subject] || 0) + 1;
      return acc;
    }, {});

    return {
      totalSalary,
      averageSalary,
      subjects: Object.entries(subjects).map(([subject, count]) => ({ subject, count }))
    };
  };

  const financialData = calculateFinancialData();
  const studentStats = getStudentStatusStats();
  const teacherStats = getTeacherStats();

  const StatCard = ({ 
    title, 
    value, 
    change, 
    icon: Icon, 
    color 
  }: { 
    title: string; 
    value: string; 
    change?: string; 
    icon: any; 
    color: string; 
  }) => (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className="text-green-600 text-sm flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {change}
            </p>
          )}
        </div>
        <Icon className="h-8 w-8" style={{ color }} />
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <div className="flex space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Monthly Revenue"
          value={`$${financialData.monthlyFeeRevenue.toLocaleString()}`}
          change="+12% vs last month"
          icon={DollarSign}
          color="#10B981"
        />
        <StatCard
          title="Monthly Expenses"
          value={`$${financialData.monthlyExpenses.toLocaleString()}`}
          change="+3% vs last month"
          icon={BarChart3}
          color="#EF4444"
        />
        <StatCard
          title="Net Profit"
          value={`$${financialData.netProfit.toLocaleString()}`}
          change="+18% vs last month"
          icon={TrendingUp}
          color={financialData.netProfit >= 0 ? "#10B981" : "#EF4444"}
        />
        <StatCard
          title="Collection Rate"
          value={`${financialData.collectionRate.toFixed(1)}%`}
          icon={BarChart3}
          color="#3B82F6"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Student Status Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Fee Status Distribution</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-green-600 font-medium">Paid ({studentStats.paid})</span>
              <div className="flex items-center flex-1 ml-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(studentStats.paid / students.length) * 100}%` }}
                  ></div>
                </div>
                <span className="ml-2 text-sm text-gray-600">
                  {((studentStats.paid / students.length) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-yellow-600 font-medium">Pending ({studentStats.pending})</span>
              <div className="flex items-center flex-1 ml-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full" 
                    style={{ width: `${(studentStats.pending / students.length) * 100}%` }}
                  ></div>
                </div>
                <span className="ml-2 text-sm text-gray-600">
                  {((studentStats.pending / students.length) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-red-600 font-medium">Overdue ({studentStats.overdue})</span>
              <div className="flex items-center flex-1 ml-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full" 
                    style={{ width: `${(studentStats.overdue / students.length) * 100}%` }}
                  ></div>
                </div>
                <span className="ml-2 text-sm text-gray-600">
                  {((studentStats.overdue / students.length) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Teacher Subject Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Teacher Distribution by Subject</h3>
          <div className="space-y-3">
            {teacherStats.subjects.map(({ subject, count }) => (
              <div key={subject} className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">{subject}</span>
                <div className="flex items-center">
                  <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                    {count} teacher{count !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between">
              <span className="text-gray-600">Average Salary:</span>
              <span className="font-semibold">${teacherStats.averageSalary.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Fee Payments</h3>
          <div className="space-y-3">
            {feePayments.slice(-5).reverse().map(payment => (
              <div key={payment.id} className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div>
                  <div className="font-medium text-sm">{payment.studentName}</div>
                  <div className="text-xs text-gray-500">{new Date(payment.paymentDate).toLocaleDateString()}</div>
                </div>
                <div className="font-medium text-green-600">+${payment.amount}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Salary Payments</h3>
          <div className="space-y-3">
            {salaryPayments.slice(-5).reverse().map(payment => (
              <div key={payment.id} className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                <div>
                  <div className="font-medium text-sm">{payment.teacherName}</div>
                  <div className="text-xs text-gray-500">{payment.month} {payment.year}</div>
                </div>
                <div className="font-medium text-red-600">-${payment.amount.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;