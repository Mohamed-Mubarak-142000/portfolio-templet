import type { Article } from "@/types/article";

const article: Article = {
  slug: "css",
  title: "CSS from Scratch",
  arabicTitle: "شرح CSS بالتفصيل",
  description:
    "من 'ما هي CSS؟' إلى مشروع تطبيقي كامل وأسئلة مراجعة — دليل شامل لتعلّم CSS من الصفر مع أمثلة عملية بعد كل فكرة.",
  emoji: "🎨",
  accent: "blue",
  blocks: [
    { type: "heading", level: 2, html: "الفصل الأول: ما هي CSS ولماذا نحتاجها" },
    {
      type: "p",
      html: "تخيل أنك بنيت منزلاً باستخدام HTML. الجدران موجودة، الغرف موجودة، الأبواب والنوافذ في أماكنها. لكن المنزل لا يزال إسمنتًا عاريًا: لا ألوان، لا أثاث منظم، لا شكل جذاب.",
    },
    {
      type: "p",
      html: "<b>CSS (Cascading Style Sheets)</b> هي مرحلة الديكور لهذا المنزل. هي اللغة التي تحدد ألوان العناصر، الخطوط، المسافات، ترتيب العناصر على الصفحة، والحركات والتأثيرات.",
    },
    {
      type: "p",
      html: "بدون CSS هذا الكود يظهر كنص عادي جدًا. لكن بإضافة قليل من CSS تتحول الصفحة فورًا لشكل منظم بألوان واضحة — بدّل لتبويب Output لترى الفرق فعليًا:",
    },
    {
      type: "codegroup",
      files: [
        { lang: "html", code: `<h1>مرحبا بك</h1>\n<p>هذه صفحتي الأولى</p>` },
        {
          lang: "css",
          code: `h1 {
  color: blue;
  text-align: center;
}

p {
  color: gray;
  font-size: 18px;
}`,
        },
      ],
    },
    {
      type: "note",
      title: "القاعدة الذهبية",
      html: "HTML يبني الهيكل (ماذا يوجد في الصفحة)، وCSS يحدد المظهر (كيف يبدو هذا الشيء).",
    },

    { type: "heading", level: 2, html: "الفصل الثاني: طرق ربط CSS بـ HTML" },
    { type: "heading", level: 3, html: "الطريقة الأولى: Inline Style (داخل السطر)" },
    {
      type: "p",
      html: 'نكتب الأنماط مباشرة داخل الوسم نفسه باستخدام الخاصية <code class="inline">style</code>.',
    },
    { type: "code", lang: "html", code: `<p style="color: red; font-size: 20px;">هذا نص باللون الأحمر</p>` },
    {
      type: "p",
      muted: true,
      html: "عيوبها: لو أردنا تنسيق 100 فقرة بنفس الشكل، يجب تكرار الكود 100 مرة. صعبة الصيانة.",
    },

    { type: "heading", level: 3, html: "الطريقة الثانية: Internal Style (داخل الصفحة)" },
    {
      type: "p",
      html: 'نكتب كل الأنماط داخل وسم <code class="inline">&lt;style&gt;</code> الموجود في <code class="inline">&lt;head&gt;</code>.',
    },
    {
      type: "code",
      lang: "html",
      code: `<head>
  <style>
    p {
      color: red;
      font-size: 20px;
    }
  </style>
</head>
<body>
  <p>هذا نص باللون الأحمر</p>
</body>`,
    },

    { type: "heading", level: 3, html: "الطريقة الثالثة: External Style (ملف خارجي)" },
    {
      type: "p",
      html: 'نكتب الأنماط في ملف مستقل بامتداد <code class="inline">.css</code> ثم نربطه بالصفحة عبر وسم <code class="inline">&lt;link&gt;</code>.',
    },
    {
      type: "codegroup",
      files: [
        {
          lang: "html",
          filename: "index.html",
          code: `<head>\n  <link rel="stylesheet" href="style.css">\n</head>`,
        },
        {
          lang: "css",
          filename: "style.css",
          code: `p {\n  color: red;\n  font-size: 20px;\n}`,
        },
      ],
    },
    {
      type: "note",
      title: "أيهما الأفضل؟",
      items: [
        "<b>Inline</b>: للاستخدام السريع أو تنسيق عنصر واحد استثنائيًا، لا يُنصح به كأساس للتصميم.",
        "<b>Internal</b>: مناسب لصفحة واحدة صغيرة أو تجربة سريعة.",
        "<b>External</b>: الأفضل دائمًا في المشاريع الحقيقية — يفصل الشكل عن المحتوى، ملف واحد لعشرات الصفحات، والمتصفح يخزّنه مؤقتًا فتصبح الصفحات أسرع.",
      ],
    },

    { type: "heading", level: 2, html: "الفصل الثالث: المُحددات (Selectors)" },
    {
      type: "p",
      html: 'المُحدد (Selector) هو الطريقة التي نخبر بها CSS: "طبّق هذا التنسيق على هذا العنصر بالتحديد".',
    },

    { type: "heading", level: 3, html: "Element Selector" },
    { type: "p", html: "يختار كل الوسوم من نوع معيّن." },
    { type: "code", lang: "css", code: `p {\n  color: navy;\n}` },

    { type: "heading", level: 3, html: "Class Selector" },
    {
      type: "p",
      html: 'يختار العناصر التي لها نفس قيمة <code class="inline">class</code>. يبدأ بنقطة <code class="inline">.</code>',
    },
    {
      type: "codegroup",
      files: [
        { lang: "html", code: `<p class="warning">تنبيه مهم</p>\n<p>فقرة عادية</p>` },
        { lang: "css", code: `.warning {\n  color: red;\n  font-weight: bold;\n}` },
      ],
    },

    { type: "heading", level: 3, html: "ID Selector" },
    {
      type: "p",
      html: 'يختار عنصرًا واحدًا فقط له <code class="inline">id</code> معين. يبدأ برمز <code class="inline">#</code>',
    },
    {
      type: "codegroup",
      files: [
        { lang: "html", code: `<div id="header">أنا الترويسة</div>` },
        { lang: "css", code: `#header {\n  background-color: black;\n  color: white;\n}` },
      ],
    },

    {
      type: "note",
      title: "الفرق بين class و id",
      items: [
        '<code class="inline">class</code> يمكن استخدامه على أكثر من عنصر، ويمكن لعنصر واحد أن يحمل أكثر من class.',
        '<code class="inline">id</code> يجب أن يكون فريدًا، يُستخدم مرة واحدة فقط في كل صفحة.',
      ],
    },

    { type: "heading", level: 3, html: "Selector مجمّع (Grouping)" },
    { type: "p", html: "لتطبيق نفس التنسيق على عدة عناصر مختلفة، نفصل بينها بفاصلة." },
    { type: "code", lang: "css", code: `h1, h2, p {\n  font-family: Arial;\n}` },

    { type: "heading", level: 3, html: "Descendant Selector" },
    { type: "p", html: "يختار عنصرًا موجودًا بداخل عنصر آخر، بترك مسافة بين المحددين." },
    {
      type: "codegroup",
      files: [
        { lang: "html", code: `<div>\n  <p>فقرة داخل div</p>\n</div>\n<p>فقرة خارج div</p>` },
        { lang: "css", code: `div p {\n  color: green;\n}` },
      ],
    },
    { type: "p", muted: true, html: "فقط الفقرة الموجودة داخل div تتلون بالأخضر، والفقرة الخارجية تبقى كما هي." },

    { type: "heading", level: 3, html: "Universal Selector" },
    { type: "p", html: 'يختار كل العناصر في الصفحة بدون استثناء، برمز <code class="inline">*</code>' },
    { type: "code", lang: "css", code: `* {\n  margin: 0;\n  padding: 0;\n}` },
    { type: "p", muted: true, html: "يُستخدم غالبًا في بداية أي ملف CSS لإزالة المسافات الافتراضية التي يضيفها المتصفح." },

    { type: "heading", level: 2, html: "الفصل الرابع: الألوان والوحدات" },
    { type: "heading", level: 3, html: "الألوان" },
    { type: "p", html: "توجد 4 طرق شائعة لكتابة الألوان في CSS." },
    {
      type: "code",
      lang: "css",
      code: `.box1 { color: red; }
.box2 { color: #ff0000; }
.box3 { color: rgb(255, 0, 0); }
.box4 { color: rgba(255, 0, 0, 0.5); }`,
    },
    {
      type: "note",
      title: "الفرق بين rgb و rgba",
      html: "rgb يحدد اللون فقط. rgba يضيف قيمة رابعة (0 إلى 1) تحدد الشفافية: 0 = شفاف تمامًا، 1 = صلب تمامًا.",
    },

    { type: "heading", level: 3, html: "الوحدات (Units)" },
    {
      type: "code",
      lang: "css",
      code: `.a { width: 300px; }
.b { width: 50%; }
.c { font-size: 2em; }
.d { font-size: 2rem; }
.e { width: 100vw; }
.f { height: 50vh; }`,
    },
    {
      type: "note",
      title: "الفرق بين px و % و em و rem و vw/vh",
      items: [
        "<b>px</b>: قيمة ثابتة، لا تتغير بتغيّر أي شيء آخر.",
        "<b>%</b>: نسبة من حجم العنصر الأب.",
        "<b>em</b>: نسبة من حجم خط الأب المباشر — تتراكم عند تداخل العناصر.",
        "<b>rem</b>: نسبة من حجم الخط الجذري في html (16px افتراضيًا) — الأكثر استقرارًا ولهذا يُفضَّل في المشاريع.",
        "<b>vw/vh</b>: نسبة من عرض/ارتفاع الشاشة كاملة — مفيدة في التصميم المتجاوب.",
      ],
    },
    { type: "p", html: "مثال عملي يوضح الفرق بين em وrem:" },
    {
      type: "code",
      lang: "css",
      code: `html {
  font-size: 16px;
}

.parent {
  font-size: 20px;
}

.child-em {
  font-size: 2em; /* = 40px */
}

.child-rem {
  font-size: 2rem; /* = 32px */
}`,
    },

    { type: "heading", level: 2, html: "الفصل الخامس: تنسيق النصوص" },
    {
      type: "code",
      lang: "css",
      code: `p {
  font-family: "Tahoma", Arial, sans-serif;
  font-size: 18px;
  font-weight: bold;
  font-style: italic;
  text-align: center;
  text-decoration: underline;
  line-height: 1.6;
  letter-spacing: 1px;
}`,
    },
    {
      type: "p",
      html: '<code class="inline">font-family</code> نوع الخط. نكتب أكثر من خط مفصولين بفاصلة (Font Stack): يبدأ المتصفح بالخط الأول، فإذا لم يكن مثبتًا ينتقل للتالي حتى يصل لخط عام (Fallback) مثل <code class="inline">sans-serif</code>.',
    },
    { type: "code", lang: "css", code: `font-family: "Cairo", Tahoma, Arial, sans-serif;` },
    {
      type: "p",
      muted: true,
      html: "<b>font-weight</b> سُمك الخط (normal, bold, أو 100-900) · <b>text-align</b> المحاذاة (left, right, center, justify) · <b>text-decoration</b> تسطير النص (underline, none) · <b>line-height</b> المسافة بين الأسطر · <b>letter-spacing</b> المسافة بين الحروف.",
    },
    {
      type: "code",
      lang: "css",
      code: `h1 {
  font-family: Arial, sans-serif;
  font-size: 32px;
  font-weight: 900;
  text-align: center;
  letter-spacing: 2px;
}`,
    },

    { type: "heading", level: 2, html: "الفصل السادس: Box Model (نموذج الصندوق)" },
    { type: "p", html: "كل عنصر في HTML هو صندوق مستطيل، ويتكون من 4 طبقات من الداخل للخارج:" },
    {
      type: "diagram",
      text: `+-----------------------------------+
|            margin                |
|   +---------------------------+   |
|   |          border           |   |
|   |   +-------------------+   |   |
|   |   |     padding       |   |   |
|   |   |   +-----------+   |   |   |
|   |   |   |  content  |   |   |   |
|   |   |   +-----------+   |   |   |
|   |   +-------------------+   |   |
|   +---------------------------+   |
+-----------------------------------+`,
    },
    {
      type: "p",
      html: "<b>content</b> المحتوى نفسه · <b>padding</b> المسافة الداخلية · <b>border</b> الحد المحيط · <b>margin</b> المسافة الخارجية.",
    },
    {
      type: "code",
      lang: "css",
      code: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 30px;
}`,
    },
    {
      type: "note",
      title: "الفرق بين padding و margin",
      html: "padding مسافة داخل الصندوق بين المحتوى وحدوده. margin مسافة خارج الصندوق تباعده عن العناصر حوله وتكون شفافة دائمًا.",
    },

    { type: "heading", level: 3, html: "box-sizing: border-box" },
    { type: "p", html: "المشكلة: عند تحديد width ثم إضافة padding وborder، فإن العرض الحقيقي يصبح أكبر من القيمة المحددة." },
    {
      type: "code",
      lang: "css",
      filename: "بدون border-box",
      code: `.box-default {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  /* العرض الحقيقي = 250px */
}`,
    },
    {
      type: "p",
      html: 'الحل: <code class="inline">box-sizing: border-box</code> يجعل padding وborder جزءًا من العرض المحدد.',
    },
    {
      type: "code",
      lang: "css",
      filename: "مع border-box",
      code: `.box-fixed {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  box-sizing: border-box;
  /* العرض الحقيقي = 200px فقط */
}`,
    },
    { type: "p", html: "لهذا السبب تجد في كل مشروع تقريبًا هذا الكود في بداية ملف CSS:" },
    { type: "code", lang: "css", code: `* {\n  box-sizing: border-box;\n}` },

    { type: "heading", level: 2, html: "الفصل السابع: خاصية Display" },
    {
      type: "p",
      html: 'خاصية <code class="inline">display</code> تحدد كيف يتصرف العنصر بالنسبة للعناصر حوله.',
    },
    {
      type: "table",
      headers: ["القيمة", "يبدأ بسطر جديد؟", "يمكن تحديد width/height؟", "مثال شائع"],
      rows: [
        ["block", "نعم", "نعم", "div, p, h1"],
        ["inline", "لا", "لا", "span, a"],
        ["inline-block", "لا", "نعم", "زر بجانب نص"],
        ["none", "العنصر يختفي كليًا", "-", "إخفاء عنصر"],
      ],
    },
    {
      type: "code",
      lang: "css",
      filename: "block",
      code: `div {
  display: block;
  width: 200px;
  height: 100px;
  background-color: lightblue;
}`,
    },
    { type: "code", lang: "css", filename: "inline", code: `span {\n  display: inline;\n  background-color: yellow;\n}` },
    {
      type: "code",
      lang: "css",
      filename: "inline-block",
      code: `.button {
  display: inline-block;
  width: 120px;
  height: 40px;
  background-color: green;
}`,
    },
    { type: "code", lang: "css", filename: "none", code: `.hidden {\n  display: none;\n}` },

    { type: "heading", level: 2, html: "الفصل الثامن: خاصية Position" },
    { type: "heading", level: 3, html: "static (الافتراضي)" },
    { type: "code", lang: "css", code: `.box {\n  position: static;\n}` },
    { type: "p", muted: true, html: "العنصر يتبع الترتيب الطبيعي، لا يمكن استخدام top/left معه." },

    { type: "heading", level: 3, html: "relative" },
    { type: "code", lang: "css", code: `.box {\n  position: relative;\n  top: 10px;\n  left: 20px;\n}` },
    { type: "p", muted: true, html: "العنصر يتحرك بالنسبة لمكانه الأصلي، ويترك فراغه الأصلي كما هو." },

    { type: "heading", level: 3, html: "absolute" },
    {
      type: "code",
      lang: "css",
      code: `.parent {
  position: relative;
}

.child {
  position: absolute;
  top: 0;
  right: 0;
}`,
    },
    { type: "p", muted: true, html: "العنصر يخرج من التسلسل الطبيعي، ويتموضع بالنسبة لأقرب أب له position غير static." },

    { type: "heading", level: 3, html: "fixed" },
    { type: "code", lang: "css", code: `.navbar {\n  position: fixed;\n  top: 0;\n  width: 100%;\n}` },
    { type: "p", muted: true, html: "العنصر يثبت بالنسبة لنافذة المتصفح، لا يتحرك حتى مع التمرير." },

    { type: "heading", level: 3, html: "sticky" },
    { type: "code", lang: "css", code: `.section-title {\n  position: sticky;\n  top: 0;\n}` },
    { type: "p", muted: true, html: 'العنصر يتحرك بشكل طبيعي حتى يصل لموضع معين، ثم "يلتصق" في مكانه أثناء التمرير.' },

    {
      type: "note",
      title: "الفرق بين fixed و sticky",
      html: "fixed يثبت العنصر دائمًا بغض النظر عن التمرير. sticky يتحرك بشكل طبيعي حتى نقطة معينة، وبعدها فقط يصبح ثابتًا.",
    },

    { type: "heading", level: 2, html: "الفصل التاسع: Flexbox من الصفر" },
    { type: "p", html: "Flexbox أداة لترتيب العناصر بجانب بعضها أو تحت بعضها بسهولة، مع التحكم في المحاذاة والمسافات." },
    { type: "heading", level: 3, html: "تفعيل Flexbox" },
    { type: "code", lang: "css", code: `.container {\n  display: flex;\n}` },
    { type: "heading", level: 3, html: "flex-direction" },
    { type: "code", lang: "css", code: `.container {\n  display: flex;\n  flex-direction: row; /* أو column */\n}` },
    { type: "heading", level: 3, html: "justify-content (المحور الرئيسي)" },
    {
      type: "code",
      lang: "css",
      code: `.container {
  display: flex;
  justify-content: center; /* flex-start, flex-end, space-between, space-around */
}`,
    },
    { type: "heading", level: 3, html: "align-items (المحور العرضي)" },
    {
      type: "code",
      lang: "css",
      code: `.container {
  display: flex;
  align-items: center; /* flex-start, flex-end, stretch */
}`,
    },
    { type: "heading", level: 3, html: "gap" },
    { type: "code", lang: "css", code: `.container {\n  display: flex;\n  gap: 15px;\n}` },
    { type: "heading", level: 3, html: "flex-wrap" },
    { type: "code", lang: "css", code: `.container {\n  display: flex;\n  flex-wrap: wrap;\n}` },

    { type: "heading", level: 3, html: "مثال عملي كامل: شريط أزرار متوازي" },
    {
      type: "codegroup",
      files: [
        {
          lang: "html",
          code: `<div class="toolbar">\n  <button class="btn">حفظ</button>\n  <button class="btn">تعديل</button>\n  <button class="btn">حذف</button>\n</div>`,
        },
        {
          lang: "css",
          code: `.toolbar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  background-color: #f0f0f0;
  padding: 15px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  background-color: #2563eb;
  color: white;
}`,
        },
      ],
    },
    {
      type: "p",
      muted: true,
      html: "النتيجة: 3 أزرار في صف واحد بمسافة ثابتة، محاذاة في المنتصف، وإن صغرت الشاشة تنتقل الأزرار لسطر جديد بفضل flex-wrap.",
    },

    { type: "heading", level: 2, html: "الفصل العاشر: مقدمة إلى CSS Grid" },
    { type: "p", html: "Grid تشبه Flexbox، لكنها مصممة للتحكم في صفوف وأعمدة في نفس الوقت — مثالية لشبكات البطاقات." },
    { type: "code", lang: "css", filename: "تفعيل Grid", code: `.container {\n  display: grid;\n}` },
    {
      type: "code",
      lang: "css",
      filename: "grid-template-columns",
      code: `.container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n}`,
    },
    {
      type: "p",
      muted: true,
      html: '<code class="inline">fr</code> تعني "جزء من المساحة المتاحة"، وحدة خاصة بـ Grid تقسم المساحة بالتساوي أو بنسب محددة.',
    },
    {
      type: "code",
      lang: "css",
      filename: "gap",
      code: `.container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 20px;\n}`,
    },

    { type: "heading", level: 3, html: "مثال عملي: شبكة بطاقات 3 أعمدة" },
    {
      type: "codegroup",
      files: [
        {
          lang: "html",
          code: `<div class="cards-grid">\n  <div class="card">بطاقة 1</div>\n  <div class="card">بطاقة 2</div>\n  <div class="card">بطاقة 3</div>\n  <div class="card">بطاقة 4</div>\n  <div class="card">بطاقة 5</div>\n  <div class="card">بطاقة 6</div>\n</div>`,
        },
        {
          lang: "css",
          code: `.cards-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}

.card {
  background-color: #eee;
  padding: 20px;
  text-align: center;
  border-radius: 8px;
}`,
        },
      ],
    },
    {
      type: "note",
      title: "الفرق بين Flexbox و Grid",
      html: "Flexbox للترتيب في اتجاه واحد (صف أو عمود). Grid للترتيب في اتجاهين معًا (صفوف وأعمدة)، ويُفضَّل في تخطيطات الصفحة العامة وشبكات البطاقات.",
    },

    { type: "heading", level: 2, html: "الفصل الحادي عشر: الخلفيات (Backgrounds)" },
    {
      type: "code",
      lang: "css",
      code: `.box {
  background-color: lightgray;
  background-image: url("photo.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}`,
    },
    {
      type: "p",
      muted: true,
      html: "<b>background-color</b> لون الخلفية · <b>background-image</b> صورة الخلفية عبر url() · <b>background-size</b> حجم الصورة · <b>background-position</b> موضعها · <b>background-repeat</b> هل تتكرر (الافتراضي: نعم).",
    },
    {
      type: "note",
      title: "الفرق بين cover و contain",
      html: "cover تكبّر الصورة لتغطي كل المساحة حتى لو قصّت جزءًا منها — مناسبة لصور الخلفية الكاملة. contain تُظهر الصورة كاملة بدون قص حتى لو تركت فراغًا — مناسبة للشعارات.",
    },
    {
      type: "code",
      lang: "css",
      code: `.hero {
  background-image: url("banner.jpg");
  background-size: cover;
  background-position: center;
}

.logo-box {
  background-image: url("logo.png");
  background-size: contain;
  background-repeat: no-repeat;
}`,
    },

    { type: "heading", level: 2, html: "الفصل الثاني عشر: الحدود والزوايا والظلال" },
    { type: "code", lang: "css", filename: "border", code: `.box {\n  border: 2px solid black;\n}` },
    {
      type: "code",
      lang: "css",
      filename: "border-radius",
      code: `.box {
  border-radius: 10px;
}

.circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}`,
    },
    {
      type: "code",
      lang: "css",
      filename: "box-shadow",
      code: `.box {\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);\n}`,
    },

    { type: "heading", level: 3, html: "مثال عملي: بطاقة تجمع الثلاثة" },
    {
      type: "codegroup",
      files: [
        {
          lang: "html",
          code: `<div class="card">\n  <h3>عنوان البطاقة</h3>\n  <p>وصف قصير للبطاقة هنا.</p>\n</div>`,
        },
        {
          lang: "css",
          code: `.card {
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 250px;
  background-color: white;
}`,
        },
      ],
    },

    { type: "heading", level: 2, html: "الفصل الثالث عشر: Pseudo-classes و Pseudo-elements" },
    { type: "heading", level: 3, html: "Pseudo-classes" },
    { type: "p", html: 'تصف حالة خاصة للعنصر، وتبدأ بنقطتين <code class="inline">:</code>' },
    { type: "code", lang: "css", filename: ":hover", code: `button:hover {\n  background-color: darkblue;\n}` },
    { type: "code", lang: "css", filename: ":focus", code: `input:focus {\n  border-color: blue;\n}` },
    {
      type: "code",
      lang: "css",
      filename: ":first-child / :last-child / :nth-child",
      code: `li:first-child {
  font-weight: bold;
}

li:last-child {
  color: red;
}

li:nth-child(2) {
  background-color: yellow;
}`,
    },

    { type: "heading", level: 3, html: "Pseudo-elements" },
    {
      type: "p",
      html: 'تنشئ محتوى إضافيًا قبل أو بعد العنصر بدون تعديل HTML، وتبدأ بنقطتين مزدوجتين <code class="inline">::</code>',
    },
    {
      type: "codegroup",
      files: [
        { lang: "html", code: `<p class="quote">هذا اقتباس مهم</p>` },
        {
          lang: "css",
          filename: "::before / ::after",
          code: `.quote::before {\n  content: "«";\n}\n\n.quote::after {\n  content: "»";\n}`,
        },
      ],
    },
    {
      type: "p",
      muted: true,
      html: "النتيجة تظهر كـ: «هذا اقتباس مهم» بدون أي تعديل على كود HTML — جرّب Output لرؤيتها فعليًا.",
    },

    { type: "heading", level: 3, html: "مثال عملي: زر يتغير لونه عند hover" },
    {
      type: "code",
      lang: "css",
      code: `.btn {
  background-color: #2563eb;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  transition: background-color 0.3s;
}

.btn:hover {
  background-color: #1e40af;
}`,
    },

    { type: "heading", level: 2, html: "الفصل الرابع عشر: Transitions و Animation" },
    { type: "heading", level: 3, html: "Transition" },
    { type: "p", html: "تجعل تغيّر خاصية (كاللون أو الحجم) يحدث بسلاسة بدلًا من التغيّر المفاجئ." },
    {
      type: "code",
      lang: "css",
      code: `.box {
  background-color: blue;
  transition: background-color 0.5s ease;
}

.box:hover {
  background-color: red;
}`,
    },

    { type: "heading", level: 3, html: "@keyframes و Animation" },
    {
      type: "p",
      html: "transition يحتاج سببًا (كـ hover) ليعمل. @keyframes تسمح بحركة مستقلة تعمل تلقائيًا بتحديد مراحل الحركة.",
    },
    {
      type: "code",
      lang: "css",
      filename: "fadeIn",
      code: `@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.box {
  animation: fadeIn 1s ease-in;
}`,
    },
    {
      type: "code",
      lang: "css",
      filename: "pulse",
      code: `@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

.icon {
  animation: pulse 2s infinite;
}`,
    },
    { type: "p", muted: true, html: '<code class="inline">infinite</code> تجعل الحركة تتكرر إلى الأبد.' },
    {
      type: "note",
      title: "الفرق بين transition و animation",
      html: "transition يحتاج حدثًا مثل hover لينطلق، ويتحرك بين حالة واحدة. animation مع @keyframes تعمل من نفسها بدون حدث، وتحتوي عدة مراحل وتتكرر.",
    },

    { type: "heading", level: 2, html: "الفصل الخامس عشر: Responsive Design و Media Queries" },
    {
      type: "p",
      html: '<b>Responsive Design</b> يعني تصميم الصفحة لتظهر بشكل جيد على كل أحجام الشاشات. الأداة الأساسية لهذا هي Media Queries عبر <code class="inline">@media</code>.',
    },
    {
      type: "code",
      lang: "css",
      filename: "الصيغة الأساسية",
      code: `@media (max-width: 768px) {
  /* يُطبَّق فقط إذا كان عرض الشاشة 768px أو أقل */
}`,
    },

    { type: "heading", level: 3, html: "مثال: تحويل من صف إلى عمود على الموبايل" },
    {
      type: "codegroup",
      files: [
        {
          lang: "html",
          code: `<div class="container">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n</div>`,
        },
        {
          lang: "css",
          code: `.container {
  display: flex;
  flex-direction: row;
  gap: 15px;
}

@media (max-width: 600px) {
  .container {
    flex-direction: column;
  }
}`,
        },
      ],
    },
    {
      type: "p",
      muted: true,
      html: "على الشاشات الكبيرة تظهر الصناديق بجانب بعضها، وعند 600px أو أقل تنتقل تحت بعضها تلقائيًا. لوحة Output هنا واسعة عادةً، فجرّب فتح الرابط في نافذة أضيق لترى الفرق.",
    },
    {
      type: "note",
      title: "ملاحظة مهمة",
      html: 'يجب إضافة هذا الوسم في head لكي تعمل Media Queries بشكل صحيح على الموبايل: <code class="inline">&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>',
    },

    { type: "heading", level: 2, html: "الفصل السادس عشر: أخطاء شائعة في CSS" },

    { type: "heading", level: 3, html: "الخطأ 1: الخلط بين margin و padding" },
    { type: "code", lang: "css", code: `.box {\n  margin: 20px; /* هذا يبعد الصندوق عن جيرانه، وليس عن محتواه */\n}` },
    { type: "p", muted: true, html: "الصواب: استخدم padding للمسافة الداخلية، وmargin للمسافة الخارجية." },

    { type: "heading", level: 3, html: "الخطأ 2: نسيان box-sizing: border-box" },
    {
      type: "code",
      lang: "css",
      code: `.box {
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  /* بدون box-sizing، العرض الحقيقي = 350px */
}`,
    },
    { type: "p", muted: true, html: "الصواب: أضف box-sizing: border-box على * في بداية المشروع." },

    { type: "heading", level: 3, html: "الخطأ 3: استخدام !important بلا داعٍ" },
    { type: "code", lang: "css", code: `p {\n  color: red !important;\n}` },
    { type: "p", muted: true, html: "يفرض التنسيق ويجعل تتبع الكود صعبًا. استخدمها فقط كحل أخير نادر جدًا." },

    { type: "heading", level: 3, html: "الخطأ 4: ألوان بلا تباين كافٍ (Accessibility)" },
    { type: "code", lang: "css", code: `.text {\n  color: #cccccc;\n  background-color: white;\n}` },
    { type: "p", muted: true, html: "الصواب: استخدم تباينًا واضحًا بين لون النص ولون الخلفية دائمًا." },

    { type: "heading", level: 3, html: "الخطأ 5: تكرار نفس id في أكثر من عنصر" },
    { type: "code", lang: "html", code: `<div id="box">الصندوق الأول</div>\n<div id="box">الصندوق الثاني</div>` },
    { type: "p", muted: true, html: "الصواب: استخدم class للعناصر المتكررة، واحفظ id للعناصر الفريدة فقط." },

    { type: "heading", level: 3, html: "الخطأ 6: نسيان أن CSS تتبع الترتيب من الأعلى للأسفل" },
    { type: "code", lang: "css", code: `p {\n  color: blue;\n}\n\np {\n  color: red;\n}` },
    { type: "p", muted: true, html: "النتيجة: النص أحمر، لأن القاعدة الثانية جاءت بعد الأولى وبنفس القوة، فتفوز الأخيرة." },

    { type: "heading", level: 3, html: "الخطأ 7: استخدام أحجام ثابتة (px) في كل شيء" },
    { type: "code", lang: "css", code: `.container {\n  width: 1200px;\n}` },
    {
      type: "p",
      muted: true,
      html: "على شاشة موبايل هذا يسبب تمريرًا أفقيًا غير مرغوب. الصواب: استخدم وحدات نسبية مع Media Queries.",
    },

    { type: "heading", level: 2, html: "الفصل السابع عشر: مشروع تطبيقي — بطاقة طالب (Student Card)" },
    { type: "p", html: "نجمع كل ما تعلمناه في مشروع كامل: بطاقة تعريفية لطالب فيها صورة دائرية، اسم، وصف قصير، وزر." },
    {
      type: "codegroup",
      files: [
        {
          lang: "html",
          filename: "index.html",
          code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>بطاقة طالب</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="student-card">
    <img src="student.jpg" alt="صورة الطالب" class="student-photo">
    <h2 class="student-name">أحمد محمد</h2>
    <p class="student-bio">طالب سنة ثالثة، مهتم بتطوير الويب والتصميم.</p>
    <button class="student-btn">عرض الملف الشخصي</button>
  </div>
</body>
</html>`,
        },
        {
          lang: "css",
          filename: "style.css",
          code: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background-color: #f3f4f6;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.student-card {
  background-color: white;
  width: 280px;
  padding: 30px 20px;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s;
}

.student-card:hover {
  transform: translateY(-5px);
}

.student-photo {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #2563eb;
  margin-bottom: 15px;
}

.student-name {
  font-size: 20px;
  font-weight: bold;
  color: #111827;
  margin-bottom: 8px;
}

.student-bio {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 20px;
}

.student-btn {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.student-btn:hover {
  background-color: #1e40af;
}`,
        },
      ],
    },
    {
      type: "p",
      muted: true,
      html: "يجمع هذا المشروع: box-sizing: border-box (الفصل السادس) · Flexbox لتوسيط البطاقة (الفصل التاسع) · border-radius: 50% للصورة الدائرية وbox-shadow (الفصل الثاني عشر) · :hover مع transform وtransition (الفصلين الثالث عشر والرابع عشر).",
    },

    { type: "heading", level: 2, html: "الفصل الثامن عشر: أسئلة مراجعة" },
    { type: "heading", level: 3, html: "سؤال وجواب" },
    {
      type: "qa",
      items: [
        { q: "ما الفرق بين HTML و CSS؟", a: "HTML يبني هيكل الصفحة ومحتواها، وCSS يحدد شكل ومظهر هذا المحتوى." },
        {
          q: "لماذا يُفضَّل استخدام ملف CSS خارجي بدلًا من Inline Style؟",
          a: "يفصل التصميم عن المحتوى، ويُستخدم في عدة صفحات، ويخزّنه المتصفح مؤقتًا فتصبح الصفحات أسرع.",
        },
        { q: "ما الفرق بين class و id؟", a: "class يمكن تكراره على أكثر من عنصر، أما id يجب أن يكون فريدًا لعنصر واحد فقط." },
        { q: "ما وظيفة box-sizing: border-box؟", a: "تجعل padding وborder جزءًا من العرض المحدد للعنصر، بدلًا من زيادتهما فوقه." },
        {
          q: "ما الفرق بين position: relative و position: absolute؟",
          a: "relative يحرك العنصر بالنسبة لمكانه الأصلي ويحافظ على فراغه. absolute يخرج العنصر من التسلسل الطبيعي ويتموضع بالنسبة لأقرب أب له position غير static.",
        },
        {
          q: "متى نستخدم Flexbox ومتى نستخدم Grid؟",
          a: "Flexbox للترتيب في اتجاه واحد. Grid للترتيب في صفوف وأعمدة معًا، مناسب لشبكات البطاقات والتخطيطات العامة.",
        },
        {
          q: "ما الفرق بين transition و animation؟",
          a: "transition يحتاج حدثًا مثل hover لينطلق. animation مع @keyframes تعمل تلقائيًا بدون حدث وقد تحتوي عدة مراحل وتتكرر.",
        },
        { q: "ما وظيفة Media Queries؟", a: "تطبيق تنسيق CSS مختلف حسب حجم شاشة الجهاز — الأداة الأساسية للتصميم المتجاوب." },
      ],
    },

    { type: "heading", level: 3, html: "اختيار من متعدد" },
    {
      type: "mcq",
      items: [
        {
          q: "1. أي وحدة تعتمد على حجم الخط الجذري في html؟",
          options: ["أ) px", "ب) em", "ج) rem", "د) %"],
          answer: "ج) rem",
        },
        {
          q: "2. أي خاصية تُستخدم لجعل زوايا العنصر مستديرة؟",
          options: ["أ) border-style", "ب) border-radius", "ج) box-shadow", "د) outline"],
          answer: "ب) border-radius",
        },
        {
          q: "3. أي قيمة لـ display تجعل العنصر يتجاور مع غيره ويمكن تحديد عرضه وارتفاعه؟",
          options: ["أ) block", "ب) inline", "ج) inline-block", "د) none"],
          answer: "ج) inline-block",
        },
        {
          q: "4. أي محدد يُستخدم لاختيار عنصر بناءً على class؟",
          options: ["أ) #name", "ب) .name", "ج) *name", "د) name"],
          answer: "ب) .name",
        },
        {
          q: "5. ما الخاصية المستخدمة لترتيب العناصر بمرونة بجانب أو تحت بعضها؟",
          options: ["أ) position", "ب) display: flex", "ج) float", "د) text-align"],
          answer: "ب) display: flex",
        },
      ],
    },

    { type: "heading", level: 3, html: "صح أو خطأ" },
    {
      type: "tf",
      items: [
        { statement: "يمكن استخدام نفس id لأكثر من عنصر في الصفحة.", answer: false },
        { statement: "padding هو المسافة الخارجية بين العنصر والعناصر المجاورة له.", answer: false },
        { statement: "rem تعتمد دائمًا على حجم الخط الجذري في html، بينما em تعتمد على العنصر الأب المباشر.", answer: true },
        { statement: "position: fixed يجعل العنصر يتحرك مع تمرير الصفحة.", answer: false },
        { statement: "Grid مصمم أساسًا للترتيب في اتجاه واحد فقط (صف أو عمود).", answer: false },
        { statement: "background-size: cover قد تقص جزءًا من الصورة لتغطي العنصر بالكامل.", answer: true },
      ],
    },

    { type: "heading", level: 2, html: "الفصل التاسع عشر: تدريبات عملية" },
    {
      type: "exercises",
      items: [
        "صمم شريط تنقل (Navbar) بشعار في جهة وقائمة 4 روابط في الجهة الأخرى، ثابت في الأعلى دائمًا، بروابط متباعدة بـ Flexbox، ويتغيّر لون كل رابط عند hover.",
        "صمم شبكة معرض صور (Gallery) من 9 صور بـ CSS Grid في 3 أعمدة على الشاشات الكبيرة، وتتحول لعمود واحد على الموبايل (أقل من 600px) بـ Media Query، مع gap موحد.",
        'صمم بطاقة "منتج" فيها صورة، اسم، سعر، وزر "أضف إلى السلة"، بزوايا مستديرة وظل خفيف، مع transition على الزر وتكبير خفيف (scale) للبطاقة عند hover.',
      ],
    },
  ],
};

export default article;
