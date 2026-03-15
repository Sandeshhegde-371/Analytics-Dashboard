import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Lightbulb, Zap } from 'lucide-react';

interface AIDiscoveryProps {
  insights: string[];
  isLoading?: boolean;
}

const AIDiscovery: React.FC<AIDiscoveryProps> = ({ insights, isLoading }) => {
  if (!isLoading && insights.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-transparent border border-blue-500/20 p-6 rounded-2xl relative overflow-hidden group shadow-2xl"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
        <Sparkles className="w-16 h-16 text-blue-500" />
      </div>

      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-xl font-bold text-foreground">AI Discovery</h2>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-3">
             <div className="h-4 bg-accent/50 rounded animate-pulse w-3/4"></div>
             <div className="h-4 bg-accent/50 rounded animate-pulse w-1/2"></div>
             <div className="h-4 bg-accent/50 rounded animate-pulse w-2/3"></div>
          </div>
        ) : (
          insights.map((insight, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-3 items-start"
            >
              <div className="mt-1">
                {idx % 2 === 0 ? <TrendingUp className="w-4 h-4 text-blue-500" /> : <Lightbulb className="w-4 h-4 text-purple-500" />}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed italic">"{insight}"</p>
            </motion.div>
          ))
        )}
      </div>
      
      {!isLoading && (
        <p className="mt-6 text-[10px] uppercase font-bold tracking-widest text-blue-500/60">
          Generated from raw dataset context
        </p>
      )}
    </motion.div>
  );
};

export default AIDiscovery;
