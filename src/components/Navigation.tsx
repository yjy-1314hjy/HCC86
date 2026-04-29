import React from 'react';
import { motion } from 'framer-motion';
import { SparklesText } from './ui/sparkles-text';

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const navItems = [
  { id: 'hero', label: '首页' },
  { id: 'resume', label: '简历' },
  { id: 'portfolio', label: '作品' },
  { id: 'skills', label: '技能' },
  { id: 'contact', label: '联系' }
];

const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
            onClick={() => onNavigate('hero')}
          >
            <SparklesText
              text="Yang"
              className="font-heading font-bold text-xl text-white"
              sparklesCount={6}
              colors={{ first: '#E11D48', second: '#FB7185' }}
            />
          </motion.div>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-4 py-2 text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-accent'
                    : 'text-white/60 hover:text-white'
                }`}
                style={{ fontFamily: '"Noto Sans SC", "PingFang SC", sans-serif' }}
              >
                <span className="relative z-10">{item.label}</span>
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <div className="flex md:hidden items-center gap-2">
            {['resume', 'portfolio', 'contact'].map((id) => (
              <motion.button
                key={id}
                onClick={() => onNavigate(id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  activeSection === id
                    ? 'bg-accent text-white'
                    : 'bg-white/10 text-white/70'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {navItems.find(i => i.id === id)?.label}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('contact')}
            className="px-5 py-2 bg-accent text-white text-sm font-medium rounded-full hover:bg-accent/90 transition-colors"
          >
            联系我
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
