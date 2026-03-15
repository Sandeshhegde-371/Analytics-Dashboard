import React from 'react';
import { motion } from 'framer-motion';
import { KPIObject } from '../../types/analytics';
import { TrendingUp, Users, DollarSign, ShoppingCart, Activity } from 'lucide-react';

interface Props {
  kpis: KPIObject;
}

const KPICards: React.FC<Props> = ({ kpis }) => {
  const getIcon = (key: string) => {
    const k = key.toLowerCase();
    if (k.includes('revenue') || k.includes('price')) return <DollarSign className="w-6 h-6 text-blue-400" />;
    if (k.includes('order') || k.includes('sales')) return <ShoppingCart className="w-6 h-6 text-emerald-400" />;
    if (k.includes('user') || k.includes('customer')) return <Users className="w-6 h-6 text-purple-400" />;
    if (k.includes('growth') || k.includes('trend')) return <TrendingUp className="w-6 h-6 text-orange-400" />;
    return <Activity className="w-6 h-6 text-slate-400" />;
  };

  const formatValue = (value: number | string) => {
    if (typeof value === 'number') {
      if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
      return value.toLocaleString();
    }
    return value;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {Object.entries(kpis).map(([key, value], index) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="bg-card border border-border p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-400 uppercase tracking-wider">
              {key.replace(/_/g, ' ')}
            </span>
            <div className="p-2 bg-slate-800 rounded-lg">
              {getIcon(key)}
            </div>
          </div>
          <div className="text-3xl font-bold text-foreground">
            {formatValue(value)}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default KPICards;
