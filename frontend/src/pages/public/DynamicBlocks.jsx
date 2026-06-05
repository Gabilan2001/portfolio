import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Target } from 'lucide-react';
import { blocksAPI } from '../../services/api';
import SectionHeading from '../../components/common/SectionHeading';

const blockIcons = {
  achievements: Trophy,
  timeline: Calendar,
  research: Target,
  gallery: Target,
  events: Calendar,
  custom: Target,
};

const DynamicBlocks = () => {
  const [blocks, setBlocks] = useState([]);

  useEffect(() => {
    blocksAPI.getAll().then((res) => setBlocks(res.data.data)).catch(() => {});
  }, []);

  if (blocks.length === 0) return null;

  return (
    <>
      {blocks.map((block) => {
        const Icon = blockIcons[block.type] || Target;

        return (
          <section key={block._id} className="section-padding bg-gray-100/50 dark:bg-white/[0.02]">
            <div className="container-custom">
              <SectionHeading
                subtitle={block.type}
                title={block.title}
                description={block.subtitle}
              />

              {block.type === 'timeline' ? (
                <div className="max-w-3xl mx-auto space-y-6">
                  {block.items?.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-6 items-start"
                    >
                      <div className="flex-shrink-0 w-20 text-right">
                        <span className="text-sm font-bold text-primary-500">{item.date}</span>
                      </div>
                      <div className="flex-shrink-0 w-3 h-3 rounded-full bg-primary-500 mt-1.5" />
                      <div className="glass-card p-5 flex-1">
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : block.type === 'gallery' ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {block.items?.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="glass-card overflow-hidden aspect-square"
                    >
                      {item.image ? (
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center p-4 text-center">
                          <span className="font-medium">{item.title}</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {block.items?.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-card p-6 hover:shadow-xl transition-shadow"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary-500" />
                      </div>
                      {item.date && (
                        <span className="text-xs text-primary-500 font-medium">{item.date}</span>
                      )}
                      <h4 className="font-bold text-lg mt-1 mb-2">{item.title}</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
};

export default DynamicBlocks;
