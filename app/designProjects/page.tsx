export const revalidate = 3600;

import { db } from "@/lib/db";
import { getPageMetadata } from "@/lib/seo";
import DesignProjectClient from "./_components/DesignProjectClient";

import Image from "next/image"

import FadeIn from "@/components/fadeIn";

export const metadata = getPageMetadata("designProjects", "/designProjects");

export default async function DesignProject() {
  const designProject = await db.designProjects.findMany();
  return (
    <div className="custom-scrollbar w-full h-full p-4 md:p-8 lg:rounded-xl bg-surface-panel overflow-y-auto overflow-x-hidden flex flex-col gap-10">

      <div className="flex flex-col gap-3 lg:gap-6 text-secondary w-full">
        {/* DesignProject */}
        <FadeIn>
          <div className="flex justify-between">
            <h1 className="title">Design Projects</h1>
          </div>
        </FadeIn>
        <hr className="border-primary/20" />

        {/* all card */}
        <FadeIn>
          <DesignProjectClient designProject={designProject} />
        </FadeIn>


        {/* 角色 */}
        <div className="w-full h-full">
          <FadeIn>
            <h2 className="text-secondary text-lg font-bold mb-3">角色</h2>
          </FadeIn>

          <FadeIn>
            <div className="flex gap-4 md:gap-6">
              <div className="bg-white w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-x-red-200 border-y-red-100 shadow-md shadow-red-200 overflow-hidden flex justify-center items-center hover:rotate-360 transition-all duration-800 shrink-0">
                <Image src="/avatar.webp" alt="角色插圖 1" loading="lazy" width={80} height={80} className="w-full h-full object-cover" />
              </div>    

              <div className="bg-white w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-x-gray-400 border-y-gray-100 shadow-md shadow-red-200 overflow-hidden flex justify-center items-center hover:rotate-360 transition-all duration-800 shrink-0">
                <Image src="/avatar2.webp" alt="角色插圖 1" loading="lazy" width={80} height={80} className="w-full h-full object-cover" />
              </div>

              <div className="bg-white w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-x-purple-300 border-y-purple-100 shadow-md shadow-red-200 overflow-hidden flex justify-center items-center hover:rotate-360 transition-all duration-800 shrink-0">
                <Image src="/avatar3.webp" alt="角色插圖 1" loading="lazy" width={80} height={80} className="w-full h-full object-cover" />
              </div>
            </div>
          </FadeIn>

        </div>

        {/* 插圖 */}
        <div className="w-full h-full mb-4">
          <FadeIn>
            <h2 className="text-secondary text-lg font-bold mb-3">插圖</h2>
          </FadeIn>
          <FadeIn>
            <div className="relative aspect-2/1 w-full overflow-hidden rounded-inner shadow-md shadow-red-200/50">
              <Image
                src="/design/banner.webp"
                alt="插圖作品橫幅"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="lazy"
                className="object-cover hover:scale-105 transition-all duration-600"
              />
            </div>
          </FadeIn>
        </div>

      </div>
    </div>
  );
}
