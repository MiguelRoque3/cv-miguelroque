import eeuu from '../assets/eeuu.png';
import spain from '../assets/spain.jpg';

export default function Languages() {
    return (
        <div className="bg-gray-800 p-4 rounded-2xl shadow-md w-full mb-6">
            <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl">Idiomas</h3>
            <div className="flex items-center justify-around">
                <div className="text-center mr-2">
                    <img src={spain} className="w-30 mx-auto mb-1 rounded-t-full" />
                    <p className="font-bold">Español</p>
                    <p className="text-sm text-gray-400">Nativo</p>
                </div>
                <div className="text-center">
                    <img src={eeuu} className="w-30 mx-auto mb-1 rounded-t-full" />
                    <p className="font-bold">Inglés</p>
                    <p className="text-sm text-gray-400">Intermedio B1</p>
                </div>
            </div>
        </div>
    )
}