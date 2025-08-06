import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
    
export default function Contact() {
        return (
            <div className="bg-gray-800 p-4 rounded-2xl shadow-md w-full">
                <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl">Contáctame</h3>
                <a href="https://mail.google.com/mail/u/0/#search/miguelroqueop%40gmail.com" target="_blana" className="flex items-center gap-2 mb-3 hover:text-cyan-400">
                    <FaEnvelope /> miguelroqueop@gmail.com
                </a>
                <a href="#" className="flex items-center gap-2 mb-3 hover:text-cyan-400">
                    <FaPhoneAlt /> +51 939826844
                </a>
            </div>
        )
}