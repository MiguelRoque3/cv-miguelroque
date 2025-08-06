export default function Location() {
  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-md text-center flex flex-wrap justify-center items-center">
      <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl">Mi ubicación</h3>
      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d487.84315693414123!2d-77.01088544359548!3d-11.992120821199858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105cf8086da6fab%3A0x278dbea39edf0b98!2sAv.%20Pr%C3%B3ceres%20de%20la%20Independencia%202360%2C%20San%20Juan%20de%20Lurigancho%2015419!5e0!3m2!1ses-419!2spe!4v1730334039832!5m2!1ses-419!2spe" width="100%" height="480" className="rounded-xl"></iframe>
    </div>
  );
}