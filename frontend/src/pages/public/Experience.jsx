import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { experienceAPI } from '../../services/api';
import SectionHeading from '../../components/common/SectionHeading';
import Badge from '../../components/ui/Badge';
import Loader from '../../components/ui/Loader';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    experienceAPI.getAll().then((res) => setExperiences(res.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader fullScreen />;

  const icons = { work: Briefcase, education: GraduationCap, internship: Briefcase };

  return (
    <div className="section-padding">
      <div className="container-custom max-w-4xl">
        <SectionHeading
          subtitle="Experience"
          title="My Journey"
          description="Education and professional experience timeline"
        />

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-purple-500 to-cyan-500 md:-translate-x-1/2" />

          {experiences.map((exp, i) => {
            const Icon = icons[exp.type] || Briefcase;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-20 md:pl-0`}>
                  <div className="glass-card p-6 hover:shadow-xl transition-shadow">
                    <div className={`flex items-center gap-2 mb-2 ${isLeft ? 'md:justify-end' : ''}`}>
                      <Badge variant="purple">{exp.type}</Badge>
                      {exp.current && <Badge variant="success">Current</Badge>}
                    </div>
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <p className="text-primary-500 font-medium">{exp.company}</p>
                    {exp.location && <p className="text-sm text-gray-500">{exp.location}</p>}
                    <p className="text-sm text-gray-500 mt-1">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 mt-3">{exp.description}</p>
                    {exp.highlights?.length > 0 && (
                      <ul className="mt-3 space-y-1">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="text-sm text-gray-600 dark:text-gray-400">• {h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center z-10 shadow-lg shadow-primary-500/30">
                  <Icon className="w-5 h-5 text-white" />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Experience;
