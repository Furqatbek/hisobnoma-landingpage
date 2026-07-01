import React from 'react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Phone,
    Mail,
    MapPin,
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    CheckCircle,
    AlertCircle,
    SendIcon
} from 'lucide-react';

export const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);
    const { t } = useTranslation();

    const contactInfo = {
        phone: '+99 894 114 32 32',
        telegram: '@hisobnoma_uz',
        address: 'Toshkent sh, Chilonzor-18',
        socials: [
            { icon: Facebook, link: '#', label: 'Facebook' },
            { icon: Twitter, link: '#', label: 'Twitter' },
            { icon: Linkedin, link: '#', label: 'LinkedIn' },
            { icon: Instagram, link: '#', label: 'Instagram' }
        ]
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);
        setErrors({});

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSubmitStatus(null), 3000);
        } catch (error) {
            setSubmitStatus('error');
            setTimeout(() => setSubmitStatus(null), 3000);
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

    return (
        <div id="contacts" className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight mb-4">
                        Get in Touch
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Have questions or want to learn more? We'd love to hear from you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="ios-card p-8 space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="bg-ios-blue/10 p-3 rounded-full">
                                    <Phone className="w-6 h-6 text-ios-blue" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">Phone</h3>
                                    <p className="text-gray-600">{contactInfo.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-ios-purple/10 p-3 rounded-full">
                                    <SendIcon className="w-6 h-6 text-ios-purple" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">Telegram</h3>
                                    <p className="text-gray-600">{contactInfo.telegram}</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-ios-success/10 p-3 rounded-full">
                                    <MapPin className="w-6 h-6 text-ios-success" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">Address</h3>
                                    <p className="text-gray-600">{contactInfo.address}</p>
                                </div>
                            </div>
                        </div>

                        <div className="ios-card p-8">
                            <h3 className="font-semibold mb-4">Connect With Us</h3>
                            <div className="flex space-x-4">
                                {contactInfo.socials.map((social, index) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.link}
                                        className="bg-gray-100 p-3 rounded-full text-gray-600 hover:text-ios-blue hover:bg-ios-blue/10 transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: 0.4 + (index * 0.1) }}
                                    >
                                        <social.icon className="w-5 h-5" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className="ios-card p-8">
                            <h2 className="text-2xl font-display font-bold mb-6">Send us a Message</h2>

                            {submitStatus && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`p-4 rounded-ios mb-6 flex items-center space-x-2 ${
                                        submitStatus === 'success'
                                            ? 'bg-ios-success/10 text-ios-success'
                                            : 'bg-ios-error/10 text-ios-error'
                                    }`}
                                >
                                    {submitStatus === 'success' ? (
                                        <>
                                            <CheckCircle className="w-5 h-5" />
                                            <span>Message sent successfully!</span>
                                        </>
                                    ) : (
                                        <>
                                            <AlertCircle className="w-5 h-5" />
                                            <span>Failed to send message. Please try again.</span>
                                        </>
                                    )}
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2" htmlFor="name">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full p-3 rounded-ios border ${
                                            errors.name ? 'border-ios-error' : 'border-gray-200'
                                        } focus:outline-none focus:border-ios-blue focus:ring-1 focus:ring-ios-blue`}
                                        placeholder="Your name"
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-ios-error">{errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full p-3 rounded-ios border ${
                                            errors.email ? 'border-ios-error' : 'border-gray-200'
                                        } focus:outline-none focus:border-ios-blue focus:ring-1 focus:ring-ios-blue`}
                                        placeholder="your.email@example.com"
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-sm text-ios-error">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2" htmlFor="subject">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className={`w-full p-3 rounded-ios border ${
                                            errors.subject ? 'border-ios-error' : 'border-gray-200'
                                        } focus:outline-none focus:border-ios-blue focus:ring-1 focus:ring-ios-blue`}
                                        placeholder="How can we help?"
                                    />
                                    {errors.subject && (
                                        <p className="mt-1 text-sm text-ios-error">{errors.subject}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2" htmlFor="message">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={4}
                                        className={`w-full p-3 rounded-ios border ${
                                            errors.message ? 'border-ios-error' : 'border-gray-200'
                                        } focus:outline-none focus:border-ios-blue focus:ring-1 focus:ring-ios-blue`}
                                        placeholder="Your message..."
                                    />
                                    {errors.message && (
                                        <p className="mt-1 text-sm text-ios-error">{errors.message}</p>
                                    )}
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="ios-button-primary w-full"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};