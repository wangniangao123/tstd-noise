
import React from 'react';
import { ViewType } from '../types';
import { 
  BarChart3, 
  Activity, 
  Car, 
  CloudSun, 
  Radio, 
  FileX, 
  Plane, 
  Ear, 
  Menu,
  Bell
} from 'lucide-react';

interface LayoutProps {
  currentView: ViewType;
  onChangeView: (view: ViewType) => void;
  children: React.ReactNode;
}

const MENU_ITEMS = [
  { id: ViewType.NOISE_QUERY, label: '噪声数据查询', icon: Activity },
  { id: ViewType.TRAFFIC_QUERY, label: '车流量数据查询', icon: Car },
  { id: ViewType.WEATHER_QUERY, label: '气象数据查询', icon: CloudSun },
  { id: ViewType.FREQUENCY_QUERY, label: '噪声频程数据', icon: Radio },
  { id: ViewType.MISSING_STATS, label: '缺数统计', icon: FileX },
  { id: ViewType.NOISE_EVENT_QUERY, label: '噪声事件查询', icon: Plane },
  { id: ViewType.SOUND_RECOGNITION, label: '声识别', icon: Ear },
  { id: ViewType.ALARM_ANALYSIS, label: '告警分析', icon: BarChart3 },
];

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Activity className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-white text-lg tracking-wide">城市声环境</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onChangeView(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
          V1.0.0 © 2025 CitySound
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
          <div className="flex items-center gap-4">
             <button className="lg:hidden p-2 hover:bg-slate-100 rounded">
               <Menu className="w-6 h-6 text-slate-600" />
             </button>
             <h2 className="text-xl font-semibold text-slate-800">
               {MENU_ITEMS.find(m => m.id === currentView)?.label}
             </h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 relative hover:bg-slate-100 rounded-full transition">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
               <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-sm">
                 AD
               </div>
               <span className="text-sm font-medium text-slate-700">Admin User</span>
            </div>
          </div>
        </header>

        {/* Scrollable View Area */}
        <div className="flex-1 overflow-auto p-6 relative">
          {children}
        </div>
      </main>
    </div>
  );
};
