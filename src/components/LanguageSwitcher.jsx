import React from 'react';
import { useTranslation } from 'react-i18next';
import { Menu } from '@headlessui/react';
import { Globe } from 'lucide-react';

const languages = {
  en: 'English',
  ru: 'Русский',
  'uz-Cyrl': 'Ўзбекча',
  'uz-Latn': "O'zbekcha"
};

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <Menu as="div" className="relative ml-4">
      <Menu.Button className="flex items-center space-x-1 text-gray-600 hover:text-gray-900">
        <Globe className="w-5 h-5" />
        <span className="hidden sm:inline">{languages[i18n.language]}</span>
      </Menu.Button>

      <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
        <div className="py-1">
          {Object.entries(languages).map(([code, name]) => (
            <Menu.Item key={code}>
              {({ active }) => (
                <button
                  className={`${
                    active ? 'bg-gray-100' : ''
                  } ${
                    i18n.language === code ? 'text-ios-blue' : 'text-gray-900'
                  } group flex w-full items-center px-4 py-2 text-sm`}
                  onClick={() => i18n.changeLanguage(code)}
                >
                  {name}
                </button>
              )}
            </Menu.Item>
          ))}
        </div>
      </Menu.Items>
    </Menu>
  );
};