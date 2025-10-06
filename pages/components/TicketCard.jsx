import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { useState } from "react";

export default function TicketCard() {
  const [lightboxImg, setLightboxImg] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = ["/img1.png", "/img2.png", "/img3.png"];

  const openLightbox = (src) => setLightboxImg(src);
  const closeLightbox = () => setLightboxImg(null);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div
      className="min-w-[90vw] max-w-full w-full md:w-max h-auto rounded-[40px] px-4 sm:px-6 py-8 md:py-10 flex flex-col md:flex-row gap-6 md:gap-[10px] bg-cover bg-no-repeat bg-center relative overflow-visible"
      style={{
        backgroundImage: "url('/bg-image.jpg')",
        boxShadow: "inset 0 0 150px 100px rgba(80, 90, 210, 0.7)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Main content inside card */}
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 w-full">
        {/* First column */}
        <div className="text-white w-full md:w-1/2 p-2">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extralight">
            Arsenal Tickets
          </h1>
          <p className="pt-3 sm:pt-4 tracking-wide leading-relaxed text-xs sm:text-sm md:text-base">
            Buy Arsenal tickets for Premier League, Champions League, and Cup
            matches at Emirates Stadium. Secure your seats to watch the Gunners
            live in action.
          </p>

          <div className="flex items-center gap-3 mt-6 ml-1 sm:ml-2">
            <div
              className="relative w-[50px] h-[50px] sm:w-[70px] sm:h-[70px] rounded-full p-[3px] flex-shrink-0"
              style={{
                background:
                  "conic-gradient(from 140deg at 40% 40%, blue 0deg 100deg, yellow 380deg 360deg)",
              }}
            >
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image src="/img1.png" alt="Dad-Son" fill className="object-cover" />
              </div>
            </div>
            <p className="text-white font-light text-xs sm:text-sm">
              Watch some highlights from our customer
            </p>
          </div>

          <div className="flex flex-wrap items-center text-white font-sans text-xs sm:text-sm md:text-lg gap-2 mt-4 sm:mt-6">
            <span>Excellent</span>

            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="bg-green-600 rounded-sm p-[2px] flex items-center justify-center"
                  style={{ width: "16px", height: "16px" }}
                >
                  <FaStar className="text-white w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              ))}
            </div>

            <span>436</span>
            <span>reviews on</span>

            <div className="flex items-center gap-1">
              <FaStar className="text-green-600 w-4 h-4" />
              <span className="font-bold">Trustpilot</span>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-2 sm:gap-3 justify-center items-end">
          <p className="text-center px-4 sm:px-6 py-1 sm:py-2 border-white text-white w-fit text-xs sm:text-sm border-0 rounded-3xl backdrop-blur bg-white/20 whitespace-nowrap max-w-full">
            ✅ 24/7 Travel butler
          </p>
          <p className="text-center px-4 sm:px-6 py-1 sm:py-2 w-fit border-white text-white border-0 rounded-3xl backdrop-blur bg-white/20 whitespace-nowrap max-w-full">
            ✅ Best price are guaranteed
          </p>
          <p className="text-center px-4 sm:px-6 py-1 sm:py-2 w-fit border-white text-white border-0 rounded-3xl backdrop-blur bg-white/20 whitespace-nowrap max-w-full">
            ✅ we guarantee seats together
          </p>
          {/* carousel column */}
          <div className="w-full max-w-full mt-4 md:mt-0">
            <div
              className="relative w-full max-w-[460px] bg-blue-500/20 backdrop-blur-md rounded-2xl p-3 flex
             flex-col items-end overflow-hidden"
            >
              {/* Carousel Image */}
              <div className="relative w-full h-[120px] sm:h-[150px] rounded-xl overflow-hidden cursor-pointer">
                <Image
                  src={images[currentIndex]}
                  alt={`Customer ${currentIndex + 1}`}
                  fill
                  className="object-cover rounded-xl"
                  onClick={() => openLightbox(images[currentIndex])}
                  priority
                />
              </div>

              {/* Navigation Buttons below images */}
              <div className="flex gap-2 mt-3">
                <button
                  aria-label="Previous Slide"
                  className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center text-white text-lg hover:bg-white/50 transition"
                  onClick={prevSlide}
                >
                  ‹
                </button>
                <button
                  aria-label="Next Slide"
                  className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center text-white text-lg hover:bg-white/50 transition"
                  onClick={nextSlide}
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          {/* Lightbox (Full Screen Image) */}
          {lightboxImg && (
            <div
              className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
              onClick={closeLightbox}
            >
              <div className="relative w-full max-w-3xl h-[80vh]">
                <Image
                  src={lightboxImg}
                  alt="Preview"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
