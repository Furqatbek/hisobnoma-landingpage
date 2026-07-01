import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, ShoppingBag, Truck, Rocket } from 'lucide-react';
import { RequestDemoModal } from "./RequestDemoModal.jsx";
import { useTranslation } from 'react-i18next';

const profiles = [
  { icon: ShoppingBag, key: 'ecommerce' },
  { icon: Building2, key: 'retail' },
  { icon: Truck, key: 'distribution' },
  { icon: Rocket, key: 'startups' }
];

export const IdealCustomer = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRequestDemo = () => setIsModalOpen(true);

  return (
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
          >
            <h2 className="text-3xl font-display font-bold mb-4">{t('idealCustomer.title')}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t('idealCustomer.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {profiles.map((profile, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="ios-card p-6 text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-ios-blue/10 flex items-center justify-center">
                      <profile.icon className="w-6 h-6 text-ios-blue" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{t(`idealCustomer.profiles.${profile.key}.title`)}</h3>
                  <p className="text-gray-500 text-sm">{t(`idealCustomer.profiles.${profile.key}.description`)}</p>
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
              {t('idealCustomer.cta')}
            </button>
          </motion.div>
        </div>

        <RequestDemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </section>
  );
};
