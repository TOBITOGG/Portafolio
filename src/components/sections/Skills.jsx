import { Code2, Database, Server, Wrench, TestTube, Layout } from 'lucide-react';
import { skillsData } from '../../data/skills';
import SkillCard from '../ui/SkillCard';

const categoryIcons = {
  "Lenguajes": Code2,
  "Backend / Frameworks": Server,
  "Frontend": Layout,
  "Bases de Datos": Database,
  "DevOps / Tools": Wrench,
  "Otros": TestTube
};

const Skills = () => {
  return (
    <section 
      id="skills" 
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#282427] text-[#EEEBD9] min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center">
          Habilidades técnicas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {Object.entries(skillsData).map(([category, skills]) => {
            const IconComponent = categoryIcons[category] || Code2;
            
            return (
              <div 
                key={category} 
                className="bg-[#EEEBD9]/10 p-4 sm:p-6 rounded-lg hover:bg-[#EEEBD9]/15 transition-colors"
              >
                <h3 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2">
                  <IconComponent size={20} className="sm:w-6 sm:h-6" />
                  {category}
                </h3>
                
                <div className="space-y-2">
                  {skills.map((skill) => (
                    <SkillCard  skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;