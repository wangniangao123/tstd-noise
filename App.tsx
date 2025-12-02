
import React, { useState } from 'react';
import { ViewType } from './types';
import { Layout } from './components/Layout';
import { 
  NoiseQuery, TrafficQuery, WeatherQuery, FrequencyQuery 
} from './components/StandardQueries';
import { 
  MissingDataStats, NoiseEventQuery, SoundRecognition 
} from './components/ComplexQueries';
import { AlarmAnalysis } from './components/AlarmAnalysis';

const App = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.NOISE_QUERY);

  const renderContent = () => {
    switch (currentView) {
      case ViewType.NOISE_QUERY:
        return <NoiseQuery />;
      case ViewType.TRAFFIC_QUERY:
        return <TrafficQuery />;
      case ViewType.WEATHER_QUERY:
        return <WeatherQuery />;
      case ViewType.FREQUENCY_QUERY:
        return <FrequencyQuery />;
      case ViewType.MISSING_STATS:
        return <MissingDataStats />;
      case ViewType.NOISE_EVENT_QUERY:
        return <NoiseEventQuery />;
      case ViewType.SOUND_RECOGNITION:
        return <SoundRecognition />;
      case ViewType.ALARM_ANALYSIS:
        return <AlarmAnalysis />;
      default:
        return <div className="p-10 text-center text-slate-500">Module under development</div>;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
