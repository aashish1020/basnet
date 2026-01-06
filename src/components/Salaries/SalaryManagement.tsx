import React, { useState } from 'react';
import { Search, DollarSign, Calendar, CheckCircle } from 'lucide-react';
import { Teacher, SalaryPayment } from '../../types';

interface SalaryManagementProps {
  teachers: Teacher[];
  salaryPayments: SalaryPayment[];
  onPaySalary: (payment: Omit<SalaryPayment, 'id'>) => void;
  onUpdateTeacherSalary: (teacherId: number, lastSalaryDate: string) => void;
}

const SalaryManagement: React.FC<SalaryManagementProps> = ({
  teachers,
  salaryPayments,
  onPaySalary,
  onUpdateTeacherSalary
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [paymentData, setPaymentData] = useState({
    month: new Date().toLocaleString('default', { month: 'long' }),
    year: new Date().getFullYear(),
    amount: '',
    bonus: ''
  });

  const filteredTeachers = teachers.filter(teacher =>
    teacher.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSalaryPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeacher) return;

    const totalAmount = Number(paymentData.amount) + Number(paymentData.bonus || 0);
    const payment: Omit<SalaryPayment, 'id'> = {
      teacherId: selectedTeacher.id,
      teacherName: `${selectedTeacher.firstName} ${selectedTeacher.lastName}`,
      amount: totalAmount,
      paymentDate: new Date().toISOString().split('T')[0],
      month: paymentData.month,
      year: paymentData.year
    };

    onPaySalary(payment);
    onUpdateTeacherSalary(selectedTeacher.id, new Date().toISOString().split('T')[0]);
    
    setShowModal(false);
    setSelectedTeacher(null);
    setPaymentData({
      month: new Date().toLocaleString('default', { month: 'long' }),
      year: new Date().getFullYear(),
      amount: '',
      bonus: ''
    });
  };

  const openSalaryModal = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setPaymentData({ 
      ...paymentData,
      amount: teacher.salary.toString()
    });
    setShowModal(true);
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      paid: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800'
    };
    return badges[status as keyof typeof badges] || badges.pending;
  };

  const isCurrentMonthPaid = (teacher: Teacher) => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const lastPayment = salaryPayments
      .filter(p => p.teacherId === teacher.id)
      .find(p => {
        const paymentDate = new Date(p.paymentDate);
        return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
      });
    return !!lastPayment;
  };

  const recentPayments = salaryPayments.slice(-5).reverse();
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Salary Management</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Teacher Salary Status</h2>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search teachers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monthly Salary</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTeachers.map((teacher) => {
                    const isPaid = isCurrentMonthPaid(teacher);
                    
                    return (
                      <tr key={teacher.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {teacher.firstName} {teacher.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{teacher.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {teacher.subject}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            ${teacher.salary.toLocaleString()}
                          </div>
                          {teacher.lastSalaryDate && (
                            <div className="text-sm text-gray-500">
                              Last: {new Date(teacher.lastSalaryDate).toLocaleDateString()}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {isPaid ? (
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Paid
                            </span>
                          ) : (
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => openSalaryModal(teacher)}
                            className={`px-3 py-1 rounded-md text-sm flex items-center ${
                              isPaid 
                                ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                          >
                            <DollarSign className="h-3 w-3 mr-1" />
                            {isPaid ? 'Pay Again' : 'Pay Salary'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Payments</h2>
          <div className="space-y-4">
            {recentPayments.length > 0 ? (
              recentPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-sm text-gray-900">{payment.teacherName}</div>
                    <div className="text-xs text-gray-500">{payment.month} {payment.year}</div>
                    <div className="text-xs text-gray-500">{new Date(payment.paymentDate).toLocaleDateString()}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-blue-600">${payment.amount.toLocaleString()}</div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No recent payments</p>
            )}
          </div>
        </div>
      </div>

      {showModal && selectedTeacher && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Pay Salary
            </h3>
            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
              <div className="text-sm font-medium text-blue-900">
                {selectedTeacher.firstName} {selectedTeacher.lastName}
              </div>
              <div className="text-sm text-blue-700">
                Subject: {selectedTeacher.subject} | Base Salary: ${selectedTeacher.salary.toLocaleString()}
              </div>
            </div>
            <form onSubmit={handleSalaryPayment} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Month
                  </label>
                  <select
                    value={paymentData.month}
                    onChange={(e) => setPaymentData({ ...paymentData, month: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    {months.map(month => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Year
                  </label>
                  <input
                    type="number"
                    min="2020"
                    max="2030"
                    value={paymentData.year}
                    onChange={(e) => setPaymentData({ ...paymentData, year: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Salary Amount
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bonus (Optional)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={paymentData.bonus}
                  onChange={(e) => setPaymentData({ ...paymentData, bonus: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="0.00"
                />
              </div>
              {paymentData.bonus && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-sm text-green-800">
                    Total Payment: ${(Number(paymentData.amount) + Number(paymentData.bonus)).toLocaleString()}
                  </div>
                </div>
              )}
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  Pay Salary
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalaryManagement;