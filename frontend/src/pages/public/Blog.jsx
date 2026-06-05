import { useEffect, useState } from 'react';
import { blogsAPI } from '../../services/api';
import SectionHeading from '../../components/common/SectionHeading';
import BlogCard from '../../components/common/BlogCard';
import Loader from '../../components/ui/Loader';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogsAPI.getAll().then((res) => setBlogs(res.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionHeading
          subtitle="Blog"
          title="Latest Articles"
          description="Thoughts, tutorials, and insights about software development"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <BlogCard key={blog._id} blog={blog} index={i} />
          ))}
        </div>
        {blogs.length === 0 && (
          <div className="text-center py-20 text-gray-500">No blog posts yet.</div>
        )}
      </div>
    </div>
  );
};

export default Blog;
