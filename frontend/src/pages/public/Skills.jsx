import { useEffect, useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { skillsAPI } from '../../services/api';
import SectionHeading from '../../components/common/SectionHeading';
import SkillBar from '../../components/common/SkillBar';
import Loader from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const categories = ['All', 'Programming', 'Framework', 'Database', 'Tools', 'Concepts', 'Other'];

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    skillsAPI.getAll().then((res) => setSkills(res.data.data)).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return skills.filter((skill) => {
      const matchSearch = skill.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || skill.category === category;
      return matchSearch && matchCategory;
    });
  }, [skills, search, category]);

  const grouped = useMemo(() => {
    const groups = {};
    filtered.forEach((skill) => {
      if (!groups[skill.category]) groups[skill.category] = [];
      groups[skill.category].push(skill);
    });
    return groups;
  }, [filtered]);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionHeading
          subtitle="Skills"
          title="Technical Expertise"
          description="Technologies, frameworks, and tools I've mastered"
        />

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-12"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  category === cat
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                    : 'glass hover:bg-primary-500/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 flex items-center gap-2 text-sm text-gray-500">
          <Filter className="w-4 h-4" />
          Showing {filtered.length} of {skills.length} skills
        </div>

        <div className="space-y-12">
          {Object.entries(grouped).map(([cat, catSkills]) => (
            <div key={cat} className="glass-card p-8">
              <div className="flex items-center gap-3 mb-8">
                <Badge variant="purple">{cat}</Badge>
                <span className="text-sm text-gray-500">{catSkills.length} skills</span>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {catSkills.map((skill, i) => (
                  <SkillBar
                    key={skill._id}
                    name={skill.name}
                    percentage={skill.percentage}
                    color={skill.color}
                    delay={i * 0.05}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No skills found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;
