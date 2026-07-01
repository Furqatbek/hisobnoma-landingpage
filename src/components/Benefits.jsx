import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  BarChart2,
  Clock,
  PiggyBank,
  ArrowUpRight
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { RequestDemoModal } from "./RequestDemoModal.jsx";

const benefitsMap = [
  { icon: Zap, key: 'efficiency', color: 'text-ios-blue' },
  { icon: BarChart2, key: 'tracking', color: 'text-ios-purple' },
  { icon: Clock, key: 'fulfillment', color: 'text-ios-success' },
  { icon: PiggyBank, key: 'costSavings', color: 'text-ios-warning' },
  { icon: ArrowUpRight, key: 'scalability', color: 'text-ios-blue' }
];

export const Benefits = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRequestDemo = () => {
    setIsModalOpen(true);
  };

  return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {t('benefitsSection.title')}
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              {t('benefitsSection.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {benefitsMap.map((benefit, index) => (
                <motion.div
                    key={benefit.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="ios-card p-6 hover:shadow-ios-md transition-shadow duration-300"
                >
                  <div className={`w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4 ${benefit.color}`}>
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    {t(`benefitsSection.benefits.${benefit.key}.title`)}
                  </h3>
                  <p className="text-gray-500">
                    {t(`benefitsSection.benefits.${benefit.key}.description`)}
                  </p>
                </motion.div>
            ))}
          </div>

          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
          >
            <button className="ios-button-primary" onClick={handleRequestDemo}>
              {t('benefitsSection.cta')}
            </button>
          </motion.div>
        </div>
        {/* Request Demo Modal */}
        <RequestDemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </section>
  );
};
