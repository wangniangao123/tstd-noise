import React, { useState, useEffect } from 'react';
import { 
    Eye, Download, PlayCircle, PauseCircle, CheckCircle, 
    XCircle, AlertTriangle, FileText, Filter
} from 'lucide-react';
import { 
    MissingStatRecord, NoiseEventRecord, RecognitionRecord,
    NoiseRecord
} from '../types';
import { 
    generateMissingStats, generateNoiseEvents, generateRecognitionData, generateNoiseData, getSites 
} from '../services/mockData';

// --- Pagination Component ---
const Pagination = ({ total }: { total: number }) => (
    <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-sm text-slate-500 rounded-b-lg">
        <div className="flex items-center gap-4">
            <span>共 {total} 条数据</span>
            <select className="bg-white border border-slate-300 rounded px-2 py-1 text-xs outline-none focus:ring-2 focus:ring-blue-500">
                <option>100 条/页</option>
                <option>50 条/页</option>
                <option>200 条/页</option>
            </select>
        </div>
        <div className="flex gap-2">
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-50">上一页</button>
            <button className="px-3 py-1 border rounded bg-blue-600 text-white">1</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600">2</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600">3</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600">...</button>
            <button className="px-3 py-1 border rounded bg-white hover:bg-slate-50 text-slate-600">下一页</button>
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
                    <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-48 focus:ring-2 focus:ring-blue-500 outline-none"><option>全部站点</option></select>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase">时间范围</label>
                    <div className="flex items-center gap-2">
                        <input type="datetime-local" className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                        <span className="text-slate-400">至</span>
                        <input type="datetime-local" className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                     <label className="text-xs font-semibold text-slate-500 uppercase">时间类型</label>
                     <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-32 focus:ring-2 focus:ring-blue-500 outline-none">
                         <option>小时值</option>
                         <option>日均值</option>
                     </select>
                </div>
                <button 
                    onClick={() => setStats(generateMissingStats())}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md text-sm"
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
                                <tr key={row.id} className="hover:bg-slate-50">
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

// --- Monitoring Data Query ---

export const MonitoringQuery = () => {
    const [data, setData] = useState<NoiseRecord[]>([]);

    useEffect(() => {
        setData(generateNoiseData(10)); // Reusing noise data structure but adding mock exceedance
    }, []);

    return (
        <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex flex-wrap gap-4 items-center">
                <span className="text-sm font-bold text-slate-700">筛选:</span>
                <label className="flex items-center space-x-2 text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                    <span>排除气象数据</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-slate-600 cursor-pointer">
                    <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                    <span>排除空白数据</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-red-600 font-medium cursor-pointer">
                    <input type="checkbox" className="rounded text-red-600 focus:ring-red-500" />
                    <span>只看超标数据</span>
                </label>
                <button onClick={() => setData(generateNoiseData(10))} className="ml-auto bg-blue-600 text-white px-4 py-2 rounded text-sm">查询</button>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                            <tr>
                                <th className="px-6 py-4">序号</th>
                                <th className="px-6 py-4">站点</th>
                                <th className="px-6 py-4">测量时间</th>
                                <th className="px-6 py-4">有效性</th>
                                <th className="px-6 py-4">Leq (dB)</th>
                                <th className="px-6 py-4">关联操作</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((row, idx) => {
                                const isExceed = row.leq > 65;
                                return (
                                    <tr key={row.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-3 text-slate-500">{idx + 1}</td>
                                        <td className="px-6 py-3 font-medium">{row.siteName}</td>
                                        <td className="px-6 py-3 text-slate-500">{row.time}</td>
                                        <td className="px-6 py-3">
                                            <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-medium bg-emerald-50 px-2 py-1 rounded">
                                                <CheckCircle className="w-3 h-3" /> 有效
                                            </span>
                                        </td>
                                        <td className="px-6 py-3">
                                            <span className={`font-bold ${isExceed ? 'text-red-600' : 'text-slate-700'}`}>
                                                {row.leq}
                                            </span>
                                            {isExceed && <span className="ml-2 text-xs text-red-500 bg-red-50 px-1 rounded">超标</span>}
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="flex gap-3 text-xs">
                                                <button disabled={!isExceed} className={`flex items-center gap-1 ${isExceed ? 'text-blue-600 hover:text-blue-800' : 'text-slate-300 cursor-not-allowed'}`}>
                                                    <PlayCircle className="w-4 h-4" /> 录音
                                                </button>
                                                <button disabled={!isExceed} className={`flex items-center gap-1 ${isExceed ? 'text-blue-600 hover:text-blue-800' : 'text-slate-300 cursor-not-allowed'}`}>
                                                    <Eye className="w-4 h-4" /> 录像
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                <Pagination total={data.length} />
            </div>
        </div>
    );
};

// --- Noise Event Query (Airport) ---

export const NoiseEventQuery = () => {
    const [events, setEvents] = useState<NoiseEventRecord[]>([]);
    
    useEffect(() => {
        setEvents(generateNoiseEvents(12));
    }, []);

    return (
        <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">区域</label>
                        <select className="bg-white text-slate-900 border border-slate-300 rounded p-2 text-sm w-full outline-none focus:ring-2 focus:ring-blue-500"><option>全部区域</option></select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">日期</label>
                        <input type="date" className="bg-white text-slate-900 border border-slate-300 rounded p-2 text-sm w-full outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">数据有效性</label>
                        <select className="bg-white text-slate-900 border border-slate-300 rounded p-2 text-sm w-full outline-none focus:ring-2 focus:ring-blue-500"><option>全部</option><option>有效</option><option>无效</option></select>
                    </div>
                </div>
                <div className="flex justify-end gap-3">
                     <button onClick={() => setEvents(generateNoiseEvents(12))} className="bg-blue-600 text-white px-5 py-2 rounded text-sm hover:bg-blue-700 transition">查询</button>
                     <button className="bg-slate-100 text-slate-700 px-5 py-2 rounded text-sm hover:bg-slate-200 transition">重置</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map(evt => (
                    <div key={evt.id} className="bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition p-5">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-800 text-lg">{evt.flightCode}</h3>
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
                        <button className="w-full border border-slate-300 text-slate-700 py-2 rounded text-sm hover:bg-slate-50 transition flex items-center justify-center gap-2">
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
                        <button className="border px-4 py-2 rounded text-sm hover:bg-slate-50">批量导出</button>
                    </div>
                </div>

                <div className="flex gap-4 mb-6">
                    <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm w-48 outline-none focus:ring-2 focus:ring-blue-500"><option>全部站点</option></select>
                    <input type="date" className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                    <button onClick={() => setRecords(generateRecognitionData(10))} className="bg-blue-600 text-white px-6 py-2 rounded text-sm hover:bg-blue-700">查询</button>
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
                                    <tr key={rec.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-3 text-slate-500">{rec.time}</td>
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