import React from 'react';
import { Users, GraduationCap, MessageSquare, TrendingUp, Calendar, Bell } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = [
    { title: 'إجمالي الطلاب', value: '1,245', icon: Users, color: 'bg-blue-500', change: '+12%' },
    { title: 'المعلمون', value: '84', icon: GraduationCap, color: 'bg-green-500', change: '+3%' },
    { title: 'الفصول النشطة', value: '32', icon: Calendar, color: 'bg-purple-500', change: '0%' },
    { title: 'الرسائل اليوم', value: '156', icon: MessageSquare, color: 'bg-orange-500', change: '+18%' }
  ];

  const recentActivities = [
    { action: 'تم تسجيل طالب جديد', user: 'أحمد محمد علي', time: 'منذ 5 دقائق', type: 'success' },
    { action: 'إضافة معلم جديد', user: 'فاطمة أحمد', time: 'منذ 15 دقيقة', type: 'info' },
    { action: 'تحديث درجات الفصل', user: 'محمد يوسف', time: 'منذ 30 دقيقة', type: 'warning' },
    { action: 'رسالة من ولي أمر', user: 'سارة محمود', time: 'منذ ساعة', type: 'info' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">أهلاً وسهلاً بك في لوحة التحكم</h1>
        <p className="text-gray-600">نظرة شاملة على إحصاءات المدرسة وآخر الأنشطة</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <span className={`inline-flex items-center text-sm font-medium mt-1 ${
                  stat.change.startsWith('+') ? 'text-green-600' : 
                  stat.change.startsWith('-') ? 'text-red-600' : 'text-gray-600'
                }`}>
                  <TrendingUp className="w-4 h-4 ml-1" />
                  {stat.change}
                </span>
              </div>
              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">آخر الأنشطة</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 space-x-reverse">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.user}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">إجراءات سريعة</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              <button className="w-full text-right p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200 flex items-center">
                <Users className="w-5 h-5 text-blue-600 ml-3" />
                <span className="text-blue-700 font-medium">إضافة مستخدم جديد</span>
              </button>
              <button className="w-full text-right p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 flex items-center">
                <Bell className="w-5 h-5 text-green-600 ml-3" />
                <span className="text-green-700 font-medium">إرسال إشعار عام</span>
              </button>
              <button className="w-full text-right p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200 flex items-center">
                <Calendar className="w-5 h-5 text-purple-600 ml-3" />
                <span className="text-purple-700 font-medium">إضافة حدث للتقويم</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">نسبة الحضور الأسبوعي</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">رسم بياني لنسبة الحضور</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">توزيع الطلاب حسب الصفوف</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">رسم بياني للتوزيع</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;