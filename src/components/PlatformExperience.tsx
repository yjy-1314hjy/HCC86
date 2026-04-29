import React from 'react';
import { motion } from 'framer-motion';
import { Users, Play, Heart, MessageCircle, TrendingUp } from 'lucide-react';

const platforms = [
  {
    name: '抖音',
    icon: 'fa-brands fa-tiktok',
    color: '#000000',
    stats: [
      { label: '粉丝量', value: '15万', icon: Users },
      { label: '总播放量', value: '1000万+', icon: Play },
      { label: '获赞数', value: '60万', icon: Heart },
      { label: '互动率', value: '9.5%', icon: MessageCircle }
    ],
    highlights: ['AI辅助剪辑效率提升50%', '单条最高播放量300万', '月均涨粉1万+']
  },
  {
    name: '小红书',
    icon: 'fa-solid fa-book-open',
    color: '#FF2442',
    stats: [
      { label: '粉丝量', value: '10万', icon: Users },
      { label: '笔记数', value: '200篇', icon: Play },
      { label: '获赞收藏', value: '35万', icon: Heart },
      { label: '互动率', value: '14%', icon: MessageCircle }
    ],
    highlights: ['AI生图辅助封面设计', '爆款笔记率40%', '品牌合作30+']
  },
  {
    name: 'B站',
    icon: 'fa-brands fa-bilibili',
    color: '#00A1D6',
    stats: [
      { label: '粉丝量', value: '8万', icon: Users },
      { label: '播放量', value: '500万', icon: Play },
      { label: '投币数', value: '12万', icon: Heart },
      { label: '完播率', value: '68%', icon: TrendingUp }
    ],
    highlights: ['AI辅助脚本创作', '视频平均完播率68%', '充电人数2000+']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function PlatformExperience() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
            <span className="text-gradient">平台内容经验</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            多平台内容运营实战经验，累计服务粉丝 26万+
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {platforms.map((platform) => (
            <motion.div
              key={platform.name}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card rounded-2xl p-6 platform-card cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center platform-icon"
                  style={{ backgroundColor: platform.color }}
                >
                  <i className={`${platform.icon} text-white text-2xl`} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-heading">{platform.name}</h3>
                  <p className="text-muted text-sm">内容运营账号</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {platform.stats.map((stat) => (
                  <div key={stat.label} className="bg-primary/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-accent mb-1">
                      <stat.icon className="w-4 h-4" />
                      <span className="text-xs">{stat.label}</span>
                    </div>
                    <p className="text-xl font-bold font-heading">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {platform.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
