import Estract from '../components/Estract';
import Education from '../components/Education';
import Languages from '../components/Languages';
import Networks from '../components/Networks';
import Contact from '../components/Contact';
import SoftSkills from '../components/SoftSkills';
import Footer from '../layouts/footer';
import { FaUser } from 'react-icons/fa';


export default function Home() {
return (
    <div className="min-h-screen text-white p-6 flex flex-col gap-6">
        <h2 className="md:hidden bg-gray-800 p-5 rounded-2xl shadow-md text-center text-2xl text-cyan-400 font-bold flex items-center justify-center">
          <FaUser className='mr-3' />
          Sobre Mí
        </h2>
        <div className='flex max-md:flex-wrap'>
            <Estract />
            <Education />
        </div>
        <div className='flex gap-6 justify-between max-md:flex-wrap'>
          <div className='w-2/5 max-md:w-full'>
            <Languages />
            <Networks />
            <Contact />
          </div>
          <SoftSkills />
        </div>
        <Footer />
    </div>
  );
}