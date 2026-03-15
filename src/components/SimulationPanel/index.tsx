import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';

interface Props {
  initialKpis: Record<string, number | string>;
  onSimulate: (kpis: Record<string, number | string>) => void;
}

const SimulationPanel: React.FC<Props> = ({ initialKpis, onSimulate }) => {
  const [values, setValues] = useState({ ...initialKpis });

  const handleSliderChange = (key: string, val: number) => {
    const next = { ...values, [key]: val };
    setValues(next);
    onSimulate(next);
  };

  const numericKpis = Object.entries(initialKpis).filter(
    ([_, v]) => typeof v === 'number'
  ) as [string, number][];

  return (
    <div className="bg-card border border-border p-6 rounded-xl shadow-lg sticky top-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sliders className="w-6 h-6 text-orange-400" />
          <h3 className="text-lg font-semibold text-foreground">What-if Simulation</h3>
        </div>
        <button 
          onClick={() => { setValues(initialKpis); onSimulate(initialKpis); }}
          className="text-slate-500 hover:text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-6">
        {numericKpis.map(([key, value]) => (
          <div key={key}>
            <div className="flex justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {key.replace(/_/g, ' ')}
              </label>
              <span className="text-sm font-bold text-blue-400">
                {Number(values[key]).toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={value * 2}
              value={Number(values[key])}
              onChange={(e) => handleSliderChange(key, parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-orange-400/10 border border-orange-400/20 rounded-lg">
        <p className="text-xs text-orange-200/70 leading-relaxed italic">
          * Adjusting these parameters simulates the impact on projected revenue and growth trends in real-time.
        </p>
      </div>
    </div>
  );
};

export default SimulationPanel;
