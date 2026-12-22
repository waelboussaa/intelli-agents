<div dir="rtl">

# INTELLI Agents بالتونسي

ستة agents لـ [Claude Code](https://code.claude.com)، يعملو خدمة المكتب متاع الـ freelancer ولا المشروع الصغير. يجاوبوك بالتونسي، بالعربية، بالفرنسية ولا بالإنجليزية.

| الـ agent | شنوة يعمل |
| --- | --- |
| `researcher` | يلوّج ويقارن fournisseurs، منافسين ولا أدوات، ومع كل معلومة الليان متاعها |
| `proposal-writer` | يردّ الملاحظات متاع الـ meeting devis واضح، فيه الأسوام وشنوة موش داخل |
| `inbox-writer` | يرتّب الميساجات حسب المستعجل، ويحضّر الردود |
| `content-writer` | يكتب بوستات وcaptions من حاجات صارت بالحق |
| `report-builder` | يردّ الملاحظات والـ CSV rapport في صفحة وحدة، والحسابات مثبّتة |
| `invoice-chaser` | يلقى الـ factures المتأخرة، ويحضّر تذكير مؤدّب لكل كليون |

**هوما يحضّرو، وإنت تقرّر.** الـ agents عندهم تعليمات ما يبعثو، ما ينشرو وما يخلّصو شي، وما عندهمش أداة متاع إيميل ولا خلاص. الـ `report-builder` والـ `invoice-chaser` يستعملو Bash باش يحسبو، اقرا الـ commande قبل ما توافق عليها. وكي يكون ناقص سوم ولا تاريخ، يكتب `[TO FILL]` وما يعملش من راسو.

## كيفاش تنصّبو

يلزمك Claude Code، وتكون داخل بالكونت متاعك. اكتب في الـ terminal:

</div>

```bash
claude plugin marketplace add waelboussaa/intelli-agents
claude plugin install intelli-agents@intelli-agents
```

<div dir="rtl">

## كيفاش تستعملو

حلّ Claude Code في الـ dossier اللي فيه الـ fichiers متاعك، واطلب بكلامك:

- استعمل الـ proposal-writer وردّلي meeting-notes.txt devis بالفرنسية.
- استعمل الـ invoice-chaser على invoices.csv. بشكون نبدا؟
- استعمل الـ content-writer واكتبلي بوست بالتونسي على المشروع اللي كمّلتو اليوم.

تلقى في [`examples`](examples) شوية fichiers متاع تجربة، المعلومات اللي فيهم موش حقيقية.

ثبّت ديما الأرقام والأسامي قبل ما تبعث حاجة لكليون. الـ agents يغلطو ساعات.

## تحب تعاون؟

كل agent هو fichier واحد مكتوب بكلام عادي، ما يلزمكش تكون developer. وإذا لقيت جملة تونسية موش طبيعية، حلّ issue وقول كيفاش تقولها إنت. التفاصيل في [CONTRIBUTING.md](CONTRIBUTING.md).

</div>
