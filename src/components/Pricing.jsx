import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { RequestDemoModal } from './RequestDemoModal.jsx';

export const Pricing = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleRequestDemo = () => setIsModalOpen(true);

    const plans = [
        {
            name: 'Start',
            price: '300 000 UZS',
            period: '/месяц',
            popular: false,
            features: [
                'Автоматизация продаж',
                'Учёт складов',
                'Финансовая отчётность',
                'Базовая техподдержка',
            ],
            buttonLabel: 'Начать сейчас',
        },
        {
            name: 'Individual',
            price: 'По договорённости',
            period: '',
            popular: false,
            features: [
                'Полный набор модулей ERP',
                'Индивидуальная настройка под бизнес-задачи',
                'Приоритетная техподдержка',
            ],
            buttonLabel: 'Уточнить детали',
        },
    ];

    return (
        <section id="pricing" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-display font-bold mb-4">
                        Наши тарифы
                    </h2>
                    <p className="text-gray-500">
                        Выберите подходящий план или свяжитесь с нами для индивидуальных условий
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="border rounded-lg p-8 flex flex-col"
                        >
                            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                            <div className="mb-6">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                <span className="text-gray-500 ml-1">{plan.period}</span>
                            </div>
                            <ul className="flex-1 space-y-3 mb-8">
                                {plan.features.map((feat, idx) => (
                                    <li key={idx} className="flex items-center text-gray-700">
                                        <Check className="w-5 h-5 text-green-500 mr-2" />
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                            <button
                                onClick={handleRequestDemo}
                                className="mt-auto bg-ios-blue text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                            >
                                {plan.buttonLabel}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            <RequestDemoModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </section>
    );
};
