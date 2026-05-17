import { useEffect, useState } from "react";

function Timer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 6,
    hours: 2,
    minutes: 16,
    seconds: 53,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;

          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;

            if (hours > 0) {
              hours--;
            } else {
              hours = 23;

              if (days > 0) {
                days--;
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-3">
      <TimeBox number={timeLeft.days} label="Days" />
      <TimeBox number={timeLeft.hours} label="Hours" />
      <TimeBox number={timeLeft.minutes} label="Minutes" />
      <TimeBox number={timeLeft.seconds} label="Seconds" />
    </div>
  );
}

function TimeBox({ number, label }) {
  return (
    <div className="border border-[#06a957] h-[80px] flex flex-col items-center justify-center text-[#06a957] bg-[#f6fff4]">
      <span className="text-[20px]">
        {String(number).padStart(2, "0")}
      </span>
      <span className="text-[14px]">{label}</span>
    </div>
  );
}

export default Timer;