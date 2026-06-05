import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = ({ profile }) => (
  <footer className="border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#0a0a0f]">
    <div className="container-custom section-padding !py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              SG
            </div>
            <span className="font-bold text-lg">{profile?.name || 'Sivanesan Gabilan'}</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            {profile?.shortIntro || 'Software Engineering Student passionate about building modern web applications.'}
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {['/', '/about', '/projects', '/blog', '/contact'].map((path) => (
              <Link
                key={path}
                to={path}
                className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors capitalize"
              >
                {path === '/' ? 'Home' : path.slice(1)}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Connect</h4>
          <div className="flex gap-3">
            {profile?.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl glass hover:bg-primary-500/10 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            )}
            {profile?.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl glass hover:bg-primary-500/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            <a href={`mailto:${profile?.email || 'sivanesangabilan2001@gmail.com'}`} className="p-2.5 rounded-xl glass hover:bg-primary-500/10 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} {profile?.name || 'Sivanesan Gabilan'}. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using MERN Stack
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
