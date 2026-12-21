"use client";
import { useEffect, useState } from "react";

export default function MarriageCountdown() {
  const TARGET_DATE = new Date("2027-02-02").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = TARGET_DATE - now;

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-[url('/assets/bg_four.webp')] bg-cover bg-center py-8">
      <h2 className="text-[40px] md:text-5xl lg:text-[50px] text-center text-[#5A4D33] parisienne-regular mb-4">
        Countdown
      </h2>

       <div className="w-full md:w-160 max-w-[1200px] lg:max-w-[1800px] mx-auto bg-[url('/assets/countdown-bg.png')] bg-no-repeat bg-center bg-[length:100%_100%] md:bg-[length:100%_100%] md:aspect-auto  aspect-[527/159] h-[115px] md:h-[180px] relative">
       
       
        {/* Days */}
        <div className="absolute md:left-[23%] left-[23%] md:top-[23%] top-[24%] -translate-x-1/2 flex flex-col items-center justify-center w-[18%] md:gap-5 gap-3">
          <span className="font-cormorant-garamond text-[#775A19] text-[22px] sm:text-3xl md:text-3xl lg:text-[38px] leading-none jacques-francois-regular">
            {timeLeft.days}
          </span>
          <p className="font-cormorant-garamond text-[#775A19] text-[10px] sm:text-3xl md:text-[15px] lg:text-[15px] leading-none jacques-francois-regular uppercase">days</p>
        </div>

        {/* Hours */}
        <div className="absolute md:left-[41%] left-[41%] md:top-[23%] top-[24%] -translate-x-1/2 flex flex-col items-center justify-center w-[18%] md:gap-5 gap-3">
          <p className="font-cormorant-garamond text-[#775A19] text-[22px] sm:text-3xl md:text-3xl lg:text-[38px] leading-none jacques-francois-regular">
            {timeLeft.hours} 
          </p> 
            <p className="font-cormorant-garamond text-[#775A19] text-[10px] sm:text-3xl md:text-[15px] lg:text-[15px] leading-none jacques-francois-regular">HOURS</p>
        </div>

        {/* Minutes */}
        <div className="absolute md:left-[59%] left-[59%] md:top-[23%] top-[24%] -translate-x-1/2 flex  flex-col items-center justify-center w-[18%] md:gap-5 gap-3">
          <span className="font-cormorant-garamond text-[#775A19] text-[22px] sm:text-3xl md:text-3xl lg:text-[38px] leading-none jacques-francois-regular">
            {timeLeft.minutes}
          </span>
          <p className="font-cormorant-garamond text-[#775A19] text-[10px] sm:text-3xl md:text-[15px] lg:text-[15px] leading-none jacques-francois-regular uppercase">min</p>
        </div>

        {/* Seconds */}
        <div className="absolute left-[77%] md:left-[77%] md:top-[23%] top-[24%] -translate-x-1/2 flex flex-col items-center justify-center w-[18%] md:gap-5 gap-3">
          <span className="font-cormorant-garamond text-[#775A19] text-[22px] sm:text-3xl md:text-3xl lg:text-[38px] leading-none jacques-francois-regular">
            {timeLeft.seconds}
          </span>
          <p className="font-cormorant-garamond text-[#775A19] text-[10px] sm:text-3xl md:text-[15px] lg:text-[15px] leading-none jacques-francois-regular uppercase">sec</p>
        </div>
      </div>
     <div className="flex flex-col justify-center items-center">
       <img
              src="/assets/countdown_bottom.png"
              alt="Wedding Logo"
              className="w-[100px] lg:w-[140px]"
            />
     </div>
    </section>
  );
}