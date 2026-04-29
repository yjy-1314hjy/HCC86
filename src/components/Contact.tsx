import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = [
    { icon: Mail, label: '邮箱', value: '2607627714@qq.com', href: 'mailto:2607627714@qq.com' },
    { icon: Phone, label: '电话', value: '18048584975（接不到电话）', href: '#' },
    { icon: MapPin, label: '所在地', value: '成都', href: '#' },
    { icon: MessageCircle, label: '微信', value: 'hccRUc', href: '#' }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            联系我
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            期待与您合作，共同创造精彩内容
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {contactInfo.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-primary/30 hover:bg-primary/50 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors flex-shrink-0">
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                </div>
                <div className="min-w-0">
                  <p className="text-muted text-xs sm:text-sm">{item.label}</p>
                  <p className="text-white font-medium text-sm sm:text-base truncate">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
