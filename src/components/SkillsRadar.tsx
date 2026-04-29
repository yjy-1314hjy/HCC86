import React from 'react';
import { motion } from 'framer-motion';

const videoEditingSkills = [
  { name: '达芬奇', level: 90, icon: 'fa-palette' },
  { name: '剪映专业版', level: 95, icon: 'fa-scissors' },
  { name: 'PR', level: 92, icon: 'fa-film' },
  { name: 'AE', level: 88, icon: 'fa-magic' },
  { name: 'AU', level: 85, icon: 'fa-music' },
  { name: 'AI 视频生成', level: 90, icon: 'fa-robot' }
];

const operationSkills = [
  { name: '内容策划', level: 92, icon: 'fa-lightbulb' },
  { name: '用户运营', level: 88, icon: 'fa-users' },
  { name: '矩阵运营', level: 85, icon: 'fa-th' },
  { name: '视频数据分析', level: 90, icon: 'fa-chart-bar' }
];

const SkillCard = ({ skill, index }: { skill: typeof videoEditingSkills[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.02, y: -4 }}
    className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-accent/50 hover:bg-white/10 transition-all duration-300"
  >
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent/20 to-rose-500/20 flex items-center justify-center group-hover:from-accent/30 group-hover:to-rose-500/30 transition-all duration-300">
        <i className={`fas ${skill.icon} text-accent text-lg`}></i>
      </div>
      <div className="flex-1">
        <h4 className="text-white font-medium text-sm mb-1">{skill.name}</h4>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              transition={{ duration: 0.8, delay: index * 0.08 + 0.2 }}
              viewport={{ once: true }}
              className="h-full bg-gradient-to-r from-accent to-rose-400 rounded-full"
            />
          </div>
          <span className="text-accent text-xs font-semibold">{skill.level}%</span>
        </div>
      </div>
    </div>
  </motion.div>
);

const CategorySection = ({ title, skills, icon }: { title: string; skills: typeof videoEditingSkills; icon: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8"
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-rose-500 flex items-center justify-center">
        <i className={`fas ${icon} text-white text-lg`}></i>
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      {skills.map((skill, index) => (
        <SkillCard key={skill.name} skill={skill} index={index} />
      ))}
    </div>
  </motion.div>
);

export default function SkillsRadar() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">专业技能</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">视频剪辑与运营能力全景展示</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          <CategorySection
            title="视频剪辑"
            icon="fa-video"
            skills={videoEditingSkills}
          />
          <CategorySection
            title="内容运营"
            icon="fa-chart-line"
            skills={operationSkills}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {['达芬奇调色', '剪映快剪', 'PR精剪', 'AE动效', 'AU音频', 'AI生成'].map((tag, index) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:border-accent/50 hover:text-accent transition-all duration-300"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
