
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { DataEntryForm } from './components/DataEntryForm';
import { EducationModal } from './components/EducationModal';
import { SymptomChecker } from './components/SymptomChecker';
import { Consultation } from './components/Consultation';
import { Language, AppScreen, HealthReport, PredictionResult, Zone, ZoneRisk } from './types';
import { predictOutbreak } from './services/geminiService';
import { INITIAL_REPORTS, INITIAL_ZONES, translations } from './constants';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.DASHBOARD);
  const [reports, setReports] = useState<HealthReport[]>(INITIAL_REPORTS);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isEducationModalOpen, setIsEducationModalOpen] = useState<boolean>(false);
  const [zones, setZones] = useState<Zone[]>(INITIAL_ZONES);
  const [selectedZone, setSelectedZone] = useState<string>('all');

  const t = translations[language];

  const handleDataSubmit = useCallback(async (newReport: Omit<HealthReport, 'id' | 'date'>) => {
    setIsLoading(true);
    setError(null);
    setCurrentScreen(AppScreen.DASHBOARD);

    const fullReport: HealthReport = {
      ...newReport,
      id: reports.length + 1,
      date: new Date().toISOString().split('T')[0],
    };
    
    try {
      const result = await predictOutbreak(fullReport);
      setPrediction(result);
      const updatedZones = zones.map(zone => {
        const hotspot = result.hotspotZones.find((hz: ZoneRisk) => hz.zoneId === zone.id);
        return hotspot ? { ...zone, riskLevel: hotspot.riskLevel } : zone;
      });
      setZones(updatedZones);
      setReports(prevReports => [...prevReports, fullReport]);
    } catch (e) {
      console.error(e);
      setError(t.predictionError);
      // Revert to a safe state on error if needed
      setPrediction(null);
    } finally {
      setIsLoading(false);
    }
  }, [reports.length, t.predictionError, zones]);

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.DATA_ENTRY:
        return <DataEntryForm t={t} onSubmit={handleDataSubmit} onCancel={() => setCurrentScreen(AppScreen.DASHBOARD)} />;
      case AppScreen.SYMPTOM_CHECKER:
        return <SymptomChecker t={t} />;
      case AppScreen.CONSULTATION:
        return <Consultation t={t} />;
      case AppScreen.DASHBOARD:
      default:
        return (
          <Dashboard
            t={t}
            reports={reports}
            prediction={prediction}
            isLoading={isLoading}
            error={error}
            zones={zones}
            selectedZone={selectedZone}
            onZoneChange={setSelectedZone}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-text-primary">
      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={setCurrentScreen}
        onOpenEducation={() => setIsEducationModalOpen(true)}
      />
      <main className="p-4 sm:p-6 lg:p-8">
        {renderScreen()}
      </main>
      {isEducationModalOpen && (
        <EducationModal t={t} onClose={() => setIsEducationModalOpen(false)} />
      )}
    </div>
  );
};

export default App;
