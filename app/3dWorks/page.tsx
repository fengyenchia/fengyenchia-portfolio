export const revalidate = 3600;

import { db } from "@/lib/db";
import { THREE_COLUMN_MOBILE_IMAGE_SIZES } from "@/lib/image-sizes";
import { getPageMetadata } from "@/lib/seo";
import ThreeDWorksList from "./_components/ThreeDWorksList";

import Image from "next/image"

import FadeIn from "@/components/fadeIn";

export const metadata = getPageMetadata("threeDWorks", "/3dWorks");


const printingImages = ["/3d/2.webp", "/3d/3.webp", "/3d/1.webp"];

export default async function Three_D_Works() {
  const videoWorks = await db.threeDWorks.findMany({
    select: {
      id: true,
      title: true,
      year: true,
      videoUrl: true,
      aspect: true,
      scaleClass: true,
    },
    orderBy: {
      year: "desc",
    },
  });
  return (
    <div className="custom-scrollbar w-full h-full p-4 md:p-8 lg:rounded-xl bg-surface-panel overflow-y-auto overflow-x-hidden flex flex-col gap-10">
      
      {/* 標題 */}
      <div className="flex flex-col gap-3 lg:gap-6 text-secondary w-full">
        <FadeIn>
          <div className="flex justify-between">
            <h1 className="title">3D Works</h1>
          </div>
        </FadeIn>
        <hr className="border-primary/20" />

        {/* 1. 3D 影片作品列表 */}
        <ThreeDWorksList threeDWorks={videoWorks}/>

        {/* 2. 3D 列印模型區 */}
        <hr className="border-primary/20" />
        <FadeIn>
          <div className="flex justify-between">
            <h2 className="subtitle font-serif">3D Printing Models</h2>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex flex-row gap-3 w-full">
            {printingImages.map((imgSrc, idx) => (
              <div key={idx} className="relative aspect-3/4 w-1/3 overflow-hidden rounded-inner shadow-md shadow-blush-shadow/50">
                <Image 
                  src={imgSrc} 
                  alt={`3D 列印模型 ${idx + 1}`} 
                  fill 
                  sizes={`(min-width: 64rem) calc(33vw), ${THREE_COLUMN_MOBILE_IMAGE_SIZES}`}
                  loading="lazy" 
                  className="object-cover hover:scale-105 transition-all duration-600" 
                />
              </div>
            ))}
          </div>
        </FadeIn>

      </div>
    </div>
  );
}
