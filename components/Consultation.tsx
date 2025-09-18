
import React from 'react';
import type { TranslationSet } from '../types';
import { DOCTORS } from '../constants';

interface ConsultationProps {
    t: TranslationSet;
}

export const Consultation: React.FC<ConsultationProps> = ({ t }) => {

    const handleConsult = (doctorName: string) => {
        alert(`This is a demo.\nIn a real application, clicking this button would start a consultation with ${doctorName}.\nPlease contact your local health center for medical advice.`);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-text-primary">{t.consultationTitle}</h1>
                <p className="text-text-secondary mt-1">{t.consultationDescription}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-bold mb-6 text-center">{t.availableDoctors}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {DOCTORS.map(doctor => (
                        <div key={doctor.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col text-center transition-transform hover:scale-105">
                            <img src={doctor.imageUrl} alt={doctor.name} className="w-full h-48 object-cover"/>
                            <div className="p-4 flex flex-col flex-grow">
                                <h3 className="font-bold text-lg text-text-primary">{doctor.name}</h3>
                                <p className="text-text-secondary text-sm">{t[doctor.specialty as keyof TranslationSet]}</p>
                                
                                <div className="text-left mt-3 text-sm text-text-secondary space-y-1 flex-grow">
                                    <p><span className="font-semibold text-text-primary">{t.consultationFee}:</span> {doctor.consultationFee}</p>
                                    <p><span className="font-semibold text-text-primary">{t.availability}:</span> {doctor.availability}</p>
                                </div>

                                <button
                                    onClick={() => handleConsult(doctor.name)} 
                                    className="mt-4 w-full px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-accent hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
                                >
                                    {t.consultNow}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};