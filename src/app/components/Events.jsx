"use client";

import { useEffect, useRef, useState } from "react";

function Reveal({ from = "bottom", className = "", children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = from === "top" ? "-translate-y-full" : "translate-y-full";

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
          show ? "translate-y-0 opacity-100" : `${hidden} opacity-0`
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <>
      <div className="px-6 mt-32">
        <p className="text-[12px] md:text-2xl text-[#5A4D33] jacques-francois-regular uppercase tracking-[4px] font-semibold text-center">
          The Celebrations Unfold
        </p>
        <h2 className="text-[#5A4D33] parisienne-regular text-center md:text-4xl text-[38px] lg:text-[60px] leading-tight mt-2">
          Sacred Ceremonies
        </h2>

        {/* Ring Ceremony */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/ring_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 md:mt-0 md:my-6 mb-6 mt-12">
              <p className="text-[25px] md:text-xl text-[#5A4D33] parisienne-regular  tracking-[2px] text-center">
                The Golden Promise
              </p>
              <h2 className="text-[#A97100] jacques-francois-regular  text-[34px] md:text-5xl lg:text-[50px]">
                Ring Ceremony
              </h2>
              <p className="text-[#5A4D33] jacques-francois-regular text-[15px] md:text-base lg:text-[25px] mt-2">
               Sunday, 31st January 2027 
              </p>
              <p className="text-[#5A4D33] jacques-francois-regular text-[15px] md:text-base lg:text-[25px] py-1">
                NEELAM ORCHID
              </p>
              <p className="text-[#5e3d22] jacques-francois-regular  text-[14px] md:text-base lg:text-[25px] text-center">
                Bithoor Road, Opposite Sudhanshu Ashram, Kalyanpur, New Kanpur
                City, <br />
                Kanpur, Uttar Pradesh – 209217.
              </p>

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/HbEvEbCSeMdftMxB6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center jacques-francois-regular tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/ring_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div>

        {/* Haldi & Mehendi */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/haldi_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <Reveal from="top" className="w-full">
              <img
                src="/assets/haldi_top.png"
                alt="Wedding Logo"
                className="w-1/3"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:px-20 px-6 md:mt-0  mt-6">
              <p className="text-[25px] md:text-xl text-[#5A4D33] parisienne-regular  tracking-[2px] text-center">
                The Henna Soiree
              </p>
              <h2 className="text-[#A97100] jacques-francois-regular text-[34px] md:text-5xl lg:text-[50px]">
                Haldi & Mehendi
              </h2>
              <p className="text-[#5A4D33] jacques-francois-regular text-[15px] md:text-base lg:text-[25px] mt-2">
                Monday, 1st February 2027
              </p>
              <p className="text-[#5A4D33] jacques-francois-regular text-[15px] md:text-base lg:text-[25px] py-1">
                NEELAM ORCHID
              </p>
              <p className="text-[#5e3d22] jacques-francois-regular  text-[14px] md:text-base lg:text-[25px] text-center">
                Bithoor Road, Opposite Sudhanshu Ashram, Kalyanpur, New Kanpur
                City, <br />
                Kanpur, Uttar Pradesh – 209217.
              </p>

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/HbEvEbCSeMdftMxB6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center jacques-francois-regular tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/haldi_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div>

        {/* Cocktail Evening */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/cocktail_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <Reveal from="top" className="w-full">
              <img
                src="/assets/cocktail_top.webp"
                alt="Wedding Logo"
                className="ml-auto block w-1/3"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:px-20 px-6 ">
              <p className="text-[25px] md:text-xl text-white parisienne-regular  tracking-[2px] text-center">
                The Grand Affair
              </p>
              <h2 className="text-[#FFDD53] jacques-francois-regular text-[34px] md:text-5xl lg:text-[50px]">
                Cocktail Evening
              </h2>
              <p className="text-white jacques-francois-regular text-[15px] md:text-base lg:text-[25px] mt-2">
                Monday, 1st February 2027
              </p>
              <p className="text-white jacques-francois-regular text-[15px] md:text-base lg:text-[25px] py-1">
                ETERNITY
              </p>
              <p className="text-white jacques-francois-regular  text-[14px] md:text-base lg:text-[25px] text-center">
                Araji No. 595, 637, New Kanpur, Near Singhpur Roundabout /
                Mandhana Barrage Road, Uttar Pradesh – 208017.
              </p>

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/F719bCPA9HnGmNmt8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center jacques-francois-regular tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/cocktail_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px]"
              />
            </Reveal>
          </div>
        </div>

        {/* Wedding Ceremony */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/wedding_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <Reveal from="top" className="w-full">
              <img
                src="/assets/wedding_top.png"
                alt="Wedding Logo"
                className="ml-auto block w-1/3"
              />
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:px-20 px-6 ">
              <p className="text-[25px] md:text-xl text-[#5A4D33] parisienne-regular  tracking-[2px] text-center">
                The Sacred Beginning
              </p>
              <h2 className="text-[#A97100] jacques-francois-regular text-[30px] md:text-5xl lg:text-[50px] text-center">
                Wedding Ceremony
              </h2>
              <p className="text-[#5A4D33] jacques-francois-regular text-[15px] md:text-base lg:text-[25px] mt-2">
                Tuesday, 2nd February 2027
              </p>
              <p className="text-[#5A4D33] jacques-francois-regular text-[15px] md:text-base lg:text-[25px] py-1">
                ETERNITY
              </p>
              <p className="text-[#5A4D33] jacques-francois-regular  text-[14px] md:text-base lg:text-[25px] text-center">
                Araji No. 595, 637, New Kanpur, Near Singhpur Roundabout /
                Mandhana Barrage Road, Uttar Pradesh – 208017.
              </p>

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/F719bCPA9HnGmNmt8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center jacques-francois-regular tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/wedding_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px] mt-14"
              />
            </Reveal>
          </div>
        </div>

        {/* Wedding Reception */}
        <div className="flex flex-col items-center justify-center">
          <div className="flex scroll-mt-6 flex-col justify-center items-center bg-[url('/assets/reception_bg.webp')] bg-cover bg-no-repeat  border-5 rounded-xl border-[#C39F59] mt-8 md:w-150">
            <Reveal from="top" className="w-full">
              <div className="flex w-full flex-row items-start justify-between">
                <img
                  src="/assets/reception_top_left.png"
                  alt="Reception Left"
                  className="w-1/3"
                />

                <img
                  src="/assets/reception_top_right.png"
                  alt="Reception Right"
                  className="w-1/3"
                />
              </div>
            </Reveal>

            <div className="flex flex-col items-center rounded-2xl lg:px-20 px-6 ">
              <p className="text-[25px] md:text-xl text-white parisienne-regular  tracking-[2px] text-center">
                Jashn-E-Neersaga
              </p>
              <h2 className="text-[#845900] jacques-francois-regular text-[30px] md:text-5xl lg:text-[50px]">
                Wedding Reception
              </h2>
              <p className="text-white jacques-francois-regular text-[15px] md:text-base lg:text-[25px] mt-2">
                Tuesday, 2nd February 2027
              </p>
              <p className="text-white jacques-francois-regular text-[15px] md:text-base lg:text-[25px] py-1">
                NEELAM ORCHID
              </p>
              <p className="text-white jacques-francois-regular  text-[14px] md:text-base lg:text-[25px] text-center">
                Bithoor Road, Opposite Sudhanshu Ashram, Kalyanpur, New Kanpur
                City, <br />
                Kanpur, Uttar Pradesh – 209217.
              </p>

              <div className="flex flex-col items-center justify-center">
                <a
                  href="https://maps.app.goo.gl/HbEvEbCSeMdftMxB6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center jacques-francois-regular tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px]"
                >
                  Get Direction
                </a>
              </div>
            </div>

            <Reveal from="bottom">
              <img
                src="/assets/reception_bottom.webp"
                alt="Wedding Logo"
                className="w-full rounded-b-[8px] mt-12"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
