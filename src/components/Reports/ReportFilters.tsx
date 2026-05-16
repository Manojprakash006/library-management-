import React from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

interface ReportFiltersProps {
  startDate: Date | null;
  endDate: Date | null;
  onDateChange: (dates: [Date | null, Date | null]) => void;
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  onFilterTypeChange: (type: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom') => void;
}

const ReportFilters: React.FC<ReportFiltersProps> = ({
  startDate,
  endDate,
  onDateChange,
  filterType,
  onFilterTypeChange,
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        {/* Daily Date Picker */}
        <div className="relative">
          <DatePicker
            selected={filterType === 'daily' ? startDate : new Date()}
            onChange={(date) => {
              onFilterTypeChange('daily');
              onDateChange([date, date]);
            }}
            className={`pl-9 pr-4 py-2 border rounded-lg text-sm font-bold transition-all focus:outline-none w-40 ${
              filterType === 'daily' 
                ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                : 'bg-blue-50 border-blue-100 text-blue-700'
            }`}
            dateFormat="dd MMM yyyy"
          />
          <Calendar className={`absolute left-3 top-2.5 w-4 h-4 ${filterType === 'daily' ? 'text-white' : 'text-blue-600'}`} />
        </div>

        <div className="flex bg-gray-100 p-1 rounded-lg">
          {(['weekly', 'monthly', 'yearly'] as const).map((type) => (
            <button
              key={type}
              onClick={() => onFilterTypeChange(type)}
              className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                filterType === type
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
          <button
            onClick={() => onFilterTypeChange('custom')}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
              filterType === 'custom'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
            }`}
          >
            Custom
          </button>
        </div>
      </div>

    </div>
  );
};

export default ReportFilters;
