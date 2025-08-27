import React from 'react';
import { GraduationCap, TrendingUp, Calendar, MessageSquare, Clock, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';

const ParentDashboard: React.FC = () => {
  const children = [
    { 
      id: '1',
      name: 'محمد أحمد علي',
      grade: 'الصف العاشر',
      class: 'أ',
      overallGrade: 85,
      attendance: 95,
      avatar: 'M'
    },
    { 
      id: '2',
      name: 'فاطمة أحمد علي',
      grade: 'الصف الثامن',
      class: 'ب',
      overallGrade: 92,
      attendance: 98,
      avatar: 'F'
    }
  ];

  const recentUpdates = [
    { 
      type: 'grade',
      title: 'درجة جديدة - رياضيات',
      student: 'محمد أحمد علي',
      content: 'حصل على 18/20 في اختبار الجبر',
      time: 'منذ ساعتين',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      type: 'homework',
      title: 'واجب جديد - العلوم',
      student: 'فاطمة أحمد علي',
      content: 'تجربة الكيمياء - مطلوب تسليمه غداً',
      time: 'منذ 4 ساعات',
      icon: BookOpen,
      color: 'text-blue-600'
    },
    {
      type: 'attendance',
      title: 'تأخر في الحضور',
      student: 'محمد أحمد علي',
      content: 'وصل متأخراً 15 دقيقة اليوم',
      time: 'اليوم 8:15 ص',
      icon: Clock,
      color: 'text-yellow-600'
    }
  ];

  const upcomingEvents = [
    { title: 'اجتماع أولياء الأمور', date: '2024-01-25', time: '06:00 م' },
    { title: 'امتحان الرياضيات', date: '2024-01-28', time: '08:00 ص', student: 'محمد' },
    { title: 'عرض المشروع العلمي', date: '2024-01-30', time: '10:00 ص', student: 'فاطمة' }
  ];

  const pendingHomework = [
    { title: 'تمارين الرياضيات - الفصل 5', student: 'محمد أحمد علي', dueDate: '2024-01-20', subject: 'رياضيات' },
    { title: 'بحث في التاريخ الإسلامي', student: 'فاطمة أحمد علي', dueDate: '2024-01-22', subject: 'تاريخ' },
    { title: 'تجربة الفيزياء', student: 'محمد أحمد علي', dueDate: '2024-01-24', subject: 'فيزياء' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">أهلاً وسهلاً أم فاطمة</h1>
        <p className="text-gray-600">تابعي أداء أبنائك وآخر الأنشطة المدرسية</p>
      </div>

      {/* Children Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {children.map((child) => (
          <div key={child.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {child.avatar}
              </div>
              <div className="mr-4">
                <h3 className="font-semibold text-gray-900">{child.name}</h3>
                <p className="text-sm text-gray-600">{child.grade} - {child.class}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{child.overallGrade}%</div>
                <div className="text-sm text-gray-600">المعدل العام</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{child.attendance}%</div>
                <div className="text-sm text-gray-600">نسبة الحضور</div>
              </div>
            </div>
            
            <button className="w-full mt-4 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-2 px-4 rounded-lg transition-colors duration-200">
              عرض التفاصيل
            </button>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Updates */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">آخر التحديثات</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentUpdates.map((update, index) => (
                <div key={index} className="flex items-start space-x-4 space-x-reverse p-3 bg-gray-50 rounded-lg">
                  <div className={`p-2 rounded-full bg-white`}>
                    <update.icon className={`w-4 h-4 ${update.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">{update.title}</p>
                    <p className="text-sm text-gray-600">{update.student}</p>
                    <p className="text-sm text-gray-700 mt-1">{update.content}</p>
                    <p className="text-xs text-gray-500 mt-2">{update.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">الأحداث القادمة</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="border-r-4 border-blue-400 pr-3 py-2">
                  <p className="font-medium text-gray-900 text-sm">{event.title}</p>
                  {event.student && (
                    <p className="text-xs text-gray-600 mt-1">{event.student}</p>
                  )}
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Calendar className="w-3 h-3 ml-1" />
                    {event.date} - {event.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Homework Section */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">الواجبات المطلوبة</h2>
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
              {pendingHomework.length} مطلوب
            </span>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pendingHomework.map((homework, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-gray-900 text-sm">{homework.title}</h3>
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                </div>
                <p className="text-xs text-gray-600 mb-2">{homework.student}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{homework.subject}</span>
                  <span className="text-red-600 font-medium">تسليم: {homework.dueDate}</span>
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
            <MessageSquare className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-blue-700">رسالة للمعلم</span>
          </button>
          <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 text-center">
            <Calendar className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-green-700">طلب موعد</span>
          </button>
          <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200 text-center">
            <TrendingUp className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-purple-700">تقرير الأداء</span>
          </button>
          <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors duration-200 text-center">
            <GraduationCap className="w-6 h-6 text-orange-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-orange-700">الدرجات التفصيلية</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;