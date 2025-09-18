
import React from 'react';
import type { TranslationSet } from '../types';
import { Language, AppScreen } from '../types';

interface HeaderProps {
  t: TranslationSet;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (screen: AppScreen) => void;
  onOpenEducation: () => void;
}

const AquaGuardianIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-.25 13.5c-1.74 0-3.15-2.23-3.15-5.25 0-2.35 1.5-4.5 3.15-6 1.65 1.5 3.15 3.65 3.15 6 0 3.02-1.41 5.25-3.15 5.25z" />
    </svg>
);

const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M9.482.876a.75.75 0 0 1 .036.035L14.5 5.86a.75.75 0 0 1 0 1.06l-4.982 4.983a.75.75 0 0 1-1.28-.53V9.57a15.105 15.105 0 0 0-4.668 2.316.75.75 0 0 1-1.02-.317A15.11 15.11 0 0 1 2.43 5.57a.75.75 0 0 1 .91-.65 13.602 13.602 0 0 1 4.363 1.157V4.31a.75.75 0 0 1 1.28-.53l.001-.002ZM10 12.5a.75.75 0 0 1 .75.75v1.446a.75.75 0 0 1-1.5 0V13.25a.75.75 0 0 1 .75-.75ZM10 18a.75.75 0 0 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
    <path d="M10 3.313a13.603 13.603 0 0 1 4.363 1.157.75.75 0 0 0 .91-.65 15.11 15.11 0 0 0-2.071-6.194.75.75 0 0 0-1.02-.317A15.105 15.105 0 0 0 7.5 7.425v-1.83a.75.75 0 0 0-1.28-.53L1.238 10.05a.75.75 0 0 0 0 1.061l4.982 4.982a.75.75 0 0 0 1.28-.53v-2.06c.42-.091.85-.19 1.284-.298V18a.75.75 0 0 0 1.5 0v-2.135a13.633 13.633 0 0 1 3.56-3.83.75.75 0 0 0 .618-1.21A13.58 13.58 0 0 1 10 9.075c-2.33 0-4.505.65-6.364 1.782a.75.75 0 0 1-.911-.652C4.545 6.43 7.15 4.5 10 4.5c.98 0 1.92.144 2.79.406a.75.75 0 0 0 .71-.806A15.03 15.03 0 0 0 10 3.313Z" />
  </svg>
);


export const Header: React.FC<HeaderProps> = ({ t, language, onLanguageChange, onNavigate, onOpenEducation }) => {
  return (
    <header className="bg-gradient-to-r from-primary to-secondary shadow-lg sticky top-0 z-50 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <AquaGuardianIcon className="h-8 w-8 text-accent"/>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{t.appTitle}</h1>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <nav className="hidden md:flex items-center space-x-1">
              <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10 transition-colors">{t.dashboard}</button>
              <button onClick={() => onNavigate(AppScreen.DATA_ENTRY)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10 transition-colors">{t.dataEntry}</button>
              <button onClick={() => onNavigate(AppScreen.SYMPTOM_CHECKER)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10 transition-colors">{t.symptomChecker}</button>
              <button onClick={() => onNavigate(AppScreen.CONSULTATION)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10 transition-colors">{t.consultDoctor}</button>
              <button onClick={onOpenEducation} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10 transition-colors">{t.education}</button>
            </nav>
            <div className="relative">
              <select
                aria-label="Language"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="bg-white/10 text-white pl-8 pr-4 py-2 rounded-md appearance-none text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value={Language.EN} className="text-black">{t.english}</option>
                <option value={Language.HI} className="text-black">{t.hindi}</option>
                <option value={Language.PB} className="text-black">{t.punjabi}</option>
                <option value={Language.BN} className="text-black">{t.bengali}</option>
              </select>
              <GlobeIcon className="w-5 h-5 absolute left-2 top-1/2 -translate-y-1/2 text-white pointer-events-none"/>
            </div>
          </div>
        </div>
        <div className="md:hidden flex items-center justify-around bg-white/5 py-1 text-xs">
            <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="px-2 py-2 rounded-md font-medium hover:bg-white/10 transition-colors">{t.dashboard}</button>
            <button onClick={() => onNavigate(AppScreen.DATA_ENTRY)} className="px-2 py-2 rounded-md font-medium hover:bg-white/10 transition-colors">{t.dataEntry}</button>
            <button onClick={() => onNavigate(AppScreen.SYMPTOM_CHECKER)} className="px-2 py-2 rounded-md font-medium hover:bg-white/10 transition-colors">{t.symptomChecker}</button>
            <button onClick={() => onNavigate(AppScreen.CONSULTATION)} className="px-2 py-2 rounded-md font-medium hover:bg-white/10 transition-colors">{t.consultDoctor}</button>
            <button onClick={onOpenEducation} className="px-2 py-2 rounded-md font-medium hover:bg-white/10 transition-colors">{t.education}</button>
        </div>
      </div>
    </header>
  );
};
