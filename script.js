const lessons = [
  // ================= BEGINNER =================
  {
    level: "Beginner",
    title: "Introduction to CSS",
    desc: "ស្គាល់ CSS និងតួនាទីរបស់វា",
    explain:
      "CSS (Cascading Style Sheets) គឺជាភាសាសម្រាប់កំណត់រូបរាងគេហទំព័រ ដូចជា ពណ៌ អក្សរ ទំហំ និងទីតាំង។ HTML បង្កើតរចនាសម្ព័ន្ធ ចំណែក CSS ធ្វើឱ្យវាស្អាត។",
    code: "h1 {\n  color: blue;\n  font-size: 32px;\n}",
    exercise: "បង្កើត CSS សម្រាប់ h1 ឱ្យមានពណ៌ក្រហម។",
    question: "CSS ប្រើសម្រាប់អ្វី?",
    options: ["កែរូបរាង Website", "រក្សាទុក Database", "បង្កើត Server"],
    answer: 0,
  },
  {
    level: "Beginner",
    title: "CSS Syntax",
    desc: "ស្គាល់ Selector, Property និង Value",
    explain:
      "CSS មានទម្រង់ Selector { property: value; }។ Selector ជ្រើស element។ Property ជាអ្វីដែលចង់កែ ហើយ Value ជាតម្លៃដែលយើងកំណត់។",
    code: "p {\n  color: green;\n  font-size: 18px;\n}",
    exercise: "កំណត់ paragraph ឱ្យមាន font-size 20px។",
    question: "សញ្ញាណាបំបែក property និង value?",
    options: [":", ";", ","],
    answer: 0,
  },
  {
    level: "Beginner",
    title: "CSS Selectors",
    desc: "ប្រើ Element, Class និង ID",
    explain:
      "Element selector ជ្រើសតាម tag ដូចជា p។ Class selector ប្រើ . ឧទាហរណ៍ .card។ ID selector ប្រើ # ឧទាហរណ៍ #header។",
    code: "p { color: black; }\n.card { padding: 20px; }\n#header { background: navy; }",
    exercise: "បង្កើត class .my-title ហើយកំណត់ពណ៌ purple។",
    question: "Class selector ចាប់ផ្ដើមដោយសញ្ញាអ្វី?",
    options: ["#", ".", "@"],
    answer: 1,
  },
  {
    level: "Beginner",
    title: "Adding CSS",
    desc: "Inline, Internal និង External CSS",
    explain:
      "Inline CSS សរសេរក្នុង style attribute។ Internal CSS សរសេរក្នុង tag style។ External CSS សរសេរក្នុងឯកសារ .css ដាច់ដោយឡែក។",
    code: '<link rel="stylesheet" href="style.css">',
    exercise: "ភ្ជាប់ឯកសារ main.css ទៅក្នុង HTML។",
    question: "Tag ណាប្រើភ្ជាប់ External CSS?",
    options: ["script", "link", "style"],
    answer: 1,
  },
  {
    level: "Beginner",
    title: "Colors & Background",
    desc: "កំណត់ពណ៌អក្សរ និងផ្ទៃខាងក្រោយ",
    explain:
      "color កំណត់ពណ៌អក្សរ។ background-color កំណត់ពណ៌ផ្ទៃខាងក្រោយ។ អាចប្រើ HEX, RGB, HSL ឬឈ្មោះពណ៌។",
    code: "body {\n  background-color: #f4f6fb;\n}\nh1 {\n  color: rgb(80,60,200);\n}",
    exercise: "បង្កើត .box មាន background-color #eeeeee។",
    question: "Property ណាកំណត់ពណ៌អក្សរ?",
    options: ["background", "color", "font"],
    answer: 1,
  },
  {
    level: "Beginner",
    title: "Text Styling",
    desc: "កែទំហំ និងការតម្រឹមអក្សរ",
    explain:
      "font-size កំណត់ទំហំអក្សរ។ font-weight កំណត់ភាពដិត។ text-align កំណត់ការតម្រឹម។ line-height កំណត់គម្លាតបន្ទាត់។",
    code: "h2 {\n  font-size: 28px;\n  font-weight: 700;\n  text-align: center;\n}",
    exercise: "ធ្វើឱ្យ paragraph តម្រឹមកណ្ដាល និងមានទំហំ 16px។",
    question: "Property ណាកំណត់ការតម្រឹមអក្សរ?",
    options: ["text-align", "font-style", "display"],
    answer: 0,
  },
  {
    level: "Beginner",
    title: "CSS Units",
    desc: "ស្គាល់ px, %, em, rem និង vw",
    explain:
      "px ជាឯកតាថេរ។ % គិតតាម parent។ em និង rem គិតតាម font-size។ vw គិតតាមទទឹង viewport។",
    code: "html { font-size: 16px; }\n.title { font-size: 2rem; }\n.box { width: 80%; }",
    exercise: "កំណត់ទំហំអក្សរ h1 ឱ្យស្មើ 2rem។",
    question: "1rem ជាទូទៅយោងតាម font-size របស់អ្វី?",
    options: ["Root element", "Image", "Button"],
    answer: 0,
  },
  {
    level: "Beginner",
    title: "Borders & Radius",
    desc: "បង្កើតស៊ុម និងជ្រុងមូល",
    explain: "border កំណត់ស៊ុម។ border-radius ធ្វើឱ្យជ្រុងមូល។",
    code: ".card {\n  border: 2px solid #ddd;\n  border-radius: 14px;\n}",
    exercise: "បង្កើត button មាន border-radius 8px។",
    question: "Property ណាធ្វើឱ្យជ្រុងមូល?",
    options: ["border-style", "border-radius", "outline"],
    answer: 1,
  },
  {
    level: "Beginner",
    title: "Margin & Padding",
    desc: "យល់ពីចន្លោះខាងក្រៅ និងខាងក្នុង",
    explain:
      "Margin ជាចន្លោះខាងក្រៅ element។ Padding ជាចន្លោះខាងក្នុងរវាង content និង border។",
    code: ".card {\n  margin: 20px;\n  padding: 24px;\n}",
    exercise: "កំណត់ margin 10px និង padding 20px។",
    question: "Padding ស្ថិតនៅទីណា?",
    options: ["ខាងក្រៅ border", "ខាងក្នុង border", "រវាង elements"],
    answer: 1,
  },
  {
    level: "Beginner",
    title: "Width & Height",
    desc: "កំណត់ទទឹង និងកម្ពស់",
    explain:
      "width និង height កំណត់ទំហំ element។ min-width និង max-width កំណត់ទំហំអប្បបរមា និងអតិបរមា។",
    code: ".container {\n  width: 90%;\n  max-width: 1100px;\n  margin: auto;\n}",
    exercise: "បង្កើត container ទទឹង 90% និង max-width 1000px។",
    question: "Property ណាកំណត់ទទឹងអតិបរមា?",
    options: ["min-width", "max-width", "height"],
    answer: 1,
  },

  // ================= INTERMEDIATE =================
  {
    level: "Intermediate",
    title: "CSS Box Model",
    desc: "Content, Padding, Border និង Margin",
    explain:
      "Box Model មាន 4 ផ្នែក៖ Content, Padding, Border និង Margin។ box-sizing: border-box ធ្វើឱ្យ width រួមបញ្ចូល padding និង border។",
    code: "* {\n  box-sizing: border-box;\n}",
    exercise: "ដាក់ box-sizing: border-box លើ element ទាំងអស់។",
    question: "Box Model មានប៉ុន្មានផ្នែក?",
    options: ["2", "3", "4"],
    answer: 2,
  },
  {
    level: "Intermediate",
    title: "Display Property",
    desc: "block, inline, inline-block និង none",
    explain:
      "block ចាប់បន្ទាត់ថ្មី។ inline នៅក្នុងបន្ទាត់ដដែល។ inline-block អាចកំណត់ width និង height។ none លាក់ element។",
    code: ".block { display: block; }\n.inline { display: inline; }\n.box { display: inline-block; }",
    exercise: "ធ្វើឱ្យ link 3 នៅជាប់គ្នាដោយប្រើ inline-block។",
    question: "display: none ធ្វើអ្វី?",
    options: ["លាក់ element", "ធ្វើឱ្យអក្សរដិត", "បង្កើត grid"],
    answer: 0,
  },
  {
    level: "Intermediate",
    title: "CSS Position",
    desc: "static, relative, absolute, fixed និង sticky",
    explain:
      "position កំណត់ទីតាំង element។ relative រំកិលពីទីតាំងដើម។ absolute យោងតាម positioned ancestor។ fixed ជាប់ viewport។ sticky ជាប់ពេល scroll ដល់ចំណុចកំណត់។",
    code: ".parent { position: relative; }\n.badge {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n}",
    exercise: "ដាក់ badge នៅជ្រុងខាងស្ដាំលើ card។",
    question: "position: fixed យោងទីតាំងធៀបនឹងអ្វី?",
    options: ["Parent", "Viewport", "Text"],
    answer: 1,
  },
  {
    level: "Intermediate",
    title: "Flexbox Basics",
    desc: "រៀបចំ elements តាម row និង column",
    explain:
      "Flexbox ជា layout មួយវិមាត្រ។ display:flex បើក Flexbox។ justify-content រៀបតាម main axis។ align-items រៀបតាម cross axis។",
    code: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}",
    exercise: "រៀបចំ items 3 នៅកណ្ដាលដោយប្រើ Flexbox។",
    question: "តើ property ណាបើក Flexbox?",
    options: ["display: grid", "display: flex", "position: flex"],
    answer: 1,
  },
  {
    level: "Intermediate",
    title: "Flex Wrap & Gap",
    desc: "គ្រប់គ្រងការចុះបន្ទាត់ និងគម្លាត",
    explain:
      "flex-wrap: wrap អនុញ្ញាតឱ្យ items ចុះបន្ទាត់ពេលមិនមានកន្លែងគ្រប់។ gap កំណត់ចន្លោះរវាង items។",
    code: ".cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n}",
    exercise: "ធ្វើ card list ឱ្យ wrap និងមាន gap 15px។",
    question: "flex-wrap: wrap មានប្រយោជន៍អ្វី?",
    options: ["ឱ្យ item ចុះបន្ទាត់", "បង្វិល item", "លាក់ item"],
    answer: 0,
  },
  {
    level: "Intermediate",
    title: "CSS Grid Basics",
    desc: "បង្កើត layout ជាជួរដេក និងជួរឈរ",
    explain:
      "CSS Grid ជា layout ពីរវិមាត្រ។ grid-template-columns កំណត់ columns។ repeat() និង fr ជួយសរសេរឱ្យខ្លី។",
    code: ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}",
    exercise: "បង្កើត grid 2 columns ដែលទទឹងស្មើគ្នា។",
    question: "ឯកតា fr ប្រើសម្រាប់អ្វី?",
    options: ["កំណត់ពណ៌", "ចែកចន្លោះ", "កំណត់ font"],
    answer: 1,
  },
  {
    level: "Intermediate",
    title: "Pseudo Classes",
    desc: "ប្រើ :hover, :focus និង :active",
    explain:
      "Pseudo-class ជ្រើស element តាមស្ថានភាព។ :hover ពេល mouse ដាក់លើ។ :focus ពេល element ទទួល focus។ :active ពេលកំពុងចុច។",
    code: "button:hover {\n  background: purple;\n  transform: translateY(-2px);\n}",
    exercise: "បង្កើត button ដែលប្ដូរពណ៌ពេល hover។",
    question: "Pseudo-class សម្រាប់ mouse hover គឺ?",
    options: [":focus", ":hover", ":active"],
    answer: 1,
  },
  {
    level: "Intermediate",
    title: "Pseudo Elements",
    desc: "ប្រើ ::before និង ::after",
    explain:
      "Pseudo-elements អាចបន្ថែម content ឬ style ផ្នែកមួយនៃ element។ ::before និង ::after ត្រូវការជាទូទៅនូវ property content។",
    code: ".title::after {\n  content: '';\n  display: block;\n  width: 50px;\n  height: 3px;\n  background: purple;\n}",
    exercise: "បន្ថែមសញ្ញា ★ មុន heading ដោយប្រើ ::before។",
    question: "Property ណាចាំបាច់សម្រាប់ ::before?",
    options: ["content", "display", "position"],
    answer: 0,
  },
  {
    level: "Intermediate",
    title: "Box Shadow",
    desc: "បន្ថែមស្រមោលលើប្រអប់ និងអក្សរ",
    explain:
      "box-shadow បន្ថែមស្រមោលជុំវិញប្រអប់។ text-shadow បន្ថែមស្រមោលលើអក្សរ។",
    code: ".card {\n  box-shadow: 0 12px 30px rgba(0,0,0,.12);\n}",
    exercise: "បន្ថែម box-shadow ស្រាលៗទៅលើ card។",
    question: "Property ណាបន្ថែមស្រមោលលើប្រអប់?",
    options: ["text-shadow", "box-shadow", "filter-text"],
    answer: 1,
  },
  {
    level: "Intermediate",
    title: "Overflow & Z-index",
    desc: "គ្រប់គ្រង content លើសប្រអប់ និងស្រទាប់",
    explain:
      "overflow គ្រប់គ្រង content ដែលលើសទំហំ box។ z-index កំណត់លំដាប់ស្រទាប់របស់ positioned elements ក្នុង stacking context។",
    code: ".panel {\n  height: 150px;\n  overflow: auto;\n}\n.modal { position: fixed; z-index: 1000; }",
    exercise: "ធ្វើប្រអប់កម្ពស់ 100px ដែលអាច scroll បាន។",
    question: "overflow: auto ធ្វើអ្វី?",
    options: ["បង្ហាញ scroll ពេលចាំបាច់", "លាក់ប្រអប់", "បង្វិលប្រអប់"],
    answer: 0,
  },

  // ================= ADVANCED =================
  {
    level: "Advanced",
    title: "CSS Variables",
    desc: "បង្កើត Custom Properties",
    explain:
      "CSS Variables ប្រកាសជាមួយ --name ហើយប្រើតាម var()។ ជាទូទៅដាក់ក្នុង :root ដើម្បីអាចប្រើទូទាំង website។",
    code: ":root {\n  --primary: #6657e8;\n  --radius: 14px;\n}\n.button {\n  background: var(--primary);\n  border-radius: var(--radius);\n}",
    exercise: "បង្កើត variable --main-color ហើយយកទៅប្រើសម្រាប់ heading។",
    question: "Function ណាប្រើ CSS variable?",
    options: ["calc()", "var()", "url()"],
    answer: 1,
  },
  {
    level: "Advanced",
    title: "CSS Transitions",
    desc: "ធ្វើឱ្យការផ្លាស់ប្ដូរ style រលូន",
    explain:
      "transition បង្កើតការផ្លាស់ប្ដូររលូនពី style មួយទៅមួយ។ អាចកំណត់ property, duration, timing-function និង delay។",
    code: ".button {\n  background: purple;\n  transition: all .3s ease;\n}\n.button:hover {\n  background: black;\n  transform: translateY(-3px);\n}",
    exercise: "ធ្វើឱ្យ button ផ្លាស់ប្ដូរពណ៌ក្នុង 0.3s។",
    question: "transition-duration កំណត់អ្វី?",
    options: ["រយៈពេល transition", "ពណ៌", "ទំហំអេក្រង់"],
    answer: 0,
  },
  {
    level: "Advanced",
    title: "CSS Transform",
    desc: "បង្វិល ពង្រីក និងរំកិល elements",
    explain:
      "transform អាចប្រើ translate() ដើម្បីរំកិល, scale() ដើម្បីពង្រីក, rotate() ដើម្បីបង្វិល និង skew() ដើម្បីបត់ទ្រេត។",
    code: ".card:hover {\n  transform: translateY(-8px) scale(1.02);\n}",
    exercise: "បង្វិលរូបភាព 5 ដឺក្រេពេល hover។",
    question: "scale(1.2) មានន័យដូចម្ដេច?",
    options: ["បង្វិល 1.2 ដឺក្រេ", "ពង្រីក 20%", "បង្រួម 20%"],
    answer: 1,
  },
  {
    level: "Advanced",
    title: "Keyframe Animations",
    desc: "បង្កើតចលនាដោយ @keyframes",
    explain:
      "@keyframes កំណត់ដំណាក់កាល animation។ បន្ទាប់មកភ្ជាប់ជាមួយ animation-name, duration និង iteration-count។",
    code: "@keyframes float {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-15px); }\n}\n.icon { animation: float 2s ease-in-out infinite; }",
    exercise: "បង្កើត animation ឱ្យប្រអប់ផ្លាស់ទីឡើងចុះ។",
    question: "@keyframes ប្រើសម្រាប់អ្វី?",
    options: ["កំណត់ animation", "បង្កើត database", "ភ្ជាប់ HTML"],
    answer: 0,
  },
  {
    level: "Advanced",
    title: "Media Queries",
    desc: "ធ្វើឱ្យ Website Responsive",
    explain:
      "Media Queries អនុញ្ញាតឱ្យប្រើ CSS ខុសៗគ្នាតាមទំហំអេក្រង់។ ឧទាហរណ៍ max-width: 768px សម្រាប់ tablet និង mobile។",
    code: "@media (max-width: 768px) {\n  .cards {\n    grid-template-columns: 1fr;\n  }\n}",
    exercise: "ប្ដូរ grid 3 columns ទៅជា 1 column ក្រោម 600px។",
    question: "Media Query សម្រាប់ទទឹងអតិបរមា 600px គឺ?",
    options: ["@media (max-width: 600px)", "@screen 600", "@responsive 600px"],
    answer: 0,
  },
  {
    level: "Advanced",
    title: "Responsive Images",
    desc: "ធ្វើឱ្យរូបភាពសមនឹង container",
    explain:
      "max-width:100% និង height:auto ជួយឱ្យរូបភាពមិនលើស parent។ object-fit:cover ឱ្យរូបភាពបំពេញប្រអប់ដោយរក្សាសមាមាត្រ។",
    code: "img {\n  max-width: 100%;\n  height: auto;\n}\n.avatar {\n  object-fit: cover;\n}",
    exercise: "កំណត់រូបភាពឱ្យមិនលើសទទឹង parent។",
    question: "max-width: 100% ជួយអ្វី?",
    options: ["រូបភាពលើស container", "រូបភាពមិនលើស parent", "លាក់រូបភាព"],
    answer: 1,
  },
  {
    level: "Advanced",
    title: "CSS Functions",
    desc: "ប្រើ calc(), min(), max() និង clamp()",
    explain:
      "calc() គណនាតម្លៃ CSS។ min() ជ្រើសតម្លៃតូចជាង។ max() ជ្រើសតម្លៃធំជាង។ clamp() កំណត់ទំហំអប្បបរមា តម្លៃបត់បែន និងអតិបរមា។",
    code: "h1 { font-size: clamp(24px, 5vw, 56px); }\n.container { width: min(90%, 1100px); }",
    exercise: "ប្រើ clamp() កំណត់ font-size ពី 20px ដល់ 48px។",
    question: "clamp() មាន arguments សំខាន់ប៉ុន្មាន?",
    options: ["2", "3", "4"],
    answer: 1,
  },
  {
    level: "Advanced",
    title: "Advanced CSS Grid",
    desc: "ប្រើ minmax(), auto-fit និង repeat()",
    explain:
      "minmax() កំណត់ទំហំអប្បបរមា និងអតិបរមា។ repeat(auto-fit, minmax(...)) បង្កើត grid ដែលបត់បែនតាមទទឹង។",
    code: ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 20px;\n}",
    exercise: "បង្កើត responsive grid ដោយប្រើ auto-fit និង minmax()។",
    question: "auto-fit ជួយអ្វី?",
    options: ["បត់បែនចំនួន columns", "កំណត់ពណ៌", "បង្កើត animation"],
    answer: 0,
  },
  {
    level: "Advanced",
    title: "Specificity & Inheritance",
    desc: "យល់ពីអាទិភាព CSS",
    explain:
      "ពេល CSS rules ប៉ះទង្គិច browser គិត specificity និង source order។ ជាទូទៅ ID ខ្ពស់ជាង class ហើយ class ខ្ពស់ជាង element selector។",
    code: "p { color: gray; }\n.note { color: blue; }\n#intro { color: green; }",
    exercise: "សាកល្បងដាក់ class និង id លើ element មួយ។",
    question: "ID មាន specificity ខ្ពស់ជាងអ្វី?",
    options: ["Class", "Inline style", "!important"],
    answer: 0,
  },
  {
    level: "Advanced",
    title: "CSS Architecture",
    desc: "រៀបចំ CSS ឱ្យងាយថែទាំ",
    explain:
      "រៀបចំ CSS ជា Base, Layout, Components និង Utilities។ ប្រើឈ្មោះ class ច្បាស់លាស់។ BEM ជាវិធីដាក់ឈ្មោះ Block__Element--Modifier។",
    code: ".card { padding: 1rem; }\n.card__title { font-weight: 700; }\n.card--featured { border: 2px solid purple; }",
    exercise: "រៀបចំ CSS project តូចមួយជា Base, Layout និង Components។",
    question: "BEM ជួយអ្វី?",
    options: ["រៀបចំឈ្មោះ class", "បង្កើត database", "បង្រួមរូបភាព"],
    answer: 0,
  },
  {
    level: "Advanced",
    title: "CSS Best Practices",
    desc: "សរសេរ CSS ស្អាត និងងាយថែទាំ",
    explain:
      "ប្រើ class ជាចម្បង កុំប្រើ !important ច្រើន ដក CSS ដែលមិនប្រើ រក្សា naming consistency និងគិតពី responsive និង accessibility។",
    code: "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: .01ms !important;\n    transition-duration: .01ms !important;\n  }\n}",
    exercise: "ពិនិត្យ project របស់អ្នក ហើយរៀបចំ class names ឱ្យងាយយល់។",
    question: "ហេតុអ្វីគួរជៀសវាង !important ច្រើន?",
    options: ["CSS ពិបាកថែទាំ", "HTML បាត់", "បង្កើតរូបភាព"],
    answer: 0,
  },
];

// ================= STATE =================

let activeLevel = "all";
let currentLesson = 0;
let completed = new Set(
  JSON.parse(localStorage.getItem("cssAcademyProgress") || "[]"),
);

const lessonContainer = document.getElementById("lessonContainer");
const modal = document.getElementById("lessonModal");

// ================= RENDER LESSONS =================

function renderLessons() {
  const search = document.getElementById("searchInput").value.toLowerCase();

  lessonContainer.innerHTML = "";

  const levels =
    activeLevel === "all"
      ? ["Beginner", "Intermediate", "Advanced"]
      : [activeLevel];

  levels.forEach((level) => {
    const filtered = lessons
      .map((lesson, index) => ({ ...lesson, index }))
      .filter(
        (lesson) =>
          lesson.level === level &&
          (lesson.title.toLowerCase().includes(search) ||
            lesson.desc.toLowerCase().includes(search)),
      );

    if (filtered.length === 0) return;

    const section = document.createElement("section");

    section.innerHTML = `
            <div class="level-heading">
                <h3>${level}</h3>
                <span>${filtered.length} Lessons</span>
            </div>
            <div class="lesson-grid"></div>
        `;

    const grid = section.querySelector(".lesson-grid");

    filtered.forEach((lesson) => {
      const isDone = completed.has(lesson.index);

      const card = document.createElement("article");
      card.className = "lesson-card";

      card.innerHTML = `
                <div class="lesson-top">
                    <div class="lesson-icon">
                        <i class="fa-solid fa-code"></i>
                    </div>
                    ${
                      isDone
                        ? '<i class="fa-solid fa-circle-check completed-icon"></i>'
                        : `<small>#${String(lesson.index + 1).padStart(2, "0")}</small>`
                    }
                </div>

                <h4>${lesson.title}</h4>

                <p>${lesson.desc}</p>

                <div class="lesson-bottom">
                    <small>8-12 minutes</small>

                    <button class="start-btn">
                        ${isDone ? "Review" : "Study Now"}
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            `;

      card.querySelector(".start-btn").addEventListener("click", () => {
        openLesson(lesson.index);
      });

      grid.appendChild(card);
    });

    lessonContainer.appendChild(section);
  });

  if (!lessonContainer.children.length) {
    lessonContainer.innerHTML = "<p>មិនមានមេរៀនដែលអ្នកស្វែងរកទេ។</p>";
  }

  updateProgress();
}

// ================= LEVEL FILTER =================

document.querySelectorAll(".level-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".level-btn").forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    activeLevel = button.dataset.level;

    renderLessons();
  });
});

document.getElementById("searchInput").addEventListener("input", renderLessons);

// ================= OPEN LESSON =================

function openLesson(index) {
  currentLesson = index;

  const lesson = lessons[index];

  document.getElementById("modalLevel").textContent =
    `${lesson.level.toUpperCase()} · LESSON ${index + 1}`;

  document.getElementById("modalTitle").textContent = lesson.title;

  const body = document.getElementById("modalBody");

  body.innerHTML = `
        <p>${lesson.explain}</p>

        <h3>Example Code</h3>

        <pre class="code-example"></pre>

        <div class="exercise-box">
            <h3><i class="fa-solid fa-dumbbell"></i> Practice Exercise</h3>
            <p>${lesson.exercise}</p>
            <p>សូមអនុវត្តលំហាត់នេះនៅ CSS Playground ខាងក្រោមទំព័រ។</p>
        </div>

        <div class="exercise-box">
            <h3><i class="fa-solid fa-circle-question"></i> Quick Quiz</h3>
            <p>${lesson.question}</p>

            <div class="quiz-options">
                ${lesson.options
                  .map(
                    (option, i) => `
                    <button class="quiz-option" data-answer="${i}">
                        ${String.fromCharCode(65 + i)}. ${option}
                    </button>
                `,
                  )
                  .join("")}
            </div>

            <p class="quiz-result" id="quizResult"></p>
        </div>
    `;

  body.querySelector(".code-example").textContent = lesson.code;

  body.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => {
      checkAnswer(Number(button.dataset.answer), button);
    });
  });

  modal.classList.add("show");
  document.body.style.overflow = "hidden";

  document.getElementById("prevLesson").disabled = index === 0;
  document.getElementById("nextLesson").disabled = index === lessons.length - 1;

  document.getElementById("completeLesson").textContent = completed.has(index)
    ? "✓ Completed"
    : "✓ Complete Lesson";
}

// ================= QUIZ =================

function checkAnswer(selected, button) {
  const lesson = lessons[currentLesson];

  document.querySelectorAll(".quiz-option").forEach((option) => {
    option.classList.remove("selected");
  });

  button.classList.add("selected");

  const result = document.getElementById("quizResult");

  if (selected === lesson.answer) {
    result.textContent = "Correct Answer! Excellent 🎉";
    result.style.color = "#159b72";
  } else {
    result.textContent = "Incorrect. Please try again!";
    result.style.color = "#e0785a";
  }
}

// ================= COMPLETE LESSON =================

document.getElementById("completeLesson").addEventListener("click", () => {
  completed.add(currentLesson);

  localStorage.setItem("cssAcademyProgress", JSON.stringify([...completed]));

  updateProgress();
  renderLessons();

  document.getElementById("completeLesson").textContent = "✓ Completed";
});

function updateProgress() {
  const count = completed.size;

  const percent = Math.round((count / lessons.length) * 100);

  document.getElementById("totalLessons").textContent = lessons.length;

  document.getElementById("completedCount").textContent = count;

  document.getElementById("progressPercent").textContent = percent + "%";
}

// ================= PREVIOUS / NEXT =================

document.getElementById("prevLesson").addEventListener("click", () => {
  if (currentLesson > 0) {
    openLesson(currentLesson - 1);
  }
});

document.getElementById("nextLesson").addEventListener("click", () => {
  if (currentLesson < lessons.length - 1) {
    openLesson(currentLesson + 1);
  }
});

// ================= CLOSE MODAL =================

function closeModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

document.getElementById("closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

// ================= CSS PLAYGROUND =================

const editor = document.getElementById("cssEditor");

const defaultCSS = editor.value;

function updatePreview() {
  const css = editor.value;

  const previewHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f7f8fc;
                    padding: 25px;
                }

                .demo-card {
                    max-width: 350px;
                    margin: 25px auto;
                }

                ${css}
            </style>
        </head>

        <body>
            <div class="demo-card">
                <h2>Hello CSS!</h2>
                <p>Welcome to CSS Academy.</p>
                <button>Click Me</button>
            </div>
        </body>
        </html>
    `;

  document.getElementById("preview").srcdoc = previewHTML;
}

document.getElementById("runCode").addEventListener("click", updatePreview);

editor.addEventListener("input", updatePreview);

document.getElementById("resetCode").addEventListener("click", () => {
  editor.value = defaultCSS;
  updatePreview();
});

document.getElementById("copyCode").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(editor.value);
    alert("CSS Copied Successfully!");
  } catch (error) {
    alert("Copy មិនបានទេ។ សូម Copy កូដដោយដៃ។");
  }
});

// ================= INITIALIZE =================

renderLessons();
updatePreview();
