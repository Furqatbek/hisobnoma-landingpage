import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

export const FAQ = () => {
  const { t } = useTranslation();
  const faqs = t('faq.faqs', { returnObjects: true });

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
              {t('faq.faq_title')}
            </h2>
            <p className="text-gray-500">{t('faq.faq_subtitle')}</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <Accordion.Root type="single" collapsible>
              {faqs.map((faq, index) => (
                  <Accordion.Item key={index} value={`item-${index}`} className="mb-4">
                    <Accordion.Header>
                      <Accordion.Trigger className="w-full flex items-center justify-between p-6 ios-card text-left hover:bg-gray-50/80 transition-colors">
                        <span className="text-lg font-semibold">{faq.question}</span>
                        <ChevronDown className="w-5 h-5 text-ios-blue transition-transform duration-300 ease-ios group-data-[state=open]:rotate-180" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                      <div className="p-6 ios-card mt-1 text-gray-500">
                        {faq.answer}
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </section>
  );
};
