export const revalidate = 3600;

import { db } from "@/lib/db";
import { getPageMetadata } from "@/lib/seo";
import HomeClient from "./_components/HomeClient";

export const metadata = getPageMetadata("home", "/");

export default async function Home() {
  const profile = await db.profile.findMany();

  return (
    <div className="w-full h-full px-4 py-8 md:p-8 lg:rounded-xl">
      <HomeClient profile={profile} />
    </div>
  );
}
