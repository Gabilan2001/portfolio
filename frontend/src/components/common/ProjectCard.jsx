import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Star } from 'lucide-react';
import Badge from '../ui/Badge';

const ProjectCard = ({ project, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group"
  >
    <Link to={`/projects/${project.slug || project._id}`}>
      <div className="glass-card overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 hover:-translate-y-2">
        <div className="relative h-52 overflow-hidden">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-cyan-500/20 flex items-center justify-center">
              <span className="text-4xl font-bold gradient-text">{project.title.charAt(0)}</span>
            </div>
          )}
          {project.featured && (
            <div className="absolute top-4 right-4">
              <Badge variant="warning">
                <Star className="w-3 h-3 mr-1 inline" />
                Featured
              </Badge>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-6">
          {project.semester && (
            <span className="text-xs text-primary-500 font-medium">{project.semester}</span>
          )}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 mb-2 group-hover:text-primary-500 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4">
            {project.shortDescription}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack?.slice(0, 4).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {project.techStack?.length > 4 && (
              <Badge variant="purple">+{project.techStack.length - 4}</Badge>
            )}
          </div>
          <div className="flex items-center gap-3 text-sm text-primary-500 font-medium">
            View Project
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default ProjectCard;
