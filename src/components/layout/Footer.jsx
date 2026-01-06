import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#282427] text-[#EEEBD9] py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-[#EEEBD9]/80">
              © {currentYear} Liznardo Guzmán. Todos los derechos reservados.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href="mailto:liznardonando@gmail.com"
              className="hover:opacity-70 transition-opacity"
              aria-label="Email"
              title="Email"
            >
              <Mail size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/liznardo-guzman-354530235/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/TOBITOGG"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;