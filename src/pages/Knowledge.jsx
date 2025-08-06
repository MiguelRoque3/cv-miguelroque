import SkillsGrid from "../components/SkillsGrid";
import DataBase from "../components/DataBase";
import Ofimatica from "../components/Ofimatica";
import Footer from "../layouts/Footer";
import Design from "../components/Desing";
import Agile from "../components/Agile";
import Tools from "../components/Tools";
import { FaBook } from "react-icons/fa";

export default function Knowledge() {
    return (
        <div className="min-h-screen text-white p-6 flex flex-col gap-6">
            <h2 className="md:hidden bg-gray-800 p-5 rounded-2xl shadow-md text-center text-2xl text-cyan-400 font-bold flex items-center justify-center">
                <FaBook className='mr-3' />
                Mis Conocimientos
            </h2>
            <SkillsGrid />
            <div className="flex max-md:flex-wrap">
                <DataBase />
                <Ofimatica />
            </div>
            <div className="flex max-md:flex-wrap">
                <Design />
                <Agile />
            </div>
            <Tools />
            <Footer />
        </div>
    );
}