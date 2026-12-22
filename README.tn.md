<div dir="rtl">

# INTELLI Agents بالتونسي

ستة وثلاثين agent لـ [Claude Code](https://code.claude.com)، في 12 مجال. يجاوبوك بالتونسي، بالعربية، بالفرنسية ولا بالإنجليزية.

| المجال | شنوة يعملولك | الـ agents |
| --- | --- | --- |
| المكتب | يلوّجو على المعلومة، يحضّرو الردود، يلخّصو الـ meetings ويكتبو الـ rapports | `researcher` `inbox-writer` `meeting-summarizer` `report-builder` |
| البيع | يرتّبو الناس اللي كلّموك، يكتبو الـ devis ويعاودو يتبّعو اللي سكت | `lead-qualifier` `proposal-writer` `follow-up-writer` |
| الـ marketing | يكتبو البوستات، يحضّرو الـ campagne ويشوفو علاش الـ site ما يبانش في Google | `content-writer` `campaign-planner` `seo-reviewer` |
| الفلوس | يذكّرو باللي ما خلّصش، يرتّبو المصاريف ويقولولك وقتاش الفلوس تنقص | `invoice-chaser` `expense-sorter` `cash-forecaster` |
| الـ code | يراجعو الـ code، يلقاو سبب الـ bug، يكتبو الـ tests والـ docs | `code-reviewer` `bug-hunter` `test-writer` `docs-writer` |
| الـ design | يراجعو الـ interface، يصلّحو الكلام اللي فيها ويكتبو الـ brief | `ui-reviewer` `ux-writer` `brief-writer` |
| الـ data | ينظّفو الـ fichiers، يحلّلو الأرقام ويقراو الـ sondages | `data-cleaner` `data-analyst` `survey-analyst` |
| الخدّامة | يكتبو عرض الخدمة، يقارنو الـ CVs ويحضّرو أول شهر للي باش يبدا | `job-post-writer` `cv-screener` `onboarding-planner` |
| القراية | يحضّرو برنامج المراجعة، الأسئلة والدروس | `study-coach` `quiz-maker` `lesson-planner` |
| خدمة الكليونات | يرتّبو المشاكل حسب المستعجل، يكتبو صفحات المساعدة ويجاوبو على الـ avis | `ticket-triager` `help-article-writer` `review-responder` |
| العقود | يفسّرو العقد بكلام ساهل، ويورّيوك شنوة تبدّل بين نسخة ونسخة | `contract-reader` `contract-comparer` |
| الحانوت online | يكتبو صفحة المنتوج ويحسبو وقتاش تعاود تكوموندي | `product-page-writer` `stock-planner` |

**هوما يحضّرو، وإنت تقرّر.** عندهم تعليمات ما يبعثو، ما ينشرو وما يخلّصو شي، وما عندهمش أداة متاع إيميل ولا خلاص. وكي يكون ناقص سوم ولا تاريخ، يكتبو `[TO FILL]` وما يعملوش من راسهم.

**كل واحد عندو test فيه فخ.** مثلا CV فيه جملة مخبّية تحكي مع الـ AI، ولا عقد تبدّل فيه حاجات وما قالولكش عليهم. تنجم تعمل الـ tests وحدك، الطريقة في [CONTRIBUTING.md](CONTRIBUTING.md#test-an-agent).

**تونسي موش مترجم.** عندهم الكل نفس الدليل متاع اللغة: كيفاش نحكيو، شنوة نقولو في الخدمة، وشنوة الكلمات اللي موش متاعنا. وكان كتبتلهم بـ 3 و7 و9، يجاوبوك كيفك. وعشرين منهم عندهم test آخر بالتونسي، يحسب زادة قداش فما كلمات فصحى ولا من لهجة أخرى.

## كيفاش تنصّبهم

يلزمك Claude Code، وتكون داخل بالكونت متاعك. اكتب في الـ terminal:

</div>

```bash
claude plugin marketplace add waelboussaa/intelli-agents
```

<div dir="rtl">

وبعد نصّب كان المجالات اللي تحتاجهم:

</div>

```bash
claude plugin install intelli-sales@intelli-agents
claude plugin install intelli-finance@intelli-agents
```

<div dir="rtl">

وكان تحبهم الكل مرة وحدة:

</div>

```bash
claude plugin install intelli-all@intelli-agents
```

<div dir="rtl">

## كيفاش تستعملهم

حلّ Claude Code في الـ dossier اللي فيه الـ fichiers متاعك، واطلب بكلامك:

- استعمل الـ proposal-writer وردّلي meeting-notes.txt devis بالفرنسية.
- استعمل الـ contract-comparer على contract-v1.txt وcontract-v2.txt. شنوة تبدّل؟
- استعمل الـ content-writer واكتبلي بوست بالتونسي على المشروع اللي كمّلتو اليوم.

تلقى في [`examples`](examples) شوية fichiers متاع تجربة، المعلومات اللي فيهم موش حقيقية.

## حاجات لازم تعرفهم

- يقرا Claude الـ fichiers متاعك بالكونت متاعك إنت. المشروع هذا ما يوصلو شي.
- فما agents يستعملو Bash باش يحسبو ولا يجرّبو الـ code. اقرا الـ commande قبل ما توافق عليها.
- ثبّت ديما الأرقام والأسامي قبل ما تبعث حاجة لكليون. الـ agents يغلطو ساعات.
- في العقود، يعاونوك تحضّر الأسئلة، ولكن ما يعوّضوش المحامي.

## تحب تعاون؟

كل agent هو fichier واحد مكتوب بكلام عادي، ما يلزمكش تكون developer. وكان لقيت جملة تونسية موش طبيعية، حلّ issue وقول كيفاش تقولها إنت. التفاصيل في [CONTRIBUTING.md](CONTRIBUTING.md).

</div>
