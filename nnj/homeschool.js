/* Homeschool Resources page for the North Jersey site (researched Dec 19, 2026: tools/research-homeschool-nj-2026-12-19/NOTES.md).
   Same shape as the Maine homeschool.js. index.html draws it; this file holds only the words and sources.
   Facts come only from official sources (nj.gov, the organization's own site), with a source on every answer or item.
   Markup in text: **bold**, [label](https://…). Listed place names become links to their cards by themselves.
   The Groups tab is drawn from places.js (listings with a `gp` field), not from here (listings with gp; NJHSA is on the Advice tab only). */
window.HSR = {
  title: "Homeschool Resources",
  intro: "Thinking about homeschooling in New Jersey, just starting, or a few years in? The rules, the people to ask and the groups to join, all in one place.",
  foot: "This page explains New Jersey's rules in plain words. It isn't legal advice. For a question about your own situation, see the [Advice tab](#advice).",
  S: {
    FAQ: "https://www.nj.gov/education/safety/nontraditional/faq_homeschool.shtml",
    NT: "https://www.nj.gov/education/safety/nontraditional/",
    PATH: "https://www.nj.gov/education/adulted/pathways/",
    GED: "https://www.nj.gov/education/adulted/pathways/ged/",
    TCCP: "https://www.nj.gov/education/adulted/pathways/tccp/",
    STD: "https://www.nj.gov/education/standards/",
    CTY: "https://www.nj.gov/education/about/counties/",
    DOE: "https://www.nj.gov/education/about/contact/",
    NJHSA: "https://www.njhsa.net/",
    NJHSAP: "https://www.njhsa.net/programs",
    CCM: "https://www.ccm.edu/admissions/high-school-dual-enrollment/",
    IMM: "https://nj.gov/health/vaccines/nj-immunization-requirements",
    ATH: "https://www.nj.gov/education/safety/health/athlete/",
    SIAA: "https://www.njsiaa.org/sites/default/files/documents/2025-08/njsiaa-policies-and-procedures-25-26-final.pdf"
  },
  /* "Your year at a glance" on Start here: [when, text, sources, [last day, text from then on]?] */
  year: { lead: "New Jersey sets no yearly filing or test for homeschoolers, so this list is short.", items: [
    ["When you start", "Letting your local board of education know is encouraged, not required. If your child is leaving high school, fill out the district's transfer form.", ["FAQ"]],
    ["Fall, high school", "Planning on an AP exam? Contact schools as early in the school year as you can. They order exams in mid-November.", ["https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam"]],
    ["Before a sports season", "If your board of education lets your child play on a school team, the sports physical has to be within 365 days before the first official practice.", ["FAQ", "ATH"]],
    ["Every year", "Apply again if your child wants shared-time classes at the county vocational school. Ask the school for its deadline.", ["FAQ"]]
  ] },
  tabs: [["start", "Start here"], ["law", "The law"], ["advice", "Advice"], ["groups", "Groups"], ["resources", "Resources"]],

  /* Start here: [question, answer, sources] */
  faq: [
    "Getting started",
    ["Is homeschooling legal in New Jersey?", "Yes. State law lets a child receive \"equivalent instruction elsewhere than at school,\" and the [New Jersey Department of Education](https://www.nj.gov/education/safety/nontraditional/faq_homeschool.shtml) says that covers teaching your child at home.", ["FAQ"]],
    ["Which kids does the law cover?", "Children between 6 and 16.", ["FAQ"]],
    ["Do I have to tell anyone?", "Usually not. The state encourages you to let your local board of education know, so no questions come up later. If you take a child out of high school, you fill out the district's transfer form, which asks about your plan to teach elsewhere than at school.", ["FAQ"]],
    ["Can the school district ask for paperwork?", "Only if it has credible evidence that a child isn't being educated. Then it may ask for a letter of intent. The state says withdrawing a child to homeschool is not, by itself, that kind of evidence.", ["FAQ"]],
    ["Do I need a teaching certificate?", "No. Whoever teaches your child at home doesn't need a New Jersey teaching certificate.", ["FAQ"]],
    ["Is \"home instruction\" the same thing?", "No. In New Jersey, home instruction means teaching a district provides at home, for example during a health condition. Teaching your own child is called homeschooling.", ["NT"]],
    "Teaching and testing",
    ["What do I have to teach?", "Instruction that's equivalent to what the public schools give children of the same grade. The district doesn't review or approve your curriculum, and you're responsible for how your child does. The state's [learning standards](https://www.nj.gov/education/standards/) show what public schools cover at each grade, if you'd like a guide.", ["FAQ", "STD"]],
    ["Is there testing?", "No. Homeschooled children don't have to take state or district standardized tests, and the district isn't required or allowed to test them.", ["FAQ"]],
    ["Can I use an online program or a tutor?", "Yes. You choose the program, and you're responsible for it. The state and the district don't approve it.", ["FAQ"]],
    "Public school classes, sports and services",
    ["Can my child join a class or a sport at our public school?", "It's up to your local board of education. A board may allow it, and may lend textbooks, but isn't required to. Ask your district. More in [The law, section 4](#law:4).", ["FAQ"]],
    ["What vaccination records does the school need?", "If your board says yes, your child meets the same requirements as enrolled students. Schools enforce the state's immunization requirements for children attending school, with medical or religious exemptions only. High school sports also need a sports physical within 365 days before the first practice. What a single class or activity needs varies, so check with your school.", ["FAQ", "IMM", "ATH", "SIAA"], "vaccines"],
    ["What about special education?", "Districts must find and evaluate children with disabilities, including homeschooled children. Send your district a written request, and the child study team meets with you to decide whether to evaluate. Services come with enrolling, or with a plan the district chooses to offer if you don't enroll.", ["FAQ"]],
    "High school and after",
    ["Who gives the high school diploma?", "The local district doesn't give homeschoolers a diploma. A homeschooled teen can earn a New Jersey state-issued diploma by passing the [GED test](https://www.nj.gov/education/adulted/pathways/ged/), or later by completing [30 college credits](https://www.nj.gov/education/adulted/pathways/tccp/).", ["FAQ", "PATH", "TCCP"]],
    ["What if we go back to school later?", "Your child is placed like any new student, using the same assessment the school gives everyone for that subject or grade, and isn't held to a higher standard.", ["FAQ"]],
    "Other families",
    ["Where do I find other homeschool families?", "See the [Groups tab](#groups), and the [library homeschool programs](#resources:meetups) on the Resources tab.", []]
  ],

  /* The law */
  lawLead: "New Jersey's homeschool law is short. Here's what it says, and what it leaves to you.",
  steps: ["Let your district know (optional)", "Teach equivalent instruction", "No yearly filing or tests"],
  law: [
    { h: "Who", p: ["Every parent or guardian of a child between 6 and 16 must see that the child attends public school, attends a day school with equivalent instruction, or receives equivalent instruction elsewhere than at school. The state says the last choice allows homeschooling."], s: ["FAQ"] },
    { h: "Telling the district", ul: [
        "**In general:** no notice is required. The state encourages you to tell your local board of education anyway, so questions don't come up.",
        "**Leaving high school:** you complete the district's transfer form, which includes your plan to teach elsewhere than at school.",
        "**If the district asks:** a board may ask for a letter of intent only when it has credible evidence a child isn't being educated. Withdrawing to homeschool isn't that evidence on its own.",
        "**Records:** the district doesn't have to keep a record for a homeschooled child. If you send it information, it may keep a record only to show your child is being educated."], s: ["FAQ"] },
    { h: "What to teach", p: ["The test is academic equivalence. In State v. Massa (1967), a New Jersey court held that parents need to show only that their teaching is academically equivalent to the local public school, not that it matches the social side of group schooling.", "There's no list of required subjects or days for homeschoolers, no curriculum approval, no teaching certificate, and no required testing. You may ask your district for its curriculum, which is a public record (you may pay copying costs). The state's [learning standards](https://www.nj.gov/education/standards/) cover nine content areas."], s: ["FAQ", "STD"],
      sub: ["If you plan by subject, these places can help:", ["English and language arts [places](#subj:ela)", "Math [places](#subj:math)", "Science [places](#subj:sci)", "Social studies [places](#subj:soc)", "Physical education [places](#subj:phys)", "Health education [places](#subj:hlth)", "Library skills [places](#subj:libs)", "Fine arts [places](#subj:fine)", "Computer skills [places](#subj:comp)"]] },
    { h: "Public school classes, activities and sports", ul: [
        "**Classes, activities and sports:** your local board of education may allow them, but doesn't have to. If it does, your child meets the same requirements as enrolled students ([records the school may need](#start:vaccines)). For high school teams, [NJSIAA's homeschool guidelines](https://www.njsiaa.org/sites/default/files/documents/2025-08/njsiaa-policies-and-procedures-25-26-final.pdf) also ask that you live in the district and send the principal a written request to try out.",
        "**Textbooks:** a board may lend books or materials, but doesn't have to.",
        "**County vocational school (shared time):** if you live in the county, your child may apply each year, and may attend if there's space. Once enrolled, your child is a public school student, and the home district pays tuition and provides transportation."], s: ["FAQ", "SIAA"] },
    { h: "Special education", p: ["Federal law requires districts to identify, locate and evaluate children with disabilities, including homeschooled children. After a written request, the child study team, you and a regular education teacher meet to decide whether an evaluation is warranted. If your child is eligible, a free appropriate public education is offered when you enroll. If you don't enroll, the district may choose to provide services through a plan."], s: ["FAQ"] },
    { h: "High school and diplomas", ul: [
        "The local district doesn't give homeschoolers a state-endorsed diploma. A homeschooled teen who re-enrolls is checked against state and local requirements, like any returning student.",
        "**[GED](https://www.nj.gov/education/adulted/pathways/ged/):** passing every section earns a New Jersey state-issued high school diploma. Teens of 16 or 17 not enrolled in school need a consent form signed by a parent.",
        "**[30 college credits](https://www.nj.gov/education/adulted/pathways/tccp/):** 30 general education credits toward a degree, including at least 3 each in English, math, science and social studies, with at least a C average, also earn a state-issued diploma. It isn't open to anyone who already has a high school diploma."], s: ["FAQ", "GED", "TCCP"] },
    { h: "Going back to school", p: ["A returning child is placed like any new student, on an objective assessment given to all students for that subject or grade, and can't be held to a higher standard. Placement may consider state test scores for the grade."], s: ["FAQ"] },
    { h: "In court", p: ["If a parent is charged under the attendance law, the parent first shows evidence of equivalent instruction elsewhere than at school, and then the state has to prove the instruction doesn't qualify (State v. Vaughn, 1965). A parent who doesn't comply with the law can be fined as a disorderly person."], s: ["FAQ"] }
  ],
  lawLinks: [
    ["NJ Department of Education: Homeschooling FAQ", "FAQ"],
    ["NJ Department of Education: Non-traditional schooling", "NT"],
    ["NJ Department of Education: Pathways to a high school diploma", "PATH"]
  ],

  /* Advice: one card per source of help */
  adviceLead: "New Jersey has no state homeschool office, and what and how to teach is up to you. These are the people who can help with the rest.",
  advice: [
    { h: "New Jersey Department of Education", w: "https://www.nj.gov/education/", f: "General questions, and the state's [homeschooling FAQ](https://www.nj.gov/education/safety/nontraditional/faq_homeschool.shtml).", how: "Call the department at [609-376-3500](tel:+16093763500).", s: ["FAQ", "DOE"] },
    { h: "Your county office of education", f: "Questions about how your district handles things.", how: "Each county has an office of the Department of Education that works with local districts; find yours on the [department's list](https://www.nj.gov/education/about/counties/).", s: ["CTY"] },
    { h: "Your local board of education", f: "The high school transfer form, a letter if you choose to send one, the district's curriculum, textbooks, and asking about [classes, activities or sports](#law:4).", how: "Your district's website lists its central office.", s: ["FAQ"] },
    { h: "Your district's child study team", f: "Special education evaluations.", how: "Send the district a written request for an evaluation.", s: ["FAQ"] },
    { h: "Your county vocational school", f: "Shared-time career programs for homeschooled teens ([The law, section 4](#law:4)).", how: "Apply each year to your county's vocational school.", s: ["FAQ"] },
    { h: "North Jersey Home Schoolers Association (NJHSA)", w: "NJHSA", f: "A regional association of Christian homeschooling families.", ul: [
        "Member families come from across northern New Jersey and lower New York; the most popular activities are in Hawthorne, Oakland, Newfoundland, Cedar Grove, North Haledon, Ridgewood, Wyckoff and Fardale.",
        "Academic, athletic, music, fine arts and social clubs, field days, a Travelers Club for field trips, and 8th and 12th grade graduations.",
        "Membership; programs are for members."],
      how: "Start on the [NJHSA website](https://www.njhsa.net/).", s: ["NJHSA", "NJHSAP"] },
    { h: "A lawyer", f: "A legal question about your own family's situation.", how: "Your county bar association's lawyer referral service, open to county residents; the New Jersey State Bar Association [lists them by county](https://njsba.com/county-bar-associations-for-the-public/).", s: ["https://njsba.com/county-bar-associations-for-the-public/"] },
    { h: "Other homeschool families", f: "Everything else.", how: "See the [Groups tab](#groups), and the [library homeschool programs](#resources:meetups) on the Resources tab.", s: [] }
  ],

  /* Groups (cards come from places.js listings with gp) */
  groupsLead: "Co-ops, nature groups and learning communities around North Jersey, with the plain facts. Each group sets its own rules, so ask before you go.",
  groupsEnd: "Don't see your area? Many local homeschool groups run on Facebook, and libraries near you may host homeschool meetups.",
  fbPlace: "",
  kinds: { "co-op": "Co-ops", "nature group": "Nature groups", "learning center": "Learning centers", "enrichment program": "Enrichment", "4-H club": "4-H" },
  areas: [["Morris & Sussex", "Morris Sussex"], ["Passaic & Bergen", "Passaic Bergen"], ["Essex & Union", "Essex Union"], ["Somerset & Hunterdon", "Somerset Hunterdon"], ["Warren", "Warren"], ["New York", "Orange Rockland"]],

  /* Resources */
  resLead: "The extras that make homeschooling in North Jersey easier, many of them free.",
  res: [
    { h: "Your library card", items: [
        ["[JerseyCat](https://www.njstatelib.org/services_for_libraries/statewide_services/jerseycat/)", "The free statewide interlibrary loan program: member libraries borrow books for you from other New Jersey libraries, and from out of state when needed.", ["https://www.njstatelib.org/services_for_libraries/statewide_services/jerseycat/"]],
        ["[JerseyClicks](https://www.njstatelib.org/services_for_libraries/statewide_services/jerseyclicks/)", "Online databases from the New Jersey State Library, free for every New Jersey resident, including EBSCO databases for K–12 students.", ["https://www.njstatelib.org/services_for_libraries/statewide_services/jerseyclicks/"]],
        ["[Pillar Libraries](https://pillarlibraries.org/who-we-are/)", "More than 60 member libraries in Essex, Hunterdon, Morris, Somerset, Sussex, Union and Warren counties form one library network (it was called MAIN until 2026).", ["https://pillarlibraries.org/who-we-are/"]],
        ["[BCCLS](https://bccls.org/about/)", "A group of 79 public libraries, mostly in Bergen County, with some in Essex, Hudson and Passaic, with a shared catalog and reciprocal borrowing.", ["https://bccls.org/about/"]],
        ["Museum passes", "Many libraries lend them free; ask yours. Here, the Family deals filter shows places with library passes.", []]], },
    { h: "Parks, zoo and nature", items: [
        ["[Morris County parks homeschool days](https://njmorris.myvscloud.com/webtrac/web/search.html?Module=AR&Display=Detail&Keyword=homeschool)", "Hands-on classes for homeschoolers at Great Swamp Outdoor Education Center, Pyramid Mountain Natural Historic Area, Fosterfields Living Historical Farm and Frelinghuysen Arboretum. Dates are on the Events tab.", ["https://njmorris.myvscloud.com/webtrac/web/search.html?Module=AR&Display=Detail&Keyword=homeschool"]],
        ["[Turtle Back Zoo Homeschool Days](https://www.turtlebackzoo.com/learn/homeschool/)", "A drop-off science class for ages 6–12, about once a month, in the zoo or nearby South Mountain Reservation.", ["https://www.turtlebackzoo.com/learn/homeschool/"]],
        ["[Junior Rangers](https://www.nps.gov/morr/learn/kidsyouth/index.htm)", "Pick up the Junior Ranger handbook at Morristown National Historical Park, then show it to a ranger at Jockey Hollow or Washington's Headquarters for a badge.", ["https://www.nps.gov/morr/learn/kidsyouth/index.htm"]]] },
    { h: "Museums", items: [
        ["[Liberty Science Center](https://lsc.org/education/families/home-school)", "Welcomes homeschool co-ops to its STEM programs; call or email to plan a visit.", ["https://lsc.org/education/families/home-school"]],
        ["[Liberty Hall Museum](https://libertyhall.kean.edu/homeschool-and-multi-level-programs/)", "Homeschool and multi-level history programs, booked through the museum.", ["https://libertyhall.kean.edu/homeschool-and-multi-level-programs/"]],
        ["[Museums for All](https://museums4all.org/for-visitors/)", "$5 or less per person, for up to four people, with an EBT card at participating museums.", ["https://museums4all.org/for-visitors/"]]] },
    { h: "Planning and lessons", items: [
        ["[New Jersey Student Learning Standards](https://www.nj.gov/education/standards/)", "What public schools teach in nine content areas, grade by grade. Handy for planning.", ["STD"]],
        ["[4-H from Home](https://nj4h.rutgers.edu/4h-from-home/)", "Rutgers 4-H's online resource for New Jersey kids and families: webinars and at-home activities, from science to healthy living.", ["https://nj4h.rutgers.edu/4h-from-home/"]]] },
    { h: "Clubs and activities", items: [
        ["[4-H](https://nj4h.rutgers.edu/)", "Rutgers runs 4-H for grades K–13, with an office in every county that can point you to a club.", ["https://nj4h.rutgers.edu/", "https://nj4h.rutgers.edu/about/counties.php"]],
        ["Scouting", "Local packs and troops through [Patriots' Path Council](https://ppcscouting.org/) (Morris, Somerset, Sussex, Union and part of Middlesex) or [Northern New Jersey Council](https://scoutingnnj.org/). Scouting America's [Lone Scout option](https://www.scouting.org/commissioners/lone-scout), which names homeschoolers as an example, lets a youth take part with an approved adult counselor.", ["https://ppcscouting.org/", "https://scoutingnnj.org/", "https://www.scouting.org/commissioners/lone-scout"]],
        ["Public school classes and sports", "Up to your board of education; see [The law, section 4](#law:4).", []]] },
    { h: "High school and beyond", items: [
        ["College courses", "[County College of Morris's Challenger Program](https://www.ccm.edu/admissions/high-school-dual-enrollment/) lets homeschooled high schoolers take college courses, online or on campus.", ["CCM"]],
        ["County vocational schools", "Homeschooled teens in the county may apply each year for shared-time programs; see [The law, section 4](#law:4).", ["FAQ"]],
        ["AP exams", "Homeschoolers take [AP exams](https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam) at a local school that gives them; the College Board says to contact schools early in the school year.", ["https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam"]],
        ["A state-issued diploma", "By passing the [GED](https://www.nj.gov/education/adulted/pathways/ged/), or by completing [30 college credits](https://www.nj.gov/education/adulted/pathways/tccp/).", ["GED", "TCCP"]]] }
  ]
};
