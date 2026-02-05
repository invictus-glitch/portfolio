import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center">
                <span className="text-[#0a0f14] font-bold text-sm">AT</span>
              </div>
              <span className="text-white font-semibold">Arjun Tiwari</span>
            </div>
            <p className="text-white/40 text-sm">
              Where Intelligence Meets Imagination
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/invictus-glitch"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#00ff88] hover:border-[#00ff88]/30 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:arjun.tiwari@example.com"
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#a855f7] hover:border-[#a855f7]/30 transition-all"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-white/40 text-sm flex items-center gap-1 justify-center md:justify-end">
              <span>&copy; {currentYear} Arjun Tiwari</span>
              <span className="mx-1">|</span>
              <span className="flex items-center gap-1">
                Made with <Heart className="w-3 h-3 text-[#ec4899] fill-[#ec4899]" /> & Code
              </span>
            </p>
          </div>
        </div>

        {/* Decorative bottom glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px">
          <div 
            className="w-full h-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0, 255, 136, 0.3), rgba(0, 212, 255, 0.3), transparent)',
            }}
          />
        </div>
      </div>
    </footer>
  );
}
