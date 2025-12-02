
import React, { useState, useEffect } from 'react';
import { 
    Eye, PlayCircle, PauseCircle, CheckCircle, 
    AlertTriangle, FileText, Calendar, ArrowLeft,
    Plane, Wind, MapPin, Activity, Image as ImageIcon, Volume2
} from 'lucide-react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
    LineChart, Line
} from 'recharts';
import { 
    MissingStatRecord, NoiseEventRecord, RecognitionRecord,
    NoiseRecord
} from '../types';
import { 
    generateMissingStats, generateNoiseEvents, generateRecognitionData, generateNoiseData 
} from '../services/mockData';

// --- Pagination Component ---
const Pagination = ({ total }: { total: number }) => (
    <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-sm text-slate-500 rounded-b-lg">
        <div className="flex items-center gap-4">
            <span>共 {total} 条数据</span>
            <select className="bg-white border border-slate-300 rounded px-2 py-1 text-xs outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer hover:border-blue-400">
                <option>100 条/页</option>
                <option>50 条/页</option>
                <option>200 条/页</option>
            </select>
        </div>
        <div className="flex gap-2">
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50 transition">上一页</button>
            <button className="px-3 py-1 border rounded bg-blue-600 text-white shadow-sm">1</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600 transition">2</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600 transition">3</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600 transition">...</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50 transition">下一页</button>
        </div>
    </div>
);

// --- Missing Data Statistics ---

export const MissingDataStats = () => {
    const [stats, setStats] = useState<MissingStatRecord[]>([]);

    useEffect(() => {
        setStats(generateMissingStats());
    }, []);

    return (
        <div className="space-y-6">
            {/* Filter */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex flex-wrap gap-4 items-end">
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase">站点</label>
                    <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-48 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition hover:border-blue-400"><option>全部站点</option></select>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase">时间范围</label>
                    <div className="flex items-center bg-white border border-slate-300 rounded-md px-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 shadow-sm transition hover:border-blue-400">
                        <Calendar className="w-4 h-4 text-slate-400 mr-2" />
                        <input type="datetime-local" step="60" className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" />
                        <span className="text-slate-400 px-2">-</span>
                        <input type="datetime-local" step="60" className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                     <label className="text-xs font-semibold text-slate-500 uppercase">时间类型</label>
                     <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-32 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition hover:border-blue-400">
                         <option>小时值</option>
                         <option>日均值</option>
                     </select>
                </div>
                <button 
                    onClick={() => setStats(generateMissingStats())}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-sm transition shadow-md hover:shadow-lg active:scale-95"
                >
                    查询
                </button>
            </div>

            {/* Stats Table */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                            <tr>
                                <th className="px-6 py-4">站点名称</th>
                                <th className="px-6 py-4">数据获取率 (%)</th>
                                <th className="px-6 py-4">应采集数</th>
                                <th className="px-6 py-4">实际采集数</th>
                                <th className="px-6 py-4">缺失数</th>
                                <th className="px-6 py-4">操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {stats.map(row => (
                                <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-3 font-medium">{row.siteName}</td>
                                    <td className="px-6 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                <div className={`h-full ${row.captureRate > 90 ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: `${row.captureRate}%` }}></div>
                                            </div>
                                            <span className={row.captureRate > 90 ? 'text-emerald-700' : 'text-red-700'}>{row.captureRate}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-3">{row.shouldCollect}</td>
                                    <td className="px-6 py-3">{row.actualCollect}</td>
                                    <td className="px-6 py-3 font-bold text-red-600">{row.missing}</td>
                                    <td className="px-6 py-3">
                                        <button className="text-blue-600 hover:text-blue-800 font-medium">详情</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination total={stats.length} />
            </div>
        </div>
    );
};

// --- Noise Event Detail View ---
const NoiseEventDetail = ({ event, onBack }: { event: NoiseEventRecord, onBack: () => void }) => {
    // Mock Data for Charts
    const timeData = Array.from({ length: 20 }, (_, i) => ({
        time: `${i}s`,
        value: 50 + Math.random() * 40
    }));

    const spectrumData = [
        { name: '12.5', value: 45 }, { name: '25', value: 50 }, { name: '50', value: 55 },
        { name: '100', value: 70 }, { name: '200', value: 85 }, { name: '400', value: 90 },
        { name: '800', value: 88 }, { name: '1k', value: 82 }, { name: '2k', value: 75 },
        { name: '4k', value: 60 }, { name: '8k', value: 50 }, { name: '16k', value: 40 },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Header */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition text-slate-600">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            事件详情: {event.flightCode}
                            <span className={`px-2 py-0.5 rounded text-xs font-normal border ${event.status === 'Effective' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                                {event.status === 'Effective' ? '有效事件' : '无效事件'}
                            </span>
                        </h2>
                        <p className="text-xs text-slate-500">监测时间: {event.time}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm rounded hover:bg-slate-50 transition">下载报告</button>
                    <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition">导出原始数据</button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-center">
                    <span className="text-xs text-slate-500 uppercase mb-1">持续时长</span>
                    <span className="text-2xl font-bold text-slate-800">{event.duration} <span className="text-sm font-normal text-slate-400">s</span></span>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-center">
                    <span className="text-xs text-slate-500 uppercase mb-1">最大声级 Lmax</span>
                    <span className="text-2xl font-bold text-blue-600">{event.lmax} <span className="text-sm font-normal text-slate-400">dB</span></span>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-center">
                    <span className="text-xs text-slate-500 uppercase mb-1">等效声级 Leq</span>
                    <span className="text-2xl font-bold text-slate-800">{event.leq} <span className="text-sm font-normal text-slate-400">dB</span></span>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-center">
                    <span className="text-xs text-slate-500 uppercase mb-1">暴露声级 LE</span>
                    <span className="text-2xl font-bold text-slate-800">{(event.leq + 2.5).toFixed(1)} <span className="text-sm font-normal text-slate-400">dB</span></span>
                </div>
            </div>

            {/* Info & Media */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Info Tables */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                            <Plane className="w-4 h-4 text-slate-500" />
                            <h3 className="text-sm font-bold text-slate-700">航班信息</h3>
                        </div>
                        <div className="p-4 grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                            <div className="flex justify-between border-b border-slate-50 pb-2">
                                <span className="text-slate-500">航班号</span>
                                <span className="font-medium">{event.flightCode}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-50 pb-2">
                                <span className="text-slate-500">机型</span>
                                <span className="font-medium">Boeing 737-800</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-50 pb-2">
                                <span className="text-slate-500">高度</span>
                                <span className="font-medium">450m</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-50 pb-2">
                                <span className="text-slate-500">速度</span>
                                <span className="font-medium">280km/h</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-50 pb-2">
                                <span className="text-slate-500">起降状态</span>
                                <span className="font-medium">进近</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-50 pb-2">
                                <span className="text-slate-500">跑道</span>
                                <span className="font-medium">15L</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                         <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                            <Wind className="w-4 h-4 text-slate-500" />
                            <h3 className="text-sm font-bold text-slate-700">环境信息</h3>
                        </div>
                        <div className="p-4 grid grid-cols-3 gap-4 text-sm">
                             <div className="text-center p-3 bg-slate-50 rounded">
                                 <span className="block text-slate-500 text-xs mb-1">风速</span>
                                 <span className="font-bold text-slate-800">2.4 m/s</span>
                             </div>
                             <div className="text-center p-3 bg-slate-50 rounded">
                                 <span className="block text-slate-500 text-xs mb-1">风向</span>
                                 <span className="font-bold text-slate-800">SE (135°)</span>
                             </div>
                             <div className="text-center p-3 bg-slate-50 rounded">
                                 <span className="block text-slate-500 text-xs mb-1">湿度</span>
                                 <span className="font-bold text-slate-800">65%</span>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Right: Multimedia */}
                <div className="space-y-6">
                    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                         <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                            <ImageIcon className="w-4 h-4 text-slate-500" />
                            <h3 className="text-sm font-bold text-slate-700">现场抓拍</h3>
                        </div>
                        <div className="aspect-video bg-slate-200 flex items-center justify-center relative group cursor-pointer">
                            <div className="text-slate-400 flex flex-col items-center">
                                <Plane className="w-12 h-12 opacity-20" />
                                <span className="text-xs mt-2">点击查看大图</span>
                            </div>
                            <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center transition-all">
                                <Eye className="text-white w-8 h-8" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                         <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                            <Volume2 className="w-4 h-4 text-slate-500" />
                            <h3 className="text-sm font-bold text-slate-700">事件录音</h3>
                        </div>
                        <div className="p-4">
                            <div className="bg-slate-100 rounded-full h-10 flex items-center px-4 gap-3">
                                <button className="text-slate-600 hover:text-blue-600">
                                    <PlayCircle className="w-6 h-6" />
                                </button>
                                <div className="h-1 bg-slate-300 flex-1 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-1/3"></div>
                                </div>
                                <span className="text-xs text-slate-500 font-mono">00:12/00:35</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200 h-80">
                     <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-blue-500" />
                        事件声级变化曲线 (Time History)
                    </h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={timeData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} domain={['dataMin - 10', 'dataMax + 10']} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200 h-80">
                     <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-emerald-500" />
                        1/3 倍频程频谱图 (1/3 Octave Spectrum)
                    </h3>
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={spectrumData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                            <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

// --- Noise Event Query (Airport) ---

export const NoiseEventQuery = () => {
    const [events, setEvents] = useState<NoiseEventRecord[]>([]);
    const [selectedEvent, setSelectedEvent] = useState<NoiseEventRecord | null>(null);
    
    useEffect(() => {
        setEvents(generateNoiseEvents(12));
    }, []);

    // Return Detail View if an event is selected
    if (selectedEvent) {
        return <NoiseEventDetail event={selectedEvent} onBack={() => setSelectedEvent(null)} />;
    }

    return (
        <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                <div className="flex flex-wrap gap-4 items-end mb-4">
                    <div className="flex flex-col gap-1 w-48">
                        <label className="text-xs font-semibold text-slate-500 uppercase">区域</label>
                        <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-full outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition hover:border-blue-400"><option>全部区域</option></select>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">日期范围</label>
                        <div className="flex items-center bg-white border border-slate-300 rounded-md px-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 shadow-sm transition hover:border-blue-400">
                            <Calendar className="w-4 h-4 text-slate-400 mr-2" />
                            <input type="datetime-local" step="60" className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" />
                            <span className="text-slate-400 px-2">-</span>
                            <input type="datetime-local" step="60" className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1 w-48">
                        <label className="text-xs font-semibold text-slate-500 uppercase">数据有效性</label>
                        <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-full outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition hover:border-blue-400"><option>全部</option><option>有效</option><option>无效</option></select>
                    </div>
                    
                    <div className="flex-1"></div>

                    <div className="flex gap-2">
                        <button onClick={() => setEvents(generateNoiseEvents(12))} className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm hover:bg-blue-700 transition shadow-md hover:shadow-lg active:scale-95">查询</button>
                        <button className="bg-slate-100 text-slate-700 px-5 py-2 rounded-md text-sm hover:bg-slate-200 transition shadow-sm hover:shadow active:scale-95">重置</button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map(evt => (
                    <div key={evt.id} className="bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition p-5 cursor-pointer hover:border-blue-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-800 text-lg group-hover:text-blue-600 transition">{evt.flightCode}</h3>
                                <p className="text-xs text-slate-500">{evt.time}</p>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${evt.status === 'Effective' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                {evt.status === 'Effective' ? '有效事件' : '无效事件'}
                            </span>
                        </div>
                        <div className="space-y-3 mb-4">
                             <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">监测站点</span>
                                 <span className="font-medium text-slate-800">{evt.siteName}</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">持续时长</span>
                                 <span className="font-medium text-slate-800">{evt.duration}s</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">Lmax</span>
                                 <span className="font-bold text-blue-600">{evt.lmax} dB</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                 <span className="text-slate-500">Leq</span>
                                 <span className="font-bold text-slate-700">{evt.leq} dB</span>
                             </div>
                        </div>
                        <button 
                            onClick={() => setSelectedEvent(evt)}
                            className="w-full border border-slate-300 text-slate-700 py-2 rounded text-sm hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition flex items-center justify-center gap-2"
                        >
                            <FileText className="w-4 h-4" /> 查看详情 & 图表
                        </button>
                    </div>
                ))}
            </div>
            
            {/* Pagination for Cards */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                <Pagination total={events.length} />
            </div>
        </div>
    );
};

// --- Sound Recognition ---

export const SoundRecognition = () => {
    const [records, setRecords] = useState<RecognitionRecord[]>([]);
    const [playingId, setPlayingId] = useState<string | null>(null);

    useEffect(() => {
        setRecords(generateRecognitionData(10));
    }, []);

    const togglePlay = (id: string) => {
        if (playingId === id) {
            setPlayingId(null);
        } else {
            setPlayingId(id);
            // Simulate audio duration
            setTimeout(() => setPlayingId(null), 3000);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-800">声识别数据核对</h3>
                    <div className="flex gap-2">
                        <button className="border px-4 py-2 rounded text-sm hover:bg-slate-50 transition">批量导出</button>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 mb-6 items-end">
                    <div className="flex flex-col gap-1">
                         <label className="text-xs font-semibold text-slate-500 uppercase">站点选择</label>
                         <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-48 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition hover:border-blue-400"><option>全部站点</option></select>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">时间范围</label>
                        <div className="flex items-center bg-white border border-slate-300 rounded-md px-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 shadow-sm transition hover:border-blue-400">
                            <Calendar className="w-4 h-4 text-slate-400 mr-2" />
                            <input type="datetime-local" step="60" className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" />
                            <span className="text-slate-400 px-2">-</span>
                            <input type="datetime-local" step="60" className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" />
                        </div>
                    </div>

                    <button onClick={() => setRecords(generateRecognitionData(10))} className="bg-blue-600 text-white px-6 py-2 rounded-md text-sm hover:bg-blue-700 transition shadow-md hover:shadow-lg active:scale-95">查询</button>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                                <tr>
                                    <th className="px-6 py-4">时间</th>
                                    <th className="px-6 py-4">站点</th>
                                    <th className="px-6 py-4">系统识别类型</th>
                                    <th className="px-6 py-4">Leq (dB)</th>
                                    <th className="px-6 py-4">音频</th>
                                    <th className="px-6 py-4">核对状态</th>
                                    <th className="px-6 py-4">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {records.map((rec) => (
                                    <tr key={rec.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-3 text-slate-500 font-mono">{rec.time}</td>
                                        <td className="px-6 py-3 font-medium">{rec.siteName}</td>
                                        <td className="px-6 py-3">
                                            <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">{rec.type}</span>
                                        </td>
                                        <td className="px-6 py-3 font-bold text-slate-700">{rec.leq}</td>
                                        <td className="px-6 py-3">
                                            {rec.hasAudio ? (
                                                <button 
                                                    onClick={() => togglePlay(rec.id)}
                                                    className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded transition ${playingId === rec.id ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                                >
                                                    {playingId === rec.id ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                                                    {playingId === rec.id ? '播放中...' : '试听'}
                                                </button>
                                            ) : (
                                                <span className="text-slate-400 text-xs">无录音</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-3">
                                            {rec.status === 'Verified' ? (
                                                <span className="text-emerald-600 text-xs flex items-center gap-1"><CheckCircle className="w-3 h-3"/> 已核对</span>
                                            ) : (
                                                <span className="text-amber-600 text-xs flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> 待核对</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="flex gap-2">
                                                <button className="text-blue-600 hover:text-blue-800 text-xs font-medium">核对</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Pagination total={records.length} />
                </div>
            </div>
        </div>
    );
};
