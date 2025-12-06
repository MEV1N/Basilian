import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // December 18, 2025, 10:30 AM IST
    // IST is UTC+5:30, so we need to set the target in UTC
    const targetDate = new Date('2025-12-18T05:00:00.000Z'); // 10:30 IST = 05:00 UTC

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-8 lg:gap-12">
      <div className="flex flex-col items-center">
        <span className="countdown-number text-slate-300 countdown-pulse">
          {formatNumber(timeLeft.days)}
        </span>
        <span className="countdown-label text-slate-400 mt-2">Days</span>
      </div>
      
      <div className="flex items-start pt-4 md:pt-8">
        <span className="countdown-number text-slate-300/60">:</span>
      </div>
      
      <div className="flex flex-col items-center">
        <span className="countdown-number text-slate-300 countdown-pulse" style={{ animationDelay: '0.25s' }}>
          {formatNumber(timeLeft.hours)}
        </span>
        <span className="countdown-label text-slate-400 mt-2">Hours</span>
      </div>
      
      <div className="flex items-start pt-4 md:pt-8">
        <span className="countdown-number text-slate-300/60">:</span>
      </div>
      
      <div className="flex flex-col items-center">
        <span className="countdown-number text-slate-300 countdown-pulse" style={{ animationDelay: '0.5s' }}>
          {formatNumber(timeLeft.minutes)}
        </span>
        <span className="countdown-label text-slate-400 mt-2">Minutes</span>
      </div>
      
      <div className="flex items-start pt-4 md:pt-8">
        <span className="countdown-number text-slate-300/60">:</span>
      </div>
      
      <div className="flex flex-col items-center">
        <span className="countdown-number text-slate-300 countdown-pulse" style={{ animationDelay: '0.75s' }}>
          {formatNumber(timeLeft.seconds)}
        </span>
        <span className="countdown-label text-slate-400 mt-2">Seconds</span>
      </div>
    </div>
  );
};

export default CountdownTimer;
