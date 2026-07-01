import React from 'react';
import { useTranslation } from 'react-i18next';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export const Footer = () => {
  const { t } = useTranslation();

  return (
      <footer className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-2xl font-display font-bold mb-4">{t('footer.company_name')}</h3>
              <p className="text-gray-500">{t('footer.company_description')}</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">{t('footer.sections.product')}</h4>
              <ul className="space-y-2 text-gray-500">
                <li><a href="#" className="hover:text-ios-blue transition-colors">{t('footer.links.features')}</a></li>
                <li><a href="#" className="hover:text-ios-blue transition-colors">{t('footer.links.pricing')}</a></li>
                <li><a href="#" className="hover:text-ios-blue transition-colors">{t('footer.links.enterprise')}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">{t('footer.sections.company')}</h4>
              <ul className="space-y-2 text-gray-500">
                <li><a href="#" className="hover:text-ios-blue transition-colors">{t('footer.links.about')}</a></li>
                <li><a href="#" className="hover:text-ios-blue transition-colors">{t('footer.links.blog')}</a></li>
                <li><a href="#" className="hover:text-ios-blue transition-colors">{t('footer.links.contact')}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">{t('footer.sections.connect')}</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-ios-blue transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-ios-blue transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-ios-blue transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-ios-blue transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-12 pt-8 text-center text-gray-500">
            <p>{t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
  );
};
