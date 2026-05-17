import { useState, useEffect } from "react";
import top from "../assets/sample-banner.jpg";
import banner1 from "../assets/casourel1.jpeg";
import banner2 from "../assets/casourel2.jpeg";

function CenterBanner() {
  const images = [
    banner1,
    banner2,
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(slider);
  }, []);

  return (
    <div className="w-full">

      {/* Top single banner */}
      <img
        src={top}
        alt="Top Banner"
        className="w-full  object-contain "
      />

      {/* Carousel banner */}
      <div className="w-full  overflow-hidden">
        <img
          src={images[current]}
          alt="Main Banner"
          className="w-full h-full object-contain transition-all duration-700"
        />
      </div>

    </div>
  );
}

export default CenterBanner;