import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { blogsAPI } from '../../services/api';
import Badge from '../../components/ui/Badge';
import Loader from '../../components/ui/Loader';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogsAPI.getOne(id).then((res) => setBlog(res.data.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader fullScreen />;
  if (!blog) return <div className="section-padding text-center">Blog not found</div>;

  return (
    <div className="section-padding">
      <div className="container-custom max-w-4xl">
        <Link to="/blog" className="inline-flex items-center gap-2 text-primary-500 hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {blog.coverImage && (
            <div className="glass-card overflow-hidden mb-8">
              <img src={blog.coverImage} alt={blog.title} className="w-full h-64 md:h-96 object-cover" />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {blog.readTime} min read
            </span>
            <span>{blog.views || 0} views</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">{blog.title}</h1>

          {blog.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {blog.tags.map((tag) => (
                <Badge key={tag} variant="purple">{tag}</Badge>
              ))}
            </div>
          )}

          <div className="glass-card p-8 md:p-12">
            <div
              className="prose prose-lg dark:prose-invert max-w-none prose-headings:gradient-text prose-a:text-primary-500"
              dangerouslySetInnerHTML={{
                __html: blog.content
                  .replace(/^# (.+)$/gm, '<h1>$1</h1>')
                  .replace(/^## (.+)$/gm, '<h2>$1</h2>')
                  .replace(/^### (.+)$/gm, '<h3>$1</h3>')
                  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                  .replace(/^- (.+)$/gm, '<li>$1</li>')
                  .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
                  .replace(/\n\n/g, '</p><p>')
                  .replace(/^(?!<[hul])/gm, '<p>')
                  .replace(/(<p><\/p>)/g, ''),
              }}
            />
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default BlogDetail;
