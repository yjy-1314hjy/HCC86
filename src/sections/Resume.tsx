import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Mail, Phone, MapPin } from 'lucide-react';

const educationData = [
  {
    school: '湖北科技学院',
    degree: '物联网工程（计科院） 本科',
    period: '2019 - 2023',
    description: '主修计算机科学与技术，选修影视后期'
  }
];

const workData = [
  {
    company: '武汉鼎诚汽车',
    position: '短视频编导',
    period: '2024年7月 - 12月',
    description: '为老板运营短视频账号，6个月产出300+条内容，助力门店稳定实现月均5-8万线上营收，带动到店咨询量提升40%'
  },
  {
    company: '猫托邦',
    position: '短视频编导',
    period: '2024年2月 - 6月',
    description: '打造武汉高端猫舍IP，5个月产出150+条优质内容，实现月均4-8万线上营收，精准客户转化率提升35%'
  }
];

const contactData = [
  { icon: Mail, label: '邮箱', value: '2607627714@qq.com' },
  { icon: Phone, label: '电话', value: '18048584975' },
  { icon: MapPin, label: '所在地', value: '成都' }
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

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div variants={itemVariants} className="glass-card rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-semibold font-heading">教育背景</h3>
              </div>
              <div className="space-y-6">
                {educationData.map((edu, index) => (
                  <div key={index} className="border-l-2 border-accent pl-4">
                    <h4 className="font-semibold text-lg">{edu.school}</h4>
                    <p className="text-accent text-sm">{edu.degree}</p>
                    <p className="text-muted text-sm">{edu.period}</p>
                    <p className="text-gray-300 mt-2">{edu.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-semibold font-heading">工作经历</h3>
              </div>
              <div className="space-y-6">
                {workData.map((work, index) => (
                  <div key={index} className="border-l-2 border-accent pl-4">
                    <h4 className="font-semibold text-lg">{work.company}</h4>
                    <p className="text-accent text-sm">{work.position}</p>
                    <p className="text-muted text-sm">{work.period}</p>
                    <p className="text-gray-300 mt-2">{work.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="mt-8 glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold font-heading mb-6 text-center">联系方式</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {contactData.map((contact, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <contact.icon className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-muted text-sm">{contact.label}</p>
                    <p className="font-medium">{contact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
