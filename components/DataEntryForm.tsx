
import React, { useState } from 'react';
import type { TranslationSet, HealthReport } from '../types';

interface DataEntryFormProps {
  t: TranslationSet;
  onSubmit: (data: Omit<HealthReport, 'id' | 'date'>) => void;
  onCancel: () => void;
}

export const DataEntryForm: React.FC<DataEntryFormProps> = ({ t, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    district: 'Gorakhpur',
    block: 'Sadar',
    village: 'New Village',
    diarrhea: '5',
    cholera: '1',
    typhoid: '0',
    hepatitis: '0',
    turbidity: '8',
    ph: '6.7',
    eColi: '25',
    season: 'Monsoon' as 'Monsoon' | 'Winter' | 'Summer',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submissionData = {
      district: formData.district,
      block: formData.block,
      village: formData.village,
      diarrhea: parseInt(formData.diarrhea, 10),
      cholera: parseInt(formData.cholera, 10),
      typhoid: parseInt(formData.typhoid, 10),
      hepatitis: parseInt(formData.hepatitis, 10),
      waterQuality: {
        turbidity: parseFloat(formData.turbidity),
        ph: parseFloat(formData.ph),
        eColi: parseInt(formData.eColi, 10),
      },
      season: formData.season,
    };
    onSubmit(submissionData);
  };

  const renderInput = (label: string, name: string, type = 'text', required = true, step?: string) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-text-secondary">{label}</label>
      <input
        type={type}
        name={name}
        id={name}
        value={formData[name as keyof typeof formData]}
        onChange={handleChange}
        required={required}
        step={step}
        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm"
      />
    </div>
  );

  const FormSection: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
    <div className="space-y-6">
        <div className="bg-gray-50 p-3 rounded-t-lg border-b">
            <h2 className="text-lg font-semibold text-primary">{title}</h2>
        </div>
        <div className="px-6 pb-6">
            {children}
        </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-text-primary">{t.newDataReport}</h1>
      </div>
      <form onSubmit={handleSubmit} className="divide-y divide-gray-200">
        <FormSection title={t.locationInfo}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {renderInput(t.district, 'district')}
                {renderInput(t.block, 'block')}
                {renderInput(t.village, 'village')}
            </div>
        </FormSection>

        <FormSection title={t.healthMetrics}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {renderInput(t.diarrheaCases, 'diarrhea', 'number')}
                {renderInput(t.choleraCases, 'cholera', 'number')}
                {renderInput(t.typhoidCases, 'typhoid', 'number')}
                {renderInput(t.hepatitisCases, 'hepatitis', 'number')}
            </div>
        </FormSection>

        <FormSection title={t.waterQuality}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {renderInput(t.turbidity, 'turbidity', 'number', true, '0.1')}
                {renderInput(t.phLevel, 'ph', 'number', true, '0.1')}
                {renderInput(t.eColiCount, 'eColi', 'number')}
            </div>
        </FormSection>

        <FormSection title={t.seasonalInfo}>
            <div>
                <label htmlFor="season" className="block text-sm font-medium text-text-secondary">{t.season}</label>
                <select id="season" name="season" value={formData.season} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm rounded-md">
                    <option value="Monsoon">{t.monsoon}</option>
                    <option value="Winter">{t.winter}</option>
                    <option value="Summer">{t.summer}</option>
                </select>
            </div>
        </FormSection>

        {/* Actions */}
        <div className="flex justify-end space-x-4 p-6 bg-gray-50 rounded-b-xl">
          <button type="button" onClick={onCancel} className="px-6 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary">
            {t.cancel}
          </button>
          <button type="submit" className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-accent hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
            {t.submit}
          </button>
        </div>
      </form>
    </div>
  );
};
