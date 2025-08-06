import practicas1 from "../assets/docs/Certificado de practicas.pdf";
import practicas2 from "../assets/docs/Certificados practicas 2.pdf";

export default function Experiences() {
  const experiencias = [
    {
      empresa: "Neon House Led SAC",
      puesto: "Prácticas en desarrollo web",
      periodo: "Junio 2023 - Setiembre 2023",
      color: "#00ffff",
      practicas: practicas1,
      tareas: [
        "Desarrollo Backend: PHP.",
        "Desarrollo Frontend: HTML, CSS, Bootstrap, jQuery y JavaScript.",
        "Bases de Datos: MySQL.",
        "Control de Versiones: Git y Github."
      ],
      descripcion:
        "Esta experiencia me permitió aplicar mis conocimientos en un entorno profesional, fortaleciendo mis habilidades técnicas y mi capacidad para trabajar en equipo."
    },
    {
      empresa: "Consultoria de Tecnología e Innovación SAC",
      puesto: "Prácticas en Desarrollo Frontend",
      periodo: "Diciembre 2024 - Marzo 2025",
      color: "#00ffff",
      practicas: practicas2,
      tareas: [
        "Desarrollo de interfaces responsivas con React y Tailwind CSS.",
        "Integración de APIs RESTful.",
        "Participación en revisiones de código y metodologías ágiles."
      ],
      descripcion:
        "Colaboré en el desarrollo frontend de proyectos web utilizando React y Tailwind CSS. Implementé la integración con APIs para el consumo de datos dinámicos. Trabajé bajo la metodología Scrum, para la colaboración en equipo y la gestión ágil de proyectos."
    },
  ];

  return (
    <div className="bg-gray-800 text-white p-6 rounded-3xl w-full mx-auto">
      <h2 className="text-center text-cyan-400 text-xl font-bold mb-6">
        Mi experiencia profesional
      </h2>

      {experiencias.map((exp, index) => (
        <div className="flex flex-col md:flex-row items-start gap-6" key={index}>
          <div
            key={index}
            className="bg-gray-700 p-5 rounded-2xl mb-6"
          >
            <h3 className="text-lg font-bold" style={{ color: exp.color }}>
              {exp.empresa}
            </h3>
            <h4 className="text-md font-semibold" style={{ color: exp.color }}>
              {exp.puesto}
            </h4>
            <p className="mt-1 mb-3 text-sm" style={{ color: exp.color }}>
              {exp.periodo}
            </p>
            <ul className="list-disc pl-5 text-sm mb-3 space-y-1">
              {exp.tareas.map((tarea, idx) => (
                <li key={idx}>{tarea}</li>
              ))}
            </ul>
            <p className="text-sm">{exp.descripcion}</p>
          </div>
        </div>
      ))}
    </div>
  );
}