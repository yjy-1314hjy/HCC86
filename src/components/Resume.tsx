import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Briefcase, Mail, Phone, MapPin, ChevronDown, Film, School, Award } from 'lucide-react';
import { ImageAutoSlider } from './ui/image-auto-slider';

const educationData = [
  {
    school: '湖北科技学院',
    degree: '物联网工程 本科',
    college: '计算机科学与技术学院',
    period: '2018 - 2022',
    description: '主修计算机科学与技术，选修影视后期制作',
    highlights: ['计算机基础扎实', '跨学科影视技能', '技术与艺术融合']
  }
];

const workData = [
  {
    company: '四川秋拾新远',
    position: '短视频剪辑 & 运营',
    period: '2025.02 - 2025.10',
    duration: '9个月',
    description: '辅助全平台短视频剪辑和包装，月均稳定产出 30+条成片，助力账号播放量与粉丝互动率双增长。负责核心用户社群全周期运营，辅助搭建 AI 赋能的标准化剪辑等干货知识库，显著提升运营效率与用户留存。',
    achievements: [
      { label: '内容产出', value: '30+条', unit: '月均' },
      { label: '运营效率', value: '显著提升', unit: 'AI赋能' },
      { label: '用户留存', value: '持续增长', unit: '社群运营' }
    ],
    highlights: ['全平台剪辑包装', 'AI知识库搭建', '社群全周期运营']
  },
  {
    company: '武汉鼎诚汽车',
    position: '短视频编导',
    period: '2024年7月 - 12月',
    duration: '6个月',
    description: '为老板运营全平台短视频账号，打造更符合人设的IP内容，提高变现',
    achievements: [
      { label: '内容产出', value: '300+条', unit: '优质内容' },
      { label: '线上营收', value: '5-8万', unit: '月均' },
      { label: '到店咨询', value: '+40%', unit: '提升' }
    ],
    highlights: ['账号从0到1搭建', '持续稳定内容输出', '直接带动门店业绩']
  },
  {
    company: '猫托邦',
    position: '短视频编导',
    period: '2024年2月 - 6月',
    duration: '5个月',
    description: '打造武汉高端猫舍IP，建立品牌线上影响力',
    achievements: [
      { label: '内容产出', value: '150+条', unit: '优质内容' },
      { label: '线上营收', value: '4-8万', unit: '月均' },
      { label: '转化率', value: '+35%', unit: '提升' }
    ],
    highlights: ['高端定位精准', '客户质量提升', '品牌溢价明显']
  }
];

const filmStudioData = [
  {
    company: '影视解说工作室',
    account: '葫芦说车',
    position: '中视频运营实训导师',
    period: '2023.06 - 2023.12',
    duration: '7个月',
    description: '负责机构招生账号运营，从0到1打造专业导师形象',
    achievements: [
      { label: '粉丝增长', value: '50万-120万', unit: '账号运营' },
      { label: '学员指导', value: '200+名', unit: '线上带教' },
      { label: '教学范围', value: '全流程', unit: '账号搭建到运营' }
    ],
    highlights: ['账号招生运营', '新手全流程带教', '文案配音剪辑指导'],
    details: [
      '负责机构招生账号运营，账号从50万粉丝增长至120万',
      '线上指导超200名新手学员',
      '全流程带教：账号搭建、文案创作、配音技巧、视频剪辑与账号运营'
    ]
  },
  {
    company: '影视解说工作室',
    account: '长篇短解',
    position: '影视解说内容实训',
    period: '2023.01 - 2023.05',
    duration: '5个月',
    description: '于头部影视解说账号工作室实训，精通影视解说全流程',
    achievements: [
      { label: '实训类型', value: '头部账号', unit: '影视解说' },
      { label: '核心技能', value: '全流程', unit: '解说制作' },
      { label: '专业方向', value: '故事性', unit: '文案创作' }
    ],
    highlights: ['影视解说全流程', '故事性文案创作', '视频剪辑技能'],
    details: [
      '于头部影视解说账号「长篇短解」工作室实训',
      '精通影视解说全流程，掌握故事性文案创作核心技能',
      '熟练掌握视频剪辑、账号内容制作等核心能力'
    ]
  }
];

const contactData = [
  { icon: Mail, label: '邮箱', value: '2607627714@qq.com', href: 'mailto:2607627714@qq.com' },
  { icon: Phone, label: '电话', value: '18048584975', href: 'tel:18048584975' },
  { icon: MapPin, label: '所在地', value: '成都', subtext: '四川 · 中国' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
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

export default function Resume() {
  const [isFilmStudioExpanded, setIsFilmStudioExpanded] = useState(false);

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-16 font-heading"
          >
            <span className="text-gradient">个人简历</span>
          </motion.h2>

          {/* 图片轮播展示 */}
          <motion.div variants={itemVariants} className="mb-8">
            <ImageAutoSlider speed={40} className="py-4" />
          </motion.div>

          {/* 顶部信息卡片 - 教育背景 + 联系方式合并 */}
          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-4 sm:p-6 lg:p-8 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* 教育背景 - 左侧 */}
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                    <School className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold font-heading">教育背景</h3>
                </div>
                {educationData.map((edu, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-white">{edu.school}</h4>
                    </div>
                    <p className="text-accent text-sm font-medium">{edu.degree}</p>
                    <p className="text-muted text-xs">{edu.college}</p>
                    <p className="text-gray-400 text-xs">{edu.period}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {edu.highlights.map((highlight, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-white/5 rounded text-xs text-gray-400">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* 个人简介 - 中间 */}
              <div className="lg:col-span-1 border-t border-b lg:border-t-0 lg:border-b-0 lg:border-l lg:border-r border-white/10 py-6 lg:py-0 lg:px-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold font-heading">专业优势</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">计算机专业背景，逻辑思维强</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">影视后期选修，技术与艺术融合</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">多平台实战经验，数据驱动运营</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">头部工作室实训，专业体系完整</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-accent text-sm font-medium">AI工具、AI自动化重复工作</p>
                  </div>
                </div>
              </div>

              {/* 联系方式 - 右侧 */}
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold font-heading">联系方式</h3>
                </div>
                <div className="space-y-3">
                  {contactData.map((contact, index) => (
                    <motion.a
                      key={index}
                      href={contact.href || '#'}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
                    >
                      <contact.icon className="w-4 h-4 text-accent" />
                      <div>
                        <p className="text-muted text-xs">{contact.label}</p>
                        <p className="text-white text-sm font-medium">{contact.value}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 工作经历 - 全宽展示 */}
          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-4 sm:p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              <h3 className="text-lg sm:text-xl font-semibold font-heading">工作经历</h3>
            </div>
            <div className="space-y-6 sm:space-y-8">
              {workData.map((work, index) => (
                <div key={index} className="border-l-2 border-accent pl-3 sm:pl-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
                    <h4 className="font-semibold text-base sm:text-lg">{work.company}</h4>
                    <span className="px-2 py-0.5 bg-accent/20 rounded-full text-accent text-xs font-medium w-fit">{work.period}</span>
                  </div>
                  <p className="text-accent text-sm font-medium">{work.position}</p>
                  <p className="text-gray-300 mt-2 text-sm leading-relaxed">{work.description}</p>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4">
                    {work.achievements.map((item, idx) => (
                      <div key={idx} className="bg-primary/40 rounded-lg p-2 sm:p-3 text-center">
                        <p className="text-muted text-xs mb-1">{item.label}</p>
                        <p className="text-accent font-bold text-base sm:text-lg">{item.value}</p>
                        <p className="text-gray-500 text-xs">{item.unit}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {work.highlights.map((highlight, idx) => (
                      <span key={idx} className="px-2 py-1 bg-accent/10 border border-accent/20 rounded-md text-xs text-accent">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 影视解说工作室折叠区域 */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <motion.button
                onClick={() => setIsFilmStudioExpanded(!isFilmStudioExpanded)}
                className="w-full flex items-center justify-between p-3 sm:p-4 rounded-xl bg-accent/5 hover:bg-accent/10 transition-colors group"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Film className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-white text-sm sm:text-base">影视解说工作室经历</h4>
                    <p className="text-muted text-xs">头部账号实训 · 导师经验</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm font-medium">{isFilmStudioExpanded ? '收起' : '展开'}</span>
                  <motion.div
                    animate={{ rotate: isFilmStudioExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-accent" />
                  </motion.div>
                </div>
              </motion.button>

              <AnimatePresence>
                {isFilmStudioExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 space-y-6">
                      {filmStudioData.map((work, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border-l-2 border-accent/50 pl-4"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-lg">{work.company}</h4>
                            <span className="px-2 py-0.5 bg-accent/20 rounded-full text-accent text-xs font-medium">{work.period}</span>
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-accent text-sm font-medium">{work.position}</span>
                            <span className="px-2 py-0.5 bg-white/10 rounded text-xs text-gray-400">@{work.account} · 300W粉</span>
                          </div>
                          <p className="text-gray-300 mt-2 text-sm leading-relaxed">{work.description}</p>

                          <div className="grid grid-cols-3 gap-3 mt-4">
                            {work.achievements.map((item, idx) => (
                              <div key={idx} className="bg-primary/40 rounded-lg p-3 text-center">
                                <p className="text-muted text-xs mb-1">{item.label}</p>
                                <p className="text-accent font-bold text-lg">{item.value}</p>
                                <p className="text-gray-500 text-xs">{item.unit}</p>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 space-y-2">
                            {work.details.map((detail, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                                <span className="leading-relaxed">{detail}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-2 mt-3">
                            {work.highlights.map((highlight, idx) => (
                              <span key={idx} className="px-2 py-1 bg-accent/10 border border-accent/20 rounded-md text-xs text-accent">
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
