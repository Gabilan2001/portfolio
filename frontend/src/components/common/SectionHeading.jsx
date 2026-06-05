import { motion } from 'framer-motion';

const SectionHeading = ({ subtitle, title, description, centered = true }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}
  >
    {subtitle && (
      <span className="inline-block text-sm font-semibold text-primary-500 uppercase tracking-wider mb-3">
        {subtitle}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
      {title}
    </h2>
    {description && (
      <p className={`text-gray-600 dark:text-gray-400 text-lg max-w-2xl ${centered ? 'mx-auto' : ''}`}>
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
