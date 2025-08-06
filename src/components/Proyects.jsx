import roks from "../assets/roks.png"
import freeframe from "../assets/freeframe.png"

export default function Proyects() {
  const proyectos = [
    {
      titulo: "RocksWeb",
      descripcion:
        "RocksWeb: Es una plataforma educativa definitiva para adentrarte en el mundo del desarrollo web. RocksWeb, te proporciona una amplia gama de recursos y tutoriales diseñados meticulosamente para enseñarte los fundamentos esenciales del desarrollo web.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      logo: roks,
      url: "https://portafolio-miguelroque.web.app"
    },
    {
      titulo: "FreeFrame",
      descripcion:
        "FreeFrame: Es una plataforma definitiva para aquellos que buscan imágenes libres de derechos de autor. FreeFrame ofrece una amplia variedad de recursos visuales, permitiéndote explorar y descargar imágenes sin restricciones legales.",
      tecnologias: ["React + Vite", "JavaScript", "CSS", "Unsplash"],
      logo: freeframe,
      url: "https://freeframes-rh.web.app"
    }
  ];

  return (
    <div className="bg-gray-800 text-white p-6 rounded-2xl w-full mx-auto">
      <h2 className="text-center text-cyan-400 text-xl font-bold mb-6">
        Mi portafolio de proyectos
      </h2>
      <div className="flex flex-wrap justify-evenly">
        {proyectos.map((p, index) => (
          <div
            key={index}
            className="bg-gray-700 p-5 rounded-2xl mb-6 flex flex-col gap-4 max-w-126 max-lg:max-w-full"
          >
            <div className="flex flex-col md:flex-row justify-between gap-4 items-center">
              <div className="flex-1">
                <h3 className={`text-lg font-bold py-1 rounded-md w-fit text-cyan-400`}>
                  {p.titulo}
                </h3>
                <p className="text-sm mt-2 text-justify">{p.descripcion}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-cyan-400 mt-4  font-bold">Tecnologías utilizadas:</h4>
                    <ul className="list-disc list-inside text-sm mt-1 space-y-1 mb-4">
                      {p.tecnologias.map((tec, i) => (
                        <li key={i}>{tec}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="min-w-28 min-h-28 border-4 border-cyan-400 rounded-full flex items-center justify-center p-2 bg-black">
                    <img src={p.logo} alt={p.titulo} className="w-16 h-16 object-contain" />
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-2">
              <a href={p.url} target="_blank" className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-2 px-6 rounded-full transition">
                Ver proyecto
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}