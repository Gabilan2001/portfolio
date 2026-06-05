import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
import { profileAPI, experienceAPI } from '../../services/api';
import SectionHeading from '../../components/common/SectionHeading';
import Loader from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const About = () => {
  const [profile, setProfile] = useState(null);
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([profileAPI.get(), experienceAPI.getAll()])
      .then(([profileRes, expRes]) => {
        setProfile(profileRes.data.data);
        setExperiences(expRes.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader fullScreen />;

  const education = experiences.filter((e) => e.type === 'education');
  const work = experiences.filter((e) => e.type !== 'education');

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionHeading
          subtitle="About Me"
          title="Get to Know Me"
          description="Passionate about technology and continuous learning"
        />

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-2 sticky top-28">
              <div className="rounded-xl overflow-hidden aspect-[4/5]">
                {profile?.profilePhoto ? (
                  <img src={profile.profilePhoto} alt={profile.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white/80">
                      {profile?.name?.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-1">{profile?.name}</h3>
                <p className="text-primary-500 font-medium mb-4">{profile?.role}</p>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p>{profile?.location}</p>
                  <p>{profile?.email}</p>
                  <p>{profile?.phone}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 space-y-8"
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="w-1 h-8 bg-gradient-to-b from-primary-500 to-purple-500 rounded-full" />
                Biography
              </h3>
              <div className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                {profile?.bio}
              </div>
            </div>

            {education.length > 0 && (
              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <GraduationCap className="w-6 h-6 text-primary-500" />
                  Education
                </h3>
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu._id} className="relative pl-6 border-l-2 border-primary-500/30">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500" />
                      <h4 className="font-bold text-lg">{edu.title}</h4>
                      <p className="text-primary-500 font-medium">{edu.company}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mt-2">{edu.description}</p>
                      {edu.highlights?.length > 0 && (
                        <ul className="mt-3 space-y-1">
                          {edu.highlights.map((h, i) => (
                            <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                              <span className="text-primary-500 mt-1">•</span> {h}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {work.length > 0 && (
              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Briefcase className="w-6 h-6 text-primary-500" />
                  Experience
                </h3>
                <div className="space-y-6">
                  {work.map((exp) => (
                    <div key={exp._id} className="relative pl-6 border-l-2 border-purple-500/30">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500" />
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-lg">{exp.title}</h4>
                        <Badge variant="purple">{exp.type}</Badge>
                      </div>
                      <p className="text-primary-500 font-medium">{exp.company}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mt-2">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
