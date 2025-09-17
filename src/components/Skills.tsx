const Skills = () => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold">Teknik Yetenekler</h2>
      <div className="flex flex-wrap gap-3">
        <span className="bg-white py-2 px-4 text-base shadow rounded">
          HTML
        </span>
        <span className="bg-white py-2 px-4 text-base shadow rounded">CSS</span>
        <span className="bg-white py-2 px-4 text-base shadow rounded">
          JavaScript
        </span>
        <span className="bg-white py-2 px-4 text-base shadow rounded">
          TailwindCSS
        </span>
        <span className="bg-white py-2 px-4 text-base shadow rounded">
          React
        </span>
        <span className="bg-white py-2 px-4 text-base shadow rounded">
          TypeScript
        </span>
      </div>
    </div>
  );
};

export default Skills;
