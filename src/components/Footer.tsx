export const Footer = () => {
  return (
    <footer className="py-12 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="#" className="text-xl font-medium tracking-tighter text-zinc-900">
            Tra Federline<span className="text-zinc-400">.</span>
          </a>
          <p className="text-sm text-zinc-400">© 2024 Tra Federline. All rights reserved.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400">
          <a href="#about" className="hover:text-zinc-900 transition-colors">Experience</a>
          <a href="#portfolio" className="hover:text-zinc-900 transition-colors">Projects</a>
          <a href="#blog" className="hover:text-zinc-900 transition-colors">Journal</a>
          <a href="#contact" className="hover:text-zinc-900 transition-colors">Privacy</a>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-900 pb-1">Resume</a>
          <div className="flex gap-4">
             {/* Social tiny icons could go here */}
          </div>
        </div>
      </div>
    </footer>
  );
};
