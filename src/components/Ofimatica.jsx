import word from '../assets/word.webp';
import powerpoint from '../assets/power point.webp';
import excel from '../assets/excel.png';

export default function Ofimatica() {
  const habilidades = [
    { name: "Word", color: "#2563eb", percent: 80, logo: word },       // blue-600
    { name: "PowerPoint", color: "#dc2626", percent: 70, logo: powerpoint }, // red-600
    { name: "Excel", color: "#22c55e", percent: 40, logo: excel },     // green-500
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-2xl mb-4 w-full ml-6 max-md:ml-0 max-md:mt-2 max-md:mb-2">
      <h3 className="text-cyan-300 text-xl font-bold text-center mb-4">Habilidades en ofimática</h3>
      <div className="flex flex-col gap-4">
        {habilidades.map((h, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="border-4 rounded-full p-2" style={{ borderColor: h.color }}>
              <img src={h.logo} alt={h.name} className="w-6 h-6" />
            </div>
            <div className="flex-1 rounded-full overflow-hidden h-8 border-4" style={{ borderColor: h.color, backgroundColor: "#000000" }}>
              <div
                className="h-full rounded-full flex items-center"
                style={{
                  width: `${h.percent}%`,
                  backgroundColor: h.color,
                }}
              >
                <span className="text-white font-bold pl-3">{h.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
