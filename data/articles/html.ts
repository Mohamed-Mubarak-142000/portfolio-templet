import type { Article } from "@/types/article";

const article: Article = {
  slug: "html",
  title: "HTML from Scratch",
  arabicTitle: "شرح HTML بالتفصيل",
  description:
    "من 'ما هو موقع الويب؟' إلى Semantic HTML وForms — دليل شامل لتعلّم HTML من الصفر بأمثلة عملية.",
  emoji: "📄",
  accent: "purple",
  blocks: [
    { type: "heading", level: 2, html: "الفصل الأول: مقدمة إلى تصميم صفحات الويب" },
    {
      type: "p",
      html: "موقع الويب Website هو مجموعة من صفحات الويب المرتبطة ببعضها، ويمكن الوصول إليها باستخدام متصفح مثل Chrome أو Edge أو Firefox أو Safari. كل موقع يحتوي على صفحة واحدة أو أكثر تسمى Web Pages.",
    },
    {
      type: "p",
      html: "توجد ثلاث تقنيات أساسية: <b>HTML</b> مسؤولة عن محتوى الصفحة وهيكلها، <b>CSS</b> مسؤولة عن شكل وتصميم الصفحة، <b>JavaScript</b> مسؤولة عن التفاعل والحركة. يمكن تشبيه الموقع بمنزل: HTML = هيكل المنزل والغرف، CSS = الألوان والديكور، JavaScript = الكهرباء والأبواب المتحركة.",
    },

    { type: "heading", level: 2, html: "الفصل الثاني: ما هي HTML؟" },
    {
      type: "p",
      html: "HTML اختصار لـ HyperText Markup Language (لغة ترميز النص التشعبي). هي ليست لغة برمجة Programming Language، وإنما Markup Language تستخدم لوصف وتنظيم محتويات صفحة الويب: العناوين، الفقرات، الصور، الروابط، القوائم، الجداول، النماذج، الفيديو، الصوت، وأقسام الصفحة.",
    },
    { type: "heading", level: 3, html: "كيف تعمل HTML؟" },
    { type: "p", html: "نكتب ملف HTML ثم يقرأ المتصفح التعليمات بداخله ويعرض الصفحة للمستخدم. مثال:" },
    { type: "code", lang: "html", code: `<h1>Hello World</h1>` },
    { type: "p", muted: true, html: 'يعرض المتصفح "Hello World" كعنوان رئيسي كبير.' },

    { type: "heading", level: 2, html: "الفصل الثالث: إنشاء أول ملف HTML" },
    {
      type: "p",
      html: 'افتح أي محرر أكواد مثل Visual Studio Code أو حتى Notepad، أنشئ ملفًا جديدًا، واحفظه بامتداد <code class="inline">.html</code>، غالبًا باسم <code class="inline">index.html</code> — وهو الملف الرئيسي الذي يُفتح افتراضيًا عندما يزور المستخدم الموقع.',
    },
    { type: "chips", items: ["index.html", "home.html", "about.html", "contact.html"] },

    { type: "heading", level: 2, html: "الفصل الرابع: ما هي Tags؟" },
    {
      type: "p",
      html: 'HTML تعتمد بصورة أساسية على Tags (الوسوم). مثال: <code class="inline">&lt;p&gt;Hello&lt;/p&gt;</code>',
    },
    {
      type: "p",
      html: 'لدينا <code class="inline">&lt;p&gt;</code> يسمى Opening Tag، و <code class="inline">&lt;/p&gt;</code> يسمى Closing Tag، أما <code class="inline">Hello</code> فهو Content. وبالتالي <code class="inline">&lt;p&gt;Hello&lt;/p&gt;</code> يسمى HTML Element.',
    },
    {
      type: "note",
      title: "الفرق بين Tag و Element",
      html: 'Tag هو <code class="inline">&lt;p&gt;</code> فقط. Element هو العنصر الكامل: Opening Tag + Content + Closing Tag، أي <code class="inline">&lt;p&gt;Hello&lt;/p&gt;</code>.',
    },
    {
      type: "p",
      html: 'مثال آخر: <code class="inline">&lt;h1&gt;Programming Course&lt;/h1&gt;</code> — Opening Tag هو <code class="inline">&lt;h1&gt;</code>، Content هو "Programming Course"، وClosing Tag هو <code class="inline">&lt;/h1&gt;</code>.',
    },
    { type: "heading", level: 3, html: "عناصر لا تحتوي على Closing Tag (Void Elements)" },
    { type: "chips", items: ["<img>", "<br>", "<hr>", "<input>", "<meta>"] },

    { type: "heading", level: 2, html: "الفصل الخامس: الهيكل الأساسي لصفحة HTML" },
    { type: "p", html: "أي صفحة HTML تبدأ غالبًا بهذا الهيكل:" },
    {
      type: "code",
      lang: "html",
      filename: "index.html",
      code: `<!DOCTYPE html>

<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Website</title>
</head>

<body>

    <h1>Hello World</h1>

</body>

</html>`,
    },
    { type: "heading", level: 3, html: "1. DOCTYPE" },
    {
      type: "p",
      html: 'يخبر المتصفح <code class="inline">&lt;!DOCTYPE html&gt;</code> أن الملف يستخدم الإصدار الحديث من HTML، ويجب وضعها في أول الملف. ملاحظة: DOCTYPE ليست HTML Tag عادية، وإنما Declaration.',
    },
    { type: "heading", level: 3, html: "2. html" },
    { type: "code", lang: "html", code: `<html>\n</html>` },
    {
      type: "p",
      muted: true,
      html: 'العنصر الرئيسي الذي يحتوي كل عناصر الصفحة. يمكن كتابة لغة الصفحة: <code class="inline">&lt;html lang="en"&gt;</code> للإنجليزية، و <code class="inline">&lt;html lang="ar"&gt;</code> للعربية.',
    },
    { type: "heading", level: 3, html: "3. head" },
    { type: "code", lang: "html", code: `<head>\n</head>` },
    {
      type: "p",
      muted: true,
      html: "يحتوي على معلومات خاصة بالصفحة لا تظهر عادة داخل المحتوى: عنوان الصفحة، الترميز، إعدادات الشاشة، الوصف، ملفات CSS.",
    },
    { type: "heading", level: 3, html: "4. body" },
    { type: "code", lang: "html", code: `<body>\n</body>` },
    {
      type: "p",
      muted: true,
      html: "يحتوي على كل المحتوى الذي يظهر للمستخدم: النصوص، الصور، الأزرار، الجداول، الفيديو، النماذج.",
    },
    { type: "heading", level: 3, html: "5. title" },
    {
      type: "p",
      html: '<code class="inline">&lt;title&gt;My Website&lt;/title&gt;</code> يحدد اسم الصفحة الذي يظهر في تبويب المتصفح.',
    },
    { type: "heading", level: 3, html: "6. charset" },
    {
      type: "p",
      html: '<code class="inline">&lt;meta charset="UTF-8"&gt;</code> يسمح للمتصفح بعرض معظم اللغات والرموز بصورة صحيحة، ومنها اللغة العربية.',
    },
    { type: "heading", level: 3, html: "7. viewport" },
    {
      type: "p",
      html: '<code class="inline">&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> يساعد الصفحة على الظهور بصورة مناسبة على الشاشات المختلفة، خاصة الهواتف.',
    },

    { type: "heading", level: 2, html: "الفصل السادس: التعليقات Comments" },
    {
      type: "p",
      html: 'يمكن كتابة ملاحظات داخل الكود لا تظهر للمستخدم: <code class="inline">&lt;!-- This is a comment --&gt;</code>',
    },
    { type: "code", lang: "html", code: `<!-- Main Title -->\n<h1>Welcome</h1>` },
    {
      type: "p",
      muted: true,
      html: "التعليقات مفيدة في: شرح الكود، تنظيم الصفحة، تذكير المبرمج بشيء معين، إخفاء جزء من HTML مؤقتًا.",
    },

    { type: "heading", level: 2, html: "الفصل السابع: العناوين Headings" },
    { type: "p", html: "يوجد في HTML ستة مستويات للعناوين:" },
    {
      type: "code",
      lang: "html",
      code: `<h1>Heading 1</h1>

<h2>Heading 2</h2>

<h3>Heading 3</h3>

<h4>Heading 4</h4>

<h5>Heading 5</h5>

<h6>Heading 6</h6>`,
    },
    { type: "p", muted: true, html: "h1 هو أهم وأكبر عنوان، ثم تقل الأهمية تدريجيًا حتى h6. مثال:" },
    {
      type: "code",
      lang: "html",
      code: `<h1>HTML Course</h1>

<h2>Introduction</h2>

<h3>What is HTML?</h3>`,
    },
    { type: "p", muted: true, html: "من الأفضل أن يكون للصفحة عنوان رئيسي واضح باستخدام h1 واحد فقط." },

    { type: "heading", level: 2, html: "الفصل الثامن: الفقرات Paragraphs" },
    {
      type: "p",
      html: 'نستخدم <code class="inline">&lt;p&gt;</code> لكتابة فقرة: <code class="inline">&lt;p&gt;HTML is used to create web pages.&lt;/p&gt;</code>',
    },
    {
      type: "code",
      lang: "html",
      code: `<h1>About Me</h1>

<p>My name is Ahmed.</p>

<p>I am learning HTML.</p>`,
    },

    { type: "heading", level: 2, html: "الفصل التاسع: كسر السطر br" },
    { type: "p", html: 'للانتقال إلى سطر جديد داخل النص نستخدم <code class="inline">&lt;br&gt;</code>:' },
    { type: "code", lang: "html", code: `<p>\nAhmed<br>\nAli<br>\nMohamed\n</p>` },
    {
      type: "note",
      title: "الفرق بين p و br",
      html: "p تنشئ فقرة كاملة، بينما br تنقل النص إلى سطر جديد فقط.",
    },

    { type: "heading", level: 2, html: "الفصل العاشر: الخط الأفقي hr" },
    { type: "p", html: '<code class="inline">&lt;hr&gt;</code> يستخدم لإنشاء فاصل بين أجزاء المحتوى:' },
    {
      type: "code",
      lang: "html",
      code: `<h2>Chapter One</h2>

<p>Introduction to HTML.</p>

<hr>

<h2>Chapter Two</h2>`,
    },

    { type: "heading", level: 2, html: "الفصل الحادي عشر: تنسيق النصوص" },
    { type: "p", html: "HTML توفر عناصر تعطي معنى أو أهمية لأجزاء النص:" },
    {
      type: "table",
      headers: ["الوسم", "الوظيفة", "مثال"],
      rows: [
        ['<code class="inline">&lt;strong&gt;</code>', "نص مهم (يظهر عريضًا)", '<code class="inline">You must &lt;strong&gt;save your file&lt;/strong&gt;.</code>'],
        ['<code class="inline">&lt;em&gt;</code>', "نص مؤكد (يظهر مائلًا غالبًا)", '<code class="inline">&lt;em&gt;HTML&lt;/em&gt;</code>'],
        ['<code class="inline">&lt;mark&gt;</code>', "تظليل النص", '<code class="inline">&lt;mark&gt;Important&lt;/mark&gt;</code>'],
        ['<code class="inline">&lt;small&gt;</code>', "نص صغير", '<code class="inline">&lt;small&gt;Copyright 2026&lt;/small&gt;</code>'],
        ['<code class="inline">&lt;del&gt;</code>', "نص محذوف (خط في الوسط)", '<code class="inline">&lt;del&gt;500 EGP&lt;/del&gt;</code>'],
        ['<code class="inline">&lt;ins&gt;</code>', "نص مُضاف", '<code class="inline">&lt;ins&gt;400 EGP&lt;/ins&gt;</code>'],
        ['<code class="inline">&lt;sup&gt;</code>', "الكتابة أعلى السطر", '<code class="inline">2&lt;sup&gt;3&lt;/sup&gt; = 8</code> → 2³ = 8'],
        ['<code class="inline">&lt;sub&gt;</code>', "الكتابة أسفل السطر", '<code class="inline">H&lt;sub&gt;2&lt;/sub&gt;O</code> → H₂O'],
      ],
    },

    { type: "heading", level: 2, html: "الفصل الثاني عشر: النص المكتوب مسبقًا pre" },
    { type: "p", html: "المتصفح عادة يتجاهل المسافات والأسطر الزائدة داخل HTML. مثال:" },
    { type: "code", lang: "html", filename: "بدون pre", code: `<p>\nHello\n        World\n</p>` },
    { type: "p", muted: true, html: "قد يعرضها المتصفح كسطر طبيعي. للمحافظة على المسافات والأسطر نستخدم pre:" },
    { type: "code", lang: "html", filename: "مع pre", code: `<pre>\nHello\n        World\n</pre>` },
    {
      type: "p",
      html: 'لعرض الأكواد يمكن استخدام <code class="inline">&lt;code&gt;</code>: <code class="inline">&lt;p&gt;Use the &lt;code&gt;h1&lt;/code&gt; element.&lt;/p&gt;</code>',
    },

    { type: "heading", level: 2, html: "الفصل الثالث عشر: Attributes" },
    {
      type: "p",
      html: 'العناصر يمكن أن تحتوي على معلومات إضافية تسمى Attributes: <code class="inline">&lt;a href="https://google.com"&gt;Google&lt;/a&gt;</code>',
    },
    {
      type: "p",
      html: 'لدينا <code class="inline">href</code> وهو Attribute Name، و <code class="inline">https://google.com</code> وهو Attribute Value. الصيغة العامة: <code class="inline">&lt;tag attribute="value"&gt;</code>',
    },
    { type: "heading", level: 3, html: "أشهر Global Attributes" },
    {
      type: "p",
      html: '<b>id</b> يعطي العنصر معرفًا مميزًا ويجب ألا يتكرر: <code class="inline">&lt;h1 id="main-title"&gt;Welcome&lt;/h1&gt;</code>',
    },
    {
      type: "p",
      html: '<b>class</b> يمكن إعطاؤه لعدة عناصر: <code class="inline">&lt;p class="text"&gt;Hello&lt;/p&gt;</code>',
    },
    { type: "code", lang: "html", code: `<p class="student">Ahmed</p>\n\n<p class="student">Mohamed</p>` },
    {
      type: "p",
      html: '<b>title</b> يعطي معلومات إضافية: <code class="inline">&lt;p title="More information"&gt;Move mouse here&lt;/p&gt;</code>',
    },
    {
      type: "p",
      html: '<b>hidden</b> يجعل العنصر غير ظاهر: <code class="inline">&lt;p hidden&gt;This text is hidden.&lt;/p&gt;</code>',
    },

    { type: "heading", level: 2, html: "الفصل الرابع عشر: الروابط Links" },
    {
      type: "p",
      html: 'من أهم عناصر HTML: <code class="inline">&lt;a&gt;</code> ويسمى Anchor Element. مثال: <code class="inline">&lt;a href="https://www.google.com"&gt;Open Google&lt;/a&gt;</code> — href تحدد المكان الذي سينتقل إليه المستخدم.',
    },
    { type: "heading", level: 3, html: "فتح الرابط في صفحة جديدة" },
    { type: "code", lang: "html", code: `<a href="https://google.com" target="_blank">\n    Google\n</a>` },
    { type: "p", muted: true, html: 'target="_blank" يفتح الرابط في تبويب جديد.' },
    { type: "heading", level: 3, html: "الانتقال بين صفحات الموقع" },
    {
      type: "p",
      html: 'إذا كان لدينا index.html و about.html و contact.html، يمكن الانتقال إلى about: <code class="inline">&lt;a href="about.html"&gt;About Us&lt;/a&gt;</code>',
    },
    { type: "heading", level: 3, html: "رابط بريد إلكتروني" },
    { type: "code", lang: "html", code: `<a href="mailto:test@example.com">\nSend Email\n</a>` },
    { type: "heading", level: 3, html: "رابط رقم هاتف" },
    { type: "code", lang: "html", code: `<a href="tel:+201001234567">\nCall Us\n</a>` },
    { type: "heading", level: 3, html: "الانتقال إلى جزء معين من الصفحة" },
    {
      type: "p",
      html: 'لدينا <code class="inline">&lt;h2 id="contact"&gt;Contact&lt;/h2&gt;</code> يمكن إنشاء رابط: <code class="inline">&lt;a href="#contact"&gt;Go to Contact&lt;/a&gt;</code>',
    },

    { type: "heading", level: 2, html: "الفصل الخامس عشر: المسارات Paths" },
    { type: "p", html: "من أهم الموضوعات التي يجب فهمها جيدًا. إذا كان لدينا:" },
    {
      type: "diagram",
      text: "project\n│\n├── index.html\n├── about.html\n│\n└── images\n    └── photo.jpg",
    },
    {
      type: "p",
      html: 'لإظهار الصورة من index.html: <code class="inline">&lt;img src="images/photo.jpg"&gt;</code> — يسمى Relative Path.',
    },
    {
      type: "p",
      html: 'للرجوع إلى المجلد السابق نستخدم <code class="inline">../</code>: <code class="inline">&lt;img src="../images/photo.jpg"&gt;</code>',
    },
    { type: "heading", level: 3, html: "Absolute URL" },
    { type: "code", lang: "html", code: `<a href="https://www.example.com/page">\nOpen Page\n</a>` },

    { type: "heading", level: 2, html: "الفصل السادس عشر: الصور Images" },
    {
      type: "p",
      html: 'نستخدم <code class="inline">&lt;img&gt;</code>: <code class="inline">&lt;img src="student.jpg" alt="Student"&gt;</code>',
    },
    { type: "p", html: "<b>src</b> يحدد مسار الصورة، و<b>alt</b> يحتوي وصفًا بديلًا لها:" },
    {
      type: "code",
      lang: "html",
      code: `<img\n    src="school.jpg"\n    alt="Students inside a classroom"\n>`,
    },
    {
      type: "p",
      muted: true,
      html: "alt مهم جدًا: يساعد في Accessibility، يظهر إذا فشل تحميل الصورة، ويساعد برامج قراءة الشاشة.",
    },
    {
      type: "p",
      html: 'تحديد عرض الصورة: <code class="inline">&lt;img src="photo.jpg" width="300" alt="Photo"&gt;</code> — لكن تصميم الأحجام عادة يتم بـ CSS.',
    },
    { type: "heading", level: 3, html: "figure و figcaption" },
    { type: "p", html: "إذا كانت الصورة تحتاج وصفًا:" },
    {
      type: "code",
      lang: "html",
      code: `<figure>\n\n    <img src="pyramids.jpg" alt="Pyramids of Giza">\n\n    <figcaption>\n        The Pyramids of Giza\n    </figcaption>\n\n</figure>`,
    },

    { type: "heading", level: 2, html: "الفصل السابع عشر: القوائم Lists" },
    { type: "heading", level: 3, html: "1. Unordered List" },
    { type: "code", lang: "html", code: `<ul>\n\n    <li>HTML</li>\n    <li>CSS</li>\n    <li>JavaScript</li>\n\n</ul>` },
    { type: "p", muted: true, html: "ul = Unordered List · li = List Item" },
    { type: "heading", level: 3, html: "2. Ordered List" },
    { type: "code", lang: "html", code: `<ol>\n\n    <li>Open VS Code</li>\n    <li>Create file</li>\n    <li>Write HTML</li>\n\n</ol>` },
    { type: "p", html: 'يمكن تحديد الرقم الذي تبدأ منه القائمة بـ <code class="inline">start</code>:' },
    { type: "code", lang: "html", code: `<ol start="5">\n\n    <li>HTML</li>\n    <li>CSS</li>\n\n</ol>` },
    { type: "p", html: 'ويمكن جعل الترتيب تنازليًا بـ <code class="inline">reversed</code>:' },
    { type: "code", lang: "html", code: `<ol reversed>\n\n    <li>Third</li>\n    <li>Second</li>\n    <li>First</li>\n\n</ol>` },
    { type: "heading", level: 3, html: "3. Description List" },
    { type: "p", html: "تستخدم لتعريف المصطلحات:" },
    {
      type: "code",
      lang: "html",
      code: `<dl>\n\n    <dt>HTML</dt>\n    <dd>Language used to create web pages.</dd>\n\n    <dt>CSS</dt>\n    <dd>Language used to style web pages.</dd>\n\n</dl>`,
    },
    { type: "p", muted: true, html: "dl = Description List · dt = Description Term · dd = Description Details" },
    { type: "heading", level: 3, html: "القوائم المتداخلة Nested Lists" },
    {
      type: "code",
      lang: "html",
      code: `<ul>\n\n    <li>\n        Frontend\n        <ul>\n            <li>HTML</li>\n            <li>CSS</li>\n        </ul>\n    </li>\n\n</ul>`,
    },

    { type: "heading", level: 2, html: "الفصل الثامن عشر: الجداول Tables" },
    { type: "p", html: 'نستخدم <code class="inline">&lt;table&gt;</code>:' },
    {
      type: "code",
      lang: "html",
      code: `<table>\n\n    <tr>\n        <th>Name</th>\n        <th>Grade</th>\n    </tr>\n\n    <tr>\n        <td>Ahmed</td>\n        <td>90</td>\n    </tr>\n\n    <tr>\n        <td>Sara</td>\n        <td>95</td>\n    </tr>\n\n</table>`,
    },
    {
      type: "p",
      muted: true,
      html: "<b>table</b> الجدول بالكامل · <b>tr</b> صف (Table Row) · <b>th</b> خلية عنوان (Table Header) · <b>td</b> خلية بيانات (Table Data)",
    },
    { type: "heading", level: 3, html: "caption" },
    { type: "code", lang: "html", code: `<table>\n    <caption>Students Results</caption>\n</table>` },
    { type: "heading", level: 3, html: "thead, tbody, tfoot" },
    { type: "code", lang: "html", filename: "thead", code: `<thead>\n    <tr>\n        <th>Name</th>\n        <th>Score</th>\n    </tr>\n</thead>` },
    { type: "code", lang: "html", filename: "tbody", code: `<tbody>\n    <tr>\n        <td>Ahmed</td>\n        <td>95</td>\n    </tr>\n</tbody>` },
    { type: "code", lang: "html", filename: "tfoot", code: `<tfoot>\n    <tr>\n        <td>Total</td>\n        <td>190</td>\n    </tr>\n</tfoot>` },
    {
      type: "p",
      html: 'دمج عمودين: <code class="inline">&lt;td colspan="2"&gt;Student Information&lt;/td&gt;</code> · دمج صفين: <code class="inline">&lt;td rowspan="2"&gt;HTML&lt;/td&gt;</code>',
    },
    { type: "heading", level: 3, html: "مثال كامل" },
    {
      type: "code",
      lang: "html",
      code: `<table>\n\n    <caption>Students</caption>\n\n    <thead>\n        <tr>\n            <th>Name</th>\n            <th>Subject</th>\n            <th>Grade</th>\n        </tr>\n    </thead>\n\n    <tbody>\n        <tr>\n            <td>Ahmed</td>\n            <td>HTML</td>\n            <td>90</td>\n        </tr>\n        <tr>\n            <td>Sara</td>\n            <td>HTML</td>\n            <td>95</td>\n        </tr>\n    </tbody>\n\n</table>`,
    },
    {
      type: "p",
      muted: true,
      html: "ملاحظة: شكل الجدول والألوان والحدود يتم التحكم فيها بصورة أفضل باستخدام CSS وليس HTML.",
    },

    { type: "heading", level: 2, html: "الفصل التاسع عشر: div و span" },
    { type: "heading", level: 3, html: "div" },
    { type: "p", html: "عنصر عام يستخدم لتجميع مجموعة من العناصر:" },
    { type: "code", lang: "html", code: `<div>\n\n    <h2>Student</h2>\n\n    <p>Name: Ahmed</p>\n\n    <p>Age: 16</p>\n\n</div>` },
    { type: "heading", level: 3, html: "span" },
    { type: "p", html: "يستخدم عادة لتحديد جزء صغير داخل النص:" },
    { type: "code", lang: "html", code: `<p>\nMy favorite language is\n<span>HTML</span>.\n</p>` },
    {
      type: "note",
      title: "الفرق ببساطة",
      html: "div يستخدم عادة لتجميع أقسام أو عناصر، وspan يستخدم داخل النصوص أو المحتوى الصغير.",
    },

    { type: "heading", level: 2, html: "الفصل العشرون: Semantic HTML" },
    { type: "p", html: "في الماضي كان المطورون يعتمدون على div لكل شيء:" },
    {
      type: "code",
      lang: "html",
      filename: "الطريقة القديمة",
      code: `<div class="header"></div>\n<div class="nav"></div>\n<div class="content"></div>\n<div class="footer"></div>`,
    },
    { type: "p", html: "لكن HTML توفر عناصر ذات معنى واضح:" },
    { type: "heading", level: 3, html: "header" },
    { type: "code", lang: "html", code: `<header>\n    <h1>My Website</h1>\n</header>` },
    { type: "heading", level: 3, html: "nav" },
    {
      type: "code",
      lang: "html",
      code: `<nav>\n    <a href="index.html">Home</a>\n    <a href="about.html">About</a>\n    <a href="contact.html">Contact</a>\n</nav>`,
    },
    { type: "heading", level: 3, html: "main" },
    { type: "code", lang: "html", code: `<main>\n    <h2>Welcome</h2>\n    <p>Main page content.</p>\n</main>` },
    { type: "p", muted: true, html: "يفضل أن يكون هناك main رئيسي واحد للصفحة." },
    { type: "heading", level: 3, html: "section" },
    { type: "code", lang: "html", code: `<section>\n    <h2>Our Services</h2>\n    <p>Web Development</p>\n</section>` },
    { type: "heading", level: 3, html: "article" },
    { type: "p", html: "يمثل محتوى مستقلًا مثل مقال أو خبر أو منشور:" },
    { type: "code", lang: "html", code: `<article>\n    <h2>Learn HTML</h2>\n    <p>HTML is easy to learn.</p>\n</article>` },
    { type: "heading", level: 3, html: "aside" },
    { type: "code", lang: "html", code: `<aside>\n    <h3>Related Articles</h3>\n</aside>` },
    { type: "heading", level: 3, html: "footer" },
    { type: "code", lang: "html", code: `<footer>\n    <p>Copyright 2026</p>\n</footer>` },
    { type: "heading", level: 3, html: "شكل صفحة Semantic HTML كاملة" },
    {
      type: "code",
      lang: "html",
      code: `<body>\n\n    <header>\n        <h1>Programming School</h1>\n    </header>\n\n    <nav>\n        <a href="#">Home</a>\n        <a href="#">Courses</a>\n        <a href="#">Contact</a>\n    </nav>\n\n    <main>\n        <section>\n            <h2>Our Courses</h2>\n            <article>\n                <h3>HTML Course</h3>\n                <p>Learn HTML from scratch.</p>\n            </article>\n        </section>\n    </main>\n\n    <footer>\n        <p>Copyright 2026</p>\n    </footer>\n\n</body>`,
    },
    {
      type: "p",
      muted: true,
      html: "لماذا نستخدمها؟ تجعل الكود أسهل في القراءة، توضح وظيفة كل جزء، تساعد محركات البحث، تساعد Accessibility، وتجعل المشروع أسهل في الصيانة.",
    },

    { type: "heading", level: 2, html: "الفصل الحادي والعشرون: الصوت Audio" },
    {
      type: "code",
      lang: "html",
      code: `<audio controls>\n    <source src="audio.mp3" type="audio/mpeg">\n    Your browser does not support audio.\n</audio>`,
    },
    {
      type: "p",
      muted: true,
      html: '<code class="inline">controls</code> إظهار أدوات التحكم · <code class="inline">autoplay</code> تشغيل تلقائي (قد تمنعه المتصفحات) · <code class="inline">muted</code> كتم الصوت · <code class="inline">loop</code> إعادة التشغيل تلقائيًا.',
    },

    { type: "heading", level: 2, html: "الفصل الثاني والعشرون: الفيديو Video" },
    {
      type: "code",
      lang: "html",
      code: `<video controls width="500">\n    <source src="lesson.mp4" type="video/mp4">\n    Your browser does not support video.\n</video>`,
    },
    { type: "p", html: 'يمكن تحديد صورة تظهر قبل التشغيل بـ <code class="inline">poster</code>:' },
    {
      type: "code",
      lang: "html",
      code: `<video\n    controls\n    width="500"\n    poster="video-cover.jpg"\n>\n    <source src="video.mp4" type="video/mp4">\n</video>`,
    },

    { type: "heading", level: 2, html: "الفصل الثالث والعشرون: iframe" },
    { type: "p", html: "يستخدم لعرض محتوى أو صفحة أخرى داخل الصفحة، مثل خرائط أو فيديوهات أو صفحات أخرى:" },
    {
      type: "code",
      lang: "html",
      code: `<iframe\n    src="https://example.com"\n    width="600"\n    height="400">\n</iframe>`,
    },
    { type: "p", muted: true, html: "ملاحظة: ليست كل المواقع تسمح بعرض صفحاتها داخل iframe." },

    { type: "heading", level: 2, html: "الفصل الرابع والعشرون: Forms" },
    {
      type: "p",
      html: 'تستخدم للحصول على بيانات من المستخدم: تسجيل الدخول، إنشاء الحساب، البحث، التواصل، الحجز. نستخدم <code class="inline">&lt;form&gt;&lt;/form&gt;</code>:',
    },
    { type: "code", lang: "html", code: `<form>\n\n    <label>Name</label>\n\n    <input type="text">\n\n</form>` },

    { type: "heading", level: 2, html: "الفصل الخامس والعشرون: input" },
    {
      type: "p",
      html: 'عنصر <code class="inline">&lt;input&gt;</code> يستقبل البيانات، ويختلف شكله ووظيفته حسب <code class="inline">type</code>:',
    },
    {
      type: "table",
      headers: ["Type", "مثال", "ملاحظة"],
      rows: [
        ["text", '<code class="inline">&lt;input type="text"&gt;</code>', "نص عادي"],
        ["password", '<code class="inline">&lt;input type="password"&gt;</code>', "يخفي الأحرف المكتوبة"],
        ["email", '<code class="inline">&lt;input type="email"&gt;</code>', "بريد إلكتروني"],
        ["number", '<code class="inline">&lt;input type="number"&gt;</code>', "أرقام فقط"],
        ["date", '<code class="inline">&lt;input type="date"&gt;</code>', "تاريخ"],
        ["color", '<code class="inline">&lt;input type="color"&gt;</code>', "منتقي ألوان"],
        ["range", '<code class="inline">&lt;input type="range"&gt;</code>', "شريط تمرير"],
        ["file", '<code class="inline">&lt;input type="file"&gt;</code>', "رفع ملف"],
        ["submit", '<code class="inline">&lt;input type="submit" value="Send"&gt;</code>', "إرسال النموذج"],
        ["hidden", '<code class="inline">&lt;input type="hidden" name="user_id" value="10"&gt;</code>', "قيمة غير ظاهرة للمستخدم"],
      ],
    },
    { type: "heading", level: 3, html: "Checkbox" },
    { type: "p", html: "تستخدم عندما يمكن اختيار أكثر من اختيار:" },
    {
      type: "code",
      lang: "html",
      code: `<input type="checkbox" name="skill" value="html">\nHTML\n\n<input type="checkbox" name="skill" value="css">\nCSS`,
    },
    { type: "heading", level: 3, html: "Radio Button" },
    {
      type: "p",
      html: 'تستخدم عندما يجب اختيار واحد فقط من مجموعة. لاحظ أن العنصرين لهما نفس <code class="inline">name="gender"</code> ولذلك يمكن اختيار واحد فقط:',
    },
    {
      type: "code",
      lang: "html",
      code: `<input type="radio" name="gender" value="male">\nMale\n\n<input type="radio" name="gender" value="female">\nFemale`,
    },

    { type: "heading", level: 2, html: "الفصل السادس والعشرون: Label" },
    { type: "p", html: "الأفضل ألا نكتب النص مباشرة بجوار الحقل:" },
    { type: "code", lang: "html", filename: "غير مفضّل", code: `Name:\n<input type="text">` },
    {
      type: "p",
      html: 'بل نستخدم label، وقيمة <code class="inline">for</code> يجب أن تطابق قيمة <code class="inline">id</code> في input — هذا مهم جدًا لـ Accessibility:',
    },
    {
      type: "code",
      lang: "html",
      filename: "الأفضل",
      code: `<label for="name">Name</label>\n\n<input\n    type="text"\n    id="name"\n>`,
    },

    { type: "heading", level: 2, html: "الفصل السابع والعشرون: name و value" },
    { type: "p", html: '<code class="inline">name</code> هو الاسم الذي تستخدمه البيانات عند إرسال النموذج:' },
    { type: "code", lang: "html", code: `<input\n    type="text"\n    name="username"\n>` },
    { type: "p", html: '<code class="inline">value</code> هي القيمة المرتبطة بالاختيار:' },
    { type: "code", lang: "html", code: `<input\n    type="radio"\n    name="gender"\n    value="male"\n>` },

    { type: "heading", level: 2, html: "الفصل الثامن والعشرون: placeholder" },
    { type: "code", lang: "html", code: `<input\n    type="text"\n    placeholder="Enter your name"\n>` },
    { type: "p", muted: true, html: "يظهر نص إرشادي داخل الحقل، لكن placeholder لا يغني عن label." },

    { type: "heading", level: 2, html: "الفصل التاسع والعشرون: قيود الإدخال" },
    {
      type: "p",
      html: '<code class="inline">required</code> يجعل الحقل مطلوبًا — لن يسمح المتصفح بإرسال النموذج إذا كان فارغًا:',
    },
    { type: "code", lang: "html", code: `<input\n    type="text"\n    required\n>` },
    { type: "p", html: '<code class="inline">maxlength</code> أقصى عدد أحرف، و<code class="inline">minlength</code> الحد الأدنى:' },
    { type: "code", lang: "html", code: `<input\n    type="text"\n    minlength="3"\n    maxlength="20"\n>` },
    { type: "p", html: '<code class="inline">min</code> و <code class="inline">max</code> للأرقام:' },
    { type: "code", lang: "html", code: `<input\n    type="number"\n    min="1"\n    max="100"\n>` },
    { type: "p", html: '<code class="inline">readonly</code> المستخدم يرى القيمة لكنه لا يستطيع تعديلها، و<code class="inline">disabled</code> يعطل الحقل تمامًا:' },
    { type: "code", lang: "html", code: `<input type="text" value="Ahmed" readonly>\n<input type="text" disabled>` },
    {
      type: "note",
      title: "الفرق بين readonly و disabled",
      items: [
        "readonly: الحقل ظاهر، يمكن تحديد النص، لا يمكن تعديل القيمة، ويتم إرسال القيمة عادة.",
        "disabled: الحقل معطل، لا يمكن التفاعل معه، ولا يتم إرسال قيمته مع النموذج.",
      ],
    },

    { type: "heading", level: 2, html: "الفصل الثلاثون: textarea و select" },
    { type: "p", html: "للكتابة متعددة الأسطر نستخدم textarea:" },
    {
      type: "code",
      lang: "html",
      code: `<label for="message">Message</label>\n\n<textarea\n    id="message"\n    name="message"\n    rows="5"\n    cols="30">\n</textarea>`,
    },
    { type: "p", html: "ولإنشاء قائمة اختيارات نستخدم select:" },
    {
      type: "code",
      lang: "html",
      code: `<label for="country">Country</label>\n\n<select id="country" name="country">\n\n    <option value="egypt">Egypt</option>\n\n    <option value="saudi" selected>Saudi Arabia</option>\n\n    <option value="uae">UAE</option>\n\n</select>`,
    },
    {
      type: "p",
      muted: true,
      html: '<code class="inline">selected</code> يجعل الاختيار محددًا افتراضيًا. يمكن استخدام <code class="inline">optgroup</code> لتقسيم الاختيارات لمجموعات.',
    },

    { type: "heading", level: 2, html: "الفصل الحادي والثلاثون: button, fieldset و legend" },
    {
      type: "p",
      html: '<code class="inline">&lt;button&gt;Click Me&lt;/button&gt;</code> — داخل Forms يفضل تحديد النوع submit أو button.',
    },
    { type: "p", html: "fieldset وlegend تستخدم لتجميع مجموعة من حقول Form:" },
    {
      type: "code",
      lang: "html",
      code: `<fieldset>\n\n    <legend>Personal Information</legend>\n\n    <label for="name">Name</label>\n\n    <input\n        id="name"\n        type="text"\n    >\n\n</fieldset>`,
    },

    { type: "heading", level: 3, html: "مثال Form كامل" },
    {
      type: "code",
      lang: "html",
      filename: "Registration Form",
      code: `<form>\n\n    <fieldset>\n\n        <legend>Registration Form</legend>\n\n        <label for="name">Name</label><br>\n        <input type="text" id="name" name="name" required><br><br>\n\n        <label for="email">Email</label><br>\n        <input type="email" id="email" name="email" required><br><br>\n\n        <label for="password">Password</label><br>\n        <input type="password" id="password" name="password" minlength="8" required><br><br>\n\n        <label for="country">Country</label><br>\n        <select id="country" name="country">\n            <option value="egypt">Egypt</option>\n            <option value="saudi">Saudi Arabia</option>\n        </select><br><br>\n\n        <label for="message">Message</label><br>\n        <textarea id="message" name="message" rows="5"></textarea><br><br>\n\n        <button type="submit">Register</button>\n\n    </fieldset>\n\n</form>`,
    },

    { type: "heading", level: 2, html: "الفصل الثاني والثلاثون: action, method و GET/POST" },
    {
      type: "p",
      html: '<code class="inline">&lt;form action="/register" method="post"&gt;</code> — action تحدد المكان الذي سترسل إليه البيانات، method تحدد طريقة الإرسال.',
    },
    {
      type: "p",
      html: 'GET تظهر البيانات غالبًا داخل URL، مناسبة للبحث والفلاتر. POST ترسل البيانات داخل Request Body، تستخدم في تسجيل الدخول وإنشاء الحساب.',
    },
    {
      type: "note",
      title: "ملاحظة مهمة",
      html: "POST وحدها لا تعني أن الاتصال آمن. أمان البيانات أثناء النقل يحتاج إلى HTTPS.",
    },

    { type: "heading", level: 2, html: "الفصل الثالث والثلاثون: HTML Entities والمسافات" },
    { type: "p", html: "بعض الرموز لها معنى خاص داخل HTML، فنستخدم لها Entities:" },
    {
      type: "table",
      headers: ["الرمز المطلوب", "نكتب"],
      rows: [
        ["&lt;", '<code class="inline">&amp;lt;</code>'],
        ["&gt;", '<code class="inline">&amp;gt;</code>'],
        ["&amp;", '<code class="inline">&amp;amp;</code>'],
        ["©", '<code class="inline">&amp;copy;</code>'],
      ],
    },
    {
      type: "p",
      muted: true,
      html: 'المتصفح يدمج المسافات المتكررة، ولإضافة Non-Breaking Space نستخدم <code class="inline">&amp;nbsp;</code> — لكن لا ينصح باستخدامها بكثرة لإنشاء التصميم؛ التصميم مهمة CSS.',
    },

    { type: "heading", level: 2, html: "الفصل الرابع والثلاثون: Block و Inline، Nesting" },
    { type: "p", html: "للتبسيط، بعض العناصر تبدأ في سطر جديد:" },
    { type: "chips", items: ["<div>", "<p>", "<h1>", "<section>", "<article>"] },
    { type: "p", html: "وهناك عناصر تُستخدم عادة داخل السطر:" },
    { type: "chips", items: ["<span>", "<a>", "<strong>", "<em>"] },
    { type: "p", muted: true, html: "لكن طريقة العرض النهائية يمكن تغييرها باستخدام CSS." },
    { type: "p", html: "يمكن وضع عناصر داخل عناصر أخرى (Nesting)، وقاعدة مهمة: آخر عنصر تم فتحه يجب إغلاقه أولًا:" },
    { type: "code", lang: "html", filename: "صحيح", code: `<p>\n    I am learning\n    <strong>HTML</strong>\n</p>` },

    { type: "heading", level: 2, html: "الفصل الخامس والثلاثون: details, progress و meter" },
    { type: "p", html: "يمكن إنشاء محتوى قابل للفتح والإغلاق بـ details وsummary:" },
    {
      type: "code",
      lang: "html",
      code: `<details>\n\n    <summary>\n        What is HTML?\n    </summary>\n\n    <p>\n        HTML is a markup language.\n    </p>\n\n</details>`,
    },
    { type: "code", lang: "html", filename: "progress", code: `<progress\n    value="70"\n    max="100">\n</progress>` },
    { type: "code", lang: "html", filename: "meter", code: `<meter\n    value="8"\n    min="0"\n    max="10">\n</meter>` },
    {
      type: "note",
      title: "الفرق بين progress و meter",
      html: "progress تعبر عن تقدم مهمة (مثل تحميل 70%). meter تعبر عن قياس أو قيمة داخل نطاق معروف (مثل 8 من 10).",
    },

    { type: "heading", level: 2, html: "الفصل السادس والثلاثون: SEO و Accessibility" },
    { type: "p", html: "داخل head يمكن إضافة وصف للصفحة تستخدمه محركات البحث:" },
    { type: "code", lang: "html", code: `<meta\n    name="description"\n    content="Learn HTML from scratch">` },
    {
      type: "p",
      html: "من أهم ممارسات SEO: كتابة title واضح، Meta Description مناسبة، ترتيب headings منطقيًا، استخدام Semantic HTML، كتابة alt للصور، وتحديد لغة الصفحة.",
    },
    {
      type: "p",
      html: "Accessibility تعني جعل الموقع أسهل للجميع، بما فيهم مستخدمو Screen Readers: استخدام alt مع الصور، ربط label بالحقل عبر for/id، استخدام Semantic Elements، وترتيب العناوين منطقيًا (h1 ثم h2 ثم h3).",
    },

    { type: "heading", level: 2, html: "الفصل السابع والثلاثون: أخطاء شائعة" },
    {
      type: "p",
      html: 'نسيان Closing Tag: <code class="inline">&lt;p&gt;Hello</code> ← الأفضل <code class="inline">&lt;p&gt;Hello&lt;/p&gt;</code>',
    },
    {
      type: "p",
      html: 'كتابة المسار بصورة خاطئة: <code class="inline">&lt;img src="student.jpg"&gt;</code> خطأ إذا لم تكن الصورة بجانب الملف ← الصحيح <code class="inline">&lt;img src="images/student.jpg" alt="Student"&gt;</code>',
    },
    { type: "p", html: "استخدام أكثر من عنصر بنفس id — استخدم class للعناصر المتكررة، واحفظ id للعناصر الفريدة فقط." },
    { type: "p", muted: true, html: "لا تستخدم br لإنشاء المسافات بين أجزاء التصميم، ولا تستخدم عدم كتابة alt — التصميم مهمة CSS وليس HTML." },

    { type: "heading", level: 2, html: "أهم العناصر التي يجب حفظها" },
    { type: "chips", groupTitle: "هيكل الصفحة", items: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "<body>"] },
    { type: "chips", groupTitle: "النصوص", items: ["h1–h6", "<p>", "<br>", "<hr>", "<strong>", "<em>", "<mark>", "<small>", "<sub>", "<sup>"] },
    { type: "chips", groupTitle: "الروابط والصور", items: ["<a>", "<img>", "<figure>", "<figcaption>"] },
    { type: "chips", groupTitle: "القوائم", items: ["<ul>", "<ol>", "<li>", "<dl>", "<dt>", "<dd>"] },
    { type: "chips", groupTitle: "الجداول", items: ["<table>", "<tr>", "<th>", "<td>", "<thead>", "<tbody>", "<tfoot>", "<caption>"] },
    { type: "chips", groupTitle: "Semantic HTML", items: ["<header>", "<nav>", "<main>", "<section>", "<article>", "<aside>", "<footer>"] },
    { type: "chips", groupTitle: "Forms", items: ["<form>", "<label>", "<input>", "<textarea>", "<select>", "<option>", "<button>", "<fieldset>", "<legend>"] },
    { type: "chips", groupTitle: "Multimedia", items: ["<audio>", "<video>", "<source>", "<iframe>"] },

    { type: "heading", level: 2, html: "تدريبات عملية" },
    {
      type: "exercises",
      items: [
        "أنشئ صفحة فيها اسمك كعنوان رئيسي، عمرك في فقرة، مدرستك، هواياتك في قائمة، صورة، ورابط لـ Google.",
        "أنشئ جدولًا يحتوي اسم الطالب والمادة والدرجة، بخمس نتائج على الأقل.",
        "أنشئ Registration Form فيه الاسم، البريد الإلكتروني، كلمة المرور، والعمر — واجعل الحقول المهمة required.",
        "أنشئ موقعًا من ثلاث صفحات (index.html, about.html, contact.html) مع Navbar للتنقل بينها.",
      ],
    },
  ],
};

export default article;
