"use client";

import Image from "next/image"
import { useState } from "react";
import ScrollVelocity from '@/app/exhibitionWorks/_components/ScrollVelocity';
import FadeIn from "@/components/fadeIn";
import { THREE_COLUMN_MOBILE_IMAGE_SIZES } from "@/lib/image-sizes";
import ExhibitionVideo from "./_components/ExhibitionVideo";

// 1. 定義單個作品項目的型別架構
type WorkItem = {
  src: string;
  alt: string;
  aspect: string;
} & (
  | { type: 'image'; scale?: string }
  | { type: 'video'; poster: string }
);

// 2. 定義大區塊的型別架構
interface SectionData {
  title: string;
  subtitle: string;
  gridClass: string | null;
  items: WorkItem[];
}

// 3. 統一管理所有作品資料與文字描述
const EXHIBITION_SECTIONS: SectionData[] = [
  {
    title: "NCCU──Undefined一切尚在編譯中",
    subtitle: "展覽主視覺",
    gridClass: null,
    items: [
      { type: 'video', src: '/exhibition/nccu.mp4', alt: '區塊鏈應用 展覽主視覺', aspect: 'aspect-video md:aspect-3/1', poster: '/exhibition/posters/nccu.webp' }
    ]
  },
  {
    title: "Through the Window",
    subtitle: "Through this window, I can see...",
    gridClass: "grid grid-cols-3 md:grid-cols-5 gap-3",
    items: [
      { type: 'video', src: '/exhibition/1.mp4', alt: 'Through the Window', aspect: 'aspect-3/4', poster: '/exhibition/posters/1.webp' },
      { type: 'video', src: '/exhibition/2.mp4', alt: 'Through the Window', aspect: 'aspect-3/4', poster: '/exhibition/posters/2.webp' },
      { type: 'video', src: '/exhibition/3.mp4', alt: 'Through the Window', aspect: 'aspect-3/4', poster: '/exhibition/posters/3.webp' },
      { type: 'video', src: '/exhibition/4.mp4', alt: 'Through the Window', aspect: 'aspect-3/4', poster: '/exhibition/posters/4.webp' },
      { type: 'video', src: '/exhibition/5.mp4', alt: 'Through the Window', aspect: 'aspect-3/4', poster: '/exhibition/posters/5.webp' },
    ]
  },
  {
    title: "Endless",
    subtitle: "幾何邊界被層層切分，無盡的空間隨之顯現",
    gridClass: "flex gap-3",
    items: [
      { type: 'image', src: '/exhibition/endless (1).webp', alt: 'Endless', aspect: 'aspect-5/4' },
      { type: 'image', src: '/exhibition/endless (2).webp', alt: 'Endless', aspect: 'aspect-5/4' },
      { type: 'image', src: '/exhibition/endless (3).webp', alt: 'Endless', aspect: 'aspect-4/5' },
    ]
  },
  {
    title: "Flowing",
    subtitle: "This is a painting that resembles an oil painting",
    gridClass: "flex gap-3",
    items: [
      { type: 'image', src: '/exhibition/flowing (1).webp', alt: 'Flowing', aspect: 'aspect-5/3', scale: 'scale-115' },
      { type: 'image', src: '/exhibition/flowing (3).webp', alt: 'Flowing', aspect: 'aspect-5/3', scale: 'scale-120' },
      { type: 'image', src: '/exhibition/flowing (2).webp', alt: 'Flowing', aspect: 'aspect-5/3', scale: 'scale-110' },
    ]
  }
];

export default function Exibition_Works() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="custom-scrollbar w-full h-full p-4 md:p-8 lg:rounded-xl bg-surface-panel overflow-y-auto overflow-x-hidden flex flex-col gap-10">
      
      <div className="flex flex-col gap-3 lg:gap-6 text-secondary w-full">
        <FadeIn>
          <div className="flex justify-between items-center">
            <h1 className="title exhibition-title">Exhibition Works</h1>
          </div>
        </FadeIn>
        <hr className="border-primary/20" />

        {/* 內容主網格迭代 */}
        <div className="grid grid-cols-1 gap-8 w-full">
          {EXHIBITION_SECTIONS.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-4 w-full">
              
              {/* 說明文字 */}
              <FadeIn>
                <div className="flex flex-col lg:flex-row lg:justify-start lg:items-center lg:gap-4 text-primary pb-1">
                  <h2 className="exhibition-heading lg:border-r border-primary/80 pr-4">{section.title}</h2>
                  <p className="exhibition-summary">{section.subtitle}</p>
                </div>
              </FadeIn>

              {/* video, image */}
              <FadeIn>
                <div className={`${section.gridClass || 'grid grid-cols-1'} w-full`}>
                  {section.items.map((item, itemIdx) => (
                    <div 
                      key={itemIdx} 
                      className={`group relative ${item.aspect} w-full overflow-hidden rounded-inner`}
                    >
                      {item.type === 'video' ? (
                        <ExhibitionVideo
                          src={item.src}
                          poster={item.poster}
                          title={item.alt}
                          label={section.items.length > 1 ? `${item.alt} ${itemIdx + 1}` : item.alt}
                          isActive={activeVideo === item.src}
                          onActivate={() => setActiveVideo(item.src)}
                        />
                      ) : (
                        <Image 
                          src={item.src} 
                          sizes={`(min-width: 64rem) and (max-width: 1200px) calc(50vw), (min-width: 64rem) calc(33vw), ${THREE_COLUMN_MOBILE_IMAGE_SIZES}`}
                          alt={item.alt} 
                          fill 
                          loading="lazy" 
                          className={`object-cover ${item.scale || ''}`} 
                        />
                      )}
                      
                      {/* Hover 遮罩 */}
                      {item.type === 'image' && (
                        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-gray-900 opacity-0 group-hover:opacity-80 transition-all duration-500 pointer-events-none">
                          <p className="media-caption absolute inset-0 z-1 flex items-end justify-center pb-3 text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                            {item.alt}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </FadeIn>

            </div>
          ))}
          
          {/* Scroll Text */}
          <div className="overflow-hidden pt-4">
            <ScrollVelocity
              texts={['Built with', 'p5.js']}
              velocity={50}
              numCopies={50}
              className="exhibition-marquee text-white/40"
            />
          </div>

        </div>
      </div>
    </div>
  );
}
