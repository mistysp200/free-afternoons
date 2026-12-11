/* Free Afternoons · North Jersey place data. Same fields as the Maine places.js, plus st: the state for places
   outside New Jersey ("NY" or "PA"; default NJ). American spelling. Reach: about an hour's drive from Kinnelon,
   and standout places up to about 80 minutes. Loaded before the page script. */
/* ---------- Place data: merged from the two starter sheets (xlsx wins where they disagree) ----------
 h: hours. "DAYS TIMES" segments joined by ';'. DAYS: * or 0-6 (0=Sun), e.g. "2-6". TIMES: "10-17", dawn/dusk allowed, decimals for :30.
    Days with no TIMES = open those days, hours unconfirmed. null = check ahead. An object maps month ranges to specs.
 m: months in season ("all", "5-10", or wrapping "12-2").  kc/ac: kid/adult cost in $ (for filtering).
 f: flags: acc stroller dogs nodogs bath picnic freepark libpass verify sched
    sched = runs on set dates or sessions, not open hours (classes, clubs, shows and volunteer groups with no hours count as sched too).
    Trails and beaches with no hours count as open dawn to dusk. */
const PLACES=[
];
const TOP={hist:"History",ind:"Lenape & Indigenous",art:"Art",eng:"Engineering & physics",geo:"Geology",space:"Space",marine:"Water & marine science",eco:"Ecology",animals:"Birds & animals",bot:"Botany",ag:"Farms & food",geog:"Geography",civ:"Community & helping",pe:"Sports & active play",lit:"Books & stories",perf:"Music, dance & theater",early:"Little ones"};
const TYPES={museum:"Museum",historic:"Historic site",trail:"Trail & preserve",beach:"State park & beach",farm:"Farm & garden",play:"Playground",swim:"Swimming",skate:"Skating",rec:"Attraction",library:"Library",arts:"Music, dance & theater",lesson:"Classes & lessons",group:"Groups & co-ops",volunteer:"Volunteer"};
const PRAC={acc:"Wheelchair accessible",stroller:"Stroller friendly",dogs:"Dogs allowed",bath:"Restrooms",picnic:"Picnic spot",freepark:"Free parking",libpass:"Library pass available"};
const TOWNS={Kinnelon:[40.9837,-74.3671]};
const DUSK=[17,17.7,19.2,19.7,20.3,20.5,20.4,19.9,19.1,18.2,16.7,16.5],DAWN=[7.2,6.8,6.9,6.4,5.6,5.4,5.5,5.9,6.4,6.9,6.6,7.1];
const DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],DFULL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const FRIENDS={You:"#d9530a","Hale family":"#2b5c4a","The Ouellettes":"#2a7aa6",Nora:"#7a4fa3","The Coopers":"#9a6a1c",Sam:"#3d6b7a","Pine Hill co-op":"#59722e"};
