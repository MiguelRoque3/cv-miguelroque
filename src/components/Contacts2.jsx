import {FaLinkedin, FaMailBulk, FaPhone } from "react-icons/fa";

export default function Contacts2() {
    return (
        <div className="bg-gray-800 p-4 rounded-xl shadow-md w-full">
            <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl">Puedes contactarme por</h3>
            <a href="https://www.linkedin.com/in/miguel-angel-roque-huich-9735ba217" target="_blank" className="flex items-center gap-2 text-sm mb-3 hover:text-cyan-400">
                <div className="w-10 h-10 bg-gray-500 rounded-full flex justify-center items-center"><FaLinkedin className="w-4 h-4"/></div>
                MiguelRoque3
            </a>
            <a href="https://mail.google.com/mail/u/0/#search/miguelroqueop%40gmail.com" target="_blank" className="flex items-center gap-2 text-sm mb-3 hover:text-cyan-400">
                <div className="w-10 h-10 bg-gray-500 rounded-full flex justify-center items-center"><FaMailBulk className="w-4 h-4"/></div>
                miguelroqueop@gmail.com
            </a>
            <a href="#" className="flex items-center gap-2 text-sm mb-3 hover:text-cyan-400">
                <div className="w-10 h-10 bg-gray-500 rounded-full flex justify-center items-center"><FaPhone className="w-4 h-4"/></div>
                +51 939826844
            </a>
        </div>
    )
}