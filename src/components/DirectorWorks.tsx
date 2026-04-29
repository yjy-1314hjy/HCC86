import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Film, Clock, Users, Eye } from 'lucide-react';

interface WorkItem {
  id: string;
  title: string;
  category: string;
  platform: string;
  duration: string;
  views: string;
  concept: string;
  highlights: string[];
  results: string;
}

const works: WorkItem[] = [
  {
    id: '1',
    title: '《城市夜行者》系列',
    category: '剧情短片',
    platform: '抖音',
    duration: '3-5分钟',
    views: '500万+',
    concept: '以都市夜生活为背景，讲述普通人的温暖故事，引发情感共鸣',
    highlights: ['黄金3秒开场设计', '情绪递进式叙事', '悬念反转结尾'],
    results: '单条最高播放量280万，涨粉15万'
  },
  {
    id: '2',
    title: '《美食探店日记》',
    category: '探店Vlog',
    platform: '小红书',
    duration: '1-2分钟',
    views: '300万+',
    concept: '第一人称沉浸式探店，突出食物质感和店铺氛围',
    highlights: ['ASMR音效设计', '快节奏剪辑', '口播与画面结合'],
    results: '合作商家转化率提升40%'
  },
  {
    id: '3',
    title: '《职场进化论》',
    category: '知识科普',
    platform: 'B站',
    duration: '8-10分钟',
    views: '150万+',
    concept: '用轻松幽默的方式解读职场技能，干货与趣味并存',
    highlights: ['信息图表可视化', '真人出镜+动画结合', '分段式结构'],
    results: '系列视频平均完播率65%'
  }
];

const categories = ['全部', '剧情短片', '探店Vlog', '知识科普'];

export default function DirectorWorks() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredWorks = activeCategory === '全部'
    ? works
    : works.filter(w => w.category === activeCategory);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase">Director</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 font-heading">编导作品</h2>
          <p className="text-muted max-w-2xl mx-auto">从创意构思到成片交付，完整把控每个环节</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-accent text-white'
                  : 'bg-primary/50 text-gray-300 hover:bg-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredWorks.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(expandedId === work.id ? null : work.id)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Film className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold font-heading">{work.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {work.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {work.views}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs">
                        {work.platform}
                      </span>
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expandedId === work.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-muted" />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedId === work.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-white/10"
                  >
                    <div className="p-6 grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-medium text-accent mb-2">创意概念</h4>
                        <p className="text-gray-300 text-sm leading-relaxed">{work.concept}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-accent mb-2">核心亮点</h4>
                        <ul className="space-y-2">
                          {work.highlights.map((h, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <div className="flex items-center gap-2 p-4 rounded-xl bg-accent/10 border border-accent/20">
                        <Users className="w-5 h-5 text-accent" />
                        <span className="text-sm text-gray-300">数据表现：</span>
                        <span className="text-accent font-medium">{work.results}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
