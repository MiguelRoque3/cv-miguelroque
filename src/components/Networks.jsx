import {FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Networks() {
    return (
        <div className="bg-gray-800 p-4 rounded-2xl shadow-md w-full mb-6">
            <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl">Mis redes sociales</h3>
            <a href="https://github.com/MiguelRoque3" target="_blank" className="flex items-center gap-2 mb-3 hover:text-cyan-400">
                <FaGithub /> MiguelRoque3
            </a>
            <a href="https://www.linkedin.com/in/miguel-angel-roque-huich-9735ba217" target="_blank" className="flex items-center gap-2 mb-3 hover:text-cyan-400">
                <FaLinkedin /> Miguel Angel Roque Huich
            </a>
            <a href="#" className="flex items-center gap-2 mb-3 hover:text-cyan-400">
                <FaWhatsapp /> +51 939826844
            </a>
        </div>
    )
}