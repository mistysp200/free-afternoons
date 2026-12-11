/* Events: things someone runs at a set time, each hosted at a listed place (at: the exact place name).
   n name, at host place, r repeat ("Thu" weekly, "Tue,Thu", "2Thu" = 2nd Thursday, "-1Sat" = last Saturday) or d ["2027-01-14",...],
   s/e start/end "10:15", from/until "2026-09-01", skip [dates], m months active ("9-6"), ag ages "5-12", ct cost text, hs 1 if homeschool,
   reg 1 if registration is needed, ed one or two sentences, web (no https://), src, checked. Facts from official sources only. */
window.EVENTS=[
{n:"Homeschool Meet-Up",at:"Curtis Memorial Library",r:"1Tue",s:"10:30",e:"11:30",hs:1,ct:"Free",ed:"A monthly get-together for homeschool families in the library's Morrell Meeting Room: kids play and meet, parents compare notes.",web:"curtislibrary.libcal.com/event/16814421",src:["https://curtislibrary.libcal.com/event/16814421"],checked:"2026-12-10"},
{n:"Homeschool Social",at:"Patten Free Library",r:"2Thu",s:"10:15",hs:1,ct:"Free",ed:"A monthly social for homeschool families at Bath's library, a relaxed way for kids and parents to meet others nearby.",web:"patten.lib.me.us",src:[],checked:"2026-12-10"}
];
