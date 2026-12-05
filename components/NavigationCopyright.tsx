export default function NavigationCopyright() {
  const currentYear = new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Taipei" }).format(new Date());

  return (
    <small className="block text-center font-serif text-xs leading-relaxed lg:text-white">
      © {currentYear} Yen-Chia, Feng. All rights reserved.
    </small>
  );
}
