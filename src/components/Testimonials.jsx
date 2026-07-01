import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export const Testimonials = () => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const testimonials = t('testimonialsSection.testimonials', { returnObjects: true });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
          >
            <h2 className="text-3xl font-display font-bold mb-4">
              {t('testimonialsSection.title')}
            </h2>
            <p className="text-gray-500">
              {t('testimonialsSection.subtitle')}
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="ios-card p-8"
            >
              <p className="text-xl mb-6">"{testimonials[current].content}"</p>
              <div>
                <p className="font-semibold">{testimonials[current].name}</p>
                <p className="text-gray-500">{testimonials[current].role}</p>
                <p className="text-ios-blue">{testimonials[current].company}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
  );
};
