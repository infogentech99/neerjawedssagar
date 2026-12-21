"use client";
import { useEffect, useRef, useState } from "react";
import CloudCurtain, { CLOUD_MASKS } from "./CloudCurtain";

const BACKDROP_CLOUDS = [
  {
    src: "/assets/cloud3.webp",
    left: "-10%",
    top: "2%",
    width: "40%",
    opacity: 0.55,
    from: "left",
  },
  {
    src: "/assets/cloud1.webp",
    left: "26%",
    top: "-4%",
    width: "36%",
    opacity: 0.42,
    from: "right",
  },
  {
    src: "/assets/cloud2.webp",
    left: "62%",
    top: "4%",
    width: "40%",
    opacity: 0.52,
    from: "right",
  },
  {
    src: "/assets/cloud2.webp",
    left: "-8%",
    top: "42%",
    width: "36%",
    opacity: 0.46,
    from: "left",
  },
  {
    src: "/assets/cloud1.webp",
    left: "68%",
    top: "44%",
    width: "36%",
    opacity: 0.48,
    from: "right",
  },
  {
    src: "/assets/cloud3.webp",
    left: "6%",
    bottom: "2%",
    width: "42%",
    opacity: 0.52,
    from: "left",
  },
  {
    src: "/assets/cloud2.webp",
    left: "54%",
    bottom: "0%",
    width: "42%",
    opacity: 0.52,
    from: "right",
  },
];

export default function ShivHand() {
  const sectionRef = useRef(null);
  const [handsProgress, setHandsProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top;
      const travelDistance = Math.max(window.innerHeight * 0.65, 1);
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight - sectionTop) / travelDistance),
      );
      setHandsProgress(progress);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const topCloudProgress = handsProgress;
  const bottomCloudProgress = handsProgress;
  const leftHandShift = (1 - handsProgress) * -36;
  const rightHandShift = (1 - handsProgress) * 36;

  return (
    <section
      ref={sectionRef}
      className="relative z-[8] flex w-full flex-col justify-between overflow-x-clip overflow-y-visible pt-[clamp(64px,10vw,136px)]"
    >
      <CloudCurtain
        progress={topCloudProgress}
        className="-top-[8vw] h-[20vw] sm:-top-[6vw] sm:h-[15vw]"
        style={{ zIndex: 3 }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {BACKDROP_CLOUDS.map((cloud, index) => {
          const maskImage = CLOUD_MASKS[cloud.src];
          return (
            <img
              key={index}
              src={cloud.src}
              alt=""
              className={`absolute h-auto select-none ${
                cloud.from === "left" ? "cloud-float-ltr" : "cloud-float-rtl"
              }`}
              style={{
                left: cloud.left,
                top: cloud.top,
                bottom: cloud.bottom,
                width: cloud.width,
                opacity: cloud.opacity,
                filter: "blur(8px) brightness(1.06)",
                maskImage,
                WebkitMaskImage: maskImage,
              }}
            />
          );
        })}
      </div>

      {/* Hands meeting from left and right */}
      <div className="relative z-[12] mt-[clamp(10px,1.5vw,18px)] aspect-[100/40] w-full sm:aspect-[100/34]">
        <div
          className="pointer-events-none absolute bottom-[1%] left-0 z-[4] w-[70%] will-change-[transform,opacity]"
          style={{
            opacity: Math.min(1, handsProgress * 1.35),
            transform: `translate3d(${leftHandShift}vw, 0, 0)`,
          }}
        >
          <img
            src="/assets/hand-bride.webp"
            alt="Bride hand"
            className="anim-hand-breath block h-auto w-full select-none"
          />
        </div>

        <div
          className="pointer-events-none absolute bottom-0 right-0 z-[3] w-[59%] will-change-[transform,opacity]"
          style={{
            opacity: Math.min(1, handsProgress * 1.35),
            transform: `translate3d(${rightHandShift}vw, 0, 0)`,
          }}
        >
          <img
            src="/assets/hand-groom.webp"
            alt="Groom hand"
            className="anim-hand-breath block h-auto w-full select-none"
          />
        </div>
      </div>

      <CloudCurtain
        progress={bottomCloudProgress}
        className="-bottom-[8vw] h-[20vw] sm:-bottom-[6vw] sm:h-[15vw]"
        style={{ zIndex: 9 }}
      />
    </section>
  );
}
