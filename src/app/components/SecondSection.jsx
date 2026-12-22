import RSVP from "./RSVP";

export default function SecondSection() {
  const weddingInfo = [
    {
      title: "Weather",
      image: "/assets/weather.png",
      description:
        "Stay prepared for the weather during the wedding celebrations. Check the expected temperature and conditions before travelling.",
    },
    // {
    //   title: "Parking",
    //   image: "/assets/parking.png",
    //   description:
    //     "Convenient parking arrangements will be available at the wedding venue for all our guests.",
    // },
    // {
    //   title: "Gifts",
    //   image: "/assets/gift.png",
    //   description:
    //     "Your presence, love and blessings are the most precious gifts we could ever receive.",
    // },
  ];

  return (
    <>
      <div
        className=" w-full
    bg-[#faf4e8]
     bg-[url('/assets/second_bg.webp')]
  
    bg-top bg-no-repeat
    bg-[length:100%_auto]
    lg:bg-[length:100%_auto]"
      >
        <RSVP />

        {/* <p className="text-[12px] md:text-2xl text-[#5A4D33] jacques-francois-regular uppercase tracking-[4px] font-semibold text-center mt-20">
          GUEST INFORMATION
        </p>
        <h2 className="text-[#5A4D33] parisienne-regular text-center md:text-4xl text-[30px] lg:text-[60px] leading-tight mt-2">
          Your Guide to the Celebration
        </h2> */}

        <section className="w-full px-4 md:px-6 pt-8 mt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1200px] mx-auto">
            {weddingInfo.map((item, index) => (
              <div
                key={index}
                className="bg-[#F9F4E9]/90 border border-[#D9C9A9] rounded-xl px-6 py-5 min-h-[220px] flex flex-col items-center text-center shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[85px] h-[65px] object-contain mb-2"
                />

                <h3 className="text-[19px] tracking-[0.12em] text-[#5A4D33] jacques-francois-regular mb-3">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-[1.35] tracking-[0.02em] text-[#5A4D33] jacques-francois-regular m-0 max-w-[280px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col justify-center items-center my-14">
          <img
            src="/assets/shiva_img.webp"
            alt="Wedding Logo"
            className="w-1/3"
          />
        </div>
        <p className="text-[27px] md:text-4xl text-[#5A4D33] jacques-francois-regular tracking-[4px] text-center ">
          Blessed Beginnings
        </p>
        <h2 className="text-[#5A4D33]  jacques-francois-regular text-center md:text-xl text-[12px] lg:text-[20px] leading-tight mt-2 px-2">
          May the divine blessings of Shiv and Parvati fill our celebration with
          love, harmony, prosperity and a lifetime of togetherness.
        </h2>

        <h2 className="text-[#5A4D33]  jacques-francois-regular text-center md:text-xl text-[12px] lg:text-[20px] leading-tight mt-12 px-2">
          Our families are excited that you are able to join us in celebrating
          what we hope will be one of the happiest days of our lives.{" "}
        </h2>

        <div className="flex flex-col justify-center items-center md:mt-22 mt-12">
          <a
            href="https://invitearc.com/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center"
          >
            {" "}
            <img
              src="/assets/invite.png"
              alt="Wedding Logo"
              className="md:w-17 w-15"
            />
          </a>

          <a
            href="https://www.instagram.com/theinvitearc/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center gap-2 font-serif text-[14px] md:text-[16px] text-[#5A4D33] mt-2"
          >
            <img
              src="/assets/instagram.png"
              alt="Instagram"
              className="object-contain h-3 w-4"
            />

            <span>Follow us on Instagram</span>
          </a>
        </div>

        <img
          src="/assets/temp_bottom.webp"
          alt="Wedding Logo"
          className="w-full mt-4"
        />
      </div>
    </>
  );
}
