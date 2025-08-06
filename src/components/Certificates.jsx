import practicas1 from "../assets/docs/Certificado de practicas.pdf";
import practicas2 from "../assets/docs/Certificados practicas 2.pdf";
import estudios from "../assets/docs/Certificado de estudios.pdf";
import ingles from "../assets/docs/Certificado Ingles B1.pdf";
import scrum from "../assets/docs/Certificado fundamentos SCRUM.pdf";
import laboral from "../assets/docs/Certificado Unico Lavoral.pdf";


export default function Certificates() {
  const certificates = [
    {
      title: "Certificado de Estudios",
      description: "Certificado de estudios nivel secundario.",
      link: estudios,
    },
    {
      title: "Certificado Inglés",
      description: "Certificado de inglés al nivel intermedio B1.",
      link: ingles,
    },
    {
      title: "Certificado fundamentos SCRUM",
      description: "Certificado de la metodología ágil SCRUM.",
      link: scrum,
    },
    {
      title: "Certificado Unico Laboral",
      description: "Certificado único laboral",
      link: laboral,
    },
    {
      title: "Certificado de Prácticas 1",
      description: "Certificado de prácticas en desarrollo web.",
      link: practicas1,
    },
    {
      title: "Certificado de Prácticas 2",
      description: "Certificado de prácticas en desarrollo frontend.",
      link: practicas2,
    }
  ];
  return (
    <div className="bg-gray-800 text-white p-6 rounded-3xl w-full mx-auto">
      <h2 className="text-center text-cyan-400 text-xl font-bold mb-6">
        Mis certificados
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="bg-gray-700 p-5 rounded-2xl flex flex-col items-center"
          >
            <h3 className="text-lg font-bold text-cyan-400 mb-2">
              {cert.title}
            </h3>
            <p className="text-sm mb-3">{cert.description}</p>
            <embed
              className="cv-doc"
              src={cert.link}
              type="application/pdf"
              width="100%"
              height="350px"
            ></embed>
          </div>
        ))}
      </div>
    </div>
  )
}