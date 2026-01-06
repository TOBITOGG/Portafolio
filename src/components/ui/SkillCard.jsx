const SkillCard = ({ skill }) => {
  // Mapeo de tecnologías a nombres de archivo de logos
  const logoMap = {
    "PHP": "php.svg",
    "JavaScript": "javascript.svg",
    "C#": "csharp.svg",
    "Laravel": "laravel.svg",
    "Livewire": "livewire.svg",
    "CodeIgniter": "codeigniter.svg",
    "Alpine.js": "alpinejs.svg",
    "Tailwind CSS": "tailwind.svg",
    "Bootstrap": "bootstrap.svg",
    "HTML5": "html5.svg",
    "CSS3": "css.svg",
    "MySQL": "mysql.svg",
    "PostgreSQL": "postgresql.svg",
    "Docker": "docker.svg",
    "Git": "git.svg",
    "CI/CD (GitHub Actions / GitLab CI)": "github.svg",
    "PHPUnit (testing)": "phpunit.svg",
    "WordPress": "wordpress.svg",
    "Linux": "linux.svg",
    ".NET": "dotnet.svg",
    "Node.js": "nodejs.svg",
    "MongoDB": "mongodb.svg"
  };

  const logoFile = logoMap[skill.name] || "default.svg";

  return (
    <div className="group relative tooltip-trigger">
      <div className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-[#EEEBD9]/5 transition-all">
        <div className="flex items-center gap-3">
          {/* Logo de la tecnología */}
          <div className="w-8 h-8 flex-shrink-0">
            <img 
              src={`/logos/${logoFile}`} 
              alt={skill.name}
              className="w-full h-full object-contain"
              onError={(e) => {
                // Si no encuentra el logo, muestra un placeholder
                e.target.style.display = 'none';
              }}
            />
          </div>
          <span className="font-medium text-[#EEEBD9]">{skill.name}</span>
        </div>
        <span className="text-sm text-[#EEEBD9]/70 font-medium">{skill.level}</span>
      </div>
      
    </div>
  );
};

export default SkillCard;