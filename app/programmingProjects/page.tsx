export const revalidate = 3600;

import { db } from "@/lib/db";
import { getPageMetadata } from "@/lib/seo";
import ProgrammingProjectClient from "./_components/ProgrammingProjectClient";

import FadeIn from "@/components/fadeIn";

export const metadata = getPageMetadata("programmingProjects", "/programmingProjects");

export default async function Programming_Project() {
  let programmingProject;

  try {
    programmingProject = await db.programmingProjects.findMany({
      orderBy: { year: "desc" },
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2022") {
      programmingProject = await db.programmingProjects.findMany({
        select: {
          id: true,
          title: true,
          year: true,
          description: true,
          imgSrc: true,
          website1_url: true,
          website2_url: true,
          website2_url_word: true,
        },
        orderBy: { year: "desc" },
      });
    } else {
      throw error;
    }
  }

  return (
    <div className="custom-scrollbar w-full h-full p-4 md:p-8 lg:rounded-xl bg-surface-panel overflow-y-auto overflow-x-hidden flex flex-col gap-10">

      <div className="flex flex-col gap-3 lg:gap-6 text-secondary w-full">
        {/* Programming Projects */}
        <FadeIn>
          <div className="flex justify-between">
            <h1 className="title">Programming Projects</h1>
          </div>
        </FadeIn>
        <hr className="border-primary/20" />

        {/* all cards */}
        <FadeIn>
          <ProgrammingProjectClient programmingProject={programmingProject} />
        </FadeIn>
      </div>

    </div>
  );
}
