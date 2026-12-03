export const revalidate = 3600;

import { getProfile } from "@/lib/profile";
import { getPageMetadata } from "@/lib/seo";
import HomeClient from "./_components/HomeClient";

export const metadata = getPageMetadata("home", "/");

export default async function Home() {
  const { motto } = await getProfile();

  return (
    <div className="w-full h-full px-4 py-8 md:p-8 lg:rounded-xl">
      <HomeClient motto={motto} />
    </div>
  );
}
