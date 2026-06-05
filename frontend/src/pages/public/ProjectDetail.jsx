import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Star, CheckCircle } from 'lucide-react';
import { projectsAPI } from '../../services/api';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    projectsAPI.getOne(id).then((res) => setProject(res.data.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader fullScreen />;
  if (!project) return <div className="section-padding text-center">Project not found</div>;

  const allImages = [project.coverImage, ...(project.images || [])].filter(Boolean);

  return (
    <div className="section-padding">
      <div className="container-custom max-w-5xl">
        <Link to="/projects" className="inline-flex items-center gap-2 text-primary-500 hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {project.featured && (
              <Badge variant="warning"><Star className="w-3 h-3 mr-1 inline" />Featured</Badge>
            )}
            {project.semester && <Badge>{project.semester}</Badge>}
            <Badge variant="purple">{project.category}</Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">{project.shortDescription}</p>

          <div className="flex flex-wrap gap-4 mb-12">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button><ExternalLink className="w-5 h-5" /> Live Demo</Button>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary"><Github className="w-5 h-5" /> View Code</Button>
              </a>
            )}
          </div>

          {allImages.length > 0 && (
            <div className="mb-12">
              <div className="glass-card overflow-hidden mb-4">
                <img
                  src={allImages[activeImage]}
                  alt={project.title}
                  className="w-full h-80 md:h-[450px] object-cover"
                />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        activeImage === i ? 'border-primary-500' : 'border-transparent opacity-60'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-4">About This Project</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                  {project.fullDescription}
                </p>
              </div>

              {project.features?.length > 0 && (
                <div className="glass-card p-8">
                  <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                  <ul className="space-y-3">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="glass-card p-6">
                <h3 className="font-bold mb-4">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack?.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-bold mb-2">Views</h3>
                <p className="text-3xl font-bold gradient-text">{project.views || 0}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectDetail;
