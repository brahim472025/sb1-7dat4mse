import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  Users, 
  GraduationCap, 
  MessageSquare, 
  Calendar, 
  FileText,
  Settings,
  BookOpen,
  UserCheck,
  ClipboardList,
  Bell
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  const getMenuItems = () => {
    if (user?.role === 'admin') {
      return [
        { icon: Home, label: 'لوحة التحكم', path: '/' },
        { icon: Users, label: 'إدارة المستخدمين', path: '/users' },
        { icon: GraduationCap, label: 'إدارة الفصول', path: '/classes' },
        { icon: MessageSquare, label: 'الرسائل', path: '/messages' },
        { icon: Calendar, label: 'التقويم المدرسي', path: '/calendar' },
        { icon: FileText, label: 'التقارير', path: '/reports' },
        { icon: Bell, label: 'الإشعارات', path: '/notifications' },
        { icon: Settings, label: 'الإعدادات', path: '/settings' }
      ];
    } else if (user?.role === 'teacher') {
      return [
        { icon: Home, label: 'لوحة التحكم', path: '/' },
        { icon: GraduationCap, label: 'فصولي', path: '/my-classes' },
        { icon: UserCheck, label: 'تسجيل الحضور', path: '/attendance' },
        { icon: ClipboardList, label: 'الدرجات', path: '/grades' },
        { icon: BookOpen, label: 'الواجبات', path: '/homework' },
        { icon: MessageSquare, label: 'الرسائل', path: '/messages' },
        { icon: FileText, label: 'مكتبة الملفات', path: '/library' }
      ];
    } else {
      return [
        { icon: Home, label: 'لوحة التحكم', path: '/' },
        { icon: GraduationCap, label: 'أبنائي', path: '/children' },
        { icon: ClipboardList, label: 'الدرجات', path: '/grades' },
        { icon: UserCheck, label: 'الحضور والغياب', path: '/attendance' },
        { icon: BookOpen, label: 'الواجبات', path: '/homework' },
        { icon: MessageSquare, label: 'الرسائل', path: '/messages' },
        { icon: Calendar, label: 'المواعيد', path: '/appointments' }
      ];
    }
  };

  return (
    <div className="w-64 bg-white shadow-lg h-full border-l border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 text-center">مدرستي</h2>
        <p className="text-sm text-gray-600 text-center mt-1">{user?.name}</p>
      </div>
      
      <nav className="mt-6">
        {getMenuItems().map((item, index) => (
          <a
            key={index}
            href={item.path}
            className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 group"
          >
            <item.icon className="w-5 h-5 ml-3 group-hover:text-blue-600" />
            <span className="text-right">{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;