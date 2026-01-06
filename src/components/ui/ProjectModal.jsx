import { X } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#EEEBD9] rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-[#282427]">
              {project.title}
            </h3>
            <p className="text-[#282427]/70 font-medium">{project.role}</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#282427] hover:opacity-70 transition-opacity p-1"
            aria-label="Cerrar"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Resumen */}
          <div>
            <h4 className="font-bold text-lg mb-2 text-[#282427]">Resumen</h4>
            <p className="text-[#282427]/90">{project.summary}</p>
          </div>

          {/* Problema */}
          <div>
            <h4 className="font-bold text-lg mb-2 text-[#282427]">Problema</h4>
            <p className="text-[#282427]/90">{project.problem}</p>
          </div>

          {/* Solución */}
          <div>
            <h4 className="font-bold text-lg mb-2 text-[#282427]">
              Solución implementada
            </h4>
            <ul className="list-disc list-inside space-y-2 text-[#282427]/90">
              {project.solution.map((item, i) => (
                <li key={i} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </div>

          {/* Tecnologías */}
          <div>
            <h4 className="font-bold text-lg mb-3 text-[#282427]">Tecnologías</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-[#282427] text-[#EEEBD9] px-4 py-2 rounded-lg text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Resultado */}
          <div>
            <h4 className="font-bold text-lg mb-2 text-[#282427]">Resultado</h4>
            <p className="text-[#282427]/90">{project.result}</p>
          </div>

          {/* Tipo de proyecto */}
          <div className="pt-4 border-t border-[#282427]/20">
            <p className="text-sm text-[#282427]/60 font-medium">{project.type}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;