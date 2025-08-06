import { FaBriefcase } from "react-icons/fa";
import Certificates from "../components/Certificates";
import Experiences from "../components/Experiences";
import Footer from "../layouts/Footer";

export default function Experience() {
    return (
        <div className="min-h-screen text-white p-6 flex flex-col gap-6">
            <h2 className="md:hidden bg-gray-800 p-5 rounded-2xl shadow-md text-center text-2xl text-cyan-400 font-bold flex items-center justify-center">
                <FaBriefcase className='mr-3' />
                Mi Experiencia
            </h2>
            <Experiences />
            <Certificates />
            <Footer />
        </div>
    );
}