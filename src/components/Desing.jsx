import figma from "../assets/figma.png";
import photoshop from "../assets/photoshop.png";
import canva from "../assets/canva.png";
import filmora from "../assets/filmora.webp";

export default function Design() {
  const tools = [
    { name: "Figma", color: "cyan-400", logo: figma },
    { name: "Photoshop", color: "cyan-400", logo: photoshop },
    { name: "Canva", color: "cyan-400", logo: canva },
    { name: "Filmora", color: "cyan-400", logo: filmora },
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-2xl mb-4 w-full mr-6 max-md:mr-0">
      <h3 className="text-cyan-300 font-bold text-center mb-4 text-xl">Herramientas de diseño</h3>
      <div className="flex flex-col gap-4">
        {tools.map((tool, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={`p-1 border-2 border-${tool.color} rounded-full`}>
              <img src={tool.logo} alt={tool.name} className="w-10 h-10" />
            </div>
            <span className="text-cyan-400 font-bold bg-black w-full p-2 rounded-full">{tool.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}