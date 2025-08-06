import equipo from '../assets/equipo.png';
import creativo from '../assets/creativo.png';
import responsable from '../assets/responsable.png';
import tiempo from '../assets/tiempo.webp';
import agil from '../assets/agil.png';

export default function SoftSkills() {
    return (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md w-full flex justify-center items-center flex-wrap">
            <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl w-full">
            Mis habilidades blandas
            </h3>
            <div className="space-y-3 w-full">
                <div className='flex items-center justify-center'>
                    <div className="min-w-18 min-h-20 bg-yellow-400 hexagon flex items-center justify-center relative left-4">
                        <img src={equipo} alt=" equipo" className="w-16 h-18 bg-gray-900 hexagon"/>
                    </div>
                    <p className="bg-yellow-400 text-black font-bold px-4 py-2 rounded-full w-full mr-4">
                        Trabajo en equipo
                    </p>
                </div>
                <div className='flex items-center justify-center'>
                    <div className="min-w-18 min-h-20 bg-cyan-300 hexagon flex items-center justify-center relative left-4">
                        <img src={creativo} alt=" equipo" className="w-16 h-18 bg-gray-900 hexagon"/>
                    </div>
                    <p className="bg-cyan-300 text-black font-bold px-4 py-2 rounded-full w-full mr-4">
                        Creativo
                    </p>
                </div>
                <div className='flex items-center justify-center'>
                    <div className="min-w-18 min-h-20 bg-white hexagon flex items-center justify-center relative left-4">
                        <img src={responsable} alt=" equipo" className="w-16 h-18 bg-gray-900 hexagon"/>
                    </div>
                    <p className="bg-white text-black font-bold px-4 py-2 rounded-full w-full mr-4">
                        Responsable
                    </p>
                </div>
                <div className='flex items-center justify-center'>
                    <div className="min-w-18 min-h-20 bg-orange-500 hexagon flex items-center justify-center relative left-4">
                        <img src={tiempo} alt=" equipo" className="w-16 h-18 bg-gray-900 hexagon"/>
                    </div>
                    <p className="bg-orange-500 text-black font-bold px-4 py-2 rounded-full w-full mr-4">
                        Gestión de tiempo
                    </p>
                </div>
                <div className='flex items-center justify-center'>
                    <div className="min-w-18 min-h-20 bg-pink-400 hexagon flex items-center justify-center relative left-4">
                        <img src={agil} alt=" equipo" className="w-16 h-18 bg-gray-900 hexagon"/>
                    </div>
                    <p className="bg-pink-400 text-black font-bold px-4 py-2 rounded-full w-full mr-4">
                        Metodología ágil
                    </p>
                </div>
            </div>
        </div>
    )
}