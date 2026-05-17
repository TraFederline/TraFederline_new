import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { Section } from './Section';
import { PROJECTS } from '../constants';
import { Project } from '../types';

export const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <Section id="portfolio" subtitle="Selected Works" title="Portfolio">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            <div className="relative aspect-[4/3] bg-zinc-100 rounded-2xl overflow-hidden mb-6">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform">
                  <ArrowUpRight size={20} className="text-zinc-900" />
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-light text-zinc-900 group-hover:text-zinc-600 transition-colors">
                  {project.title}
                </h3>
              </div>
              <div className="flex gap-2">
                {project.tech.slice(0, 2).map((t) => (
                  <span key={t} className="text-[10px] bg-zinc-100 px-2 py-1 rounded text-zinc-500 font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 md:px-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-zinc-900/90 backdrop-blur-sm"
            />
            
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-zinc-900 hover:bg-zinc-100 transition-colors shadow-sm"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-zinc-100 aspect-square md:aspect-auto">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10 md:p-16 space-y-8 flex flex-col justify-center">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-bold mb-4 block">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-light text-zinc-900 mb-6">
                      {selectedProject.title}
                    </h2>
                    <p className="text-lg text-zinc-600 leading-relaxed font-light">
                      {selectedProject.details}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-widest text-zinc-900 font-bold">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span key={t} className="px-4 py-2 border border-zinc-100 rounded-full text-xs text-zinc-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8">
                    <button className="bg-zinc-900 text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-zinc-800 transition-all flex items-center gap-2">
                      View Live Project <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
};
