import { useState, useEffect } from "react";

export default function InfiniteProjectCarousel() {
  const projects = [
    {
      title: "DAA Home Drive",
      location: "Bahadurgarh",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Royal City",
      location: "Rohtak",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Orange Prime City",
      location: "Jhajjar",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Majestic Greens",
      location: "Palwal",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const totalProjects = [...projects, ...projects, ...projects];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size for dynamic translation math
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (prevIndex >= projects.length) {
          return 1; 
        }
        return prevIndex + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused, projects.length]);

  const isTransitioning = currentIndex !== 0;

  // Translation calculation logic
  // Mobile pe 100% slide hoga, Desktop pe 33.333% slide hoga
  const translateValue = isMobile 
    ? `calc(-${currentIndex * 100}% - ${currentIndex * 24}px)` 
    : `calc(-${currentIndex * (100 / 3)}% - ${currentIndex * 16}px + 14px)`;

  return (
    <div className="w-full overflow-hidden relative py-12 bg-white select-none">
      {/* Heading */}
      <h1 className="text-center text-[#06a957] text-[28px] md:text-[36px] font-bold mb-10">
        Closed Projects
      </h1>

      {/* Main Centered Container */}
      {/* max-w-[1128px] keeps exactly 3 items of 360px width + gaps perfectly inside desktop */}
      <div 
        className="max-w-[1128px] mx-auto overflow-hidden px-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slider Track */}
        <div
          className="flex gap-6"
          style={{
            transform: `translateX(${translateValue})`,
            transition: isTransitioning ? "transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)" : "none",
          }}
          onTransitionEnd={() => {
            if (currentIndex >= projects.length) {
              setCurrentIndex(0);
            }
          }}
        >
          {totalProjects.map((project, index) => (
            <div
              key={index}
              // Mobile: basis-full (100%), Desktop: basis-[calc(33.333%-16px)]
              className="group relative h-[260px] sm:h-[300px] shadow-lg rounded-[20px] overflow-hidden shrink-0 cursor-pointer w-full basis-full md:basis-[calc(33.333%-16px)] max-w-full md:max-w-[360px]"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/60 transition-all duration-500" />

              {/* Static Bottom Title Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[60px] bg-black/50 flex items-center justify-center group-hover:opacity-0 group-hover:translate-y-4 transition-all duration-300">
                <h2 className="text-white text-[18px] sm:text-[21px] font-bold text-center px-4 truncate">
                  {project.title}
                </h2>
              </div>

              {/* Interactive Hover Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 text-white p-4">
                <h2 className="text-[20px] sm:text-[24px] font-bold text-center leading-tight">
                  {project.title}
                </h2>

                <p className="text-[14px] sm:text-[16px] mt-2 text-gray-200">
                  {project.location}
                </p>

                <button className="mt-4 border border-white px-5 py-2 text-[14px] sm:text-[16px] rounded font-medium hover:bg-white hover:text-black transition-all duration-300 transform active:scale-95">
                  View More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
