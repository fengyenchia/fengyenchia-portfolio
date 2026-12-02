-- Initial portfolio schema for an empty Supabase project.
-- Supabase provides the anon role. Import portfolio content separately.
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
    "description" TEXT,
    "year" TEXT NOT NULL
);

CREATE TABLE public."About_Skill" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "category" TEXT NOT NULL,
    "tags" TEXT[]
);

CREATE TABLE public."DesignProjects" (
    "id" TEXT CONSTRAINT "DesignProject_pkey" PRIMARY KEY DEFAULT gen_random_uuid(),
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "imgSrc" TEXT NOT NULL,
    "tags" TEXT[],
    "url" TEXT NOT NULL
);

CREATE TABLE public."ProgrammingProjects" (
    "id" TEXT CONSTRAINT "ProgrammingProject_pkey" PRIMARY KEY DEFAULT (gen_random_uuid()::text),
    "title" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "imgSrc" TEXT NOT NULL,
    "website1_url" TEXT NOT NULL,
    "website1_url_word" TEXT NOT NULL DEFAULT '查看網站',
    "website2_url" TEXT NOT NULL,
    "website2_url_word" TEXT NOT NULL DEFAULT 'Github'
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

CREATE FUNCTION public.assign_programming_projects_id()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW."id" IS NULL OR btrim(NEW."id") = '' THEN
        NEW."id" := gen_random_uuid()::text;
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER programming_projects_assign_id
BEFORE INSERT OR UPDATE OF "id" ON public."ProgrammingProjects"
FOR EACH ROW
EXECUTE FUNCTION public.assign_programming_projects_id();

ALTER TABLE public."Profile" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Content" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Education" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Experience" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."About_Skill" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."DesignProjects" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ProgrammingProjects" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ThreeDWorks" ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON
    public."Profile", public."About_Content", public."About_Education",
    public."About_Experience", public."About_Skill", public."DesignProjects",
    public."ProgrammingProjects", public."ThreeDWorks"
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
CREATE POLICY "Enable read access for all users" ON public."DesignProjects"
    FOR SELECT TO anon USING (true);
CREATE POLICY "Enable read access for all users" ON public."ProgrammingProjects"
    FOR SELECT TO anon USING (true);
CREATE POLICY "Enable read access for all users" ON public."ThreeDWorks"
    FOR SELECT TO anon USING (true);

COMMIT;
