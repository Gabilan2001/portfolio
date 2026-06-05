import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { projectsAPI } from '../../services/api';
import SectionHeading from '../../components/common/SectionHeading';
import ProjectCard from '../../components/common/ProjectCard';
import Loader from '../../components/ui/Loader';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    projectsAPI.getAll().then((res) => setProjects(res.data.data)).finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader fullScreen />;

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionHeading
          subtitle="Projects"
          title="My Work"
          description="A collection of projects showcasing my development skills"
        />

        <div className="relative max-w-md mx-auto mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-12"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, i) => (
            <ProjectCard key={project._id} project={project} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">No projects found.</div>
        )}
      </div>
    </div>
  );
};

export default Projects;
