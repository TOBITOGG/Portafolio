const About = () => {
  return (
    <section 
      id="about" 
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#282427] text-[#EEEBD9] min-h-screen flex items-center"
    >
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center">
          Sobre mí
        </h2>
        
        <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg leading-relaxed">
          <p className="text-[#EEEBD9]/95">
            Desarrollo aplicaciones web priorizando arquitectura limpia, buenas prácticas y testing automatizado.
          </p>
          
          <p className="text-[#EEEBD9]/95">
            Trabajo principalmente con PHP, Laravel y Livewire en sistemas que requieren estabilidad y crecimiento a largo plazo.
          </p>
          
          <p className="text-[#EEEBD9]/95">
            Me motiva resolver problemas complejos con soluciones simples y bien estructuradas.
          </p>
          
          <p className="text-[#EEEBD9]/70 mt-6 sm:mt-8 text-center md:text-left font-medium">
            Con 3 años de experiencia construyendo soluciones web robustas y escalables.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;