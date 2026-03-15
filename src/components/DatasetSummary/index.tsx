import React from 'react';
import { Database, Columns, Rows } from 'lucide-react';
import { AnalyticsSummary } from '../../types/analytics';

interface Props {
  summary: AnalyticsSummary;
}

const DatasetSummary: React.FC<Props> = ({ summary }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-lg mb-8">
      <div className="flex items-center gap-2 mb-6">
        <Database className="w-6 h-6 text-emerald-400" />
        <h2 className="text-xl font-bold text-foreground">Dataset Metadata</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-800 rounded-lg">
            <Rows className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-slate-400 mb-1">Total Records</p>
            <p className="text-2xl font-bold text-foreground">{summary.rows.toLocaleString()}</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-800 rounded-lg">
            <Columns className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm text-slate-400 mb-1">Columns Analyzed</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {summary.columns.map((col) => (
                <span 
                  key={col} 
                  className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs text-slate-300"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatasetSummary;
