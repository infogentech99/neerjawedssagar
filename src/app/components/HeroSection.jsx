"use client";

import { useState } from "react";
import ParchmentScroll from "./ParchmentScroll/ParchmentScroll";
import MarriageCountdown from "./MarriageCountdown";
import ScratchText from "./ScratchText";
import Story from ".//Story";
import Events from "./Events";
import ShivHand from "./ShivHand";

export default function HeroSection({ onSideChange }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col overflow-x-clip"
    >
      {/* BACKGROUND */}
      <div
        className=" absolute inset-0 z-0 w-full
    bg-[#faf4e8]
     bg-[url('/assets/mobile_hero_bg.webp')]
   lg:bg-[url('/assets/hero_bg2.webp')]
    bg-top bg-no-repeat
    bg-[length:100%_auto]
    lg:bg-[length:100%_auto]"
      />
      {/* <div className="pointer-events-none fixed inset-0 z-20 h-screen w-screen">
        <RoseHeroTemp />
      </div> */}
      {/* ================= CONTENT ================= */}

      <div className="relative z-10 flex w-full flex-1 flex-col items-center  pt-6 md:pt-10">
        {/* ================= GANESH ================= */}

        {/* ================= WEDDING LOGO ================= */}
        <div className="mt-8 flex flex-col items-center text-center md:mt-18 lg:mt-24">
          <img
            src="/assets/logo.png"
            alt="Wedding Logo"
            className="w-[80px] sm:w-[65px] md:w-[90px] lg:w-[150px]"
          />
        </div>

        {/* <div className="mt-110 flex w-full max-w-[500px] flex-col items-center justify-center gap-4 md:mt-220 lg:mt-360 3xl:mt-220">
          <ScratchText onReveal={() => setRevealed(true)} />

          {revealed && (
            <div className="countdown-fade-in">
              <MarriageCountdown />
            </div>
          )}
        </div> */}

        <div className="mt-110 flex w-full max-w-[500px] flex-col items-center justify-center gap-4 md:mt-220 lg:mt-360 3xl:mt-220">
          <div className=" flex flex-col items-center justify-center bg-[url('/assets/scratch_bg.png')] bg-cover bg-center bg-no-repeat h-39 w-92">
            <div className="flex items-center justify-center gap-3">
              <span className="text-[#B99A52] text-[25px]">✦</span>

              <h2 className="font-['Cormorant_Garamond'] text-[#5C5140] text-[18px] md:text-[20px] uppercase tracking-[0.14em] leading-none">
                Scratch to Reveal
              </h2>

              <span className="text-[#B99A52] text-[25px]">✦</span>
            </div>

            <p className="parisienne-regular text-[#77664D] text-[17px] md:text-[18px] leading-tight mb-1">
              A little surprise awaits...
            </p>

            <ScratchText onReveal={() => setRevealed(true)} />
          </div>

          {revealed && (
            <div className="countdown-fade-in">
              <MarriageCountdown />
            </div>
          )}
        </div>

        <ParchmentScroll className="md:mt-30 mt-20">
          <div className="flex max-w-[450px] flex-col items-center gap-4 md:gap-3.5 text-center text-[#46270e]">
            <img
              src="/assets/aum.png"
              alt="Wedding Logo"
              className="w-[55px] sm:w-[50px] md:w-[60px] lg:w-[60px]"
            />
            <p className="m-0 text-[20px] md:text-[23px] font-semibold uppercase tracking-[0.18em] text-[#5A4D33]">
              श्री गणेशाय नमः
            </p>
            <p className="m-0 text-[20px] leading-[1.4] tracking-[0.03em] text-[#5A4D33] jacques-francois-regular">
              With the blessings of our beloved grandparents, Late Shri Mehtab
              Singh Juneja & Late Smt Laxmi Devi Juneja
            </p>

            <p className="m-0 text-[20px] leading-[1.2] tracking-[0.03em] text-[#5A4D33] jacques-francois-regular">
              Mrs. Neelam & Mr. Sushil Kumar Juneja
            </p>

            <p className="m-0 text-[20px] leading-[1.4] tracking-[0.03em] text-[#5A4D33] jacques-francois-regular">
              cordially invite you and your family to join us in celebrating
              this beautiful occasion and bless the couple as they begin their
              new journey of togetherness.
            </p>

            <p className="m-0 text-[20px] leading-[1.4] tracking-[0.03em] text-[#5A4D33] jacques-francois-regular">
              Your gracious presence will make our celebration truly
              special.{" "}
            </p>

            <p className="m-0 text-[40px] leading-[1.75] text-[#5A4D33] uppercase jacques-francois-regular">
              Neerja
            </p>
            <p className="m-0 text-[18px] leading-[1.75] text-[#5A4D33] jacques-francois-regular -mt-5">
              D/o <br /> Mrs Neelam & Mr Sushil Kumar Juneja
            </p>
            <p className="m-0 text-[40px] leading-[1.75] text-[#5A4D33] uppercase jacques-francois-regular">
              Sagar
            </p>
            <p className="m-0 text-[18px] leading-[1.75] text-[#5A4D33] jacques-francois-regular -mt-5">
              S/o <br /> Grand S/O Shri Shanker Lal & Smt. Kaushalya
              Moolchandani S/O Mrs. Romita & Mr. Harish Kumar Moolchandani
            </p>
          </div>
        </ParchmentScroll>
        <Story />
        <ShivHand />
        <Events />
        <img
          src="/assets/events_bottom.webp"
          alt="Wedding Logo"
          className="w-full"
        />
      </div>
    </section>
  );
}
