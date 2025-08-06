import Contacts from "../components/Contacts";
import Contacts2 from "../components/Contacts2";
import Location from "../components/Location";
import CV from "../components/CV"
import Footer from "../layouts/Footer"
import { FaPhone } from "react-icons/fa";

export default function Contact() {
    return (
        <div className="min-h-screen text-white p-6 flex flex-col gap-6">
            <h2 className="md:hidden bg-gray-800 p-5 rounded-2xl shadow-md text-center text-2xl text-cyan-400 font-bold flex items-center justify-center">
                <FaPhone className='mr-3' />
                Contáctame
            </h2>
            <div className="flex max-md:flex-wrap">
                <Contacts />
                <Contacts2 />
            </div>
            <Location />
            <CV />
            <Footer />
        </div>
    );
}