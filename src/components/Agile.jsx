import kanban from "../assets/kanban.png";
import scrum from "../assets/agil.png";

export default function Agile() {
  const metodologias = [
    { name: "Kanban", color: "cyan-400", logo: kanban },
    { name: "Scrum", color: "cyan-400", logo: scrum },
  ]
  return (
    <div className="bg-gray-800 p-4 rounded-2xl mb-4 w-1/3 max-md:w-full">
      <h3 className="text-cyan-300 font-bold text-center mb-4 text-xl">Metodologías ágiles</h3>
      <div className="flex md:flex-col md:gap-4 justify-center">
        {metodologias.map((metodo, i) => (
          <div key={i} className="flex flex-wrap items-center justify-center gap-3">
            <img src={metodo.logo} alt={metodo.name} className="w-23 h-23" />
            <span className="w-full text-center font-bold text-cyan-400">{metodo.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}