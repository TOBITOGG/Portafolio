import Typewriter from '../ui/Typewriter';

const Hero = () => {

  const scrollToSection = (sectionId) => {

    const element = document.getElementById(sectionId);

      if (element) {

        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

      }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 bg-[#EEEBD9]">
        <div className="max-w-4xl text-center w-full">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 text-[#282427] px-2">
                Web Developer
            </h1>

            <div className="min-h-[3rem] sm:min-h-[3.5rem] mb-3 sm:mb-4">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#282427]/80">
                    <Typewriter texts={[ "Desarrollador Web Full Stack" ]} speed={100} deleteSpeed={50} delayBetween={2000} />
                </p>
            </div>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto text-[#282427]/90 leading-relaxed px-4">
                Desarrollador web enfocado en arquitectura limpia, testing y soluciones escalables
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
                <button onClick={()=> scrollToSection('projects')}
                    className="w-full sm:w-auto bg-[#282427] text-[#EEEBD9] px-6 sm:px-8 py-3 rounded-lg hover:opacity-90 transition-all font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                    Ver proyectos
                </button>
                <a href="/cv.pdf" download
                    className="w-full sm:w-auto text-center border-2 border-[#282427] text-[#282427] px-6 sm:px-8 py-3 rounded-lg hover:bg-[#282427] hover:text-[#EEEBD9] transition-all font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Descargar CV
                </a>
            </div>
        </div>
    </section>
  );
};

export default Hero;