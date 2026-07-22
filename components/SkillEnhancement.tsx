"use client";

import React, { useEffect, useState } from "react";

export default function SkillEnhancement() {
  const [processedImage, setProcessedImage] = useState<string>("");

  useEffect(() => {
    const img = new Image();
    img.src = "/who-should-join.png";
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setProcessedImage("/who-should-join.png");
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      const width = canvas.width;
      const height = canvas.height;

      // Flood fill from corners to detect white/light background
      const visited = new Uint8Array(width * height);
      const queue: number[] = [];

      const isWhiteOrLight = (x: number, y: number) => {
        const idx = (y * width + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];

        if (a === 0) return false;
        // Background in our image is very white (average > 245)
        return r > 240 && g > 240 && b > 240;
      };

      const push = (x: number, y: number) => {
        if (x < 0 || x >= width || y < 0 || y >= height) return;
        const pos = y * width + x;
        if (visited[pos] === 0 && isWhiteOrLight(x, y)) {
          visited[pos] = 1;
          queue.push(pos);
        }
      };

      // Push all boundary pixels to start flood fill
      for (let x = 0; x < width; x++) {
        push(x, 0);
        push(x, height - 1);
      }
      for (let y = 0; y < height; y++) {
        push(0, y);
        push(width - 1, y);
      }

      // BFS/Queue-based flood fill
      let head = 0;
      while (head < queue.length) {
        const pos = queue[head++];
        const x = pos % width;
        const y = Math.floor(pos / width);

        // Make background pixel completely transparent
        const idx = pos * 4;
        data[idx + 3] = 0;

        // Add 4-way neighbors
        push(x - 1, y);
        push(x + 1, y);
        push(x, y - 1);
        push(x, y + 1);
      }

      // Smooth edges (feathering mask)
      // Visited boundary check or simple alpha smoothing on remaining pixels close to transparent ones
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const pos = y * width + x;
          const idx = pos * 4;
          if (data[idx + 3] > 0) {
            // Check if any neighbor is transparent
            const n1 = ((y - 1) * width + x) * 4 + 3;
            const n2 = ((y + 1) * width + x) * 4 + 3;
            const n3 = (y * width + (x - 1)) * 4 + 3;
            const n4 = (y * width + (x + 1)) * 4 + 3;

            if (data[n1] === 0 || data[n2] === 0 || data[n3] === 0 || data[n4] === 0) {
              // Blend the edge slightly using the color values or fading out
              const r = data[idx];
              const g = data[idx + 1];
              const b = data[idx + 2];
              if (r > 220 && g > 220 && b > 220) {
                // If it's a light border, fade its alpha
                data[idx + 3] = 40;
              }
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setProcessedImage(canvas.toDataURL("image/png"));
    };

    img.onerror = () => {
      setProcessedImage("/who-should-join.png");
    };
  }, []);

  const cards = [
    {
      title: "Tech Professionals",
      description: "Enhance expertise, embrace tech, drive innovation.",
      icon: (
        <svg className="w-12 h-12 text-white mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          {/* Monitor */}
          <rect x="2" y="3" width="20" height="13" rx="2" />
          <path d="M12 16v4M8 20h8" />
          {/* Checkmark inside */}
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.5l2 2 4-4" strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      title: "Non-Tech Professionals",
      description: "Adapt digitally, collaborate in tech environments.",
      icon: (
        <svg className="w-12 h-12 text-white mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          {/* Monitor */}
          <rect x="2" y="3" width="20" height="13" rx="2" />
          <path d="M12 16v4M8 20h8" />
          {/* Cross inside */}
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 7.5l5 5M14.5 7.5l-5 5" strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      title: "Emerging Professionals",
      description: "Develop powerful skills for rapid career growth.",
      icon: (
        <svg className="w-12 h-12 text-white mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          {/* Mortarboard / Graduation Cap */}
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479L12 21l-6.825-3.943a12.084 12.084 0 01.665-6.479L12 14z" />
        </svg>
      ),
    },
    {
      title: "Senior Professionals",
      description: "Strengthen leadership, enhance strategic decisions.",
      icon: (
        <svg className="w-12 h-12 text-white mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          {/* Briefcase */}
          <rect x="3" y="7" width="18" height="12" rx="2" />
          <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-12 bg-white w-full">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-[#1b73e8] rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[480px]">
            {/* Left side column: header texts and image */}
            <div className="lg:col-span-5 flex flex-col justify-between pt-12 px-8 md:px-12 pb-0 z-10">
              <div>
                <p className="text-blue-100 text-lg md:text-xl font-medium tracking-wide mb-2">
                  Who Should Join?
                </p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  Strategic Skill
                  <br />
                  Enhancement
                </h2>
              </div>

              {/* Cutout Professionals image placing at bottom of card */}
              <div className="mt-8 lg:mt-auto flex justify-center items-end select-none pointer-events-none">
                {processedImage ? (
                  <img
                    src={processedImage}
                    alt="Professionals"
                    className="max-h-[280px] md:max-h-[340px] w-auto object-contain object-bottom align-bottom block transform translate-y-1"
                    draggable="false"
                  />
                ) : (
                  <div className="h-[280px] md:h-[340px] w-full" />
                )}
              </div>
            </div>

            {/* Right side column: 2x2 grid representing the target audiences */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 p-8 md:p-14 my-auto relative z-10">
              {cards.map((card, idx) => (
                <div key={idx} className="flex flex-col items-start text-white">
                  <div className="mb-1">{card.icon}</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 tracking-wide leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm md:text-base text-blue-100/90 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
