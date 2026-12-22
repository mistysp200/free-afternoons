/* Homeschool Resources page for the Maine site (opened from the header button, the footer, or #homeschool,
   #homeschool=law, =advice, =groups, =resources). index.html draws it; this file holds only the words and sources.
   Facts come only from official sources (maine.gov, legislature.maine.gov, or the organization's own site), with a
   source on every answer or item. Research: tools/research-homeschool-2026-12-15/ (content.md).
   Markup in text: **bold**, [label](https://…), and links within the page: [label](#law:4) opens that tab at that spot
   (start:N or start:key = FAQ item, law:N = section, advice:N = card, resources:N = heading, resources:meetups; FAQ items take an optional key as a 4th field). Listed place names become links to their cards by themselves.
   The Groups tab is drawn from places.js (listings with a `gp` field), not from here.
   [places](#subj:math) after a subject = "· 71 places", counted from places.js, opening Places on that subject (several topic keys: #subj:hist-ind-geog).
   year = the "Your year at a glance" block on Start here: [when, text, sources, [last day, text from then on]?].
   A region without this file has no Homeschool button; the Alberta and North Jersey builds drop the tag. */
window.HSR = {
  title: "Homeschool Resources",
  intro: "Thinking about homeschooling in Maine, just starting, or a few years in? The rules, the people to ask and the groups to join, all in one place.",
  foot: "This page explains Maine's rules in plain words. It isn't legal advice. For a question about your own situation, see the [Advice tab](#advice).",
  S: {
    REQ: "https://www.maine.gov/doe/schools/schoolops/homeinstruction/requirements",
    HI: "https://www.maine.gov/doe/schools/schoolops/homeinstruction",
    A: "https://legislature.maine.gov/statutes/20-A/title20-Asec5001-A.html",
    B: "https://legislature.maine.gov/statutes/20-A/title20-Asec5021.html",
    IMM: "https://legislature.maine.gov/statutes/20-A/title20-Asec6355.html",
    CDCFAQ: "https://www.maine.gov/dhhs/mecdc/sites/maine.gov.dhhs.mecdc/files/Immunization%20Requirements%20for%20School%20Children%20FAQ%20Updated%207-13-2026.pdf",
    EC: "https://www.maine.gov/doe/learning/highered/earlycollege/eligibility",
    HOME: "https://www.homeschoolersofmaine.org/",
    HS: "https://www.homeschoolersofmaine.org/start-homeschooling/high-school-and-beyond/",
    PORT: "https://www.homeschoolersofmaine.org/events-services/home-portfolio-evaluations/"
  },
  year: { lead: "After your first notice, one date repeats every year: September 1. The rest is a suggested order for getting there with time to spare.", items: [
    ["Fall", "Decide how you'll show this year's progress. [The law](#law:4) lists the five choices. A test from your school district or a review by its advisory board has to be agreed on with the district before you file, so ask early.", ["REQ", "A"]],
    ["Fall, high school", "Planning on an AP exam? Contact schools as early in the school year as you can. They order exams in mid-November.", ["https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam"]],
    ["All year", "Teach at least 175 days, and save work samples if you're planning a portfolio review.", ["REQ", "PORT"]],
    ["Spring", "Book your test or review. [Homeschoolers of Maine](https://www.homeschoolersofmaine.org/events-services/home-portfolio-evaluations/) reviews portfolios any time of year, by mail, in groups or online. Ask about its deadlines when you register.", ["PORT"]],
    ["June 30", "The school year ends, and the next one starts July 1.", ["REQ"]],
    ["By September 1", "Send your letter saying you're continuing, with one assessment from the school year that just ended, even if it was your first. Starting for the first time in the fall? Your first notice is due the same day, with no assessment.", ["REQ", "A"]]
  ] },
  tabs: [["start", "Start here"], ["law", "The law"], ["advice", "Advice"], ["groups", "Groups"], ["resources", "Resources"]],

  /* Start here: [question, answer, sources] */
  faq: [
    "Getting started",
    ["Is homeschooling legal in Maine?", "Yes. Maine law calls it home instruction, and it's one of the recognized alternatives to attending public school.", ["A"]],
    ["Which kids does the law cover?", "Children from age 6 until their 17th birthday. A 5-year-old has to attend only if enrolled in public school and not withdrawn, so a 5-year-old who isn't enrolled needs no paperwork.", ["A"]],
    ["How do I start?", "Send a notice of intent within 10 calendar days of starting home instruction (or of taking your child out of school), or by September 1 if you start in the fall. File online through the Maine DOE's [Home Instruction Portal](https://www.maine.gov/doe/schools/schoolops/homeinstruction/requirements), or on paper to your local superintendent's office.", ["REQ"]],
    ["What goes in the notice?", "Your name, signature and address, your child's name and age, the start date, and your promise of at least 175 days of instruction a year and an annual assessment.", ["REQ", "A"]],
    ["Do I need a teaching degree or certificate?", "No. The law lists what the notice must include, and a teaching credential isn't on the list.", ["A"]],
    ["Is an online public school the same as homeschooling?", "No. [Maine Connections Academy](https://www.connectionsacademy.com/maine-virtual-school/learn-more/faqs), for example, is a virtual public charter school, and its own FAQ says it is not homeschooling.", ["https://www.connectionsacademy.com/maine-virtual-school/learn-more/faqs"]],
    "Teaching and testing",
    ["What subjects do I have to cover?", "English and language arts, math, science, social studies, physical education, health, library skills and fine arts. Maine studies once between grades 6 and 12, and computer proficiency shown once between grades 7 and 12. You choose how to teach them, and [The law, section 3](#law:3) links each one to places around Maine.", ["REQ", "A"]],
    ["Who picks the curriculum? Does the state pay for it?", "You do, and no. The DOE says parents choose the curriculum and take full responsibility for their child's education, and that home instruction is funded by the parent.", ["HI"]],
    ["Is there testing?", "Nothing is due with your first notice. After that, each September 1 letter comes with one assessment from the school year that just ended, your first year included. You choose one of five ways to show progress. [The law](#law:4) lists all five.", ["REQ"]],
    ["What records should I keep?", "Copies of everything you file, until home instruction ends. The state can ask to see them. What you file is confidential.", ["A"]],
    "Public school classes, sports and services",
    ["Can my child still take a class or play a sport at our public school?", "Yes. Apply in writing (to the superintendent for a class, to the principal for an activity), and your child follows the same rules and eligibility standards as enrolled students. The law says approval may not be unreasonably withheld. More in [The law, section 6](#law:6).", ["B"]],
    ["What vaccination records does the school need?", "For sports and other extracurricular activities, the same immunization records (and physical exam) as enrolled students. Maine allows only medical exemptions, signed by a doctor, nurse practitioner or physician associate. For a class on its own, check with your school.", ["B", "CDCFAQ", "IMM"], "vaccines"],
    ["What about special education?", "Homeschooled students are eligible for special education services under state and federal rules. Start with your local school district's special education office.", ["B"]],
    "High school and after",
    ["Can my teen take college classes?", "Yes. Homeschooled Maine high schoolers who filed a notice of intent are eligible for the state's [Aspirations program](https://www.maine.gov/doe/learning/highered/earlycollege/eligibility), which covers tuition for college courses at Maine community colleges and University of Maine campuses.", ["EC"]],
    ["Who gives the high school diploma?", "Maine has no state homeschool diploma. [Homeschoolers of Maine](https://www.homeschoolersofmaine.org/start-homeschooling/high-school-and-beyond/) explains that parents decide when high school is finished and issue the diploma and transcript themselves.", ["HS"]],
    ["What if we go back to school later?", "A school-age child who stops home instruction has to enroll in a public school or another approved alternative. The school decides grade placement, and in high school the principal decides how earlier work counts.", ["A"]],
    "Other families",
    ["Where do I find other homeschool families?", "See the [Groups tab](#groups), and the [library homeschool programs](#resources:meetups) on the Resources tab.", []]
  ],

  /* The law */
  lawLead: "Maine's homeschool rules fit on one page. Here they are, in order.",
  steps: ["File a notice", "Teach 175 days", "Send an assessment by Sept 1 (from year two)"],
  law: [
    { h: "Who", p: ["Children from age 6 until their 17th birthday. A child who turns 17, graduates early, or attends college full time with the commissioner's approval is no longer covered."], s: ["A"] },
    { h: "Your first notice", ul: [
        "**When:** within 10 calendar days of starting. Starting in the fall? By September 1. Taking a child out of school to homeschool for the first time in Maine? Within 10 days of withdrawing.",
        "**Where:** online through the DOE's [Home Instruction Portal](https://www.maine.gov/doe/schools/schoolops/homeinstruction/requirements), which reaches both your district and the state, or a paper form sent only to your local superintendent's office (not to the DOE).",
        "**What:** your name, signature and address; your child's name and age; the start date; and your promise of 175 days of instruction in the required subjects plus an annual assessment.",
        "**Confirmation:** if you give an email address, you get an acknowledgment.",
        "**No assessment** is due with a first notice."], s: ["REQ"] },
    { h: "What to teach", p: ["At least 175 days a year, covering:"], ul: ["English and language arts [places](#subj:ela)", "Math [places](#subj:math)", "Science [places](#subj:sci)", "Social studies [places](#subj:soc)", "Physical education [places](#subj:phys)", "Health education [places](#subj:hlth)", "Library skills [places](#subj:libs)", "Fine arts [places](#subj:fine)", "Maine studies, in at least one grade from 6 to 12 [places](#subj:mest)", "Computer proficiency, shown at one grade from 7 to 12 [places](#subj:comp)"], s: ["REQ", "A"] },
    { h: "Every year after", p: ["By **September 1**, send a letter saying you're continuing, with the result of **just one** assessment from the year before. You pick which one; you don't need to do more than one. The school year runs July 1 to June 30.", "**Choose any one** of these five:"], ol: [
        "A standardized achievement test, given through your school district or another way the commissioner approves.",
        "A test written by your local school officials, agreed on before you file.",
        "A review of progress by a person with a current Maine teacher's certificate.",
        "A portfolio review by a local homeschool support group that includes a Maine-certified teacher or administrator.",
        "A review by a local advisory board the superintendent sets up (one district employee and two people who provide home instruction), agreed on before you file."], s: ["REQ", "A"] },
    { h: "Changes during the year", p: ["Tell your superintendent's office if your child graduates, stops home instruction, or you move."], s: ["REQ"] },
    { h: "Public school classes, activities and sports", p: ["Under Maine law, homeschooled students can:"], ul: [
        "**Take individual classes** at their local public school, with the superintendent's written approval. They follow class rules, do the assignments and tests, and earn credit on the same standards as everyone else. They can ride existing school buses.",
        "**Audit a course,** with written approval.",
        "**Join co-curricular activities** (approved by the principal) and **try out for extracurriculars,** including sports, meeting the same physicals, immunization records, insurance, age and academic standards as other students ([what the school needs](#start:vaccines)).",
        "**Use school facilities, textbooks and library books,** when it doesn't disrupt the school and relates to their studies.",
        "**Get special education services** they're eligible for."], s: ["B"] },
    { h: "High school, diplomas and college", ul: [
        "There are no state graduation or credit requirements for homeschoolers, and parents issue the diploma and transcript, as [Homeschoolers of Maine](https://www.homeschoolersofmaine.org/start-homeschooling/high-school-and-beyond/) explains.",
        "**College courses:** homeschooled high schoolers can use the [Aspirations program](https://www.maine.gov/doe/learning/highered/earlycollege/eligibility) for tuition-free college courses: up to 12 credits a year at the community colleges, and 18 tuition-free credits in total at the University of Maine starting with the Class of 2027."], s: ["HS", "EC", "https://mccs.me.edu/our-programs/early-college-programs-courses/course-college/free-reduced-tuition-eligibility", "https://umaine.edu/earlycollege/faq/"] },
    { h: "Records and privacy", p: ["Keep copies of what you file until home instruction ends. What you file is confidential under state and federal privacy law."], s: ["A"] }
  ],
  lawLinks: [
    ["Maine DOE: Home Instruction requirements", "REQ"],
    ["Maine law: 20-A §5001-A (who must attend, and home instruction)", "A"],
    ["Maine law: 20-A §5021 (public school classes and activities)", "B"]
  ],

  /* Advice: one card per source of help */
  adviceLead: "Maine has no state homeschool advisor. The DOE answers questions about filing, and what and how to teach is up to you. These are the people who can help with the rest.",
  advice: [
    { h: "Maine Department of Education", w: "HI", f: "Questions about the notice of intent, the [Home Instruction Portal](https://www.maine.gov/doe/schools/schoolops/homeinstruction/requirements) and annual filing.", how: "Email the DOE's School Enrollment Representative at [SchoolQuestions.DOE@maine.gov](mailto:SchoolQuestions.DOE@maine.gov).", s: ["HI"] },
    { h: "Your local superintendent's office", f: "Paper notices, assessments arranged with the district ([choices 2 and 5](#law:4)), and applying for [public school classes, activities or sports](#law:6).", how: "Your town office or district website lists the superintendent's office.", s: ["REQ", "B"] },
    { h: "Your district's special education office", f: "Evaluations and special education services.", how: "Ask the superintendent's office to connect you.", s: ["B"] },
    { h: "Homeschoolers of Maine (HOME)", w: "HOME", f: "The statewide homeschool organization.", ul: [
        "Regional representatives in six regions covering all 16 counties, a first point of contact for new families.",
        "[Portfolio reviews](https://www.homeschoolersofmaine.org/events-services/home-portfolio-evaluations/) by Maine-certified teachers ([one of the five assessment choices](#law:4)), by mail, in groups or online.",
        "Plain-language law pages, and an annual convention (next: March 18–20, 2027, at the Samoset Resort in Rockport).",
        "Paid membership; some services are for members."],
      how: "Call [207-763-2880](tel:+12077632880), or write to PO Box 159, Camden, ME 04843.",
      s: ["HOME", "https://www.homeschoolersofmaine.org/find-support/home-regional-contacts/", "PORT", "https://www.homeschoolersofmaine.org/events-services/annual-convention/"],
      xt: ["2027-03-20", "Plain-language law pages, and an annual convention (next: March 18–20, 2027, at the Samoset Resort in Rockport).", "Plain-language law pages, and an annual convention each spring."] },
    { h: "A Maine-certified teacher", f: "The yearly progress review ([assessment choice 3](#law:4)).", how: "Any person with a current Maine teacher's certificate can do it.", s: ["REQ"] },
    { h: "A lawyer", f: "A legal question about your own family's situation.", how: "The Maine State Bar Association's [Lawyer Referral Service](https://www.mainebar.org/page/LawyerReferralService): a $35 fee buys a 30-minute consultation with a lawyer in your area.", s: ["https://www.maine.gov/ag/consumer-protection/consumer-help-topics/consumer-complaints/attorneys"] },
    { h: "Other homeschool families", f: "Everything else.", how: "See the [Groups tab](#groups), and the [library homeschool programs](#resources:meetups) on the Resources tab.", s: [] }
  ],

  /* Groups (cards come from places.js listings with gp) */
  groupsLead: "Co-ops, nature groups and learning communities around Maine, with the plain facts. Each group sets its own rules, so ask before you go.",
  groupsEnd: "Don't see your area? Many local homeschool groups run on Facebook, and [Homeschoolers of Maine's regional representatives](https://www.homeschoolersofmaine.org/find-support/home-regional-contacts/) can point you to families nearby.",
  fbPlace: "Homeschool Facebook groups around Maine",
  kinds: { "co-op": "Co-ops", "nature group": "Nature groups", "learning center": "Learning centers", "enrichment program": "Enrichment", "4-H club": "4-H" },
  areas: [["Southern", "York Cumberland"], ["Midcoast", "Sagadahoc Lincoln Knox Waldo"], ["Central", "Kennebec Androscoggin Somerset"], ["Western", "Oxford Franklin"], ["Downeast", "Hancock Washington"], ["North", "Penobscot Piscataquis Aroostook"]],

  /* Resources */
  resLead: "The extras that make homeschooling in Maine easier, most of them free.",
  res: [
    { h: "Your library card", items: [
        ["[MaineCat](https://www.maineinfonet.org/mainecat/about/) and interlibrary loan", "Request books from about 100 Maine libraries through your own.", ["https://www.maineinfonet.org/mainecat/about/", "https://maine.gov/msl/libs/resource_sharing"]],
        ["[Digital Maine Library](https://library.digitalmaine.org)", "Online magazines, newspapers and reference databases, free for Maine residents.", ["https://library.digitalmaine.org", "https://maine.gov/msl/digitalmainelibrary"]],
        ["[Download Library](https://www.maine.gov/msl/topics/index.shtml) (cloudLibrary)", "E-books and audiobooks shared by Maine libraries.", ["https://www.maine.gov/msl/topics/index.shtml"]],
        ["Borrow at other libraries", "Cardholders at participating libraries can borrow in person at other participating ones.", ["https://www.maine.gov/msl/libs/reciprocal_borrowing/patron_faqs.shtml"]],
        ["Museum and state park passes", "Many libraries lend them free; ask yours. Here, the Family deals filter shows places with library passes.", ["https://curtislibrary.com/?p=72498"]]] },
    { h: "State parks", items: [
        ["Fees and passes", "Annual pass $105 per vehicle or $55 per person. Resident day fees are $2–$6 for adults, $1 for ages 5–11, and free under 5.", ["https://www.maine.gov/DACF/parks/park_passes_fees_rules/park_day_use_fees.shtml"]],
        ["[Library Card Free Day](https://www.maine.gov/msl/libs/documents/State_Parks_Library_Free_Day_09-19-26_Press_Release.pdf)", "Each September, Maine library cardholders get in free at participating parks.", ["https://www.maine.gov/msl/libs/documents/State_Parks_Library_Free_Day_09-19-26_Press_Release.pdf"]],
        ["Ranger programs for groups", "Parks offer programs on request; contact the park manager ahead.", ["https://www.maine.gov/DACF/parks/discover_history_explore_nature/nature_exploration/teacher_resources.shtml"]],
        ["Kids' activities", "[Park Passport, a geocaching GeoTour](https://www.maine.gov/dacf/parks/discover_history_explore_nature/nature_exploration/kids.shtml), activity pages and Nature Notes.", ["https://www.maine.gov/dacf/parks/discover_history_explore_nature/nature_exploration/kids.shtml"]]] },
    { h: "Museums", items: [
        ["[Maine State Museum](https://mainestatemuseum.org/learn/home-schools/)", "Free gallery programs and tours for homeschool groups of up to 15 people.", ["https://mainestatemuseum.org/learn/home-schools/"]],
        ["[Museums for All](https://museums4all.org/for-visitors/)", "$5 or less per person, for up to four people, with a SNAP EBT card at participating museums.", ["https://museums4all.org/for-visitors/"]]] },
    { h: "Planning and lessons", items: [
        ["[Maine Learning Results](https://www.maine.gov/doe/learning/content)", "The state's standards by subject and grade, handy for planning what to cover.", ["https://www.maine.gov/doe/learning/content"]],
        ["[Maine Memory Network](https://mainememory.net/education/lessonplans.shtml) lessons", "Maine history lessons built on primary sources, grades 3 and up, from the Maine Historical Society. Useful for Maine studies.", ["https://mainememory.net/education/lessonplans.shtml"]],
        ["[GMRI Learning Resource Hub](https://www.gmri.org/projects/learning-resource-hub/)", "The Gulf of Maine Research Institute's middle school science curriculum, online.", ["https://www.gmri.org/projects/learning-resource-hub/"]],
        ["[4-H STEM Toolkits](https://extension.umaine.edu/4h/stem-toolkits/)", "Science kits with lesson plans that UMaine Extension lends to Maine youth groups.", ["https://extension.umaine.edu/4h/stem-toolkits/"]],
        ["[4-H Virtual Learning Hub](https://extension.umaine.edu/4h/virtual-learning-hub/)", "Live online sessions for ages 5–18.", ["https://extension.umaine.edu/4h/virtual-learning-hub/"]]] },
    { h: "Clubs and activities", items: [
        ["[4-H](https://extension.umaine.edu/4h/)", "Clubs in every county, and kids can also join as independent or family members through their county Extension office.", ["https://extension.umaine.edu/4h/"]],
        ["Scouting", "Local packs and troops through [Pine Tree Council](https://www.pinetreescouting.org/) (southern and central Maine) or [Katahdin Area Council](https://katahdinareabsa.org/) (northern and eastern Maine). Scouting America's [Lone Scout option](https://www.scouting.org/commissioners/lone-scout), which names homeschoolers as an example, lets a youth take part with an approved adult counselor.", ["https://www.pinetreescouting.org/", "https://katahdinareabsa.org/", "https://www.scouting.org/commissioners/lone-scout"]],
        ["Public school sports and activities", "See [The law, section 6](#law:6).", []]] },
    { h: "High school and beyond", items: [
        ["[Aspirations](https://www.maine.gov/doe/learning/highered/earlycollege/eligibility) (early college)", "Tuition-free college courses for homeschooled high schoolers.", ["EC"]],
        ["AP exams", "Homeschoolers take [AP exams](https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam) at a local school that gives them; the College Board says to contact schools early in the school year.", ["https://apstudents.collegeboard.org/help-center/im-homeschooled-how-can-i-take-ap-exam"]],
        ["Portfolio reviews", "[Homeschoolers of Maine](https://www.homeschoolersofmaine.org/events-services/home-portfolio-evaluations/) offers reviews by certified teachers.", ["PORT"]]] }
  ]
};
