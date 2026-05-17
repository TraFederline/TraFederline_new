import { motion } from 'motion/react';
import { Section } from './Section';

export const About = () => {
  return (
    <Section id="about" subtitle="Philosophy" title="About Me">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] bg-zinc-100 overflow-hidden rounded-2xl">
            <img 
              src="/src/assets/images/profile_portrait_1778984591872.png" 
              alt="Profile" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-zinc-900 rounded-2xl -z-10 flex items-center justify-center p-8">
            <p className="text-zinc-400 text-xs font-mono tracking-tighter">
              "Design is not just what it looks like and feels like. Design is how it works."
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <p className="text-xl md:text-2xl text-zinc-700 leading-relaxed font-light">
            I am a full-stack developer and designer based in the digital world. 
            I bridge the gap between complex engineering and elegant user experiences.
          </p>
          
          <div className="space-y-4">
            <p className="text-zinc-500 leading-relaxed">
              With over 5 years of experience in creating digital products, I focus on building scalable applications that solve real-world problems. My approach combines technical rigor with a deep empathy for the end user.
            </p>
            <p className="text-zinc-500 leading-relaxed">
              I believe in clean code, minimal aesthetics, and purposeful interactions. Every pixel and every line of code should serve a reason.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-zinc-100">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-zinc-900 font-bold mb-4">Core Skills</h4>
              <ul className="space-y-2 text-zinc-500 text-sm">
                <li>React / Next.js</li>
                <li>TypeScript / Node.js</li>
                <li>Tailwind CSS / UI Design</li>
                <li>Firebase / SQL</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest text-zinc-900 font-bold mb-4">Focus Areas</h4>
              <ul className="space-y-2 text-zinc-500 text-sm">
                <li>User Experience</li>
                <li>System Architecture</li>
                <li>Interactive Design</li>
                <li>Brand Identity</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
