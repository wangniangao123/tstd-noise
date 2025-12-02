
export enum ViewType {
  NOISE_QUERY = 'NOISE_QUERY',
  TRAFFIC_QUERY = 'TRAFFIC_QUERY',
  WEATHER_QUERY = 'WEATHER_QUERY',
  FREQUENCY_QUERY = 'FREQUENCY_QUERY',
  MISSING_STATS = 'MISSING_STATS',
  // MONITORING_QUERY removed
  NOISE_EVENT_QUERY = 'NOISE_EVENT_QUERY',
  SOUND_RECOGNITION = 'SOUND_RECOGNITION',
  ALARM_ANALYSIS = 'ALARM_ANALYSIS',
}

export interface Site {
  id: string;
  name: string;
  district: string;
  type: string;
}

// Data Record Interfaces
export interface NoiseRecord {
  id: string;
  city: string;
  district: string;
  siteName: string;
  time: string;
  dar: number;
  vdr: number;
  leq: number;
  lmax: number;
  lmin: number;
  windSpeed: number;
  rain: number;
  flag?: string; // e.g., 'H'
}

export interface TrafficRecord {
  id: string;
  siteName: string;
  time: string;
  totalFlow: number;
  smallFlow: number;
  midFlow: number;
  largeFlow: number;
  avgSpeed: number;
  leq: number;
}

export interface WeatherRecord {
  id: string;
  siteName: string;
  time: string;
  windSpeed: number;
  windDir: string;
  pressure: number;
  temp: number;
  humidity: number;
  rain: number;
}

export interface FrequencyRecord {
  id: string;
  siteName: string;
  time: string;
  frequencies: Record<string, number>; // "12.5Hz": 45.2
  flag?: string;
}

export interface MissingStatRecord {
  id: string;
  siteName: string;
  captureRate: number;
  shouldCollect: number;
  actualCollect: number;
  missing: number;
}

export interface NoiseEventRecord {
  id: string;
  time: string;
  siteName: string;
  flightCode: string; // Flight info
  leq: number;
  lmax: number;
  duration: number;
  status: 'Effective' | 'Invalid';
}

export interface RecognitionRecord {
  id: string;
  time: string;
  siteName: string;
  type: string; // "Wind", "Car", "Construction"
  leq: number;
  hasAudio: boolean;
  status: 'Pending' | 'Verified';
}

export interface AlarmRecord {
    id: string;
    siteName: string;
    count: number;
    trend: number;
}
