import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, MapPin, ExternalLink, Sparkles } from 'lucide-react';
import { profileAPI, projectsAPI, skillsAPI, blocksAPI } from '../../services/api';
import AnimatedCounter from '../../components/common/AnimatedCounter';
import ProjectCard from '../../components/common/ProjectCard';
import SectionHeading from '../../components/common/SectionHeading';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import DynamicBlocks from './DynamicBlocks';

const Home = () => {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      profileAPI.get(),
      projectsAPI.getAll({ featured: 'true' }),
      skillsAPI.getAll(),
    ])
      .then(([profileRes, projectsRes, skillsRes]) => {
        setProfile(profileRes.data.data);
        setProjects(projectsRes.data.data.slice(0, 3));
        setSkills(skillsRes.data.data.slice(0, 6));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader fullScreen />;

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container-custom section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {profile?.availableForWork && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">Available for Internship</span>
                </motion.div>
              )}

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-primary-500 font-semibold mb-2 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Hello, I'm
              </motion.p>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
                <span className="gradient-text">{profile?.name?.split(' ')[0]}</span>
                <br />
                {profile?.name?.split(' ').slice(1).join(' ')}
              </h1>

              <h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-6 font-light">
                {profile?.role}
              </h2>

              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
                {profile?.shortIntro}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary-500" />
                  {profile?.location}
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/projects">
                  <Button size="lg">
                    View Projects
                    <ExternalLink className="w-5 h-5" />
                  </Button>
                </Link>
                {profile?.cvUrl && (
                  <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="secondary" size="lg">
                      <Download className="w-5 h-5" />
                      Download CV
                    </Button>
                  </a>
                )}
                <Link to="/contact">
                  <Button variant="secondary" size="lg">
                    <Mail className="w-5 h-5" />
                    Contact
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full blur-2xl opacity-30 animate-glow" />
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/20 dark:border-white/10 shadow-2xl">
                  {profile?.profilePhoto ? (
                    <img src={profile.profilePhoto} alt={profile.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                      <span className="text-8xl font-bold text-white/80">
                        {profile?.name?.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-4 -right-4 glass-card px-6 py-3 animate-float">
                  <p className="text-sm text-gray-500">Based in</p>
                  <p className="font-bold text-primary-500">Sri Lanka 🇱🇰</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          {profile?.heroStats?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
            >
              {profile.heroStats.map((stat, i) => (
                <div key={i} className="glass-card p-6 text-center hover:shadow-lg transition-shadow">
                  <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center mt-16"
          >
            <a href="#featured" className="animate-bounce">
              <ArrowDown className="w-6 h-6 text-primary-500" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="featured" className="section-padding">
        <div className="container-custom">
          <SectionHeading
            subtitle="Portfolio"
            title="Featured Projects"
            description="Showcasing my best work in full-stack development"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/projects">
              <Button variant="secondary">View All Projects</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="section-padding bg-gray-100/50 dark:bg-white/[0.02]">
        <div className="container-custom">
          <SectionHeading
            subtitle="Expertise"
            title="Technical Skills"
            description="Technologies and tools I work with"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill._id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-4 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: skill.color || '#6366f1' }}
                >
                  {skill.name.substring(0, 2).toUpperCase()}
                </div>
                <p className="font-medium text-sm">{skill.name}</p>
                <p className="text-xs text-primary-500 mt-1">{skill.percentage}%</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/skills">
              <Button variant="secondary">Explore All Skills</Button>
            </Link>
          </div>
        </div>
      </section>

      <DynamicBlocks />
    </>
  );
};

export default Home;
