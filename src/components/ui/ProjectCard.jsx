import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, onClick }) => {
  return (
    <div
      className="bg-white/50 backdrop-blur-sm p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-[#282427]">{project.title}</h3>
        <ExternalLink size={20} className="text-[#282427]/60 flex-shrink-0" />
      </div>
      
      <p className="text-sm text-[#282427]/70 mb-3 font-medium">{project.role}</p>
      
      <p className="mb-4 text-[#282427]/90">{project.summary}</p>
      
      <div className="flex flex-wrap gap-2">
        {project.tech.slice(0, 3).map((tech, i) => (
          <span
            key={i}
            className="text-xs bg-[#282427] text-[#EEEBD9] px-3 py-1 rounded-full font-medium"
          >
            {tech}
          </span>
        ))}
        {project.tech.length > 3 && (
          <span className="text-xs text-[#282427]/60 font-medium">
            +{project.tech.length - 3} más
          </span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;