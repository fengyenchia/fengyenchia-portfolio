// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.profile.deleteMany(); // 清除舊資料，確保種子資料乾淨
  await prisma.about_Content.deleteMany(); // 清除舊資料，確保種子資料乾淨
  await prisma.about_Education.deleteMany(); // 清除舊資料，確保種子資料乾淨
  await prisma.about_Experience.deleteMany(); // 清除舊資料，確保種子資料乾淨
  await prisma.about_Skill.deleteMany(); // 清除舊資料，確保種子資料乾淨
  await prisma.threeDWorks.deleteMany(); // 清除舊資料，確保種子資料乾淨

  await prisma.profile.createMany({
    data: [
      {
        name: "馮 妍 嘉",
        description: "NCCU AD x DCT",
        imgSrc: "/avatar.webp",
        motto: "對我來說,將設計與程式結合，做出有趣的互動作品,是一件很好玩的事"
      },
    ],
  });
  
  await prisma.about_Content.createMany({
    data: [
      {
        description: "我是個熱衷於嘗試新事物且喜歡挑戰的人，對我來說，設計的靈感來自生活，我時常將設計與科技結合，透過程式、互動技術或是其他數位工具，讓創意與美的展現有更多可能。我也擅長以簡潔的線條、擬人的物件，搭配可愛的色彩來呈現作品，藉此傳達出活潑卻也讓人眼前一亮的感覺。",
      },
    ],
  });
  
  await prisma.about_Education.createMany({
    data: [
      {
        school: "國立政治大學",
        department: "廣告學系",
        year: "2023 - Now",
      },
      {
        school: "國立政治大學",
        department: "數位內容與科技學士學位學程",
        year: "2024 - Now",
      },
    ],
  });
  
  await prisma.about_Experience.createMany({
    data: [
      {
        id: "d68f66af-0cdf-4e1f-a75f-798b06e3c2fc",
        role: "暑期前端開發實習",
        year: "2026",
        category: "work",
      },
      {
        id: "ae8b4e41-67ee-49a4-9bb3-29c49e91230d",
        role: "openHCI Best Demo Award",
        year: "2026/07",
        category: "awards",
      },
      {
        id: "1987c7a0-2d47-4023-88d8-d3b570fb8670",
        role: "創意與設計小組專題金獎",
        year: "2025",
        category: "awards",
      },
      {
        role: "抓馬戲劇社 美宣",
        description: "",
        year: "2025/02 - Now",
      },
      {
        role: "區塊鏈應用課程 展覽主視覺",
        description: "",
        year: "2025/09 - 2025/12",
      },
      {
        role: "傳播學院數位平台年度大展 展覽組長",
        description: "",
        year: "2025/09 - 2025/12",
      },
      {
        role: "傳播學院數位平台 教學組長",
        description: "",
        year: "2025/02 - 2025/12",
      },
      {
        role: "包種茶節 視覺設計組",
        description: "",
        year: "2023/09 - 2023/12",
      },
    ],
  });

  await prisma.about_Skill.createMany({
    data: [
      {
        category: "Design & Creative",
        tags: ["Illustrator", "Photoshop", "Lightroom", "Figma", "Blender"],
      },
      {
        category: "Coding & Interaction",
        tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React.js", "Next.js", "p5.js", "Python", "C++", "C#"],
      },
    ],
  });

  await prisma.threeDWorks.createMany({
    data: [
        { 
            videoUrl: "/video/1.mp4", 
            year: "2026", 
            title: "Procedural LOGO Sequence Animation"
        },
        { 
            videoUrl: "/video/2.mp4", 
            year: "2026", 
            title: "NCCU LOGO Animation"
        },
        { 
            videoUrl: "/video/4.mp4", 
            year: "2026", 
            title: "Procedural LOGO Sequence Animation"
        },
        { 
            videoUrl: "/video/5.mp4", 
            year: "2026", 
            title: "Procedural Countdown Clock Animation"
        },
        { 
            videoUrl: "/video/3.mp4", 
            year: "2025", 
            title: "Alarm Clock Animation", 
            aspect: "aspect-square", 
            scaleClass: "scale-90 lg:scale-60", 
            enlargeScale: "scale-6" 
        }
    ],
  });

  console.log("🌱 資料庫測試種子資料植入成功！");
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
