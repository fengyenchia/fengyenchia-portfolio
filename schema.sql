-- Yen-Chia Portfolio：只在全新的 Supabase 資料庫執行。
-- 只建立資料表與權限；不匯入資料、不建立 Storage bucket，也不建立 Prisma 遷移紀錄。
BEGIN;

CREATE TABLE public."Profile" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "imgSrc" TEXT NOT NULL,
    "motto" TEXT NOT NULL
);

CREATE TABLE public."About_Content" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "description" TEXT NOT NULL
);

CREATE TABLE public."About_Education" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "school" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "year" TEXT NOT NULL
);

CREATE TABLE public."About_Experience" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "role" TEXT NOT NULL,
    "organization" TEXT,
    "description" TEXT,
    "year" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'leadership'
        CONSTRAINT about_experience_category_check CHECK ("category" IN ('work', 'leadership', 'awards'))
);

CREATE TABLE public."About_Skill" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "category" TEXT NOT NULL,
    "tags" TEXT[]
);

CREATE TABLE public."ThreeDWorks" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "title" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "videoUrl" TEXT NOT NULL,
    "aspect" TEXT,
    "scaleClass" TEXT,
    "enlargeScale" TEXT
);

ALTER TABLE public."Profile" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Content" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Education" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Experience" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Skill" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ThreeDWorks" ENABLE ROW LEVEL SECURITY;

-- 清掉這六張新表可能繼承的公開寫入權限，只保留匿名讀取。
REVOKE ALL PRIVILEGES ON TABLE
    public."Profile", public."About_Content", public."About_Education",
    public."About_Experience", public."About_Skill", public."ThreeDWorks"
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE
    public."Profile", public."About_Content", public."About_Education",
    public."About_Experience", public."About_Skill", public."ThreeDWorks"
TO anon;

CREATE POLICY "Enable read access for all users" ON public."Profile"
    FOR SELECT TO anon USING (true);
CREATE POLICY "Enable read access for all users" ON public."About_Content"
    FOR SELECT TO anon USING (true);
CREATE POLICY "Enable read access for all users" ON public."About_Education"
    FOR SELECT TO anon USING (true);
CREATE POLICY "Enable read access for all users" ON public."About_Experience"
    FOR SELECT TO anon USING (true);
CREATE POLICY "Enable read access for all users" ON public."About_Skill"
    FOR SELECT TO anon USING (true);
CREATE POLICY "Enable read access for all users" ON public."ThreeDWorks"
    FOR SELECT TO anon USING (true);

COMMIT;
