import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <section 
      id="contact" 
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#EEEBD9] min-h-screen flex items-center"
    >
      <div className="max-w-4xl mx-auto w-full text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-[#282427]">
          Contacto
        </h2>
        
        <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-12 text-[#282427]/90 max-w-2xl mx-auto px-4">
          ¿Tienes un proyecto en mente? Hablemos sobre cómo puedo ayudarte.
        </p>
        
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 px-4">
          <a
            href="mailto:liznardonando@gmail.com"
            className="flex items-center justify-center gap-2 bg-[#282427] text-[#EEEBD9] px-5 sm:px-6 py-3 rounded-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base"
          >
            <Mail size={18} className="sm:w-5 sm:h-5" />
            <span className="hidden xs:inline">liznardonando@gmail.com</span>
            <span className="xs:hidden">Email</span>
          </a>
          
          <a
            href="https://www.linkedin.com/in/liznardo-guzman-354530235/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#282427] text-[#EEEBD9] px-5 sm:px-6 py-3 rounded-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base"
          >
            <Linkedin size={18} className="sm:w-5 sm:h-5" />
            LinkedIn
          </a>
          
          <a
            href="https://github.com/TOBITOGG"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#282427] text-[#EEEBD9] px-5 sm:px-6 py-3 rounded-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base"
          >
            <Github size={18} className="sm:w-5 sm:h-5" />
            GitHub
          </a>
        </div>

        <div className="mt-12 sm:mt-16 text-[#282427]/60 text-sm sm:text-base">
          <p>Abierto a nuevas oportunidades y colaboraciones</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;