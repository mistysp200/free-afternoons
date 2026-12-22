/* Home Education Resources page for the Central Alberta site (opened from the header button, the footer, or #homeschool,
   #homeschool=law, =advice, =groups, =resources). index.html draws it; this file holds only the words and sources.
   Facts come only from official sources (alberta.ca, open.alberta.ca, kings-printer.alberta.ca, or the organization's own site),
   with a source on every answer or item. Research: tools/research-homeschool-ab-2026-12-19/ (NOTES.md has a quote for every claim).
   Markup in text: **bold**, [label](https://…). Listed place names become links to their cards by themselves.
   The Groups tab is drawn from places.js (listings with a `gp` field), not from here (candidates: groups.json in the research folder).
   Canadian spelling; Alberta's own term is "home education" (home-ed). */
window.HSR = {
  title: "Home Education Resources",
  btn: "Home-ed",
  word: "home-ed",
  /* the Resources tab's dated lists keep to places within this many miles of Red Deer when no town is set (Drumheller in; Calgary, Edmonton and Vulcan out) */
  nearMi: 75,
  intro: "Thinking about home education in Alberta, just starting, or a few years in? The rules, the people to ask and the groups to join, all in one place.",
  foot: "This page explains Alberta's rules in plain words. It isn't legal advice. For a question about your own situation, see the [Advice tab](#advice).",
  S: {
    HE: "https://www.alberta.ca/home-education",
    HB: "https://open.alberta.ca/publications/home-education-handbook",
    REG: "https://kings-printer.alberta.ca/documents/Regs/2019_089.pdf",
    ACT: "https://kings-printer.alberta.ca/documents/Acts/E00P3.pdf",
    SR: "https://www.alberta.ca/shared-responsibility-program",
    OL: "https://www.alberta.ca/online-learning",
    FM: "https://open.alberta.ca/publications/1485-5542",
    AHEA: "https://www.aheaonline.com/",
    AB: "https://www.aheaonline.com/home-education-info/home-education-associate-boards-or-associate-private-independent-schools/",
    CUR: "https://www.alberta.ca/curriculum",
    SSA: "https://schoolsportalberta.ca/system/files/2025-06/asaa-2025-26-policy-handbook_1.pdf",
    IMM: "https://myhealth.alberta.ca/Topic/Immunization/Pages/school.aspx",
    MEAS: "https://myhealth.alberta.ca/Topic/Immunization/Documents/measles-faq.pdf",
    PATD: "https://www.alberta.ca/system/files/ecc-pat-administration-schedules.pdf",
    PATB: "https://www.alberta.ca/system/files/ecc-pat-general-information-bulletin-2026-27.pdf",
    DIPD: "https://www.alberta.ca/system/files/custom_downloaded_images/edc-diploma-exam-schedule.pdf"
  },
  /* "Your year at a glance" on Start here: [when, text, sources, [last day, text from then on]?] */
  year: { lead: "You notify again every school year. If you'd like funding, September 29 is the date to plan around.", items: [
    ["Spring", "Look for a supervising school for the year ahead, if you want one.", ["HE"]],
    ["Every school year", "Send your notification: to your supervising school, or to the Minister of Education if your program isn't supervised.", ["HE"]],
    ["By September 29", "For funding, a supervising school has to have accepted your program. One accepted later isn't funded that year.", ["HE"]],
    ["During the year", "In a supervised program, the school evaluates your child's progress at least twice.", ["HE"]],
    ["January, May and June", "Provincial Achievement Tests, if your child is in a supervised program and you want them. Grade 9: January 18–27 or June 1–22, 2027. Grade 6: May 31 to June 16, 2027.", ["PATD", "PATB"], ["2027-06-22", "Provincial Achievement Tests for Grades 6 and 9, if your child is in a supervised program and you want them."]],
    ["High school", "The next diploma exams run January 14–28, April 6–14 and June 11–28, 2027. Talk to your supervising school well ahead.", ["DIPD"], ["2027-06-28", "Diploma exams run several times a year. Talk to your supervising school well ahead."]]
  ] },
  tabs: [["start", "Start here"], ["law", "The law"], ["advice", "Advice"], ["groups", "Groups"], ["resources", "Resources"]],

  /* Start here: [question, answer, sources] */
  faq: [
    "Getting started",
    ["Is home education legal in Alberta?", "Yes. The [Education Act](https://kings-printer.alberta.ca/documents/Acts/E00P3.pdf) lets a parent provide a home education program, at home or elsewhere, under the [Home Education Regulation](https://kings-printer.alberta.ca/documents/Regs/2019_089.pdf). The Act even counts a parent providing one as a school.", ["ACT"]],
    ["Which kids does the law cover?", "Children who live in Alberta and are 6 or older on September 1, until they turn 16. Kindergarten is optional.", ["ACT", "HB"]],
    ["What are my choices?", "Two kinds of home education program. **Supervised:** a willing school board or accredited funded independent school oversees it, and it's eligible for funding. **Not supervised:** you notify the province only, and there's no funding. More in [The law, section 2](#law:2).", ["HE"]],
    ["How do I start?", "Supervised: pick a willing school board or independent school and send it the Home Education Notification Form. It has 15 school days to tell you whether it accepts. Not supervised: notify the Minister of Education by mail or online through myPass. Either way, you notify again each year.", ["HE", "REG", "HB"]],
    ["When should I sign up?", "You can start any time. To get funding, a supervising school must accept your notification by the province's September count date. Alberta suggests looking for a supervising school in the spring before the school year.", ["HE", "FM"]],
    ["Do I need a teaching certificate?", "No. The regulation puts planning, teaching and evaluating in the parent's hands and doesn't ask for a teaching credential.", ["REG", "HE"]],
    ["What about kindergarten?", "Alberta's home education kindergarten pilot runs through the 2026/27 school year, for supervised programs only. Children must be at least 4 years 8 months, and no older than 6, on September 1.", ["HE"]],
    ["Is an online school the same as home education?", "No. In [online learning](https://www.alberta.ca/online-learning), certificated teachers employed by a school authority teach and supervise your child, and families don't get home education funding. In home education, you direct the learning.", ["OL", "HE"]],
    "Teaching, funding and testing",
    ["What do I have to teach?", "You choose the learning outcomes: Alberta's [programs of study](https://www.alberta.ca/curriculum) (the school curriculum), the regulation's own schedule of outcomes, or a mix of the two. The schedule's core is language arts, math, science and social studies.", ["REG", "HB"]],
    ["Who picks the curriculum? Does the province pay for it?", "You pick the resources and methods. Supervised programs are funded: for 2026/27, $1,856.06 per student in Grades 1 to 12 goes to the supervising school, which must offer half (about $928) to parents for materials, paid back against receipts. Programs that aren't supervised get no funding.", ["HE", "FM", "REG"]],
    ["Is there testing?", "In a supervised program, a teacher from your supervising school evaluates your child's progress at least twice a year. Your child can write the Grade 6 and Grade 9 Provincial Achievement Tests, and you decide which subjects, if any. Nothing is required. Children in programs that aren't supervised can't write these tests.", ["REG", "HB"]],
    ["What records should I keep?", "Dated samples of your child's work, a general record of activities, and a note of how and when you evaluated progress.", ["REG"]],
    "School classes, sports and supports",
    ["Can my child take some classes from a school?", "Yes, with a supervising school. In a [shared responsibility program](https://www.alberta.ca/shared-responsibility-program), a school teaches 20% to 80% of the program and you do the rest. Supervised high schoolers can also take one online or distance course a year (up to 5 credits). More in [The law, section 9](#law:9).", ["SR", "HB"]],
    ["Can my child play on a school sports team?", "Sometimes, at high school. [School Sport Alberta](https://schoolsportalberta.ca/) lets a home-ed student play for a member school's team if you live in that school's attendance area, your program is registered through a member school, your school division has a policy that allows it, and both principals support it. Check with your school board.", ["SSA"], "sports"],
    ["What vaccination records does the school need?", "Alberta Health Services' school immunization program reviews immunization records in Grades 1, 6 and 9, and gives vaccines at school only with your consent. If a child who isn't immune is exposed to measles, Alberta's Public Health Act has them stay home from 5 days after the first exposure through 21 days after the last. For a class or a team, check with your school.", ["IMM", "MEAS"], "vaccines"],
    ["What about special needs?", "The province funds the [Association of Independent Schools and Colleges of Alberta (AISCA)](https://aisca.ab.ca/) to help home education families who ask: resources, workshops, virtual consultations, and an assessment when needed.", ["HE"]],
    "High school and after",
    ["How does high school work?", "In a supervised program, your child can earn credits through course challenges, one online or distance course a year, or shared responsibility, and can write diploma exams. That can lead to an Alberta High School Diploma. Without supervision, credits and a diploma are only possible as a mature student. More in [The law, section 10](#law:10).", ["HB"]],
    ["What if we go back to school later?", "Give your supervising school written notice and enrol your child in a school. The new school may assess your child to decide grade or course placement. Children aged 6 to 16 must be enrolled in another program.", ["REG", "HB"]],
    "Other families",
    ["Where do I find other home-ed families?", "See the [Groups tab](#groups), and the [library home-ed programs](#resources:meetups) on the Resources tab.", []]
  ],

  /* The law */
  lawLead: "Alberta's rules come from the Education Act and the Home Education Regulation. Here they are, in order.",
  steps: ["Choose supervised or not", "Notify every year", "Plan, teach and keep records"],
  law: [
    { h: "Who", p: ["Every child who lives in Alberta (with a parent living in Canada) and is 6 or older on September 1 must attend school until age 16, unless they've already completed high school. A home education program counts."], s: ["ACT"] },
    { h: "Two kinds of program", ul: [
        "**Supervised (funded):** a willing public, separate or francophone school board, or an accredited funded independent school, agrees to supervise. Alberta calls it your associate board or associate independent school.",
        "**Not supervised (notification only):** you notify the Minister of Education. No school oversees the program, and there's no funding."], s: ["HE", "REG"] },
    { h: "Notifying", ul: [
        "**Supervised:** send the Home Education Notification Form to the school you've chosen, every year. It must answer within 15 school days. For funding, it must accept you by the September count date.",
        "**Not supervised:** notify the Minister every year, on the paper form by mail or online through myPass. This is required for children 6 to 16 on September 1. Once processed, you get a confirmation.",
        "Many supervising schools set their own deadlines, so it's worth asking in the spring."], s: ["REG", "HB", "HE"] },
    { h: "Your program", p: ["You develop and manage the program, and each year you choose activities that will help your child reach the outcomes you've chosen: Alberta's programs of study, the regulation's schedule, or a mix."], ul: [
        "**Supervised, not following the programs of study:** you certify that your activities will meet the outcomes, and give your supervising school a written description: the activities and how they meet the outcomes, your methods and resources, how you'll evaluate progress, and who teaches if it isn't you. A teacher from the school will help you write it if you ask. Tell the school about any big changes during the year.",
        "**Not supervised:** you plan to the same outcomes but don't submit a description."], s: ["REG", "HB"] },
    { h: "The schedule of outcomes", p: ["If you don't follow the programs of study, the regulation's schedule sets the goals: a solid core of language arts, math, science and social studies, plus goals such as reading for understanding and enjoyment, writing and speaking clearly, using math to solve problems, knowing Canada's history and geography, an active and healthy lifestyle, an appreciation of the arts, using technology well, and working alone and in a team."], s: ["REG"],
      sub: ["If you plan by subject, these places can help:", ["Language arts [places](#subj:lit)", "Math [places](#subj:math)", "Science [places](#subj:eng-geo-space-marine-eco-animals-bot)", "Social studies [places](#subj:hist-ind-geog)", "Active living [places](#subj:pe)", "Health [places](#subj:hlth)", "Arts [places](#subj:art-perf)"]] },
    { h: "Evaluations and records", ul: [
        "**Every program:** evaluate progress at regular intervals and note how and when you did it, and keep dated samples of work and a general record of activities.",
        "**Supervised:** a teacher from your supervising school evaluates your child's progress at least twice a school year, at a time and place you both agree on, with you there if you like. The school advises you, makes recommendations when they'd help, and keeps student records you can see.",
        "**Not supervised:** the province can ask for these records if it looks into a program."], s: ["REG", "HB"] },
    { h: "Provincial tests and diploma exams", ul: [
        "**Provincial Achievement Tests (Grades 6 and 9):** your supervising school must give your child the chance to write them. You choose which subjects, if any. Children in programs that aren't supervised can't write them.",
        "**Diploma exams:** supervised students can write them at a school or a provincial writing centre; arrange it with your supervising school well ahead, then register in myPass. The exam mark alone isn't a course mark; that also needs a school-awarded mark and a principal's recommendation. Students in programs that aren't supervised can write them only as mature students."], s: ["REG", "HB"] },
    { h: "Funding (supervised only)", ul: [
        "For 2026/27 the province pays the supervising school $1,856.06 per student in Grades 1 to 12, and the school must offer half to parents.",
        "Use it for programs of study, instructional materials and other resources, and give the school your receipts. It can't pay you for your time or cover travel and other costs a school family would pay.",
        "You have up to two school years to claim it, you can turn it down, and you can sign some or all of it over to your supervising school for education supports.",
        "Reusable materials bought with it may have to go back to the school within a year after your child finishes the course, if the school asks.",
        "The supervising school can't fund families enrolled in its online or regular programs."], s: ["FM", "REG", "HE", "HB"] },
    { h: "Shared responsibility", p: ["With a supervising school's agreement, a certificated teacher plans, teaches and evaluates some courses (20% to 80% of the program), in school, online or by distance learning, and you teach the rest. Your share of the funding is prorated. Schools don't have to offer it, and it isn't open to kindergarten or to programs that aren't supervised."], s: ["SR", "HB"] },
    { h: "High school", ul: [
        "**Supervised:** on a high school principal's recommendation, your child can earn credits through a course challenge (a formal assessment; schools don't have to offer it), one online or distance course a year (up to 5 credits), or [shared responsibility](#law:9). 100 credits in the required areas earns an Alberta High School Diploma.",
        "**Not supervised:** credits and a diploma are possible only as a mature student.",
        "Alberta keeps an official high school transcript for every student, which colleges and employers often ask for."], s: ["HB", "REG"] },
    { h: "Ending a program", p: ["To end a supervised program, give your supervising school written notice and enrol your child in a school, move to another supervising school, or notify the Minister that you'll continue without supervision. A supervising school can end a program if a child isn't making reasonable progress or the rules aren't met; it must give written reasons and stays responsible for your child's schooling for the rest of the year."], s: ["REG", "HB"] }
  ],
  lawLinks: [
    ["Alberta.ca: Home education", "HE"],
    ["Home Education Handbook", "HB"],
    ["Home Education Regulation (Alta Reg 89/2019)", "REG"],
    ["Education Act: section 7 (who must attend) and section 20 (home education)", "ACT"],
    ["Alberta.ca: Shared Responsibility Program", "SR"]
  ],

  /* Advice: one card per source of help */
  adviceLead: "Alberta Education answers questions about the rules, and in a supervised program your supervising school is your first stop. These are the people who can help with the rest.",
  advice: [
    { h: "Alberta Education Field Services", w: "HE", f: "General questions about home education.", how: "Call [780-427-6272](tel:+17804276272). For the notification form for programs that aren't supervised, call Student Records at [780-427-5732](tel:+17804275732). In Alberta, dial 310-0000 first to call toll free.", s: ["HE"] },
    { h: "Your supervising school", f: "Help writing your program plan, the two yearly evaluations, Provincial Achievement Tests and diploma exams, reimbursements, shared responsibility and high school credits.", how: "Each supervising school must share its home education policies and tell you about its services and resources. The [Alberta Home Education Association keeps a list](https://www.aheaonline.com/home-education-info/home-education-associate-boards-or-associate-private-independent-schools/) of boards and independent schools that supervise home education, with questions worth asking each one.", s: ["REG", "AB"] },
    { h: "AISCA learner supports", w: "https://aisca.ab.ca/", f: "Support for a child with special needs.", how: "The province funds the Association of Independent Schools and Colleges of Alberta to offer resources, workshops, virtual consultations and, when needed, assessments to home education families who ask.", s: ["HE"] },
    { h: "Alberta Home Education Association (AHEA)", w: "AHEA", f: "The provincial home education society, registered in 1986.", ul: [
        "An annual convention and curriculum fair (next: May 27–29, 2027), a used curriculum sale, and a graduation ceremony.",
        "Plain-language pages for families new to home education, on high school and on special needs.",
        "Membership is $40 a year per person; members agree to the association's foundational documents, which state Christian values."],
      how: "Leave a voicemail at [403-236-1173](tel:+14032361173), or write to PO Box 6077, Leduc, AB T9E 2A2.",
      s: ["AHEA", "https://www.aheaonline.com/events/", "https://www.aheaonline.com/ahea-membership-information/", "https://www.aheaonline.com/about-ahea/", "https://www.aheaonline.com/contact-us/"],
      xt: ["2027-05-29", "An annual convention and curriculum fair (next: May 27–29, 2027), a used curriculum sale, and a graduation ceremony.", "An annual convention and curriculum fair each spring, a used curriculum sale, and a graduation ceremony."] },
    { h: "Alberta Education Exam Administration", f: "Registering for diploma exams.", how: "Arrange a writing centre with your supervising school, then register in myPass. For more help, email [exam.admin@gov.ab.ca](mailto:exam.admin@gov.ab.ca).", s: ["HB"] },
    { h: "A lawyer", f: "A legal question about your own family's situation.", how: "The Law Society of Alberta's [Lawyer Directory](https://www.lawsociety.ab.ca/public/findalawyer/) lets you search by city or town and practice area.", s: ["https://www.lawsociety.ab.ca/public/findalawyer/"] },
    { h: "Other home-ed families", f: "Everything else.", how: "See the [Groups tab](#groups), and the [library home-ed programs](#resources:meetups) on the Resources tab.", s: [] }
  ],

  /* Groups (cards come from places.js listings with gp) */
  groupsLead: "Co-ops, nature groups and learning programs around Central Alberta, with the plain facts. Each group sets its own rules, so ask before you go.",
  groupsEnd: "Don't see your area? Many local home-ed groups run on Facebook, and your supervising school can often point you to families nearby.",
  fbPlace: "",
  kinds: { "co-op": "Co-ops", "nature group": "Nature groups", "learning center": "Learning centres", "enrichment program": "Enrichment", "4-H club": "4-H" },
  kname: { "learning center": "Learning centre" },
  /* whole town names (Alberta has no counties in the towns table) */
  areas: [
    ["Red Deer", ["Red Deer", "Blackfalds", "Penhold", "Springbrook", "Gasoline Alley", "Red Deer County"]],
    ["Lacombe and Ponoka", ["Lacombe", "Ponoka", "Bentley", "Clive", "Alix", "Rimbey", "Bashaw"]],
    ["Sylvan Lake and west", ["Sylvan Lake", "Eckville", "Benalto", "Spruce View", "Caroline", "Rocky Mountain House"]],
    ["Innisfail, Olds and south", ["Innisfail", "Bowden", "Olds", "Didsbury", "Carstairs", "Sundre", "Markerville", "Three Hills", "Trochu"]],
    ["Stettler and east", ["Stettler", "Delburne", "Elnora", "Big Valley", "Erskine", "Castor", "Drumheller"]]
  ],

  /* Resources */
  resLead: "The extras that make home education in Central Alberta easier, most of them free.",
  res: [
    { h: "Your library card", items: [
        ["[Borrow across Alberta](https://prl.ab.ca/about-us/alberta-wide-borrowing)", "A card from your local library lets you borrow at public libraries all over Alberta, and return items to any participating library.", ["https://prl.ab.ca/about-us/alberta-wide-borrowing"]],
        ["[Red Deer Public Library](https://rdpl.org/)", "Cards are free for City of Red Deer residents. The library also keeps reading lists for each grade of Alberta's new social studies curriculum.", ["https://rdpl.org/membership/", "https://rdpl.org/"]],
        ["[eLibrary](https://prl.ab.ca/elibrary)", "Parkland Regional Library System's online collection: e-books and audiobooks (Libby and cloudLibrary), language learning, and research resources.", ["https://prl.ab.ca/elibrary"]]] },
    { h: "Parks", items: [
        ["[Nature Source](https://www.albertaparks.ca/albertaparks-ca/plan-your-visit/programs-events-and-tours/nature-source-learning-resources/)", "Alberta Parks' free learning activities, photos and videos about wildlife and nature through the seasons.", ["https://www.albertaparks.ca/albertaparks-ca/plan-your-visit/programs-events-and-tours/nature-source-learning-resources/"]],
        ["Programs in parks", "Alberta Parks educators run programs in parks, and some by videoconference. Check with the park you plan to visit.", ["https://www.albertaparks.ca/albertaparks-ca/plan-your-visit/programs-events-and-tours/school-programs/"]],
        ["[Kananaskis Conservation Pass](https://www.alberta.ca/kananaskis-conservation-pass)", "Heading to Kananaskis Country or the Bow Valley? Parked vehicles need a pass: $15 a day or $90 a year for a personal vehicle.", ["https://www.alberta.ca/kananaskis-conservation-pass"]]] },
    { h: "Museums and science centres", items: [
        ["Homeschool days and home-ed rates", "Some museums run days just for home-ed students, like the Royal Tyrrell Museum of Palaeontology's [Homeschool Day](https://www.tyrrellmuseum.com/whats_on/special_events/homeschool_days), and TELUS Spark Science Centre offers [home education admission](https://kb.sparkscience.ca/home-education-bookings) booked by phone a day ahead. Each place's card has the details.", ["https://www.tyrrellmuseum.com/whats_on/special_events/homeschool_days", "https://kb.sparkscience.ca/home-education-bookings"]]] },
    { h: "Planning and lessons", items: [
        ["Alberta's curriculum", "What students learn in each subject and grade, online at [LearnAlberta](https://curriculum.learnalberta.ca/home/en). Alberta is renewing its curriculum, with new social studies in Grades 4 to 6 in 2026/27.", ["CUR", "https://curriculum.learnalberta.ca/home/en"]],
        ["LearnAlberta resources", "All parents can use LearnAlberta's public resources, searchable by grade, subject and type.", ["HB"]],
        ["[Home Education Handbook](https://open.alberta.ca/publications/home-education-handbook)", "Alberta's own guide to both kinds of program, with a quick-reference table at the end.", ["HB"]]] },
    { h: "Clubs and activities", items: [
        ["[4-H](https://4hab.com/)", "Clubs across Alberta for ages 9 to 20, and [Cleaver Kids](https://4hab.com/cleaver-kids/) for ages 6 to 8. The membership fee is $145 a year. 4-H Alberta's club map shows clubs near you.", ["https://4hab.com/faqs/", "https://4hab.com/cleaver-kids/", "https://4hab.com/new-to-4h/"]]] },
    { h: "High school and beyond", items: [
        ["Credits and diploma exams", "See [The law, section 10](#law:10).", []],
        ["Transcripts", "Alberta keeps an official Transcript of High School Achievement for every student who earns high school credits or diploma exam marks.", ["HB"]]] }
  ]
};
