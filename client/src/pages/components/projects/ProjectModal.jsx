import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaGithub, FaExternalLinkAlt, FaTimes, FaDesktop, FaCode, FaRocket, FaInfoCircle,
} from 'react-icons/fa';
import { IconBadge } from '../../../components/ui/IconBadge';
import { TechPill } from '../../../components/ui/TechPill';
import { FeatureItem } from '../../../components/ui/FeatureItem';
import { CodeBlock } from '../../../components/ui/CodeBlock';
import { ImageSlider } from '../../../components/ui/ImageSlider';
import { getTechIconOnly } from '../../../utils/icons';
import { useModal } from '../../../context/ModalContext';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const { setIsAnyModalOpen } = useModal();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsAnyModalOpen(true);
    } else {
      document.body.style.overflow = 'unset';
      setIsAnyModalOpen(false);
    }
    return () => {
      document.body.style.overflow = 'unset';
      setIsAnyModalOpen(false);
    };
  }, [isOpen, setIsAnyModalOpen]);

  const images = project?.images || (project?.image ? [project.image] : []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[9999] bg-text-main/40 backdrop-blur-sm"
          />

          <div className="fixed inset-0 z-[50001] overflow-y-auto flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              style={{
                marginTop: '100px',
                marginBottom: '20px',
                marginLeft: '20px',
                marginRight: '20px',
              }}
              className="relative max-w-4xl w-full h-fit bg-bg-surface rounded-2xl border border-border-main shadow-[0_30px_80px_-30px_rgba(123,45,62,0.35)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative p-6 pb-4 border-b border-border-main bg-bg-surface">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-bg-elevated hover:bg-brand-error/10 rounded-xl flex items-center justify-center transition-colors group z-30 border border-border-main"
                >
                  <FaTimes className="text-text-muted group-hover:text-brand-error transition-colors" />
                </button>

                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-text-main">
                    {project.title}
                  </h2>
                  <div className="flex gap-2 mt-3">
                    <IconBadge icon={FaDesktop} label={project.category} color="brand" />
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="sticky top-0 z-20 bg-bg-surface border-b border-border-main px-6">
                <div className="flex gap-6">
                  {[
                    { id: 'overview', label: 'Overview', icon: FaDesktop },
                    { id: 'code', label: 'Code', icon: FaCode },
                    { id: 'challenge', label: 'Challenges', icon: FaRocket },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 py-3 text-sm font-medium transition-colors border-b-2 ${
                          isActive
                            ? 'text-brand-main border-brand-main'
                            : 'text-text-muted border-transparent hover:text-text-main'
                        }`}
                      >
                        <Icon className="text-sm" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {project.video ? (
                      <div className="rounded-xl overflow-hidden border border-border-main">
                        <iframe
                          src={project.video.replace('youtu.be/', 'youtube.com/embed/').replace('watch?v=', 'embed/')}
                          title={project.title}
                          className="w-full aspect-video"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <ImageSlider images={images} title={project.title} />
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-lg font-semibold text-text-main flex items-center gap-2">
                          <FaInfoCircle className="text-brand-main" />
                          About the project
                        </h3>
                        <p className="text-text-muted leading-relaxed">
                          {project.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {project.features?.map((feature, i) => (
                            <FeatureItem key={i} text={feature} delay={i * 0.05} />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-text-main">Technology stack</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.tech?.map(tech => {
                            const IconComponent = getTechIconOnly(tech);
                            return (
                              <TechPill key={tech} tech={tech} icon={IconComponent} />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'code' && (
                  <div className="space-y-4">
                    {project.codeSnippets?.map((snippet, idx) => (
                      <CodeBlock
                        key={idx}
                        title={snippet.title}
                        code={snippet.code}
                        language={snippet.language}
                      />
                    ))}
                  </div>
                )}

                {activeTab === 'challenge' && (
                  <div className="space-y-4">
                    <div className="p-6 bg-accent-cream/40 border border-accent-cream rounded-xl">
                      <h3 className="text-lg font-semibold text-brand-main mb-2">The Challenge</h3>
                      <p className="text-text-muted">{project.challenge}</p>
                    </div>
                    <div className="p-6 bg-accent-sage/30 border border-accent-sage/60 rounded-xl">
                      <h3 className="text-lg font-semibold text-brand-success mb-2">The Solution</h3>
                      <p className="text-text-muted">{project.solution}</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-4 border-t border-border-main">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-bg-elevated hover:bg-border-hover text-text-main rounded-xl transition-colors text-sm font-medium border border-border-main"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-brand-main hover:bg-brand-hover text-white rounded-xl transition-colors text-sm font-medium"
                    >
                      <FaExternalLinkAlt /> Live demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;