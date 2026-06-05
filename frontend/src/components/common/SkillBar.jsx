import { motion } from 'framer-motion';

const SkillBar = ({ name, percentage, color = '#6366f1', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="space-y-2"
  >
    <div className="flex justify-between items-center">
      <span className="font-medium text-gray-800 dark:text-gray-200">{name}</span>
      <span className="text-sm font-semibold text-primary-500">{percentage}%</span>
    </div>
    <div className="h-2.5 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: delay + 0.2, ease: 'easeOut' }}
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}cc)` }}
      />
    </div>
  </motion.div>
);

export default SkillBar;
