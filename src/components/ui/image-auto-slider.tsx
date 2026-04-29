import React from 'react';

interface ImageAutoSliderProps {
  images?: string[];
  speed?: number;
  className?: string;
}

const defaultImages = [
  "/assets/1修斑马线_.jpg",
  "/assets/3修风光.jpg",
  "/assets/5修.jpg",
  "/assets/6修梦幻日系.jpg",
  "/assets/7修日系胶片.jpg",
  "/assets/10修欧街拍冷暖.jpg",
  "/assets/11修大气.jpg",
  "/assets/11修大气透视2.jpg"
];

export const ImageAutoSlider: React.FC<ImageAutoSliderProps> = ({
  images = defaultImages,
  speed = 40,
  className = ""
}) => {
  const duplicatedImages = [...images, ...images];

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div 
        className="relative w-full"
        style={{
          maskImage: 'linear-gradient(90deg, transparent 0%, black 5%, black 95%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 5%, black 95%, transparent 100%)'
        }}
      >
        <div
          className="flex gap-3 animate-scroll"
          style={{ 
            width: 'fit-content',
            animation: `scroll ${speed}s linear infinite`
          }}
        >
          <style>{`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll:hover {
              animation-play-state: paused;
            }
          `}</style>
          {duplicatedImages.map((image, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-xl overflow-hidden shadow-lg bg-zinc-800 transition-transform duration-300 hover:scale-105"
            >
              <img
                src={image}
                alt={`作品 ${(index % images.length) + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageAutoSlider;
