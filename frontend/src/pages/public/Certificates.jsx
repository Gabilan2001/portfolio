import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { certificatesAPI } from '../../services/api';
import SectionHeading from '../../components/common/SectionHeading';
import Loader from '../../components/ui/Loader';

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    certificatesAPI.getAll().then((res) => setCertificates(res.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionHeading
          subtitle="Certifications"
          title="Credentials & Achievements"
          description="Professional certifications and diplomas earned"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                {cert.image ? (
                  <div className="sm:w-48 h-48 sm:h-auto flex-shrink-0">
                    <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="sm:w-48 h-48 sm:h-auto flex-shrink-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center">
                    <Award className="w-16 h-16 text-primary-500" />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-sm text-primary-500 font-medium">{cert.date}</span>
                  <h3 className="text-xl font-bold mt-1 mb-1">{cert.title}</h3>
                  <p className="text-gray-500 font-medium mb-3">{cert.issuer}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm flex-1">{cert.description}</p>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary-500 text-sm font-medium mt-4 hover:underline"
                    >
                      View Credential <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {certificates.length === 0 && (
          <div className="text-center py-20 text-gray-500">No certificates yet.</div>
        )}
      </div>
    </div>
  );
};

export default Certificates;
