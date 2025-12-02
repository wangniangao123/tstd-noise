
import React, { useState, useEffect } from 'react';
import { Download, Search, Calendar } from 'lucide-react';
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
                <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-48 shadow-sm transition hover:border-blue-400">
                    <option value="">请选择站点</option>
                    {sites.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
            </div>
            
            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">时间范围</label>
                <div className="flex items-center bg-white border border-slate-300 rounded-md px-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 shadow-sm transition hover:border-blue-400">
                    <Calendar className="w-4 h-4 text-slate-400 mr-2" />
                    <input 
                        type="datetime-local" 
                        step="60"
                        className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" 
                    />
                    <span className="text-slate-400 px-2">-</span>
                    <input 
                        type="datetime-local" 
                        step="60"
                        className="bg-transparent text-slate-900 border-none text-sm py-2 focus:ring-0 outline-none w-[10.5rem] font-medium placeholder-slate-400" 
                    />
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase">时间粒度</label>
                <div className="flex bg-slate-100 p-1 rounded-md border border-slate-200">
                   {['瞬时', '分钟', '小时', '日均'].map((t, i) => (
                       <button key={t} className={`px-3 py-1.5 text-xs font-medium rounded transition-all ${i === 2 ? 'bg-white shadow text-blue-700' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200'}`}>
                           {t}
                       </button>
                   ))}
                </div>
            </div>

            {type === ViewType.NOISE_QUERY && (
                 <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase">数据类型</label>
                    <select className="bg-white text-slate-900 border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 shadow-sm hover:border-blue-400">
                        <option>原始数据</option>
                        <option>审核数据</option>
                    </select>
                 </div>
            )}

            <div className="flex-1"></div>

            <button 
                onClick={onSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition shadow-md hover:shadow-lg active:scale-95"
            >
                <Search className="w-4 h-4" />
                查询
            </button>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition shadow-md hover:shadow-lg active:scale-95">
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
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                            <tr>
                                <th className="px-6 py-4">城市</th>
                                <th className="px-6 py-4">区县</th>
                                <th className="px-6 py-4">站点名称</th>
                                <th className="px-6 py-4">时间</th>
                                <th className="px-6 py-4">DAR (%)</th>
                                <th className="px-6 py-4">VDR (%)</th>
                                <th className="px-6 py-4">Leq (dB)</th>
                                <th className="px-6 py-4">Lmax</th>
                                <th className="px-6 py-4">Lmin</th>
                                <th className="px-6 py-4">风速 (m/s)</th>
                                <th className="px-6 py-4">降水 (mm)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((row) => (
                                <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-3">{row.city}</td>
                                    <td className="px-6 py-3">{row.district}</td>
                                    <td className="px-6 py-3 font-medium">{row.siteName}</td>
                                    <td className="px-6 py-3 text-slate-500 font-mono">{row.time}</td>
                                    <td className="px-6 py-3">{row.dar}</td>
                                    <td className="px-6 py-3">{row.vdr}</td>
                                    <td className="px-6 py-3 font-bold text-slate-700">{row.leq}</td>
                                    <td className="px-6 py-3">{row.lmax}</td>
                                    <td className="px-6 py-3">{row.lmin}</td>
                                    <td className="px-6 py-3">{row.windSpeed}</td>
                                    <td className="px-6 py-3">{row.rain}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination total={data.length} />
            </div>
        </div>
    );
};

// --- Traffic Query View ---

export const TrafficQuery = () => {
    const [data, setData] = useState<TrafficRecord[]>([]);

    useEffect(() => {
        setData(generateTrafficData(15));
    }, []);

    return (
        <div>
            <FilterBar onSearch={() => setData(generateTrafficData(15))} type={ViewType.TRAFFIC_QUERY} />
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                            <tr>
                                <th className="px-6 py-4">站点名称</th>
                                <th className="px-6 py-4">时间</th>
                                <th className="px-6 py-4">总流量 (辆)</th>
                                <th className="px-6 py-4">小型车</th>
                                <th className="px-6 py-4">中型车</th>
                                <th className="px-6 py-4">大型车</th>
                                <th className="px-6 py-4">平均车速 (km/h)</th>
                                <th className="px-6 py-4">Leq (dB)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((row) => (
                                <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-3 font-medium">{row.siteName}</td>
                                    <td className="px-6 py-3 text-slate-500 font-mono">{row.time}</td>
                                    <td className="px-6 py-3 font-bold">{row.totalFlow}</td>
                                    <td className="px-6 py-3">{row.smallFlow}</td>
                                    <td className="px-6 py-3">{row.midFlow}</td>
                                    <td className="px-6 py-3">{row.largeFlow}</td>
                                    <td className="px-6 py-3">{row.avgSpeed}</td>
                                    <td className="px-6 py-3">{row.leq}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination total={data.length} />
            </div>
        </div>
    );
};

// --- Weather Query View ---

export const WeatherQuery = () => {
    const [data, setData] = useState<WeatherRecord[]>([]);

    useEffect(() => {
        setData(generateWeatherData(15));
    }, []);

    return (
        <div>
            <FilterBar onSearch={() => setData(generateWeatherData(15))} type={ViewType.WEATHER_QUERY} />
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                            <tr>
                                <th className="px-6 py-4">站点名称</th>
                                <th className="px-6 py-4">时间</th>
                                <th className="px-6 py-4">风速 (m/s)</th>
                                <th className="px-6 py-4">风向</th>
                                <th className="px-6 py-4">气压 (kPa)</th>
                                <th className="px-6 py-4">气温 (℃)</th>
                                <th className="px-6 py-4">湿度 (%)</th>
                                <th className="px-6 py-4">降水量 (mm)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((row) => (
                                <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-3 font-medium">{row.siteName}</td>
                                    <td className="px-6 py-3 text-slate-500 font-mono">{row.time}</td>
                                    <td className="px-6 py-3">{row.windSpeed}</td>
                                    <td className="px-6 py-3">{row.windDir}</td>
                                    <td className="px-6 py-3">{row.pressure}</td>
                                    <td className="px-6 py-3">{row.temp}</td>
                                    <td className="px-6 py-3">{row.humidity}</td>
                                    <td className="px-6 py-3">{row.rain}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination total={data.length} />
            </div>
        </div>
    );
};

// --- Frequency Query View ---

export const FrequencyQuery = () => {
    const [data, setData] = useState<FrequencyRecord[]>([]);

    useEffect(() => {
        setData(generateFrequencyData(15));
    }, []);

    const freqKeys = ['12.5Hz', '63Hz', '125Hz', '250Hz', '500Hz', '1kHz', '2kHz', '4kHz'];

    return (
        <div>
             <FilterBar onSearch={() => setData(generateFrequencyData(15))} type={ViewType.FREQUENCY_QUERY} />
             <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                            <tr>
                                <th className="px-6 py-4">站点名称</th>
                                <th className="px-6 py-4">时间</th>
                                {freqKeys.map(f => <th key={f} className="px-6 py-4">{f}</th>)}
                                <th className="px-6 py-4">标识</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((row) => (
                                <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-3 font-medium">{row.siteName}</td>
                                    <td className="px-6 py-3 text-slate-500 font-mono">{row.time}</td>
                                    {freqKeys.map(f => (
                                        <td key={f} className="px-6 py-3 text-xs">{row.frequencies[f]?.toFixed(1)}</td>
                                    ))}
                                    <td className="px-6 py-3">
                                        {row.flag && <span className="text-red-500 font-bold bg-red-50 px-2 py-1 rounded text-xs">{row.flag}</span>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination total={data.length} />
             </div>
        </div>
    );
};
