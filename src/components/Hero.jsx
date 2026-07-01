import React, {useState} from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUp, TrendingUp, Clock, ShieldCheck } from 'lucide-react';
import {RequestDemoModal} from "./RequestDemoModal.jsx";

export const Hero = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  
  const stats = [
    {
      before: '47%',
      after: '98%',
      label: t('hero.stats.inventory.label'),
      icon: ShieldCheck,
      color: 'text-ios-blue'
    },
    {
      before: '180min',
      after: '15min',
      label: t('hero.stats.processing.label'),
      icon: Clock,
      color: 'text-ios-purple'
    },
    {
      before: '23%',
      after: '89%',
      label: t('hero.stats.efficiency.label'),
      icon: TrendingUp,
      color: 'text-ios-success'
    },
    {
      before: '-12%',
      after: '+30%',
      label: t('hero.stats.revenue.label'),
      icon: ArrowUp,
      color: 'text-ios-warning'
    }
  ];

  const handleRequestDemo = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex items-center bg-gray-100 px-4 sm:px-6 lg:px-8 py-20">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight mb-6 whitespace-pre-line">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-500 mb-8 max-w-2xl">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleRequestDemo}
                className="ios-button-primary"
              >
                {t('hero.cta.primary')}
              </button>
              <button className="ios-button-secondary">
                {t('hero.cta.secondary')}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                className="ios-card p-6"
              >
                <div className={`w-10 h-10 rounded-ios flex items-center justify-center mb-4 ${stat.color} bg-gray-100`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{stat.label}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500 line-through">{stat.before}</span>
                  <span className="text-2xl font-bold text-ios-blue">{stat.after}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      {/* Request Demo Modal */}
      <RequestDemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};