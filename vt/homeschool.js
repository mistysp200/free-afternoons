/* Homeschool Resources page for the Vermont site (researched Dec 31, 2026: see NOTES.md beside this file).
   Same shape as nh/homeschool.js. index.html draws it; this file holds only the words and sources.
   Facts come only from official sources (legislature.vermont.gov, education.vermont.gov, the organization's own site), with a source on every answer or item.
   The law here is 16 V.S.A. 166b as last amended July 1, 2023 (2023 Act 66), and 16 V.S.A. 1121 as amended July 1, 2026 (2026 Act 122, H.930).
   Act 122 did not change 166b. It asked for a report on home study law by Dec 1, 2026, so recheck this page after the 2027 session.
   Markup in text: **bold**, [label](https://…). Listed place names become links to their cards by themselves.
   The Groups tab is drawn from places.js (listings with a `gp` field), not from here. */
window.HSR = {
  title: "Homeschool Resources",
  intro: "Thinking about homeschooling in Vermont, just starting, or a few years in? The rules, the people to ask and the groups to join, all in one place. In Vermont law, homeschooling is called home study.",
  foot: "This page explains Vermont's home study rules in plain words, as the law stood on December 31, 2026. It isn't legal advice. For a question about your own situation, see the [Advice tab](#advice).",
  S: {
    HS: "https://education.vermont.gov/home-study",
    B: "https://legislature.vermont.gov/statutes/section/16/003/00166b",
    C: "https://legislature.vermont.gov/statutes/section/16/025/01121",
    MCS: "https://legislature.vermont.gov/statutes/section/16/023/00906",
    BD: "https://legislature.vermont.gov/statutes/section/16/009/00563",
    DE: "https://legislature.vermont.gov/statutes/section/16/023/00944",
    CH23: "https://legislature.vermont.gov/statutes/fullchapter/16/023",
    CH37: "https://legislature.vermont.gov/statutes/fullchapter/16/037",
    ACT: "https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT122/ACT122%20As%20Enacted.pdf",
    ACTS: "https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT122/ACT122%20Act%20Summary.pdf",
    R44: "https://education.vermont.gov/sites/aoe/files/documents/edu-state-board-rules-series-4000.pdf",
    SPED: "https://education.vermont.gov/sites/aoe/files/documents/VT%20State%20Board%20of%20Education_Rule%20Series%202360_revised%205-13-2021.pdf",
    NOI: "https://education.vermont.gov/sites/aoe/files/documents/edu-home-study-enrollment-notice-of-intent.pdf",
    ANN: "https://education.vermont.gov/sites/aoe/files/documents/edu-home-study-reenrollment-annual-notice.pdf",
    FAQP: "https://education.vermont.gov/sites/aoe/files/documents/edu-home-study-faq-public-school.pdf",
    DER: "https://legislature.vermont.gov/assets/Legislative-Reports/edu-legislative-report-vermont-dual-enrollment-program-2026.pdf",
    VVLC: "https://education.vermont.gov/learning/flexible-pathways/vvlc",
    VHEN: "https://vhen.org/",
    VFN: "https://www.vermontfamilynetwork.org/",
    VFNP: "https://www.vermontfamilynetwork.org/what-we-do/family-support/programs/",
    VBA: "https://www.vtbar.org/find-a-lawyer/",
    PASS: "https://libraries.vermont.gov/services/public-libraries/state-park-and-historic-site-passes",
    PAL: "https://libraries.vermont.gov/resources-for-vermonters/palace-project-patrons",
    VOL: "https://libraries.vermont.gov/resources-for-vermonters/vermont-online-library-patrons",
    ILL: "https://libraries.vermont.gov/services/interlibrary-loan/clover-vermont-ill-systemont-ill-system",
    H4: "https://www.uvm.edu/extension/youth/join-4-h",
    FISH: "https://www.vtfishandwildlife.com/fish/fishing-events-and-programs",
    SKI: "https://skivermont.com/fifth-grade-passport",
    SKIA: "https://skivermont.com/how-to-apply-for-the-fifth-grade-passport",
    M4A: "https://museums4all.org/for-visitors/",
    VSAC: "https://www.vsac.org/sites/default/files/uploads/pdf_resources/Scholarships_Booklet.pdf",
    AP: "https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam"
  },
  /* "Your year at a glance" on Start here: [when, text, sources, [last day, text from then on]?] */
  year: { lead: "A notice before each year, an assessment at the end of it, and that's most of what the state asks.", items: [
    ["10 business days before you start", "Your first notice of intent goes to the Agency of Education, on its form, at least this far ahead of the day home study begins.", ["B"]],
    ["Within 10 business days after that", "The Agency sends a written acknowledgment once your notice is complete. Keep it. It's your proof of enrollment under the attendance law.", ["B"]],
    ["Through the year", "The equivalent of at least 175 days of instruction in the required subjects. See [The law, section 3](#law:3).", ["B"]],
    ["Fall, high school", "Planning on an AP exam? Contact schools as early in the school year as you can. They order exams in mid-November.", ["AP"]],
    ["End of the school year", "Assess your child's progress in one of the [five ways the law allows](#law:4), and keep the record at home.", ["B", "FAQP"]],
    ["Before each new year", "Send the shorter annual notice at least 10 business days before the date you plan to start again. For 2027 to 2028 the Agency opens enrollment on March 1, 2027, and it takes notices for 2026 to 2027 through March 31.", ["B", "ANN", "HS"]],
    ["If you stop", "Tell the Agency in writing within 10 business days after your child leaves home study.", ["B"]]
  ] },
  tabs: [["start", "Start here"], ["law", "The law"], ["advice", "Advice"], ["groups", "Groups"], ["resources", "Resources"]],

  /* Start here: [question, answer, sources] */
  faq: [
    "Getting started",
    ["Is homeschooling legal in Vermont?", "Yes. A home study program is one of the ways the attendance law lets you meet the school requirement. The rules are in [16 V.S.A. § 166b](https://legislature.vermont.gov/statutes/section/16/003/00166b).", ["C", "B"]],
    ["Which kids does the law cover?", "Children between 6 and 16. The attendance law makes an exception for a child who has finished 10th grade, and a few others.", ["C"]],
    ["How do I start?", "Send the Agency of Education a notice of intent, on its form, at least 10 business days before you begin. There's a PDF form, and the Agency says there's an online version on its [home study page](https://education.vermont.gov/home-study). Each child needs a separate notice. What goes in it is in [The law, section 2](#law:2).", ["B", "NOI", "https://education.vermont.gov/document/home-study-enrollment-notice-intent"]],
    ["My child is in school now. When can they leave?", "Send the notice first and keep them in school until the Agency confirms they're enrolled. The attendance law still applies until then. The Agency says that can take up to 10 business days, and that it lets you know by email and then sends an official letter.", ["B", "C", "HS"]],
    ["Do I have to do it again every year?", "Yes. After the first notice there's a shorter annual notice, due at least 10 business days before you plan to start the new year.", ["B", "ANN"]],
    "Teaching and records",
    ["What do I have to teach?", "Under 13: reading, writing and numbers, citizenship, history and government, physical education and health, literature, science and fine arts. At 13 and up, physical education, health and fine arts drop off the required list. [The law, section 3](#law:3) links each one to places around Vermont.", ["B", "MCS"]],
    ["Do I send in a curriculum?", "No. You attest on the notice that you'll provide the required instruction. Since July 1, 2023, families no longer submit a minimum course of study to the Agency.", ["B", "FAQP"]],
    ["Is there testing?", "Your child's progress has to be assessed at the end of each school year, but a test is only one of five ways to do it. A parent report with a portfolio counts. You keep the results; you don't send them in. All five are in [The law, section 4](#law:4).", ["B", "FAQP"]],
    ["Do I need a teaching certificate?", "The home study law doesn't ask parents for one. A certified Vermont teacher comes into it only if you choose a teacher's review as your assessment.", ["B"]],
    "Public school classes, sports and services",
    ["Can my child take a class or play a sport at our public school?", "Yes, home study students are eligible for both at a school their own district runs. The school can apply the same deadlines, prerequisites and limits it applies to its own students, and a spot isn't guaranteed. More in [The law, section 5](#law:5).", ["BD", "R44"]],
    ["What about special education?", "State rules say districts have to look for and evaluate children who may need special education, and that includes children in home study. Services are a separate question, so talk to the district before you leave school. See [The law, section 6](#law:6).", ["SPED", "HS"]],
    "High school and after",
    ["Who gives a high school diploma?", "Not the state. The Agency says students in home study don't get grades or diplomas from the State. Keep your own transcript. More in [The law, section 7](#law:7).", ["HS"]],
    ["Can a home study student take college courses for free?", "Up to two, after finishing 10th grade, through the state's dual enrollment program, if your child is ready for college work. The law names home study students as eligible.", ["DE"]],
    ["What if we go back to school later?", "The school decides on grade level and credits, and may ask to see what your child studied and how you assessed it. That's a good reason to keep your records.", ["FAQP"]],
    "Changes",
    ["Did the 2026 attendance law change homeschooling?", "Not the home study rules. [Act 122](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT122/ACT122%20As%20Enacted.pdf), in effect since July 1, 2026, is about absences from schools. It also asked the Agency of Education to recommend updates to the home study law, so more changes may follow. See [The law, section 9](#law:9).", ["ACT", "ACTS"]],
    "Other families",
    ["Where do I find other homeschool families?", "See the [Groups tab](#groups), the statewide group on the [Advice tab](#advice), and the [library homeschool programs](#resources:meetups) on the Resources tab.", []]
  ],

  /* The law */
  lawLead: "Vermont asks for a notice each year, a set of subjects, and an assessment you keep at home. Here's what the law says, and what it leaves to you.",
  steps: ["Send the state a notice", "Teach the equivalent of 175 days", "Assess once a year and keep the record"],
  law: [
    { h: "Who", p: ["A parent or guardian of a child between the ages of 6 and 16 must see that the child attends a public school, an approved or recognized independent school, an approved education program or a home study program.", "The law makes exceptions for a child who can't attend for medical reasons, who has completed 10th grade, who is excused by the superintendent, or who is enrolled in and attending an approved or accredited college."], s: ["C"] },
    { h: "Telling the state", p: ["Notices go to the Agency of Education, not your school district. The Agency tells superintendents each week which students have enrolled."], ul: [
        "**First notice:** at least 10 business days before home study begins, on the Agency's form. It asks for your child's name, age and date of birth, and the contact details and town of residence of every parent or guardian with the legal right to make education decisions.",
        "**What you attest to:** the equivalent of at least 175 days of instruction in the required subjects, an assessment at the end of each school year with the record kept, and, if your child has a documented disability, adaptations to support them in home study.",
        "**New to Vermont's system:** if your child has never been in a Vermont public school or home study program, include independent professional evidence on whether they have a documented disability and how it may affect their progress. The Agency has a form for it. If your child has been in a Vermont public school, the Agency asks for a copy of a report card from there instead.",
        "**Signatures:** every parent or guardian with legal custody and the right to make education decisions signs. A parent who has sole authority can attest to that instead.",
        "**What comes back:** a written acknowledgment within 10 business days of a complete notice. The law says it's enough to show your child is enrolled.",
        "**Every year after:** a shorter annual notice, at least 10 business days before you plan to start."], s: ["B", "NOI", "ANN", "FAQP"] },
    { h: "What to teach", p: ["The equivalent of at least 175 days of instruction a year. The law leaves the schedule, the materials and the methods to you.", "**Under 13:** all of the subjects below. **13 and older:** all but physical education, health and the fine arts."], s: ["B", "MCS"],
      sub: ["The required subjects, with places that can help:", ["Reading, writing and the use of numbers: English [places](#subj:ela), math [places](#subj:math)", "Citizenship, history and government in Vermont and the United States [places](#subj:soc)", "Physical education [places](#subj:phys) and health, including the effects of tobacco, alcohol and drugs [places](#subj:hlth)", "English, American and other literature [places](#subj:libs)", "The natural sciences [places](#subj:sci)", "The fine arts [places](#subj:fine)"]] },
    { h: "The yearly assessment", p: ["At the end of each school year, assess your child's progress and keep the record. Since July 1, 2023, families no longer send it to the Agency.", "**Choose any one** of these five:"], ol: [
        "A standardized test, given by your school district or a testing service, or in another way the testing company approves.",
        "A review of your child's progress by someone with a current Vermont teacher's certificate.",
        "A report by a parent or guardian with a portfolio: a summary of what your child learned that year and at least four samples of their work.",
        "Grades from an online academy or school.",
        "Proof of passing the GED."], s: ["B", "FAQP"] },
    { h: "Public school classes, activities and sports", p: ["State law tells every school board to have a policy for bringing home study students into its schools. Under the State Board of Education's rules, at a school run by the district where you live:"], ul: [
        "**Classes:** a home study student can enroll part time in academic courses, with the learning materials other students get. Enrollment deadlines, prerequisites and class size limits are the same as for full-time students.",
        "**How many:** the Agency says at least three of the core academic subjects have to be taught at home for a child to stay in home study.",
        "**Clubs and sports:** a home study student can take part without signing up for any classes. The same registration deadlines apply, and athletes meet the same Vermont Principals' Association requirements on insurance, physicals, age and transfers.",
        "**Grades for eligibility:** your word that your child meets the district's academic standards is enough, given as often as the school asks.",
        "**When space is short:** a school may give enrolled students first pick for an activity.",
        "**School facilities:** your child can use them on the same basis as full-time students. If there's a fee, it's the same one.",
        "**If the answer is no:** each district has to have a quick, informal way to appeal."], s: ["BD", "R44", "FAQP"] },
    { h: "Special education", p: ["State special education rules require districts to identify, locate and evaluate children who may need special education, including those in home study. You can ask your district for an evaluation.", "Services are different. The Agency has told families that home study students aren't entitled to special education services through their school. If your child has an IEP now, ask the district's special education office what would change before you send your notice. In home study, you attest that you'll provide the adaptations your child needs."], s: ["SPED", "HS", "B"] },
    { h: "High school, college courses and diplomas", ul: [
        "**Diploma:** the Agency says students in home study don't receive grades or diplomas from the State.",
        "**Dual enrollment:** a home study student who has completed 10th grade can take up to two college courses with no tuition. In home study, the student and parents write the personalized learning plan the program asks for. The student also has to be found ready for college work.",
        "**Early College:** a full year of college in place of 12th grade, tuition free, for students a participating college accepts. Home study students take part.",
        "**Career and technical centers:** home study students can attend, with public funding for the part of the day they're at the center. Students apply to the center and have to be accepted.",
        "**After 16:** the attendance law no longer requires school, but public school classes and dual enrollment are for students enrolled in home study. Keep sending the annual notice if your teen wants either one."], s: ["HS", "DE", "CH23", "DER", "CH37", "C", "R44"] },
    { h: "Stopping, or going back to school", p: ["When your child leaves home study, tell the Agency in writing. The law gives you 10 business days afterward, but the Agency asks to hear 10 days before. It says an email to the [home study office](#advice) is the easiest way.", "At a public school, grade level and credits are the school's decision. The principal may ask to see what you covered and your year-end assessments."], s: ["B", "FAQP"] },
    { h: "What has changed, and what may", ul: [
        "**July 1, 2023:** home study moved to a notice. Families stopped sending in a course outline and year-end results. Advice written before then, including some older state pages and forms, describes the old rules.",
        "**July 1, 2026:** [Act 122](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT122/ACT122%20As%20Enacted.pdf) rewrote the rules on school absences and truancy. Home study is still one of the ways to meet the attendance law, and the home study section wasn't changed.",
        "**Next:** Act 122 told the Agency of Education to send lawmakers its recommendations for updating home study law by December 1, 2026. Any change would take a new law, so check the statute before each new year.",
        "**Religious waiver:** if a program can't meet a specific requirement because of a deep religious conviction shared by an organized group, the Secretary of Education may waive it after the notice is filed, if the purposes of the law will still be substantially met."], s: ["B", "FAQP", "ACT", "ACTS"] }
  ],
  lawLinks: [
    ["16 V.S.A. § 166b: Home study program", "B"],
    ["16 V.S.A. § 1121: Attendance by children of school age", "C"],
    ["16 V.S.A. § 906: Course of study (the required subjects)", "MCS"],
    ["16 V.S.A. § 563: School board duties, see (24) for home study students", "BD"],
    ["State Board of Education rules, series 4400: Home study students in public schools", "R44"],
    ["2026 Act 122 (H.930): Chronic absenteeism", "ACT"],
    ["Vermont Agency of Education: Home study", "HS"]
  ],

  /* Advice: one card per source of help */
  adviceLead: "The state handles the notices. For most other questions, one of these can help.",
  advice: [
    { h: "Agency of Education: Home Study Office", w: "HS", f: "Notices, annual notices, acknowledgments, and telling the state you've stopped.", how: "Email [aoe.homestudy@vermont.gov](mailto:aoe.homestudy@vermont.gov) or call [(802) 828-6225](tel:+18028286225). The Agency says the phone is a voicemail line and that replies usually take one or two business days.", s: ["HS", "NOI", "FAQP"] },
    { h: "Your school district", f: "Taking a class, joining a team or club, using school facilities, and the board's policy on home study students ([The law, section 5](#law:5)).", how: "Start with the school your child would attend, or the superintendent's office.", s: ["BD", "R44"] },
    { h: "Your district's special education office", f: "Evaluations, and what happens to services if your child moves to home study ([The law, section 6](#law:6)).", how: "Ask the superintendent's office to connect you.", s: ["SPED"] },
    { h: "Vermont Family Network", w: "VFN", f: "Help for families of children with disabilities or special health needs, including questions about school, from staff who are parents of such children themselves.", ul: [
        "A helpline for family questions.",
        "Help with forms and getting ready for school meetings.",
        "Matching with another parent who has been through it.",
        "Workshops, including ones on IEPs."],
      how: "Call [(802) 876-5315](tel:+18028765315) or email [info@vtfn.org](mailto:info@vtfn.org).", s: ["VFN", "VFNP"] },
    { h: "Vermont Home Education Network (VHEN)", w: "VHEN", f: "A statewide homeschool advocacy group. It follows home study bills in the State House and shares news with families, whatever their method or worldview.", ul: [
        "An email list for updates on the law.",
        "Pages on enrolling, year-end assessors, special needs, libraries, museums and college.",
        "It isn't a local group, so see the [Groups tab](#groups) for get-togethers."],
      how: "Start on the [VHEN website](https://vhen.org/).", s: ["VHEN", "https://static1.squarespace.com/static/58ac41aa2e69cfa96ffa654a/t/649aef65b24b112dc5f62cf4/1687875429421/Who+is+Vermont+Home+Education+Network.pdf"] },
    { h: "A Vermont-certified teacher", f: "The yearly progress review, if you choose that way to assess ([The law, section 4](#law:4)).", how: "Anyone with a current Vermont teacher's certificate can do it.", s: ["B"] },
    { h: "A lawyer", f: "A legal question about your own family's situation, such as custody and who can sign the notice.", how: "The Vermont Bar Association's [Lawyer Referral Service](https://www.vtbar.org/find-a-lawyer/): call [1-800-639-7036](tel:+18006397036), weekdays 8–4. The referral is free, and a first consultation of up to 30 minutes costs no more than $25.", s: ["VBA"] },
    { h: "Other homeschool families", f: "Everything else.", how: "See the [Groups tab](#groups), and the [library homeschool programs](#resources:meetups) on the Resources tab.", s: [] }
  ],

  /* Groups (cards come from places.js listings with gp) */
  groupsLead: "Co-ops, nature groups and learning programs around Vermont, with the plain facts. Each group sets its own rules, so ask before you go.",
  groupsEnd: "Don't see your area? Many local homeschool groups run on Facebook, and the library nearest you may know who meets close by.",
  fbPlace: "",
  kinds: { "co-op": "Co-ops", "nature group": "Nature groups", "learning center": "Learning centers", "enrichment program": "Enrichment", "4-H club": "4-H" },
  areas: [["Champlain Valley", "Chittenden Franklin Grand Isle Addison"], ["Central", "Washington Lamoille"], ["Northeast Kingdom", "Caledonia Essex Orleans"], ["Upper Valley", "Orange Windsor"], ["Southern", "Rutland Bennington Windham"]],

  /* Resources */
  resLead: "The extras that make homeschooling in Vermont easier, many of them free.",
  res: [
    { h: "Your library card", items: [
        ["Free entry to state parks and historic sites", "Public libraries lend passes to Vermont State Parks and State Historic Sites. Each pass gets one car with up to eight people in free. [About the passes](https://libraries.vermont.gov/services/public-libraries/state-park-and-historic-site-passes). Ask your library how it lends them. The Family deals filter shows places with library passes.", ["PASS"]],
        ["Borrowing from other libraries", "Vermont libraries share books through a statewide interlibrary loan system called CLOVER. Ask at your own library to place a request.", ["ILL"]],
        ["[Palace](https://libraries.vermont.gov/resources-for-vermonters/palace-project-patrons)", "A free app with thousands of eBooks and audiobooks for all ages, for Apple and Android phones and tablets. If you don't have a library card, or your library doesn't take part, choose Book Vermont when you sign in.", ["PAL"]],
        ["[Vermont Online Library](https://libraries.vermont.gov/resources-for-vermonters/vermont-online-library-patrons)", "Research databases for every age from elementary school up, with articles, encyclopedias, magazines and newspapers. Sign in with your public library card.", ["VOL"]]] },
    { h: "Outdoors", items: [
        ["[Let's Go Fishing](https://www.vtfishandwildlife.com/fish/fishing-events-and-programs)", "Vermont Fish & Wildlife's volunteer instructors teach young people and their families how to fish. Clinics open to the public are on the department's calendar.", ["FISH"]],
        ["[Fifth Grade Passport](https://skivermont.com/fifth-grade-passport)", "Ski Vermont's pass for any current fifth grader, homeschooled kids included: $40 plus tax for three lift tickets at each participating alpine area, plus trail passes at cross-country areas. Blackout dates apply, and kids ski with an adult who has a ticket or season pass. For proof of grade, Ski Vermont looks at homeschool records, a portfolio or a birth certificate case by case. [How to apply](https://skivermont.com/how-to-apply-for-the-fifth-grade-passport).", ["SKI", "SKIA"]]] },
    { h: "Museums and learning centers", items: [
        ["[History for Homeschoolers](https://vermonthistoryexplorer.org/historyforhomeschoolers)", "A monthly class for ages 7 to 12, in person at the Vermont History Museum in Montpelier or on Zoom. Each month has a theme, and you sign up ahead.", ["https://vermonthistoryexplorer.org/historyforhomeschoolers"]],
        ["[Montshire homeschool courses](https://montshire.org/programs/for-homeschoolers/homeschool-courses-fall-2026/)", "Six-week science courses for homeschoolers at the Montshire Museum of Science in Norwich, in age groups from 6 to 15. You register and pay ahead.", ["https://montshire.org/programs/for-homeschoolers/homeschool-courses-fall-2026/"]],
        ["More homeschool programs", "Search \"homeschool\" on the Places and Events tabs, and see the Groups tab.", []],
        ["[Museums for All](https://museums4all.org/for-visitors/)", "Admission is $5 or less for up to four people per EBT card at participating museums. Here, the Family deals filter shows Vermont museums with EBT, WIC or SNAP discounts.", ["M4A"]]] },
    { h: "Clubs and activities", items: [
        ["[4-H](https://www.uvm.edu/extension/youth/join-4-h)", "UVM Extension's 4-H educators cover every Vermont county, for ages 5 to 18, with clubs, independent projects, livestock and shooting sports. Families enroll online, or on paper if you don't use email. Call [(802) 656-7630](tel:+18026567630) to find the educator for your county.", ["H4", "https://www.uvm.edu/extension/news/new-4-h-year-means-new-opportunities-0"]],
        ["Public school classes and sports", "Open to home study students at a school your district runs; see [The law, section 5](#law:5).", ["R44"]]] },
    { h: "Online classes", items: [
        ["[Vermont Virtual Learning Cooperative](https://education.vermont.gov/learning/flexible-pathways/vvlc)", "Home study families can lease its lessons and teach them at home, or enroll in courses taught by a Vermont-licensed teacher. Families may pay themselves, or ask the local school to help with the cost.", ["VVLC"]]] },
    { h: "High school and beyond", items: [
        ["Dual enrollment", "Up to two college courses, tuition free, for students who have completed 10th grade and are ready for college work. The student and parents write the learning plan. [What the law says](https://legislature.vermont.gov/statutes/section/16/023/00944).", ["DE", "CH23"]],
        ["Early College", "A full-time year of college in place of 12th grade, tuition free, at Community College of Vermont, Norwich University or Vermont State University. Ask the college early what home study paperwork it needs.", ["DER", "https://education.vermont.gov/sites/aoe/files/documents/edu-legislative-report-vermont-dual-enrollment-program-2026.pdf"]],
        ["Career and technical centers", "Home study students who are accepted into a program can attend, with public funding for the part of the day they're there. Ask the center for your area about its application dates.", ["DER", "CH37"]],
        ["Vermont Student Assistance Corporation (VSAC)", "Vermont's agency for grants, scholarships and help paying for college and training. Its scholarship booklet says home-schooled applicants should submit a home-school transcript. [See the booklet](https://www.vsac.org/sites/default/files/uploads/pdf_resources/Scholarships_Booklet.pdf).", ["VSAC"]],
        ["AP exams", "Homeschoolers take [AP exams](https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam) at a local school that gives them. The College Board says to contact schools as early in the school year as possible, and to ask for the AP coordinator.", ["AP"]]] }
  ]
};
