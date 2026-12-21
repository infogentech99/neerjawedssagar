"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { EffectCards } from "swiper/modules";

export default function Story() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = [
    "/assets/image_n2.jpg",
    "/assets/image_n1.jpg",
    
    "/assets/image_n3.jpg",
     "/assets/image_n4.jpg",
  ];

  const stories = [
    {
      description:
        "Somewhere between conversations and shared playlists, a friendship began. Little did we know, we were writing the first pages of our favourite story.",
    },
    {
      description:
        "Music, long drives and, most importantly, coffee! We discovered a shared love for life’s little joys and found ourselves enjoying them even more together.",
    },
    {
      description:
        "He had a little secret — he had a crush on me! He took a chance, asked me out, and I said yes. Best decision of my life.",
    },
    {
      description:
        "From friends to forever, our journey has been filled with laughter, adventures and countless cups of coffee. Now, we’re ready for our most beautiful chapter yet.",
    },
  ];

  return (
    <div className="text-center mt-32">
      <p className="text-[12px] md:text-2xl text-[#5A4D33] jacques-francois-regular uppercase tracking-[4px] font-semibold">
        A Glimpse of Our Journey
      </p>
      <h2 className="text-[#5A4D33] parisienne-regular text-center md:text-4xl text-[38px] lg:text-[60px] leading-tight mt-2">
        Our Story
      </h2>

      <div className="my-6 flex w-full items-center justify-center gap-4">
        <span className="h-px w-11 bg-gradient-to-r from-transparent to-[#d9a64e]" />
        <span className="text-lg leading-none text-[#b97b17]">✦</span>
        <span className="h-px w-11 bg-gradient-to-l from-transparent to-[#d9a64e]" />
      </div>
      <p className="mt-4 text-[14px] md:text-[18px] leading-relaxed text-[#5A4D33] jacques-francois-regular">
        The Beginnig of us
      </p>

      <p className="mt-2 jacques-francois-regular text-[14px] md:text-[24px]  uppercase tracking-[4px]  text-[#5A4D33CC]  text-center">
        ✦ Swipe to flip ✦
      </p>

      <div className="mt-10 flex justify-center items-center overflow-visible px-4">
        <Swiper
          effect="cards"
          grabCursor={true}
          modules={[EffectCards]}
          className="mySwiper"
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          style={{
            width: "min(78vw, 360px)",
            height: "530px",
            overflow: "visible",
          }}
        >
          {testimonial.map((item, index) => (
            <SwiperSlide
              key={index}
              className="!rounded-[18px] !border-[3px] !border-[#d5a84c] !bg-[#fff7e8] !p-[5px]"
              style={{
                overflow: "hidden",
                boxShadow:
                  "0 0 0 2px #815018, 0 5px 14px rgba(0,0,0,0.22), inset 0 0 0 1px #fff0b0",
              }}
            >
              {/* Outer golden border */}
              <div className="flex h-full w-full flex-col overflow-hidden rounded-[12px] border-2 border-[#e8c66c] bg-[#F4EAD8]">
                {/* Image */}
                <div className="h-[320px] w-full shrink-0 overflow-hidden bg-[#5b100c]">
                  <img
                    src={item}
                    alt={`Wedding photo ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-center gap-4 w-full pt-8">
                  <span className="w-10 h-[1px] bg-[#A99F8A]" />

                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#62583E]" />
                    <span className="w-1 h-1 rounded-full bg-[#62583E]" />
                    <span className="w-2 h-2 rounded-full bg-[#62583E]" />
                  </div>

                  <span className="w-10 h-[1px] bg-[#A99F8A]" />
                </div>
                {/* Text inside the border */}
                <div className="flex flex-1 items-center justify-center px-3 text-center">
                  <p className="text-[14px] leading-[1.5] text-[#5A4D33] jacques-francois-regular">
                    {stories[index]?.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
