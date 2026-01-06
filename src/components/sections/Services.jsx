import { servicesData } from '../../data/services';

const Services = () => {
  return (
    <section 
      id="services" 
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#EEEBD9] min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center text-[#282427]">
          Qué ofrezco
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {servicesData.map((service, i) => (
            <div
              key={i}
              className="bg-white/50 backdrop-blur-sm p-5 sm:p-6 md:p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 text-[#282427]">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base text-[#282427]/80 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;