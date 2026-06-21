// ============================================================
// مصدر واحد لكل ثوابت/فورمات Timeline.
// أي كومبوننت محتاج "All" / "All Players" / فورمات الشهر لازم يستورد
// من هنا — ممنوع تعريفها محليًا جوه أي كومبوننت عشان منوقعش تاني في
// مشكلة اختلاف الفورمات بين الكومبوننتس (زي "short" مقابل "long").
// ============================================================

export const ALL_MONTHS = "All";
export const ALL_PLAYERS = "All Players";

/**
 * بيرجع label الشهر بصيغة "Jan 2025" (short month + year).
 * نفس الفورمات ده هو اللي بيتقارن بيه monthFilter في كل مكان،
 * فأي تغيير هنا لازم يتعمل في الملف ده بس.
 */
export function getMonthLabel(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });
}