import ProjectCard from "../components/ProjectCard";
import type { Project } from "../types/project";

const projects: Project[] = [
  {
    title: "Todo App",
    description:
      "CRUD todo uygulaması, filtreleme, localStorage kullanımı ve Responsive UI",
    tech: ["React", "TypeScript", "Tailwind", "Vite"],
    liveUrl: "https://todo-app-2-ruby.vercel.app/",
    repoUrl: "https://github.com/hizirrkocaman/todo-app-2",
    featured: true,
    imageSrc: "/todo.png",
  },
  {
    title: "Rock Paper Scissors Game",
    description: "Taş Kağıt Makas oyunu, klavye kontrolü ve otoPlay",
    tech: ["JS", "HTML", "CSS", "Vite"],
    liveUrl: "https://hizirrkocaman.github.io/rock-paper-scissors-game",
    repoUrl: "https://github.com/hizirrkocaman/rock-paper-scissors-game",
    featured: false,
    imageSrc: "/game.png",
  },
];

const Projects = () => {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Projeler</h1>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
