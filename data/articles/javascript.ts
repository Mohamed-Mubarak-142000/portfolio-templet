import type { Article } from "@/types/article";

const article: Article = {
  slug: "javascript",
  title: "JavaScript from Scratch",
  arabicTitle: "شرح JavaScript بالتفصيل",
  description:
    "من 'ما هي JavaScript؟' إلى مشروع To-Do كامل وأسئلة مراجعة — دليل شامل لتعلّم JavaScript من الصفر.",
  emoji: "⚡",
  accent: "amber",
  blocks: [
    { type: "heading", level: 2, html: "الفصل الأول: ما هي JavaScript ولماذا نحتاجها" },
    {
      type: "p",
      html: "HTML هو الهيكل الخرساني للمنزل، CSS هو الديكور، و<b>JavaScript</b> هو الكهرباء والأبواب المتحركة: هو الذي يشغّل الأنوار عند الضغط على مفتاح، ويفتح البابا الأوتوماتيكي عند اقترابك.",
    },
    {
      type: "p",
      html: "بدون JavaScript، صفحة الويب تكون ثابتة: لا يمكنك الضغط على زر فيحدث شيء، ولا التحقق من نموذج، ولا إظهار/إخفاء عنصر عند الطلب.",
    },
    {
      type: "code",
      lang: "html",
      code: `<button onclick="alert('مرحبًا بك في JavaScript!')">اضغط هنا</button>`,
    },
    {
      type: "p",
      muted: true,
      html: 'عند الضغط على هذا الزر تظهر رسالة تنبيه. هذا سلوك تفاعلي بسيط، وهو ما تفعله JavaScript: تجعل الصفحة "تستجيب".',
    },
    {
      type: "note",
      title: "باختصار",
      html: "HTML = البنية · CSS = المظهر · JavaScript = التفاعل والسلوك.",
    },

    { type: "heading", level: 2, html: "الفصل الثاني: كيف نربط JavaScript بصفحة HTML" },
    { type: "heading", level: 3, html: "الطريقة الأولى: كود مباشر داخل الصفحة" },
    {
      type: "p",
      html: 'نضع الكود داخل وسم <code class="inline">&lt;script&gt;</code> قبل نهاية <code class="inline">&lt;/body&gt;</code> مباشرة:',
    },
    {
      type: "code",
      lang: "html",
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>صفحتي</title>
</head>
<body>
  <h1>مرحبًا بكم</h1>

  <script>
    console.log("الصفحة جاهزة");
  </script>
</body>
</html>`,
    },
    { type: "heading", level: 3, html: "الطريقة الثانية: ملف خارجي" },
    {
      type: "p",
      html: 'في المشاريع الحقيقية، نكتب JavaScript في ملف منفصل بامتداد <code class="inline">.js</code>، ونربطه بالصفحة عبر خاصية <code class="inline">src</code>:',
    },
    {
      type: "code",
      lang: "html",
      filename: "index.html",
      code: `<body>
  <h1>مرحبًا بكم</h1>

  <script src="script.js"></script>
</body>
</html>`,
    },
    {
      type: "code",
      lang: "js",
      filename: "script.js",
      code: `// هذا محتوى ملف script.js
console.log("الصفحة جاهزة");`,
    },
    { type: "heading", level: 3, html: "لماذا نضع &lt;script&gt; في نهاية body؟" },
    {
      type: "p",
      html: "لأن المتصفح يقرأ الصفحة من الأعلى للأسفل. إذا وضعناه في الأعلى وكان الكود يتعامل مع عنصر HTML، فإن هذا العنصر لن يكون موجودًا بعد.",
    },
    { type: "heading", level: 3, html: "خاصية defer" },
    {
      type: "p",
      html: 'إذا كنت تريد وضع &lt;script&gt; داخل &lt;head&gt; (شائع في المشاريع الحديثة)، استخدم <code class="inline">defer</code>:',
    },
    {
      type: "code",
      lang: "html",
      code: `<head>
  <meta charset="UTF-8">
  <title>صفحتي</title>
  <script src="script.js" defer></script>
</head>
<body>
  <h1>مرحبًا بكم</h1>
</body>
</html>`,
    },
    {
      type: "p",
      muted: true,
      html: "defer تخبر المتصفح: حمّل هذا الملف في الخلفية أثناء بناء الصفحة، ولا تنفّذ الكود إلا بعد اكتمال بناء HTML بالكامل.",
    },
    {
      type: "note",
      title: "الفرق بين وضع <script> في نهاية body وبين defer في head",
      items: [
        "بدون defer: المتصفح يتوقف عن البناء عند السكربت، ينزّله، ينفّذه، ثم يستمر. لذلك نضعه آخر الصفحة.",
        "مع defer: المتصفح يبني الصفحة وينزّل السكربت بالتوازي، وينفّذ الكود فقط بعد اكتمال البناء — أسرع وأكثر أمانًا.",
      ],
    },

    { type: "heading", level: 2, html: "الفصل الثالث: المتغيرات (Variables)" },
    {
      type: "p",
      html: 'المتغير هو "صندوق" له اسم، نضع بداخله قيمة نستخدمها لاحقًا. في JavaScript ثلاث طرق: <code class="inline">var</code>، <code class="inline">let</code>، <code class="inline">const</code>.',
    },
    { type: "heading", level: 3, html: "let: يمكن تغيير قيمته" },
    {
      type: "code",
      lang: "js",
      code: `let age = 20;
age = 21; // مسموح، أعدنا تعيين القيمة
console.log(age); // 21`,
    },
    { type: "heading", level: 3, html: "const: ثابت، لا يتغير" },
    {
      type: "code",
      lang: "js",
      code: `const name = "أحمد";
name = "سارة"; // خطأ! Uncaught TypeError: Assignment to constant variable.`,
    },
    { type: "heading", level: 3, html: "var: الطريقة القديمة" },
    {
      type: "code",
      lang: "js",
      code: `var city = "الرياض";
var city = "جدة"; // مسموح، var يقبل إعادة التعريف أيضًا
console.log(city); // جدة`,
    },
    { type: "heading", level: 3, html: "الفرق العملي في الـ Scope" },
    {
      type: "code",
      lang: "js",
      code: `if (true) {
  var x = 10;
  let y = 20;
}

console.log(x); // 10 -- var يتجاوز حدود { }
console.log(y); // خطأ: y is not defined -- let محصور داخل { } فقط`,
    },
    {
      type: "p",
      muted: true,
      html: "var نطاقه الدالة كلها (Function Scope)، بينما let وconst نطاقهما الكتلة { } فقط (Block Scope) — لهذا var أكثر عرضة للأخطاء.",
    },
    {
      type: "note",
      title: "الفرق بين var, let, const",
      items: [
        "var: نطاقه الدالة كاملة، يمكن إعادة تعريفه، قديم ويُفضَّل تجنبه.",
        "let: نطاقه الكتلة { }، يمكن تغيير قيمته.",
        "const: نطاقه الكتلة { }، لا يمكن تغيير قيمته بعد التعريف.",
      ],
    },
    {
      type: "p",
      muted: true,
      html: "<b>القاعدة العملية:</b> استخدم const دائمًا إلا إذا كنت متأكدًا أن القيمة ستتغير، فاستخدم let. تجنّب var تمامًا.",
    },

    { type: "heading", level: 2, html: "الفصل الرابع: أنواع البيانات الأساسية" },
    {
      type: "code",
      lang: "js",
      code: `let firstName = "محمد";        // String
let age = 25;                  // Number
let isStudent = true;          // Boolean
let colors = ["أحمر", "أزرق"]; // Array
let person = { name: "علي" };  // Object
let empty = null;               // null
let notSet;                     // undefined`,
    },
    { type: "heading", level: 3, html: "التحقق من نوع القيمة بـ typeof" },
    {
      type: "code",
      lang: "js",
      code: `console.log(typeof firstName);  // "string"
console.log(typeof age);        // "number"
console.log(typeof isStudent);  // "boolean"
console.log(typeof colors);     // "object"
console.log(typeof person);     // "object"
console.log(typeof notSet);     // "undefined"`,
    },
    {
      type: "p",
      muted: true,
      html: 'ملاحظة: typeof null تُعطي "object" وليس "null" — خلل تاريخي قديم في اللغة معروف لدى كل المبرمجين.',
    },
    { type: "heading", level: 3, html: "الفرق بين null و undefined" },
    {
      type: "code",
      lang: "js",
      code: `let a;
console.log(a); // undefined (لم نضع قيمة)

let b = null;
console.log(b); // null (وضعنا فراغ عمدًا)`,
    },
    {
      type: "note",
      title: "الفرق بين null و undefined",
      html: 'undefined: المتغير مُعرَّف ولكن لم يُعطَ قيمة بعد (تضعها JavaScript تلقائيًا). null: وضعنا "لا قيمة" قصدًا بأنفسنا.',
    },

    { type: "heading", level: 2, html: "الفصل الخامس: العوامل (Operators)" },
    { type: "heading", level: 3, html: "العوامل الحسابية" },
    {
      type: "code",
      lang: "js",
      code: `console.log(10 + 5); // 15
console.log(10 - 5); // 5
console.log(10 * 5); // 50
console.log(10 / 5); // 2
console.log(10 % 3); // 1
console.log(2 ** 3); // 8`,
    },
    { type: "heading", level: 3, html: "عوامل المقارنة" },
    {
      type: "code",
      lang: "js",
      code: `console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 >= 10); // true
console.log(10 <= 9);  // false`,
    },
    { type: "heading", level: 3, html: "== مقابل ===" },
    {
      type: "code",
      lang: "js",
      code: `console.log(5 == "5");  // true  -- يحوّل النوع تلقائيًا
console.log(5 === "5"); // false -- يقارن القيمة والنوع معًا`,
    },
    {
      type: "note",
      title: "الفرق بين == و ===",
      html: "== (تساوي فضفاض) يحوّل النوعين قبل المقارنة، فيعطي نتائج غير متوقعة. === (تساوي صارم) يقارن القيمة والنوع بدون تحويل. القاعدة: استخدم === و!== دائمًا.",
    },
    { type: "heading", level: 3, html: "العوامل المنطقية" },
    {
      type: "code",
      lang: "js",
      code: `let age = 20;
let hasID = true;

console.log(age >= 18 && hasID); // true
console.log(age < 18 || hasID);  // true
console.log(!hasID);             // false`,
    },

    { type: "heading", level: 2, html: "الفصل السادس: الجمل الشرطية" },
    { type: "heading", level: 3, html: "if / else if / else" },
    {
      type: "code",
      lang: "js",
      code: `let score = 75;

if (score >= 90) {
  console.log("ممتاز");
} else if (score >= 60) {
  console.log("ناجح");
} else {
  console.log("راسب");
}
// النتيجة: ناجح`,
    },
    {
      type: "p",
      muted: true,
      html: "الكود يفحص الشروط بالترتيب من الأعلى، وينفّذ أول شرط صحيح فقط، ثم يتوقف.",
    },
    { type: "heading", level: 3, html: "switch" },
    {
      type: "code",
      lang: "js",
      code: `let day = 3;
let dayName;

switch (day) {
  case 1:
    dayName = "الأحد";
    break;
  case 2:
    dayName = "الاثنين";
    break;
  case 3:
    dayName = "الثلاثاء";
    break;
  default:
    dayName = "يوم غير معروف";
}

console.log(dayName); // الثلاثاء`,
    },
    {
      type: "p",
      muted: true,
      html: "كلمة break مهمة جدًا: توقف تنفيذ switch بعد إيجاد الحالة المطابقة. نسيانها ينتقل للحالة التالية أيضًا.",
    },
    {
      type: "note",
      title: "الفرق بين if/else و switch",
      html: "if/else مناسب للشروط المعقدة والمقارنات. switch مناسب لمقارنة متغيّر واحد بعدة قيم ثابتة.",
    },

    { type: "heading", level: 2, html: "الفصل السابع: الحلقات التكرارية" },
    { type: "heading", level: 3, html: "حلقة for" },
    {
      type: "code",
      lang: "js",
      code: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}
// تطبع: 1 2 3 4 5`,
    },
    { type: "heading", level: 3, html: "حلقة while" },
    {
      type: "code",
      lang: "js",
      code: `let fruits = ["تفاح", "موز", "عنب"];
let i = 0;

while (i < fruits.length) {
  console.log(fruits[i]);
  i++;
}
// تطبع: تفاح موز عنب`,
    },
    {
      type: "note",
      title: "الفرق بين for و while",
      html: "for: نعرف مسبقًا عدد مرات التكرار. while: التكرار يعتمد على شرط قد لا نعرف عدد مرات تحققه مسبقًا.",
    },

    { type: "heading", level: 2, html: "الفصل الثامن: الدوال (Functions)" },
    { type: "heading", level: 3, html: "Function Declaration" },
    {
      type: "code",
      lang: "js",
      code: `function greet(name) {
  return "مرحبًا " + name;
}

console.log(greet("سارة")); // مرحبًا سارة`,
    },
    { type: "heading", level: 3, html: "Function Expression" },
    {
      type: "code",
      lang: "js",
      code: `const greet2 = function(name) {
  return "أهلًا " + name;
};

console.log(greet2("خالد")); // أهلًا خالد`,
    },
    { type: "heading", level: 3, html: "Arrow Function" },
    {
      type: "code",
      lang: "js",
      code: `const greet3 = (name) => {
  return "سلام " + name;
};

const greet4 = name => "سلام " + name;

console.log(greet3("منى"));  // سلام منى
console.log(greet4("عمر"));  // سلام عمر`,
    },
    { type: "heading", level: 3, html: "مفهوم return" },
    {
      type: "code",
      lang: "js",
      code: `function addOne(num) {
  num + 1; // بدون return
}
console.log(addOne(5)); // undefined

function addOneFixed(num) {
  return num + 1;
}
console.log(addOneFixed(5)); // 6`,
    },
    {
      type: "note",
      title: "الفرق بين الثلاثة",
      items: [
        "Function Declaration: يمكن استدعاؤها قبل تعريفها في الكود (Hoisting).",
        "Function Expression: تُخزَّن داخل متغير، ولا تُستدعى قبل سطر تعريفها.",
        "Arrow Function: صيغة أقصر لـ function expression، شائعة جدًا في الكود الحديث.",
      ],
    },

    { type: "heading", level: 2, html: "الفصل التاسع: المصفوفات وأهم Array Methods" },
    {
      type: "code",
      lang: "js",
      code: `let fruits = ["تفاح", "موز", "عنب"];
console.log(fruits[0]); // تفاح (العدّ يبدأ من الصفر)`,
    },
    { type: "heading", level: 3, html: "push — إضافة عنصر في النهاية" },
    {
      type: "code",
      lang: "js",
      code: `fruits.push("فراولة");
console.log(fruits); // ["تفاح", "موز", "عنب", "فراولة"]`,
    },
    { type: "heading", level: 3, html: "pop — حذف آخر عنصر" },
    {
      type: "code",
      lang: "js",
      code: `fruits.pop();
console.log(fruits); // ["تفاح", "موز", "عنب"]`,
    },
    { type: "heading", level: 3, html: "length — عدد العناصر" },
    {
      type: "code",
      lang: "js",
      code: `console.log(fruits.length); // 3`,
    },
    { type: "heading", level: 3, html: "forEach — تنفيذ كود لكل عنصر" },
    {
      type: "code",
      lang: "js",
      code: `fruits.forEach(function(fruit) {
  console.log(fruit);
});
// تطبع: تفاح موز عنب`,
    },
    { type: "heading", level: 3, html: "map — مصفوفة جديدة بعد تعديل كل عنصر" },
    {
      type: "code",
      lang: "js",
      code: `let upperFruits = fruits.map(function(fruit) {
  return fruit.toUpperCase();
});
console.log(upperFruits);`,
    },
    { type: "heading", level: 3, html: "filter — مصفوفة جديدة بعناصر تحقق شرطًا" },
    {
      type: "code",
      lang: "js",
      code: `let longFruits = fruits.filter(function(fruit) {
  return fruit.length > 3;
});
console.log(longFruits);`,
    },
    {
      type: "note",
      title: "الفرق بين forEach و map و filter",
      html: "forEach: ينفّذ كودًا لكل عنصر بدون إرجاع مصفوفة. map: يُرجع مصفوفة جديدة بنفس العدد بعد التعديل. filter: يُرجع مصفوفة جديدة بالعناصر التي حققت الشرط فقط.",
    },

    { type: "heading", level: 2, html: "الفصل العاشر: الكائنات (Objects)" },
    {
      type: "code",
      lang: "js",
      code: `let student = {
  name: "خالد",
  age: 22,
  isGraduated: false
};`,
    },
    { type: "heading", level: 3, html: "الوصول للخصائص: Dot Notation" },
    {
      type: "code",
      lang: "js",
      code: `console.log(student.name); // خالد
console.log(student.age);  // 22`,
    },
    { type: "heading", level: 3, html: "الوصول للخصائص: Bracket Notation" },
    {
      type: "code",
      lang: "js",
      code: `console.log(student["name"]); // خالد`,
    },
    { type: "heading", level: 3, html: "تعديل خاصية أو إضافة خاصية جديدة" },
    {
      type: "code",
      lang: "js",
      code: `student.age = 23;          // تعديل قيمة موجودة
student.city = "الرياض";   // إضافة خاصية جديدة

console.log(student);
// { name: "خالد", age: 23, isGraduated: false, city: "الرياض" }`,
    },
    {
      type: "note",
      title: "الفرق بين dot notation و bracket notation",
      html: 'student.name أسهل وأقصر لكنها لا تعمل مع اسم خاصية فيه مسافة أو مخزّن في متغير. student["name"] تعمل دائمًا، وهي الوحيدة إن كان اسم الخاصية نفسه مخزّنًا في متغير.',
    },

    { type: "heading", level: 2, html: "الفصل الحادي عشر: مقدمة إلى DOM" },
    {
      type: "p",
      html: '<b>DOM</b> (Document Object Model) هو تمثيل صفحة HTML كـ"شجرة" من العناصر، تستطيع JavaScript الوصول إليها وتعديلها بعد تحميل الصفحة — الجسر الذي يربط كود JavaScript بعناصر HTML التي تراها على الشاشة.',
    },
    {
      type: "code",
      lang: "html",
      code: `<p id="message">مرحبًا</p>
<p class="note">ملاحظة أولى</p>
<p class="note">ملاحظة ثانية</p>`,
    },
    { type: "heading", level: 3, html: "document.getElementById" },
    {
      type: "code",
      lang: "js",
      code: `let msg = document.getElementById("message");
console.log(msg); // <p id="message">مرحبًا</p>`,
    },
    { type: "heading", level: 3, html: "document.querySelector" },
    {
      type: "code",
      lang: "js",
      code: `let firstNote = document.querySelector(".note");
console.log(firstNote); // أول عنصر فقط`,
    },
    { type: "heading", level: 3, html: "document.querySelectorAll" },
    {
      type: "code",
      lang: "js",
      code: `let allNotes = document.querySelectorAll(".note");
console.log(allNotes); // NodeList فيه العنصرين معًا`,
    },
    {
      type: "note",
      title: "الفرق بين الثلاثة",
      items: [
        "getElementById: يبحث بالـ id فقط، يُرجع عنصرًا واحدًا (أسرع إن كان لديك id).",
        "querySelector: يبحث بأي selector من CSS، يُرجع أول عنصر مطابق فقط.",
        "querySelectorAll: يبحث بأي selector، يُرجع كل العناصر المطابقة كقائمة.",
      ],
    },

    { type: "heading", level: 2, html: "الفصل الثاني عشر: تعديل الصفحة عبر DOM" },
    { type: "heading", level: 3, html: "textContent مقابل innerHTML" },
    {
      type: "code",
      lang: "js",
      code: `let msg = document.getElementById("message");

msg.textContent = "نص جديد";               // نص عادي فقط
msg.innerHTML = "<strong>نص عريض</strong>"; // ينفّذ HTML فعليًا`,
    },
    {
      type: "note",
      title: "الفرق بين textContent و innerHTML",
      html: "textContent يعامل كل شيء كنص عادي فقط، أكثر أمانًا. innerHTML يقرأ ما تكتبه كـ HTML فعلي وينفّذه — مفيد لكن خطير مع نص كتبه المستخدم مباشرة.",
    },
    { type: "heading", level: 3, html: "تعديل style" },
    {
      type: "code",
      lang: "js",
      code: `msg.style.color = "red";
msg.style.fontSize = "20px";
msg.style.backgroundColor = "yellow";`,
    },
    {
      type: "p",
      muted: true,
      html: "خصائص CSS التي فيها شرطة مثل font-size تُكتب في JS بصيغة camelCase: fontSize.",
    },
    { type: "heading", level: 3, html: "setAttribute و getAttribute" },
    {
      type: "code",
      lang: "js",
      code: `msg.setAttribute("title", "توضيح إضافي");
console.log(msg.getAttribute("title")); // "توضيح إضافي"`,
    },

    { type: "heading", level: 2, html: "الفصل الثالث عشر: التعامل مع Classes عبر JS" },
    {
      type: "code",
      lang: "js",
      code: `let box = document.getElementById("box");

box.classList.add("active");    // إضافة كلاس
box.classList.remove("active"); // حذف كلاس
box.classList.toggle("active"); // يبدّل بين الحالتين`,
    },
    { type: "heading", level: 3, html: "مثال عملي: تفعيل/تعطيل الوضع الليلي" },
    {
      type: "code",
      lang: "html",
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>الوضع الليلي</title>
  <style>
    body { transition: 0.3s; }
    .dark-mode { background-color: #222; color: white; }
  </style>
</head>
<body>
  <h1>مرحبًا بكم</h1>
  <button id="darkModeBtn">تبديل الوضع الليلي</button>

  <script>
    let btn = document.getElementById("darkModeBtn");

    btn.addEventListener("click", function() {
      document.body.classList.toggle("dark-mode");
    });
  </script>
</body>
</html>`,
    },
    {
      type: "p",
      muted: true,
      html: "استخدمنا هنا addEventListener لربط الضغط بتبديل الكلاس — نشرحها بالتفصيل في الفصل القادم. لاحظ كيف يبدّل classList.toggle بين تشغيل وإيقاف الوضع الليلي.",
    },

    { type: "heading", level: 2, html: "الفصل الرابع عشر: الأحداث (Events)" },
    {
      type: "p",
      html: "الحدث هو أي فعل يقوم به المستخدم أو يحدث في الصفحة: ضغطة، تمرير الفأرة، كتابة، إرسال نموذج...",
    },
    { type: "heading", level: 3, html: "addEventListener" },
    {
      type: "code",
      lang: "js",
      code: `let btn = document.getElementById("myBtn");

btn.addEventListener("click", function() {
  console.log("تم الضغط على الزر");
});`,
    },
    { type: "heading", level: 3, html: "أشهر الأحداث" },
    {
      type: "code",
      lang: "js",
      code: `// click
btn.addEventListener("click", function() {
  console.log("ضغطة!");
});

// mouseover
btn.addEventListener("mouseover", function() {
  console.log("الفأرة فوق الزر");
});

// input
let inputField = document.getElementById("myInput");
inputField.addEventListener("input", function() {
  console.log("القيمة الحالية:", inputField.value);
});

// submit
let form = document.querySelector("form");
form.addEventListener("submit", function() {
  console.log("تم إرسال النموذج");
});`,
    },
    { type: "heading", level: 3, html: "Event Object و preventDefault()" },
    {
      type: "code",
      lang: "js",
      code: `form.addEventListener("submit", function(event) {
  event.preventDefault(); // يمنع إعادة تحميل الصفحة
  console.log("تم إرسال النموذج بدون إعادة تحميل");
});`,
    },
    {
      type: "p",
      muted: true,
      html: "بدون event.preventDefault()، الإرسال الافتراضي للنموذج يعيد تحميل الصفحة، وهو ما لا نريده غالبًا عند التحقق من البيانات بـ JavaScript أولًا.",
    },

    { type: "heading", level: 2, html: "الفصل الخامس عشر: مثال متكامل — عداد بسيط" },
    {
      type: "p",
      html: "مثال جاهز يجمع بين DOM والأحداث والمتغيرات، جرّبه بنفسك بنسخه في ملف HTML.",
    },
    {
      type: "code",
      lang: "html",
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>عداد بسيط</title>
</head>
<body>
  <h1 id="counterValue">0</h1>
  <button id="increaseBtn">+</button>
  <button id="decreaseBtn">-</button>

  <script>
    let count = 0;

    let counterDisplay = document.getElementById("counterValue");
    let increaseBtn = document.getElementById("increaseBtn");
    let decreaseBtn = document.getElementById("decreaseBtn");

    increaseBtn.addEventListener("click", function() {
      count++;
      counterDisplay.textContent = count;
    });

    decreaseBtn.addEventListener("click", function() {
      count--;
      counterDisplay.textContent = count;
    });
  </script>
</body>
</html>`,
    },
    {
      type: "p",
      muted: true,
      html: "نخزّن العدد الحالي في متغير count. عند الضغط على + نزيد القيمة ونحدّث النص المعروض، وعند - نقلل القيمة ونحدّث النص أيضًا.",
    },

    { type: "heading", level: 2, html: "الفصل السادس عشر: التعامل مع Forms بجافاسكريبت" },
    { type: "heading", level: 3, html: "قراءة قيمة input بـ .value" },
    {
      type: "code",
      lang: "html",
      code: `<input type="text" id="username" placeholder="اكتب اسمك">`,
    },
    {
      type: "code",
      lang: "js",
      code: `let usernameInput = document.getElementById("username");
console.log(usernameInput.value);`,
    },
    { type: "heading", level: 3, html: "الاستماع لحدث submit ومنع الإرسال الافتراضي" },
    {
      type: "codegroup",
      files: [
        {
          lang: "html",
          code: `<form id="myForm">\n  <input type="text" id="username" placeholder="اكتب اسمك">\n  <button type="submit">إرسال</button>\n</form>\n<p id="errorMsg"></p>`,
        },
        {
          lang: "js",
          code: `let form = document.getElementById("myForm");
let usernameInput = document.getElementById("username");
let errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  if (usernameInput.value === "") {
    errorMsg.textContent = "الحقل لا يمكن أن يكون فارغًا";
  } else {
    errorMsg.textContent = "";
    console.log("تم إرسال الاسم:", usernameInput.value);
  }
});`,
        },
      ],
    },
    {
      type: "p",
      muted: true,
      html: "جرّب تبويب Output واضغط إرسال بدون كتابة اسم لترى رسالة الخطأ فعليًا.",
    },
    {
      type: "p",
      muted: true,
      html: "نموذج تحقق بسيط: إن كان الحقل فارغًا نعرض رسالة خطأ، وإن لم يكن فارغًا نمسح الرسالة ونستخدم القيمة.",
    },

    { type: "heading", level: 2, html: "الفصل السابع عشر: أخطاء شائعة في JavaScript" },
    { type: "heading", level: 3, html: "الخطأ 1: الخلط بين = و==" },
    {
      type: "code",
      lang: "js",
      code: `let age = 18;

if (age = 20) { // خطأ! هذا تعيين، ليس مقارنة
  console.log("العمر 20");
}`,
    },
    { type: "p", muted: true, html: "الصحيح:" },
    {
      type: "code",
      lang: "js",
      code: `if (age === 20) {
  console.log("العمر 20");
}`,
    },
    { type: "heading", level: 3, html: "الخطأ 2: الخلط بين == و===" },
    {
      type: "code",
      lang: "js",
      code: `console.log(0 == "");    // true  -- تحويل تلقائي مربك
console.log(0 === "");   // false -- مقارنة دقيقة وواضحة`,
    },
    { type: "heading", level: 3, html: "الخطأ 3: استخدام var بدل let/const" },
    {
      type: "code",
      lang: "js",
      code: `for (var i = 0; i < 3; i++) {
  // ...
}
console.log(i); // 3 -- ما زال i موجودًا خارج الحلقة!`,
    },
    { type: "heading", level: 3, html: "الخطأ 4: الوصول لعنصر HTML قبل تحميله" },
    {
      type: "code",
      lang: "html",
      code: `<head>
  <script>
    let btn = document.getElementById("myBtn"); // الزر غير موجود بعد!
    console.log(btn); // null
  </script>
</head>
<body>
  <button id="myBtn">اضغط</button>
</body>`,
    },
    {
      type: "p",
      muted: true,
      html: "الصحيح: ضع &lt;script&gt; في نهاية body، أو استخدم defer.",
    },
    { type: "heading", level: 3, html: "الخطأ 5: تعديل عنصر غير موجود (نتيجة null)" },
    {
      type: "code",
      lang: "js",
      code: `let title = document.getElementById("pageTitle"); // لا يوجد عنصر بهذا الـ id
title.textContent = "عنوان جديد"; // خطأ!
// Uncaught TypeError: Cannot set properties of null`,
    },
    { type: "p", muted: true, html: "الصحيح: تأكد أولًا أن العنصر موجود قبل التعامل معه:" },
    {
      type: "code",
      lang: "js",
      code: `let title = document.getElementById("pageTitle");
if (title !== null) {
  title.textContent = "عنوان جديد";
}`,
    },
    { type: "heading", level: 3, html: "الخطأ 6: نسيان استدعاء الدالة (الأقواس)" },
    {
      type: "code",
      lang: "js",
      code: `function sayHello() {
  console.log("أهلًا");
}

sayHello; // لا شيء يحدث! هذا فقط اسم الدالة
sayHello(); // الصحيح: الأقواس () هي التي تشغّل الدالة`,
    },
    { type: "heading", level: 3, html: "الخطأ 7: الحساسية لحالة الأحرف" },
    {
      type: "code",
      lang: "js",
      code: `let userName = "خالد";
console.log(username); // خطأ! Uncaught ReferenceError: username is not defined`,
    },
    { type: "heading", level: 3, html: "الخطأ 8: نسيان أن map وfilter يُرجعان مصفوفة جديدة" },
    {
      type: "code",
      lang: "js",
      code: `let numbers = [1, 2, 3];

numbers.map(function(n) {
  return n * 2;
});

console.log(numbers); // [1, 2, 3] -- لم يتغيّر شيء!`,
    },
    { type: "p", muted: true, html: "الصحيح:" },
    {
      type: "code",
      lang: "js",
      code: `let doubled = numbers.map(function(n) {
  return n * 2;
});
console.log(doubled); // [2, 4, 6]`,
    },

    { type: "heading", level: 2, html: "الفصل الثامن عشر: مشروع تطبيقي — قائمة To-Do" },
    {
      type: "p",
      html: 'نحتاج أداتين جديدتين: <code class="inline">document.createElement</code> لإنشاء عنصر جديد، و<code class="inline">appendChild</code> لإضافته للصفحة، و<code class="inline">.remove()</code> لحذفه.',
    },
    {
      type: "code",
      lang: "js",
      code: `let newItem = document.createElement("li"); // إنشاء عنصر جديد
newItem.textContent = "مهمة جديدة";
document.body.appendChild(newItem); // إضافته فيظهر على الشاشة`,
    },
    { type: "heading", level: 3, html: "الكود الكامل" },
    {
      type: "code",
      lang: "html",
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>قائمة المهام</title>
</head>
<body>
  <h1>قائمة المهام</h1>

  <input type="text" id="taskInput" placeholder="اكتب مهمة جديدة">
  <button id="addBtn">إضافة</button>

  <ul id="taskList"></ul>

  <script>
    let taskInput = document.getElementById("taskInput");
    let addBtn = document.getElementById("addBtn");
    let taskList = document.getElementById("taskList");

    addBtn.addEventListener("click", function() {
      let taskText = taskInput.value;

      if (taskText === "") {
        alert("اكتب مهمة أولاً");
        return;
      }

      let li = document.createElement("li");
      li.textContent = taskText;

      let deleteBtn = document.createElement("button");
      deleteBtn.textContent = "حذف";

      deleteBtn.addEventListener("click", function() {
        li.remove();
      });

      li.appendChild(deleteBtn);
      taskList.appendChild(li);

      taskInput.value = "";
    });
  </script>
</body>
</html>`,
    },
    {
      type: "p",
      muted: true,
      html: 'عند الضغط على "إضافة" نقرأ قيمة الحقل. إن كانت فارغة نعرض تنبيهًا ونوقف التنفيذ بـ return. إن لم تكن فارغة، ننشئ عنصر li بداخله نص المهمة وزر حذف، ثم نضيفه للقائمة. زر الحذف مرتبط بحدث click يحذف عنصر li نفسه عند الضغط عليه.',
    },

    { type: "heading", level: 2, html: "الفصل التاسع عشر: أسئلة مراجعة" },
    { type: "heading", level: 3, html: "سؤال وجواب" },
    {
      type: "qa",
      items: [
        {
          q: "ما الفرق بين let و const؟",
          a: "let يسمح بتغيير القيمة بعد التعريف، بينما const لا يسمح بذلك ويجب إعطاؤه قيمة مباشرة عند التعريف.",
        },
        {
          q: "لماذا نفضّل === على ==؟",
          a: "لأن === يقارن القيمة والنوع معًا بدون تحويل تلقائي، بينما == يحوّل الأنواع قبل المقارنة وقد يعطي نتائج غير متوقعة.",
        },
        {
          q: "ما وظيفة addEventListener؟",
          a: "تربط عنصر HTML بحدث معيّن (مثل click)، وتحدد الكود الذي يُنفَّذ عند حدوثه.",
        },
        {
          q: "ما الفرق بين textContent و innerHTML؟",
          a: "textContent يضع نصًا عاديًا فقط، بينما innerHTML يفهم وسوم HTML وينفّذها كعناصر فعلية.",
        },
        {
          q: "ما الفرق بين map و forEach؟",
          a: "map يُرجع مصفوفة جديدة بعد تعديل كل عنصر، بينما forEach فقط ينفّذ كودًا على كل عنصر دون إرجاع مصفوفة.",
        },
        {
          q: "لماذا يُرجع document.querySelector قيمة null في بعض الأحيان؟",
          a: "عندما لا يجد أي عنصر مطابق، أو عندما يُنفَّذ الكود قبل تحميل ذلك العنصر بعد.",
        },
        {
          q: "ما وظيفة event.preventDefault()؟",
          a: "تمنع السلوك الافتراضي للحدث، مثل منع إعادة تحميل الصفحة عند إرسال نموذج.",
        },
        {
          q: "ما الفرق بين classList.add و classList.toggle؟",
          a: "add تضيف الكلاس دائمًا حتى لو كان موجودًا. toggle تضيفه إذا كان غائبًا وتحذفه إذا كان موجودًا.",
        },
      ],
    },
    { type: "heading", level: 3, html: "اختيار من متعدد" },
    {
      type: "mcq",
      items: [
        {
          q: "1. أي من التالي نطاقه (Scope) هو الكتلة { } فقط؟",
          options: ["أ) var", "ب) let", "ج) كلاهما", "د) لا أحد"],
          answer: "ب",
        },
        {
          q: 'ما نتيجة typeof "20"؟',
          options: ["أ) number", "ب) string", "ج) boolean", "د) undefined"],
          answer: "ب",
        },
        {
          q: "3. أي دالة تُرجع مصفوفة جديدة تحتوي فقط على العناصر التي تحقق شرطًا؟",
          options: ["أ) forEach", "ب) map", "ج) filter", "د) push"],
          answer: "ج",
        },
        {
          q: "4. ماذا يُرجع document.getElementById إن لم يجد العنصر؟",
          options: ["أ) خطأ فوري يوقف الكود", "ب) نص فارغ", "ج) null", "د) undefined"],
          answer: "ج",
        },
        {
          q: "5. أي وسم نستخدمه لربط ملف JavaScript خارجي بصفحة HTML؟",
          options: [
            'أ) &lt;js src="script.js"&gt;',
            'ب) &lt;script src="script.js"&gt;&lt;/script&gt;',
            'ج) &lt;link src="script.js"&gt;',
            'د) &lt;javascript&gt;script.js&lt;/javascript&gt;',
          ],
          answer: "ب",
        },
      ],
    },
    { type: "heading", level: 3, html: "صح أو خطأ" },
    {
      type: "tf",
      items: [
        { statement: "const يسمح بتغيير قيمة المتغير بعد تعريفه.", answer: false },
        { statement: "=== يقارن القيمة فقط دون النظر إلى النوع.", answer: false },
        { statement: "push() تضيف عنصرًا جديدًا في نهاية المصفوفة.", answer: true },
        { statement: "querySelectorAll تُرجع أول عنصر مطابق فقط.", answer: false },
        {
          statement: "يمكن استخدام classList.toggle لتبديل حالة كلاس CSS (إضافته أو حذفه).",
          answer: true,
        },
        {
          statement: "خاصية defer تجعل المتصفح ينفّذ السكربت فورًا قبل بناء باقي الصفحة.",
          answer: false,
        },
      ],
    },

    { type: "heading", level: 2, html: "الفصل العشرون: تدريبات عملية" },
    {
      type: "exercises",
      items: [
        'صمّم حقل إدخال رقم وزر "تحقق". عند الضغط، تحقق: إن كان الرقم زوجيًا اطبع "الرقم زوجي"، وإن كان فرديًا اطبع "الرقم فردي" (استخدم % للتحقق من باقي القسمة على 2).',
        "صمّم قائمة &lt;ul&gt; بها 5 عناصر &lt;li&gt; ثابتة، واستخدم querySelectorAll مع forEach لإضافة كلاس CSS (مثل highlight) لكل عنصر تلقائيًا عند تحميل الصفحة.",
        "صمّم زر \"أظهر/أخفِ\" وفقرة &lt;p&gt; أسفله. عند كل ضغطة تختفي الفقرة أو تظهر بالتبادل (استخدم classList.toggle مع كلاس display:none، أو عدّل style.display مباشرة).",
      ],
    },
  ],
};

export default article;
