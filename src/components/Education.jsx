import certusimg from '../assets/certus.png';

export default function Education() {
    return (
        <div className="bg-gray-800 p-4 rounded-2xl shadow-md text-center w-1/4 self-end flex flex-col items-center max-md:w-full">
            <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl">Mi educación</h3>
            <img src={certusimg} alt="Edificio Certus" className="w-40 h-40 max-md:w-50 max-md:h-50 object-cover rounded-full mb-2 border-4 border-cyan-400" />
            <p className="text-gray-300 text-justify">
                Completé con éxito mis estudios en Diseño y Desarrollo de Software en la prestigiosa institución educativa Certus.
            </p>
            <span className="text-cyan-300 text-sm font-semibold mt-2">2021-2024</span>
        </div>
    )
}