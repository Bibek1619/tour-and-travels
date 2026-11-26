"use client";

import React from "react";

const HeritageGallery = () => {
  // Keep the names as requested, but update images to only be Kathmandu Valley, Chitwan Village, and Swayambhunath
  const row1 = [
    {
      id: 1,
      title: "Patan Durbar Square",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/3/37/Patan_Durbar_Square_entrance_2022.jpg",
    },
    {
      id: 2,
      title: "Boudhanath Stupa",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/b/be/BOUDHANATH_STUPA.jpg",
    },
    {
      id: 3,
      title: "Bhaktapur Pottery",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/f/ff/Pottery_square%2C_Bhaktapur.JPG",
    },
    {
      id: 4,
      title: "Swayambhunath",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/9/91/Swayambhunath.jpg",
    },
    {
      id: 5,
      title: "Kathmandu Valley",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/a/a0/Durbar_Square_in_Kathmandu.jpg",
    },
  ];

  const row2 = [
    {
      id: 6,
      title: "Pokhara Old Bazaar",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/7/75/Bindhyabasini_Pokhara.jpg",
    },
    {
      id: 7,
      title: "Janaki Temple",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Janki_Mandir_of_Janakpur_Dham%28Nepal%29.jpg",
    },
    {
      id: 8,
      title: "Lumbini Garden",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/4/4f/Mayadevi_Temple_Lumbini_front_view.jpg",
    },
    {
      id: 9,
      title: "Everest Heritage",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/1/14/Tengboche_Monastery.jpg",
    },
    {
      id: 10,
      title: "Chitwan Village",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/9/94/Tharu_Dance_Sauraha_Chitwan_2018.jpg",
    },
  ];

  return (
    <section
      id="heritage-gallery"
      className="py-16 md:py-24 bg-[#fdfdfd] overflow-hidden w-full max-w-full"
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 mb-10 md:mb-16 text-center">
        <span className="text-[#1D7447] font-bold tracking-[0.4em] uppercase text-[10px] mb-3 block">
          Cultural Legacy
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 font-bold mb-3 tracking-tight leading-none">
          Our Heritage Gallery
        </h2>
        <p className="text-gray-500 text-sm sm:text-base font-light max-w-2xl mx-auto">
          Witness the timeless beauty and architectural marvels that define the
          soul of Nepal.
        </p>
      </div>

      <div className="flex flex-col gap-4 md:gap-6">
        {/* Row 1: Left to Right */}
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee-right whitespace-nowrap gap-4 md:gap-6">
            {[...row1, ...row1].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="relative shrink-0 w-[240px] md:w-[400px] h-[180px] md:h-[280px] rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 text-white">
                  <p className="text-sm md:text-lg font-bold tracking-tight">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee-left whitespace-nowrap gap-4 md:gap-6">
            {[...row2, ...row2].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="relative shrink-0 w-[200px] md:w-[300px] h-[180px] md:h-[280px] rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 text-white">
                  <p className="text-sm md:text-lg font-bold tracking-tight">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
                @keyframes marquee-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-50% - 12px)); }
                }
                @keyframes marquee-right {
                    0% { transform: translateX(calc(-50% - 12px)); }
                    100% { transform: translateX(0); }
                }
                .animate-marquee-left {
                    animation: marquee-left 40s linear infinite;
                }
                .animate-marquee-right {
                    animation: marquee-right 40s linear infinite;
                }
            `,
        }}
      />
    </section>
  );
};

export default HeritageGallery;
