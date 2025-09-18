
import React, { useState } from 'react';
import type { TranslationSet, SymptomPrediction } from '../types';
import { predictSymptoms } from '../services/geminiService';

interface SymptomCheckerProps {
    t: TranslationSet;
}

const allSymptoms = [
    'fever',
    'diarrhea',
    'nauseaVomiting',
    'dehydration',
    'abdominalPain',
    'headache',
    'fatigue',
    'jaundice',
] as const;

type SymptomKey = typeof allSymptoms[number];

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="relative flex justify-center items-center">
            <div className="absolute w-16 h-16 border-4 border-gray-200 rounded-full"></div>
            <div className="absolute w-16 h-16 border-t-4 border-accent rounded-full animate-spin"></div>
        </div>
    </div>
);


export const SymptomChecker: React.FC<SymptomCheckerProps> = ({ t }) => {
    const [selectedSymptoms, setSelectedSymptoms] = useState<Set<SymptomKey>>(new Set());
    const [prediction, setPrediction] = useState<SymptomPrediction | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSymptomToggle = (symptom: SymptomKey) => {
        setSelectedSymptoms(prev => {
            const newSet = new Set(prev);
            if (newSet.has(symptom)) {
                newSet.delete(symptom);
            } else {
                newSet.add(symptom);
            }
            return newSet;
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedSymptoms.size === 0) {
            setError('Please select at least one symptom.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setPrediction(null);

        const symptomLabels = Array.from(selectedSymptoms).map(symptomKey => t[symptomKey as keyof TranslationSet]);

        try {
            const result = await predictSymptoms(symptomLabels);
            setPrediction(result);
        } catch (e) {
            console.error(e);
            setError(t.predictionError);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-text-primary">{t.symptomCheckerTitle}</h1>
                <p className="text-text-secondary mt-1">{t.symptomCheckerDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-lg font-bold mb-4">{t.selectSymptoms}</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            {allSymptoms.map(symptom => (
                                <label key={symptom} className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${selectedSymptoms.has(symptom) ? 'bg-blue-100 border-secondary' : 'bg-gray-50 border-gray-200'}`}>
                                    <input
                                        type="checkbox"
                                        checked={selectedSymptoms.has(symptom)}
                                        onChange={() => handleSymptomToggle(symptom)}
                                        className="h-4 w-4 rounded border-gray-300 text-secondary focus:ring-secondary"
                                    />
                                    <span className="ml-3 text-sm font-medium text-text-primary">{t[symptom as keyof TranslationSet]}</span>
                                </label>
                            ))}
                        </div>
                        <button type="submit" disabled={isLoading || selectedSymptoms.size === 0} className="w-full px-6 py-3 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-accent hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:bg-gray-400 disabled:cursor-not-allowed">
                            {isLoading ? t.loadingSymptoms : t.checkSymptoms}
                        </button>
                    </form>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-lg font-bold mb-4">{t.symptomAnalysis}</h2>
                    <div className="min-h-[200px] flex items-center justify-center">
                        {isLoading && <LoadingSpinner />}
                        {error && <div className="text-center text-danger bg-red-50 p-4 rounded-lg">{error}</div>}
                        {prediction && (
                            <div className="space-y-4 text-left w-full">
                                <div>
                                    <h3 className="font-semibold text-text-primary">{t.potentialConditions}</h3>
                                    <ul className="mt-2 space-y-2">
                                        {prediction.potentialDiseases.map((disease, i) => (
                                            <li key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded-md">
                                                <span>{disease.diseaseName}</span>
                                                <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${disease.likelihood === 'High' ? 'bg-red-200 text-red-800' : disease.likelihood === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}`}>{t.likelihood}: {disease.likelihood}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-text-primary">{t.recommendedActions}</h3>
                                    <ul className="list-disc list-inside text-text-secondary space-y-1 mt-1 text-sm">
                                        {prediction.recommendations.map((action, i) => <li key={i}>{action}</li>)}
                                    </ul>
                                </div>
                                <div className="p-3 bg-red-50 border-l-4 border-danger rounded-r-lg">
                                    <h4 className="font-bold text-danger">{t.disclaimer}</h4>
                                    <p className="text-sm text-red-800">{prediction.disclaimer}</p>

                                </div>
                            </div>
                        )}
                        {!isLoading && !prediction && !error && (
                            <p className="text-text-secondary text-center">{t.selectSymptoms} {t.checkSymptoms}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
