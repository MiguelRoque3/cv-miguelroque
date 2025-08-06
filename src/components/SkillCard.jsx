import { useState, useEffect } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function SkillCard({ name, color, percent, logo }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 500;
    const step = percent / (duration / 16);

    const animate = () => {
      start += step;
      if (start < percent) {
        setProgress(Math.ceil(start));
        requestAnimationFrame(animate);
      } else {
        setProgress(percent);
      }
    };

    requestAnimationFrame(animate);
  }, [percent]);

  return (
    <div className="bg-gray-700 rounded-xl p-3 flex flex-col items-center justify-center max-w-50 h-fit">
      <div className="w-30 h-30 mb-2 relative">
        <CircularProgressbar
          value={progress}
          strokeWidth={10}
          styles={buildStyles({
            pathColor: color,
            textColor: "#ffffff",
            trailColor: "#4b5563",
            textSize: "28px",
          })}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <img src={logo} alt={name} className="w-15 h-15" />
        </div>
      </div>
      <p className="text-white">{progress} %</p>
      <p className="text-sm mt-2 font-bold" style={{ color }}>{name}</p>
    </div>
  );
}
