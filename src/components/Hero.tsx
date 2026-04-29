import React from 'react';
import { motion } from 'framer-motion';
import { Play, ChevronDown } from 'lucide-react';
import { SparklesText } from '../components/ui/sparkles-text';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-surface" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1920&q=80')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <div className="w-24 h-24 mx-auto rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center animate-float">
            <Play className="w-10 h-10 text-accent" fill="currentColor" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-4 px-2"
        >
          <SparklesText
            text="杨珈懿"
            className="text-4xl sm:text-5xl md:text-7xl font-bold font-heading text-gradient"
            sparklesCount={12}
            colors={{ first: '#E11D48', second: '#FB7185' }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-4 font-heading px-4"
        >
          AI视频剪辑师 / 短视频编导
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-sm sm:text-base md:text-lg text-muted max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4 sm:px-6"
        >
          擅长多类型视频剪辑，可制作商业片、口播、vlog 及公益短片，能独立完成文案撰写。
          熟悉短视频流量逻辑，可运用 AI 工具辅助剪辑、生图与视频创作，提升工作效率。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
        >
          <button
            onClick={() => onNavigate('portfolio')}
            className="group px-6 sm:px-8 py-3 sm:py-4 bg-accent text-white rounded-full font-medium text-base sm:text-lg hover:bg-accent/90 transition-all duration-300 flex items-center gap-2 glow-accent w-full sm:w-auto justify-center"
          >
            <Play className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" />
            查看作品集
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 sm:px-8 py-3 sm:py-4 border border-white/30 text-white rounded-full font-medium text-base sm:text-lg hover:bg-white/10 transition-all duration-300 w-full sm:w-auto"
          >
            联系我
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="cursor-pointer"
          onClick={() => onNavigate('resume')}
        >
          <ChevronDown className="w-8 h-8 text-white/50" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
