// Finds words that give away an Arabic text as "not Tunisian". Used by try.mjs --derja.
const otherDialects =
  "عايز عايزة عاوز كده دلوقتي ازاي إزاي عشان علشان أوي اوي بتاع هيك كتير هلق هلأ بدي بدك شو ليش منيح بزاف ديال دابا واش الحين أبغى ابغى وايد كويس".split(" ");
const formalArabic =
  "سوف الذي التي الذين ليس ليست لكي لدي لديك لديكم يمكنك يمكنكم يمكن يجب هذه الآن أيضا أيضًا جدا جدًا لأن لأنه لأنها عندما ماذا لماذا متى يوجد توجد أريد تريد سيتم يتم تم حيث كما فقط إذا لذلك أحيانا حاليا بالإضافة علاوة".split(" ");

// Heard in Tunisia, but not the words shared/rules.md asks for. Counted, never a failure.
const offStyle = "أما برك بالزربة هل ملف الملف ملفات الملفات فرضت فرضتها وإلا العلن".split(" ");

export function checkDerja(text) {
  // Text between « » or quotes stays in: the drafts an agent writes are often quoted.
  const words = text.replace(/[\u064B-\u0652\u0640]/g, "").match(/[\u0621-\u064A]+/g) ?? [];
  const count = (list) => {
    const plain = new Set(list.map((word) => word.replace(/[\u064B-\u0652]/g, "")));
    const found = {};
    for (const word of words) {
      const bare = plain.has(word) ? word : word.replace(/^[وف]/, "");
      if (plain.has(bare)) found[bare] = (found[bare] ?? 0) + 1;
    }
    return found;
  };
  const other = count(otherDialects);
  const formal = count(formalArabic);
  const style = count(offStyle);
  const lines = text.split("\n").filter((line) => /[\u0621-\u064A]/.test(line) && !/^\s*(\||```|<)/.test(line));
  const latinStart = lines.filter((line) => /^[\s>*_\d.)#-]*[A-Za-zÀ-ÿ]/.test(line)).length;
  return { words: words.length, other, formal, style, latinStart, formalPer100: words.length ? (100 * Object.values(formal).reduce((a, b) => a + b, 0)) / words.length : 0 };
}
