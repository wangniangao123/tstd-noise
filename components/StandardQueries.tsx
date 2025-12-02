
import React, { useState, useEffect } from 'react';
import { Download, Search, AlertCircle, Calendar } from 'lucide-react';
import { 
    NoiseRecord, TrafficRecord, WeatherRecord, FrequencyRecord,
    ViewType 
} from '../types';
import { getSites, generateNoiseData, generateTrafficData, generateWeatherData, generateFrequencyData } from '../services/mockData';

// --- Shared Components ---

const FilterBar = ({ onSearch, type }: { onSearch: () => void, type: ViewType }) => {
    const sites = getSites();
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-6 flex flex-wrap gap-4 items-end">
            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">监测站点</label>
                <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-48">
                    <option value="">请选择站点</option>
                    {sites.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
            </div>
            
            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">时间范围</label>
                <div className="flex items-center bg-white border border-slate-300 rounded-md px-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500">
                    <Calendar className="w-4 h-4 text-slate-400 mr-2" />
                    <input 
                        type="datetime-local" 
                        className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none" 
                    />
                    <span className="text-slate-400 px-2">至</span>
                    <input 
                        type="datetime-local" 
                        className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none" 
                    />
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">时间粒度</label>
                <div className="flex bg-slate-100 p-1 rounded-md">
                   {['瞬时', '分钟', '小时', '日均'].map((t, i) => (
                       <button key={t} className={`px-3 py-1 text-xs font-medium rounded ${i === 2 ? 'bg-white shadow-sm text-blue-700' : 'text-slate-500 hover:text-slate-700'}`}>
                           {t}
                       </button>
                   ))}
                </div>
            </div>

            {type === ViewType.NOISE_QUERY && (
                 <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase">数据类型</label>
                    <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                        <option>原始数据</option>
                        <option>审核数据</option>
                    </select>
                 </div>
            )}

            <div className="flex-1"></div>

            <button 
                onClick={onSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition shadow-sm"
            >
                <Search className="w-4 h-4" />
                查询
            </button>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition shadow-sm">
                <Download className="w-4 h-4" />
                导出 Excel
            </button>
        </div>
    );
};

// --- Pagination Component ---
const Pagination = ({ total }: { total: number }) => (
    <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-sm text-slate-500">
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

// --- Noise Query View ---

export const NoiseQuery = () => {
    const [data, setData] = useState<NoiseRecord[]>([]);
    
    useEffect(() => {
        setData(generateNoiseData(15));
    }, []);

    return (
        <div>
            <FilterBar onSearch={() => setData(generateNoiseData(15))} type={ViewType.NOISE_QUERY} />
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <div className