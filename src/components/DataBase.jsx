import mysql from '../assets/mysql.png';
import mongodb from '../assets/mongodb.png';
import postgresql from '../assets/postgresql.png';

export default function DataBase() {
  const bd = [
    { name: "MySQL", color: "border-cyan-400", logo: mysql },
    { name: "MongoDB", color: "border-green-400", logo: mongodb },
    { name: "PostgreSQL", color: "border-gray-300", logo: postgresql },
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-2xl mb-4 pb-8">
      <h3 className="text-cyan-300 font-bold text-center mb-4 text-xl">Bases de datos</h3>
      <div className="flex justify-center gap-6">
        {bd.map((item, idx) => (
          <div
            key={idx}
            className={`p-2 ${item.color} rounded-t-full w-fit h-fit flex items-center justify-center pt-5 border-4 ${
              idx === 1 ? 'mt-15' : ''
            }`}
          >
            <img src={item.logo} alt={item.name} className="min-w-20 h-20 max-md:min-w-15" />
          </div>
        ))}
      </div>
    </div>
  );
}
