import React, { useState } from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import { RequestDemoModal } from "./RequestDemoModal.jsx";

export const Header = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRequestDemo = () => {
    setIsModalOpen(true);
  };

  return (
      <>
        <header className="fixed top-0 left-0 right-0 z-50 ios-blur-bg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex-shrink-0">
                <a href="#" className="text-2xl font-display font-bold">
                  Hisobnoma
                </a>
              </div>

              {/* Navigation - Centered */}
              <nav className="hidden md:flex items-center justify-center flex-1 space-x-8">
                <a href="#features" className="text-gray-600 hover:text-ios-blue transition-colors">
                  {t('nav.aboutUs')}
                </a>
                <a href="#pricing" className="text-gray-600 hover:text-ios-blue transition-colors">
                  {t('nav.pricing')}
                </a>
                <a href="#contacts" className="text-gray-600 hover:text-ios-blue transition-colors">
                  {t('nav.contacts')}
                </a>
              </nav>

              {/* Right section */}
              <div className="flex items-center space-x-4">
                <LanguageSwitcher />
                <button
                    onClick={handleRequestDemo}
                    className="ios-button-primary"
                >
                  {t('nav.requestDemo')}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Request Demo Modal */}
        <RequestDemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </>
  );
};
