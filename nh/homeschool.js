/* Homeschool Resources page for the New Hampshire site (researched Dec 20, 2026: tools/research-nh-2026-12-18/homeschool/NOTES.md).
   Same shape as nnj/homeschool.js. index.html draws it; this file holds only the words and sources.
   Facts come only from official sources (gc.nh.gov, education.nh.gov, the organization's own site), with a source on every answer or item.
   NH's home education law changed on July 1, 2026 (HB 1268, 2026 laws ch. 297): this file describes the law as it now stands.
   Markup in text: **bold**, [label](https://…). Listed place names become links to their cards by themselves.
   The Groups tab is drawn from places.js (listings with a `gp` field), not from here. */
window.HSR = {
  title: "Homeschool Resources",
  intro: "Thinking about homeschooling in New Hampshire, just starting, or a few years in? The rules, the people to ask and the groups to join, all in one place.",
  foot: "This page explains New Hampshire's rules in plain words, as the law stands since July 1, 2026. It isn't legal advice. For a question about your own situation, see the [Advice tab](#advice).",
  S: {
    HE: "https://www.education.nh.gov/who-we-are/division-of-education-and-analytic-resources/bureau-educational-opportunities/home-education",
    TA: "https://www.education.nh.gov/sites/g/files/ehbemt326/files/inline-documents/2026/home-education-ta-hb-1268_0.pdf",
    A: "https://gc.nh.gov/rsa/html/XV/193-A/193-A-mrg.htm",
    C1: "https://gc.nh.gov/rsa/html/XV/193/193-1.htm",
    C1C: "https://gc.nh.gov/rsa/html/XV/193/193-1-c.htm",
    RULES: "https://www.education.nh.gov/education-pathways/home-education/home-education-rules-and-regulations",
    LNK: "https://www.education.nh.gov/education-pathways/home-education/links-and-resources",
    CTE: "https://www.education.nh.gov/sites/g/files/ehbemt326/files/inline-documents/sonh/homeschooling-and-cte-003.pdf",
    NHHC: "https://nhhomeschooling.org/",
    NHHCA: "https://nhhomeschooling.org/about-us/",
    CUHE: "https://cuhenh.org/",
    PIC: "https://picnh.org/",
    NHSLB: "https://www.nhsl.dncr.nh.gov/services/borrowing-libraries",
    NHSLC: "https://nhsl.dncr.nh.gov/collections/catalogs",
    H4: "https://extension.unh.edu/new-hampshire-4-h/about/join-new-hampshire-4-h",
    LGF: "https://wildlife.nh.gov/fishing-new-hampshire/learn-fish-lets-go-fishing-program",
    CMNH: "https://childrens-museum.org/plan-your-visit/",
    M4A: "https://museums4all.org/for-visitors/"
  },
  /* "Your year at a glance" on Start here: [when, text, sources, [last day, text from then on]?] */
  year: { lead: "New Hampshire's home education law sets no yearly filing, test or report, so this list is short.", items: [
    ["September 30", "The cutoff for age 6. A child who turns 6 after this date doesn't have to start until the next school year.", ["C1"]],
    ["Fall, high school", "Planning on an AP exam? Contact schools as early in the school year as you can. They order exams in mid-November.", ["https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam"]],
    ["Before a class or season", "If your child wants to join a public school course, club or team, ask for the school board's participation policy and its sign-up dates.", ["C1C"]],
    ["Any time", "A declaration of home education is needed only when you take a child out of public school, or to join its programs.", ["A"]],
    ["When you finish", "A certificate of completion is optional. Send yours to the commissioner of education, and the state issues one within 30 days.", ["A"]]
  ] },
  tabs: [["start", "Start here"], ["law", "The law"], ["advice", "Advice"], ["groups", "Groups"], ["resources", "Resources"]],

  /* Start here: [question, answer, sources] */
  faq: [
    "Getting started",
    ["Is homeschooling legal in New Hampshire?", "Yes. State law says a parent may educate their own child at home, and calls it a natural right. The rules are in [RSA 193-A](https://gc.nh.gov/rsa/html/XV/193-A/193-A-mrg.htm), which was rewritten on July 1, 2026.", ["A", "TA"]],
    ["Which kids does the law cover?", "Children who are at least 6 and under 18. A child who turns 6 after September 30 doesn't have to start until the next school year.", ["A", "C1"]],
    ["Do I have to tell anyone?", "Not for a child who has never been in public school and isn't using any public school programs. The state says you only need to give notice when you take a child out of a public school, or when you want your child to join public school courses or activities. A declaration of home education is optional otherwise.", ["A", "TA"]],
    ["Is homeschooling with an Education Freedom Account the same thing?", "No. The state treats it as a separate path. A student who joins the EFA program is not home educated under RSA 193-A, and the home education program ends.", ["A", "HE", "TA"]],
    "Teaching and records",
    ["What do I have to teach?", "The law no longer lists required subjects, and it doesn't ask you to submit a plan. A home educated student is one whose education is provided, coordinated or directed by a parent. Your district superintendent must work with you if you ask for help.", ["A"]],
    ["Do I need a portfolio, records or a yearly evaluation?", "No. The state's 2026 advisory says the new law eliminated required portfolios, evaluations and recordkeeping. Keeping your own records is up to you.", ["TA"]],
    "Public school classes, sports and services",
    ["Can my child join a class or a sport at our public school?", "Yes. Home educated students may take part in a district's courses and co-curricular programs, such as clubs, athletics and performing groups. The district's rules for you can't be stricter than its rules for its own students. More in [The law, section 4](#law:4).", ["C1C", "TA"]],
    ["What if the school district has its own rules for homeschoolers?", "The law says no school board, principal, superintendent or state official may adopt or enforce policies governing home educated students, except the policies for the courses and programs in [section 4](#law:4).", ["A"]],
    ["What about special education?", "The state says its Child Find process applies to home educated children, too. If your child may have a disability, you can ask your district about an evaluation. Call Child Find at [(603) 628-6257](tel:+16036286257).", ["HE"]],
    "Your rights",
    ["Is my information kept private?", "Yes. Anything you give a state agency, school district or other government body about your home education program is confidential, and can't be shared with other agencies or anyone else without your written consent.", ["A"]],
    ["Can homeschooling on its own count as neglect?", "No. The law presumes home education counts as the education required by law, and a child can't be considered neglected only for being in a home education program.", ["A", "TA"]],
    "High school and after",
    ["Who gives a high school diploma?", "New Hampshire's home education law neither requires nor provides a completion credential for home educated students. A parent may sign an optional certificate of completion, and the state will issue its own certificate that the student finished a home education program. More in [The law, section 6](#law:6).", ["A", "HE"]],
    ["What if we go back to school later?", "The principal evaluates your child's earlier learning to decide where to place them and how far along they are toward the required competencies. Ask your school about its credit policies for high school.", ["HE"]],
    "Other families",
    ["Where do I find other homeschool families?", "See the [Groups tab](#groups), the statewide groups on the [Advice tab](#advice), and the [library homeschool programs](#resources:meetups) on the Resources tab.", []]
  ],

  /* The law */
  lawLead: "New Hampshire's homeschool law became much shorter on July 1, 2026. Here's what it says, and what it leaves to you.",
  steps: ["Teach your child at home", "No notice, unless leaving or using public school", "No required evaluations"],
  law: [
    { h: "Who", p: ["Every parent of a child who is at least 6 and under 18 must see that the child attends the public school they're assigned to, unless an exception applies. Home education under RSA 193-A is one of those exceptions. A child who turns 6 after September 30 isn't required to attend until the next school year.", "A home educated student is a student whose education is provided, coordinated or directed by a parent for their own child. \"Parent\" includes a guardian or someone with legal custody. A home education program is open to a child \"regardless of ability, disability, developmental status, or educational needs.\""], s: ["A", "C1"] },
    { h: "Telling anyone", ul: [
        "**In general:** no notice is required. A declaration of home education, a signed statement with the child's name, date of birth and address, is optional.",
        "**When you do need one:** when you withdraw a child from public school, or when you want your child to use public school programs under RSA 193:1-c ([section 4](#law:4)).",
        "**The state:** the Department of Education doesn't accept or keep home education notices, and doesn't pass them on to districts.",
        "**Ending a program:** no notice. A home education program ends by itself when the student enrolls full time in a public school, a public charter school, a nonpublic school or the Education Freedom Account program."], s: ["A", "TA", "HE"] },
    { h: "What to teach, and records", p: ["The law doesn't list required subjects, and it doesn't require you to submit a plan. Your hours and dates don't have to follow the school district's calendar. The resident district superintendent must work with you if you ask for help meeting the goals of your program.", "Portfolios, recordkeeping and annual evaluations are no longer required. The State Board of Education is repealing the old Ed 315 rules that required them. A home educated child's data isn't tracked in the state's longitudinal data system unless the child takes part in the statewide assessment or is counted in the district's attendance for a course."], s: ["A", "TA"],
      /* NH places carry few cs subject tags yet, so these use the topic tags (same groupings as tools/tag-core.js) */
      sub: ["If you plan by subject, these places can help:", ["Reading and writing [places](#subj:lit)", "Math [places](#subj:math)", "Science and nature [places](#subj:eng-geo-space-marine-eco-animals-bot)", "History and social studies [places](#subj:hist-ind-geog)", "Art, music and theater [places](#subj:art-perf)", "Physical education [places](#subj:pe)"]] },
    { h: "Public school classes, activities and sports", ul: [
        "**Access:** home educated students may take part in the courses and co-curricular programs of the district where they live, including the statewide assessment and the PSAT. Co-curricular means clubs, athletics, performing groups and service activities.",
        "**One rule:** the school board sets a policy for taking part, and it can't be stricter for home educated students than for the district's own students.",
        "**Fees:** a district may charge a home educated student a fee for an activity only if it charges enrolled students the same fee.",
        "**Students with disabilities:** a student with a disability counts as home educated for this purpose until they earn a high school diploma or turn 21.",
        "**Nothing more is required:** taking part doesn't mean you must do more than RSA 193:1 and 193-A already ask of you."], s: ["C1C", "TA"] },
    { h: "Special education", p: ["Child Find is the federally supported process of identifying everyone from birth to age 21 who may have an educational disability. The state says it applies to home educated children as well. If your child could use the learning resources your district offers, you may contact the district where you live. Child Find's number is (603) 628-6257."], s: ["HE"] },
    { h: "Finishing, certificates and diplomas", ul: [
        "**Certificate of completion (optional):** a parent may sign a certificate with the child's name and birth date, the parents' names, the date of completion and a signature. If you send it to the commissioner of education, the state issues its own certificate within 30 days saying the student completed a home education program in New Hampshire.",
        "**No state credential required:** the state says home education law neither requires nor provides a secondary school completion credential for home educated students.",
        "**Done with school before 18:** a student who has earned a high school equivalency certificate, or whose parent documents completing a high school level home program with a certificate or letter to the Department of Education, is no longer required to attend school.",
        "**College and aid:** the state says home educated students meet federal student aid requirements by self-certifying that they completed secondary school through home education."], s: ["A", "C1", "HE"] },
    { h: "Going back to school", p: ["When a home educated student enrolls in a New Hampshire public school, the principal evaluates the student's prior educational experiences to decide their progress toward the required competencies. Districts should have policies for awarding high school credit based on those competencies."], s: ["HE"] },
    { h: "Your privacy and your rights", ul: [
        "**Confidential:** information given to any state agency, school district or government body about your program can't be shared with other agencies or third parties without your written consent.",
        "**No local rules:** no state or local official may adopt or enforce a policy governing home educated students, except the participation policy in [section 4](#law:4).",
        "**Child protection:** participation in home education is presumed to be the education the law requires, and the state can't use it as evidence of a failure to educate, or as a negative factor.",
        "**Education Freedom Accounts:** a student who joins the EFA program is not home educated under RSA 193-A, and a home education program ends when the student enrolls in it."], s: ["A", "TA"] }
  ],
  lawLinks: [
    ["RSA 193-A: Home education", "A"],
    ["RSA 193:1: Compulsory attendance", "C1"],
    ["RSA 193:1-c: Access to public school programs", "C1C"],
    ["NH Department of Education: Home education", "HE"],
    ["NH Department of Education: 2026 advisory on the new law (HB 1268)", "TA"]
  ],

  /* Advice: one card per source of help */
  adviceLead: "New Hampshire doesn't ask you to submit a plan or results, so these are the people who can help with everything else.",
  advice: [
    { h: "NH Department of Education: Home Education", w: "HE", f: "Questions about the home education law, the optional certificate of completion and the state's guidance.", how: "Email [homeeducation@doe.nh.gov](mailto:homeeducation@doe.nh.gov) or call [(603) 805-9581](tel:+16038059581).", s: ["HE"] },
    { h: "Your district superintendent", f: "Help meeting the goals of your program. The law says the superintendent must work with you if you ask.", how: "Your district's website lists its central office.", s: ["A"] },
    { h: "Your school board or principal", f: "How to take part in courses, clubs, sports and the statewide assessment, and the district's participation policy ([The law, section 4](#law:4)). Also placement, if your child enrolls later.", how: "Ask the school your child would attend.", s: ["C1C", "HE"] },
    { h: "Child Find", f: "Questions about an evaluation for a child who may have a disability.", how: "Call [(603) 628-6257](tel:+16036286257).", s: ["HE"] },
    { h: "Parent Information Center of New Hampshire", w: "PIC", f: "The Department of Education lists it with its Child Find resources, for families of children who may need special education.", how: "Call [(603) 224-7005](tel:+16032247005).", s: ["HE", "PIC"] },
    { h: "New Hampshire Homeschooling Coalition (NHHC)", w: "NHHC", f: "A volunteer group that has supported homeschooling in New Hampshire since 1989. It says it supports all reasons for and methods of homeschooling and isn't tied to any method, religion or political viewpoint.", ul: [
        "A representative in every area of the state.",
        "Publishes the New Hampshire Home Education Guidebook.",
        "Membership is free; members get a monthly newsletter and invitations to events.",
        "A member of the state's Home Education Advisory Council."],
      how: "Start on the [NHHC website](https://nhhomeschooling.org/).", s: ["NHHC", "NHHCA"] },
    { h: "Catholics United for Home Education NH (CUHE-NH)", w: "CUHE", f: "A statewide association of Catholic homeschool families and homeschool graduates, founded in 1989.", ul: [
        "Membership is free and open to New Hampshire parents who agree with its purpose and are homeschooling, intend to, or have done so.",
        "Keeps members up to date on homeschool bills and changes in the law."],
      how: "Start on the [CUHE-NH website](https://cuhenh.org/).", s: ["CUHE"] },
    { h: "A lawyer", f: "A legal question about your own family's situation.", how: "The New Hampshire Bar Association's [Lawyer Referral Service](https://www.nhbar.org/lawyer-referral-service/): call [603-229-0002](tel:+16032290002), weekdays 9–3:30. It charges a $25 administrative fee.", s: ["https://www.nhbar.org/lawyer-referral-service/"] },
    { h: "Other homeschool families", f: "Everything else.", how: "See the [Groups tab](#groups), and the [library homeschool programs](#resources:meetups) on the Resources tab.", s: [] }
  ],

  /* Groups (cards come from places.js listings with gp) */
  groupsLead: "Co-ops, nature groups and learning programs around New Hampshire, with the plain facts. Each group sets its own rules, so ask before you go.",
  groupsEnd: "Don't see your area? Many local homeschool groups run on Facebook, and the [NHHC](#advice) has a representative in every area of the state.",
  fbPlace: "",
  kinds: { "co-op": "Co-ops", "nature group": "Nature groups", "learning center": "Learning centers", "enrichment program": "Enrichment", "4-H club": "4-H" },
  areas: [["Seacoast", "Rockingham Strafford"], ["Merrimack Valley", "Hillsborough Merrimack"], ["Lakes", "Belknap Carroll"], ["West", "Cheshire Sullivan"], ["North", "Grafton Coos"]],

  /* Resources */
  resLead: "The extras that make homeschooling in New Hampshire easier, many of them free.",
  res: [
    { h: "Your library card", items: [
        ["Borrowing from other libraries", "Libraries across New Hampshire can borrow materials from each other for their patrons through the NH State Library's interlibrary loan system. Ask at your local library to place a request, and some libraries let you place requests yourself. The State Library also lets New Hampshire residents borrow from its own collections. [How it works](https://www.nhsl.dncr.nh.gov/services/borrowing-libraries).", ["NHSLB"]],
        ["NH Downloadable Books", "A statewide collection of eBooks and audiobooks, built to help New Hampshire public libraries give their patrons digital materials. [See the catalogs](https://nhsl.dncr.nh.gov/collections/catalogs).", ["NHSLC"]],
        ["Museum passes", "Many libraries lend them. At the Children's Museum of New Hampshire, for example, many libraries offer half-off admission for up to 4 people, and passes are reserved in advance through your library. Ask yours. The Family deals filter shows places with library passes.", ["CMNH"]]] },
    { h: "Nature and outdoors", items: [
        ["[Let's Go Fishing](https://wildlife.nh.gov/fishing-new-hampshire/learn-fish-lets-go-fishing-program)", "NH Fish and Game's classes teach introductory fishing skills to anglers age 8 and up. Trained volunteer instructors teach them statewide, year-round, with a class and then a trip to a local pond.", ["LGF"]]] },
    { h: "Museums and learning centers", items: [
        ["Homeschool programs", "Several listed places run classes for homeschoolers, from the New Hampshire Historical Society's workshops to Prescott Farm's Friday series. See the Groups tab, and search \"homeschool\" on the Places and Events tabs.", []],
        ["[Museums for All](https://museums4all.org/for-visitors/)", "Admission is $5 or less for up to four people per EBT card at participating museums. Here, the Family deals filter shows New Hampshire museums with EBT, WIC or SNAP discounts.", ["M4A"]]] },
    { h: "Clubs and activities", items: [
        ["[4-H](https://extension.unh.edu/new-hampshire-4-h/about/join-new-hampshire-4-h)", "New Hampshire 4-H runs community clubs, afterschool programs, county and statewide events, and short-term interest programs through ten county programs. Start with the county where you live; a staff member will connect you with a club leader. Families who'd rather not join a club can attend events and do projects as independent members.", ["H4"]],
        ["Public school classes and sports", "Up to the school board's participation policy; see [The law, section 4](#law:4).", ["C1C"]]] },
    { h: "High school and beyond", items: [
        ["Career and technical education", "A homeschooled student can attend one of the state's 28 regional CTE centers, after completing the equivalent of one year of high school. The student's home district provides transportation or reimburses it, and pays the cost of attending.", ["CTE"]],
        ["College and financial aid", "The Department of Education says home educated students meet federal student aid requirements by self-certifying that they completed secondary school through home education.", ["HE"]],
        ["Education Tax Credit scholarships", "New Hampshire families with a home education student age 5 to 20 and household income up to 300% of the federal poverty level may qualify; the New Hampshire Children's Scholarship Fund manages them. Homeschooling with an Education Freedom Account is a separate program, not home education under RSA 193-A. Details on the [Department of Education's page](https://www.education.nh.gov/who-we-are/division-of-education-and-analytic-resources/bureau-educational-opportunities/home-education).", ["HE"]],
        ["AP exams", "Homeschoolers take [AP exams](https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam) at a local school that gives them; the College Board says to contact schools early in the school year.", ["https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam", "LNK"]]] }
  ]
};
