
import React from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { HealthReport, PredictionResult, RiskLevel, TranslationSet, Zone } from '../types';

interface DashboardProps {
  t: TranslationSet;
  reports: HealthReport[];
  prediction: PredictionResult | null;
  isLoading: boolean;
  error: string | null;
  zones: Zone[];
  selectedZone: string;
  onZoneChange: (zoneId: string) => void;
}

const StatCard: React.FC<{ title: string; value: string; status?: 'safe' | 'warning' | 'danger'; icon: React.ReactNode }> = ({ title, value, status, icon }) => {
    const statusClasses = {
        safe: 'border-success',
        warning: 'border-warning',
        danger: 'border-danger',
    };
    return (
        <div className={`bg-white p-5 rounded-xl shadow-sm flex items-center transition-all hover:shadow-lg hover:-translate-y-1 border-l-4 ${status ? statusClasses[status] : 'border-primary'}`}>
            <div className="mr-4 text-primary">
                {icon}
            </div>
            <div>
                <p className="text-sm text-text-secondary font-medium">{title}</p>
                <p className="text-2xl font-bold text-text-primary">{value}</p>
            </div>
        </div>
    );
};

const AlertIcon: React.FC<{className?:string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" /></svg>
);
const CaseIcon: React.FC<{className?:string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>
);
const ZoneIcon: React.FC<{className?:string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M8.161 2.58a1.875 1.875 0 0 1 1.678 0l5.25 2.498a1.875 1.875 0 0 1 1.112 1.679v8.486a1.875 1.875 0 0 1-1.112 1.679l-5.25 2.498a1.875 1.875 0 0 1-1.678 0l-5.25-2.498A1.875 1.875 0 0 1 1.8 15.243V6.757a1.875 1.875 0 0 1 1.112-1.679l5.25-2.498Zm0 1.693L4.14 6.062v7.876l4.022 1.914v-7.876Zm1.877-1.113v7.876l4.022-1.724V4.948L9.92 3.823a.375.375 0 0 0-.118-.027h-.117a.375.375 0 0 0-.118.027Z" clipRule="evenodd" /></svg>
);
const WaterIcon: React.FC<{className?:string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 21.75c-4.243 0-7.75-2.5-7.75-5.625 0-2.074 1.34-3.893 3.25-4.825.542-.27 1.13-.443 1.75-.556V4.5a.75.75 0 0 1 1.5 0v6.244c.62.113 1.208.286 1.75.556 1.91 1.041 3.25 2.751 3.25 4.825 0 3.125-3.507 5.625-7.75 5.625Z" /></svg>
);

const riskColorMapping: { [key in RiskLevel]: string } = {
    Low: 'bg-green-500',
    Medium: 'bg-yellow-500',
    High: 'bg-orange-500',
    Critical: 'bg-red-600',
};
const riskTextColor: { [key in RiskLevel]: string } = {
    Low: 'text-green-600',
    Medium: 'text-yellow-600',
    High: 'text-orange-600',
    Critical: 'text-red-700',
};

export const Dashboard: React.FC<DashboardProps> = ({ t, reports, prediction, isLoading, error, zones, selectedZone, onZoneChange }) => {
    const filteredReports = selectedZone === 'all'
        ? reports
        : reports.filter(report => `${report.district.toLowerCase()}-${report.block.toLowerCase()}`.replace(/\s+/g, '-') === selectedZone);
    
    const latestReports = filteredReports.slice(-7);
    const totalCases = latestReports.reduce((acc, r) => acc + r.diarrhea + r.cholera + r.typhoid + r.hepatitis, 0);
    const highRiskZones = zones.filter(z => z.riskLevel === 'High' || z.riskLevel === 'Critical').length;
    
    const latestWaterQuality = filteredReports[filteredReports.length - 1]?.waterQuality;
    const waterQualityStatus = latestWaterQuality && (latestWaterQuality.eColi > 10 || latestWaterQuality.turbidity > 10) ? 'danger' : latestWaterQuality && (latestWaterQuality.eColi > 0 || latestWaterQuality.turbidity > 5) ? 'warning' : 'safe';
    
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-text-primary">{t.welcome}</h1>
                    <p className="text-text-secondary mt-1">{t.dashboardOverview}</p>
                </div>
                <div>
                    <label htmlFor="zone-filter" className="sr-only">{t.filterByZone}</label>
                    <select
                        id="zone-filter"
                        value={selectedZone}
                        onChange={(e) => onZoneChange(e.target.value)}
                        className="w-full sm:w-auto rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                    >
                        <option value="all">{t.allZones}</option>
                        {zones.map(zone => (
                            <option key={zone.id} value={zone.id}>{zone.name}</option>
                        ))}
                    </select>
                </div>
            </div>
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title={t.activeAlerts} value={prediction?.riskLevel === 'High' || prediction?.riskLevel === 'Critical' ? "1" : "0"} status={prediction?.riskLevel === 'High' || prediction?.riskLevel === 'Critical' ? 'danger' : 'safe'} icon={<AlertIcon className="h-8 w-8"/>} />
                <StatCard title={t.casesReported} value={totalCases.toString()} icon={<CaseIcon className="h-8 w-8"/>} />
                <StatCard title={t.highRiskZones} value={highRiskZones.toString()} status={highRiskZones > 0 ? 'warning' : 'safe'} icon={<ZoneIcon className="h-8 w-8"/>} />
                <StatCard title={t.waterQualityStatus} value={waterQualityStatus ? t[waterQualityStatus] : '-'} status={waterQualityStatus} icon={<WaterIcon className="h-8 w-8"/>} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* AI Prediction Panel */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm flex flex-col">
                    <h2 className="text-lg font-bold mb-4">{t.aiPrediction}</h2>
                    <div className="flex-grow flex items-center justify-center">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <div className="relative flex justify-center items-center">
                                <div className="absolute w-16 h-16 border-4 border-gray-200 rounded-full"></div>
                                <div className="absolute w-16 h-16 border-t-4 border-accent rounded-full animate-spin"></div>
                            </div>
                            <p className="text-sm text-text-secondary mt-4">{t.loadingPrediction}</p>
                        </div>
                    ) : error ? (
                        <div className="text-center text-danger bg-red-50 p-4 rounded-lg">{error}</div>
                    ) : prediction ? (
                        <div className="space-y-5 text-center">
                            <div>
                                <h3 className="text-sm font-medium text-text-secondary">{t.riskLevel}</h3>
                                <div className={`inline-block px-4 py-1 mt-1 rounded-full text-white font-bold text-lg ${riskColorMapping[prediction.riskLevel]}`}>
                                    {prediction.riskLevel}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-text-secondary">{t.summary}</h3>
                                <p className="text-text-primary text-center">{prediction.predictionSummary}</p>
                            </div>
                            <div className="text-left">
                                <h3 className="text-sm font-medium text-text-secondary text-center mb-2">{t.recommendedActions}</h3>
                                <ul className="list-disc list-inside text-text-primary space-y-1 mt-1">
                                    {prediction.recommendedActions.map((action, i) => <li key={i}>{action}</li>)}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-text-secondary p-4">{t.noPrediction}</div>
                    )}
                    </div>
                </div>

                {/* Hotspot Map */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-lg font-bold mb-4">{t.hotspotMap}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {zones.map(zone => (
                            <div key={zone.id} className={`p-4 rounded-lg text-white text-center font-semibold border-2 border-white/50 transition-transform hover:scale-105 hover:shadow-xl ${riskColorMapping[zone.riskLevel]}`}>
                                {zone.name}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center space-x-4 mt-4 text-xs">
                        {Object.keys(riskColorMapping).map(level => (
                            <div key={level} className="flex items-center space-x-1.5">
                                <div className={`w-3 h-3 rounded-full ${riskColorMapping[level as RiskLevel]}`}></div>
                                <span>{level}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Case Trends Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-lg font-bold mb-4">{t.caseTrends}</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={latestReports}>
                            <defs>
                                <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0891B2" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#0891B2" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Area type="monotone" dataKey="diarrhea" stroke="#1E40AF" fill="url(#colorCases)" name={t.diarrheaCases} />
                            <Area type="monotone" dataKey="cholera" stroke="#16A34A" fillOpacity={0.1} name={t.choleraCases} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Water Quality Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-lg font-bold mb-4">{t.waterQualityTrends}</h2>
                     <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={latestReports.map(r => ({ date: r.date, ...r.waterQuality }))}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="turbidity" fill="#1D4ED8" name={t.turbidity} />
                            <Bar dataKey="eColi" fill="#DC2626" name={t.eColiCount} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
