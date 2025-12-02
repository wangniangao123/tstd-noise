import { NoiseRecord, TrafficRecord, WeatherRecord, FrequencyRecord, MissingStatRecord, NoiseEventRecord, RecognitionRecord, Site } from '../types';

const SITES: Site[] = [
  { id: '1', name: '中心公园站', district: '福田区', type: '功能区' },
  { id: '2', name: '深南大道站', district: '南山区', type: '道路' },
  { id: '3', name: '居民小区A站', district: '罗湖区', type: '敏感点' },
  { id: '4', name: '工业园B站', district: '宝安区', type: '工业区' },
];

export const getSites = () => SITES;

const getRandomFloat = (min: number, max: number, decimals: number = 1) => {
  const str = (Math.random() * (max - min) + min).toFixed(decimals);
  return parseFloat(str);
};

const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const getDateSeries = (count: number): string[] => {
  const dates: string[] = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getTime() - i * 3600 * 1000); // Hourly decrement
    dates.push(d.toLocaleString('zh-CN', { hour12: false }));
  }
  return dates;
};

export const generateNoiseData = (count: number): NoiseRecord[] => {
  const dates = getDateSeries(count);
  return dates.map((date, idx) => ({
    id: `n-${idx}`,
    city: '深圳市',
    district: SITES[idx % SITES.length].district,
    siteName: SITES[idx % SITES.length].name,
    time: date,
    dar: getRandomFloat(80, 100),
    vdr: getRandomFloat(90, 100),
    leq: getRandomFloat(45, 75),
    lmax: getRandomFloat(75, 90),
    lmin: getRandomFloat(35, 50),
    windSpeed: getRandomFloat(0, 5),
    rain: getRandomFloat(0, 10),
    flag: Math.random() > 0.9 ? 'H' : undefined,
  }));
};

export const generateTrafficData = (count: number): TrafficRecord[] => {
  const dates = getDateSeries(count);
  return dates.map((date, idx) => {
    const total = getRandomInt(100, 2000);
    const small = Math.floor(total * 0.7);
    const mid = Math.floor(total * 0.2);
    const large = total - small - mid;
    return {
      id: `t-${idx}`,
      siteName: SITES[idx % SITES.length].name,
      time: date,
      totalFlow: total,
      smallFlow: small,
      midFlow: mid,
      largeFlow: large,
      avgSpeed: getRandomFloat(30, 80),
      leq: getRandomFloat(50, 75),
    };
  });
};

export const generateWeatherData = (count: number): WeatherRecord[] => {
  const dates = getDateSeries(count);
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dates.map((date, idx) => ({
    id: `w-${idx}`,
    siteName: SITES[idx % SITES.length].name,
    time: date,
    windSpeed: getRandomFloat(0, 8),
    windDir: dirs[getRandomInt(0, 7)],
    pressure: getRandomFloat(100, 102),
    temp: getRandomFloat(20, 35),
    humidity: getRandomFloat(40, 90),
    rain: getRandomFloat(0, 20),
  }));
};

export const generateFrequencyData = (count: number): FrequencyRecord[] => {
  const dates = getDateSeries(count);
  const freqs = ['12.5Hz', '63Hz', '125Hz', '250Hz', '500Hz', '1kHz', '2kHz', '4kHz', '8kHz', '16kHz'];
  return dates.map((date, idx) => {
    const fData: Record<string, number> = {};
    freqs.forEach(f => fData[f] = getRandomFloat(30, 70));
    return {
      id: `f-${idx}`,
      siteName: SITES[idx % SITES.length].name,
      time: date,
      frequencies: fData,
      flag: Math.random() > 0.95 ? 'H' : undefined,
    };
  });
};

export const generateMissingStats = (): MissingStatRecord[] => {
  return SITES.map((site, idx) => ({
    id: `m-${idx}`,
    siteName: site.name,
    shouldCollect: 24,
    actualCollect: getRandomInt(20, 24),
    get missing() { return this.shouldCollect - this.actualCollect; },
    get captureRate() { return parseFloat(((this.actualCollect / this.shouldCollect) * 100).toFixed(1)); }
  }));
};

export const generateNoiseEvents = (count: number): NoiseEventRecord[] => {
  const dates = getDateSeries(count);
  return dates.map((date, idx) => ({
    id: `e-${idx}`,
    time: date,
    siteName: SITES[idx % SITES.length].name,
    flightCode: `CA${getRandomInt(1000, 9999)}`,
    leq: getRandomFloat(70, 95),
    lmax: getRandomFloat(85, 105),
    duration: getRandomInt(10, 45),
    status: Math.random() > 0.1 ? 'Effective' : 'Invalid',
  }));
};

export const generateRecognitionData = (count: number): RecognitionRecord[] => {
  const dates = getDateSeries(count);
  const types = ['风声', '鸟叫', '交通噪声', '施工噪声', '人声'];
  return dates.map((date, idx) => ({
    id: `r-${idx}`,
    time: date,
    siteName: SITES[idx % SITES.length].name,
    type: types[getRandomInt(0, 4)],
    leq: getRandomFloat(40, 80),
    hasAudio: Math.random() > 0.2,
    status: Math.random() > 0.5 ? 'Verified' : 'Pending',
  }));
};
