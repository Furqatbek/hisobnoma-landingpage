import React from 'react';
import { motion } from 'framer-motion';
import { Activity, PieChart, Play, Package } from 'lucide-react';
import { useTranslation } from 'react-i18next';
const features = [
  {
    icon: Activity,
    key: 'tracking',
    color: 'text-ios-blue'
  },
  {
    icon: PieChart,
    key: 'forecasting',
    color: 'text-ios-purple'
  },
  {
    icon: Play,
    key: 'integration',
    color: 'text-ios-success'
  },
  {
    icon: Package,
    key: 'automation',
    color: 'text-ios-warning'
  }
];

export const Features = () => {
  const { t } = useTranslation();

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-display font-bold mb-4">
            {t('features.title')}
          </h2>
          <p className="text-gray-500">
            {t('features.subtitle')}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="ios-card p-6"
            >
              <div className={`w-11 h-11 rounded-ios flex items-center justify-center mb-4 ${feature.color} bg-gray-100`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t(`features.list.${feature.key}.title`)}</h3>
              <p className="text-gray-500">{t(`features.list.${feature.key}.description`)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};