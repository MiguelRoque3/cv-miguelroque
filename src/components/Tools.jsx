import vscode from '../assets/vscode.png';
import github from '../assets/github.png';
import postman from '../assets/postman.png';
import docker from '../assets/docker.webp';
import robo3t from '../assets/robo3t.png';
import mysqlworkbench from '../assets/mysqlworkbench.png';

export default function Tools() {
  const tools = [
    { name: "Visual Studio Code", color: "#06b6d4", logo: vscode },
    { name: "GitHub", color: "#c084fc", logo: github },
    { name: "Postman", color: "#facc15", logo: postman },
    { name: "Docker", color: "#60a5fa", logo: docker },
    { name: "Robo 3T", color: "#4ade80", logo: robo3t },
    { name: "MySQL Workbench", color: "#06b6d4", logo: mysqlworkbench },
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-2xl">
      <h3 className="text-cyan-300 font-bold text-center mb-4 text-xl">Herramientas que uso</h3>
      <div className="flex justify-center flex-wrap gap-6">
        {tools.map((tool, i) => (
          <div
            key={i}
            className="p-3 border-4 rounded-full w-36 h-36 flex flex-col items-center justify-center"
            style={{ borderColor: tool.color }}
          >
            <img src={tool.logo} alt={tool.name} className="w-14 h-14 mb-2" />
            <span
              className="text-center text-xs font-semibold"
              style={{ color: tool.color }}
            >
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
