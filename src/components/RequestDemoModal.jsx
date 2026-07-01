import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import {useTranslation} from "react-i18next";
import {HOST_URL} from "../config/constants.js";

const initialFormData = {
    name: '',
    email: '',
    company: '',
    phone: ''
};

export const RequestDemoModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = React.useState(initialFormData);
    const [errors, setErrors] = React.useState({});
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submitStatus, setSubmitStatus] = React.useState(null);
    const { t } = useTranslation();

    // Close modal on escape key
    React.useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden'; // Prevent background scroll
        }

        return () => {
            window.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);
        setErrors({});

        try {
            const response = await fetch(`${HOST_URL}/lead`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (response.ok) { // Checks if status is 200-299
                setSubmitStatus("success");
                setFormData(initialFormData);
                setTimeout(() => {
                    onClose();
                    setSubmitStatus(null);
                }, 2000);
            } else {
                setSubmitStatus("error");
            }
        } catch (error) {
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }

    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={onClose}
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="ios-card w-full max-w-lg relative z-10 overflow-y-auto max-h-[90vh]"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="p-6 sm:p-8">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
                            aria-label={t("requestDemoModal.closeButtonAria")}
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h2 className="text-2xl font-display font-bold mb-6">
                            {t("requestDemoModal.title")}
                        </h2>

                        {submitStatus === 'success' ? (
                            <div className="text-ios-success text-center py-8">
                                <motion.div
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring" }}
                                >
                                    <p className="text-lg font-semibold mb-2">{t("requestDemoModal.status.success.title")}</p>
                                    <p>{t("requestDemoModal.status.success.message")}</p>
                                </motion.div>
                            </div>
                        ) : submitStatus === 'error' ? (
                            <div className="text-ios-error text-center py-8">
                                <p>{t("requestDemoModal.status.error.message")}</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {['name', 'email', 'companyName', 'phone'].map((field) => (
                                    <div key={field}>
                                        <label className="block text-sm font-medium mb-1.5" htmlFor={field}>
                                            {t(`requestDemoModal.form.labels.${field}`)}
                                        </label>
                                        <input
                                            id={field}
                                            name={field}
                                            type={field === 'email' ? 'email' : 'text'}
                                            value={formData[field]}
                                            onChange={handleChange}
                                            placeholder={t(`requestDemoModal.form.placeholders.${field}`)}
                                            className={`w-full p-3 rounded-lg border ${errors[field] ? 'border-ios-error ring-1 ring-ios-error' : 'border-gray-200'} focus:outline-none focus:border-ios-blue focus:ring-1 focus:ring-ios-blue transition-colors`}
                                        />
                                        {errors[field] && (
                                            <p className="mt-1.5 text-sm text-ios-error">{t(`requestDemoModal.form.errors.${field}`)}</p>
                                        )}
                                    </div>
                                ))}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`ios-button-primary w-full mt-8 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                                >
                                    {isSubmitting ? t("requestDemoModal.form.submitButton.loading") : t("requestDemoModal.form.submitButton.default")}
                                </button>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};