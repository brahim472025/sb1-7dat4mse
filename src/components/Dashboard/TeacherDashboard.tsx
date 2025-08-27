import React from 'react';
import { Users, BookOpen, ClipboardList, MessageSquare, Calendar, CheckCircle } from 'lucide-react';

const TeacherDashboard: React.FC = () => {
  const stats = [
    { title: 'فصولي', value: '3', icon: Users, color: 'bg-blue-500' },
    { title: 'إجمالي الطلاب', value: '95', icon: Users, color: 'bg-green-500' },
    { title: 'الواجبات المرسلة', value: '24', icon: BookOpen, color: 'bg-purple-500' },
    { title: 'الرسائل الجديدة', value: '8', icon: MessageSquare, color: 'bg-orange-500' }
  ];

  const myClasses = [
    { name: 'الصف العاشر - أ', students: 32, subject: 'الرياضيات', nextClass: '08:00 ص' },
    { name: 'الصف التاسع - ب', students: 28, subject: 'الرياضيات', nextClass: '10:30 ص' },
    { name: 'الصف الحادي عشر - ج', students: 35, subject: 'الرياضيات', nextClass: '01:00 م' }
  ];

  const recentHomework = [
    { title: 'تمارين الجبر - الفصل الثالث', class: 'الصف العاشر - أ', dueDate: '2024-01-20', submitted: 28, total: 32 },
    { title: 'مسائل الهندسة', class: 'الصف التاسع - ب', dueDate: '2024-01-18', submitted: 25, total: 28 },
    { title: 'اختبار الوحدة الرابعة', class: 'الصف الحادي عشر - ج', dueDate: '2024-01-22', submitted: 30, total: 35 }
  ];

  const todaysSchedule = [
    { time: '08:00 - 08:45', subject: 'رياضيات', class: 'الصف العاشر - أ', room: 'قاعة 205' },
    { time: '10:30 - 11:15', subject: 'رياضيات', class: 'الصف التاسع - ب', room: 'قاعة 201' },
    { time: '01:00 - 01:45', subject: 'رياضيات', class: 'الصف الحادي عشر - ج', room: 'قاعة 203' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">أهلاً وسهلاً أستاذ أحمد</h1>
        <p className="text-gray-600">إليك ملخص عن فصولك وأنشطتك اليوم</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Classes */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">فصولي</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {myClasses.map((classItem, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium text-gray-900">{classItem.name}</h3>
                      <p className="text-sm text-gray-600">{classItem.subject}</p>
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {classItem.students} طالب
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 ml-1" />
                    الحصة التالية: {classItem.nextClass}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">جدول اليوم</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {todaysSchedule.map((schedule, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{schedule.subject}</p>
                    <p className="text-sm text-gray-600">{schedule.class}</p>
                    <p className="text-xs text-gray-500">{schedule.room}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">{schedule.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Homework Status */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">حالة الواجبات</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentHomework.map((homework, index) => (
              <div key={index} className="border rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">{homework.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{homework.class}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">تاريخ التسليم: {homework.dueDate}</span>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 ml-1" />
                    <span className="text-green-600 font-medium">
                      {homework.submitted}/{homework.total}
                    </span>
                  </div>
                </div>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(homework.submitted / homework.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">إجراءات سريعة</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200 text-center">
            <ClipboardList className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-blue-700">تسجيل الحضور</span>
          </button>
          <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 text-center">
            <BookOpen className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-green-700">إضافة واجب</span>
          </button>
          <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200 text-center">
            <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-purple-700">إدخال الدرجات</span>
          </button>
          <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors duration-200 text-center">
            <MessageSquare className="w-6 h-6 text-orange-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-orange-700">إرسال رسالة</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;