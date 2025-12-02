
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { AlertTriangle, Clock, Download, Search, Calendar } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const ALARM_TYPES = [
  { name: '施工噪声', value: 400 },
  { name: '交通噪声', value: 300 },
  { name: '工业噪声', value: 200 },
  { name: '社会生活', value: 150 },
];

const TIME_DISTRIBUTION = [
  { name: '0-30min', value: 65 },
  { name: '30min-1h', value: 20 },
  { name: '1h-24h', value: 10 },
  { name: '>24h', value: 5 },
];

const TREND_DATA = [
  { day: '周一', 昼间: 40, 夜间: 24 },
  { day: '周二', 昼间: 30, 夜间: 18 },
  { day: '周三', 昼间: 50, 夜间: 35 },
  { day: '周四', 昼间: 27, 夜间: 15 },
  { day: '周五', 昼间: 68, 夜间: 45 },
  { day: '周六', 昼间: 23, 夜间: 60 },
  { day: '周日', 昼间: 34, 夜间: 55 },
];

const TOP_SITES = [
  { name: '中心公园站', count: 120 },
  { name: '深南大道站', count: 98 },
  { name: '工业园B站', count: 86 },
  { name: '居民小区A站', count: 75 },
  { name: '商业街C站', count: 65 },
];

export const AlarmAnalysis = () => {
    return (
        <div className="space-y-6">
            {/* Header & Filters */}
            <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-4">
                     <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <AlertTriangle className="w-6 h-6 text-amber-500" />
                        告警分析概览
                    </h2>
                    <button className="bg-emerald-600 text-white px-4 py-2 rounded-md text-sm hover:bg-emerald-700 flex items-center gap-2 transition shadow-sm font-medium">
                         <Download className="w-4 h-4"/>
                         导出报表
                    </button>
                </div>

                <div className="flex flex-wrap gap-4 items-end">
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">时间范围</label>
                        <div className="flex items-center bg-white border border-slate-300 rounded-md px-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
                            <Calendar className="w-4 h-4 text-slate-400 mr-2" />
                            <input 
                                type="date" 
                                className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-36" 
                            />
                            <span className="text-slate-400 px-1">-</span>
                            <input 
                                type="date" 
                                className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-36" 
                            />
                        </div>
                    </div>

                    <button className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm hover:bg-blue-700 transition shadow-sm font-medium flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        查询
                    </button>
                    
                    <div className="flex-1"></div>

                    {/* Quick Selectors */}
                    <div className="flex bg-slate-100 p-1 rounded-md">
                        <button className="px-3 py-1 text-xs font-medium rounded bg-white text-blue-700 shadow-sm">近7天</button>
                        <button className="px-3 py-1 text-xs font-medium rounded text-slate-500 hover:text-slate-700 transition">近30天</button>
                        <button className="px-3 py-1 text-xs font-medium rounded text-slate-500 hover:text-slate-700 transition">本月</button>
                    </div>
                </div>
            </div>

            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-slate-500 font-medium">总告警数量</h3>
                        <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">+12.5%</span>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">1,245</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-slate-500 font-medium">平均处理时长</h3>
                        <Clock className="w-4 h-4 text-slate-400" />
                    </div>
                    <p className="text-3xl font-bold text-slate-800">25 <span className="text-sm font-normal text-slate-500">分钟</span></p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-slate-500 font-medium">告警解决率</h3>
                        <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">Target: 95%</span>
                    </div>
                    <p className="text-3xl font-bold text-emerald-600">96.2%</p>
                </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-80">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">昼夜间告警趋势</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={TREND_DATA}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                            <YAxis stroke="#64748b" fontSize={12} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="昼间" stroke="#f59e0b" strokeWidth={2} />
                            <Line type="monotone" dataKey="夜间" stroke="#3b82f6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-80">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">办件处理时长分布</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={TIME_DISTRIBUTION}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {TIME_DISTRIBUTION.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend layout="vertical" verticalAlign="middle" align="right" />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-96">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">高发站点 TOP 10</h3>
                    <div className="flex flex-col gap-3 overflow-y-auto h-[300px] pr-2">
                        {TOP_SITES.map((site, index) => (
                            <div key={site.name} className="flex items-center gap-4 p-3 rounded bg-slate-50 hover:bg-slate-100 transition">
                                <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${index < 3 ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                                    {index + 1}
                                </span>
                                <span className="flex-1 font-medium text-slate-700">{site.name}</span>
                                <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500" style={{ width: `${(site.count / 150) * 100}%` }}></div>
                                </div>
                                <span className="text-sm font-bold text-slate-800 w-12 text-right">{site.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 h-96">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">告警类型分布</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ALARM_TYPES} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                            <XAxis type="number" stroke="#64748b" fontSize={12} />
                            <YAxis dataKey="name" type="category" stroke="#64748b" width={80} fontSize={12} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#8884d8" radius={[0, 4, 4, 0]}>
                                {ALARM_TYPES.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
