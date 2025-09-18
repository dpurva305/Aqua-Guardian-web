
import React from 'react';
import type { TranslationSet } from '../types';

interface EducationModalProps {
  t: TranslationSet;
  onClose: () => void;
}

const EducationCard: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="text-center p-4 bg-blue-50 rounded-lg flex flex-col items-center">
    <div className="flex-shrink-0 text-primary bg-white p-3 rounded-full mb-3">{icon}</div>
    <div className="">
      <h4 className="text-md font-bold text-primary">{title}</h4>
      <p className="text-text-secondary text-sm">{description}</p>
    </div>
  </div>
);

const WaterIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.75c-4.243 0-7.75-2.5-7.75-5.625 0-2.074 1.34-3.893 3.25-4.825.542-.27 1.13-.443 1.75-.556V4.5a.75.75 0 0 1 1.5 0v6.244c.62.113 1.208.286 1.75.556 1.91 1.041 3.25 2.751 3.25 4.825 0 3.125-3.507 5.625-7.75 5.625Z" /></svg>
);
const FoodIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M2.53 9.47a.75.75 0 0 1 0-1.06l4.5-4.5a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5ZM15.97 3.97a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 0-1.06l4.5-4.5ZM8.53 15.97a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 0-1.06l4.5-4.5Z" clipRule="evenodd" /></svg>
);
const HandwashIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12.378 1.602a.75.75 0 0 0-.756 0L3 7.225V18a2.25 2.25 0 0 0 2.25 2.25h13.5A2.25 2.25 0 0 0 21 18V7.225L12.378 1.602ZM12 15.75a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg>
);

export const EducationModal: React.FC<EducationModalProps> = ({ t, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full transform transition-all">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-primary">{t.healthEducation}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <p className="text-text-secondary text-center">{t.practiceSafeHygiene}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <EducationCard title={t.safeWater} description={t.drinkBoiledWater} icon={<WaterIcon />} />
            <EducationCard title={t.foodSafety} description={t.eatCoveredFood} icon={<FoodIcon />} />
            <EducationCard title={t.handwashing} description={t.washHands} icon={<HandwashIcon />} />
          </div>
        </div>
        <div className="p-4 bg-gray-50 text-right rounded-b-lg">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};