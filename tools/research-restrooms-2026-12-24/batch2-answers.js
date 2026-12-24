module.exports = {
  batch: require("./batch2.json"),
  yes: {
    "Fortunes Rocks Beach": ["https://biddefordmaine.org/2869/Beaches", "Port-a-potties are available in season.", "Portable toilets are set out in beach season."],
    "Wells Beach": ["https://www.wellstown.org/1134/Beach-Parking", "Restrooms close at 11:00 PM with parking lot closure.", "Restrooms close at 11 pm with the beach lots."],
  },
  no: {},
  skip: Object.fromEntries([
    ...["Sandy Beach", "Cliff House Beach", "Old Town Landing", "Frenchman's Hole", "Coos Canyon", "Greater Grand Isle Historical Society Museum"].map(n => [n, "sources are on maine.gov (scripts refused)"]),
    ...["Saturday Cove Public Landing", "Sandy River Beach", "Wallace Cove Beach", "Walter's Beach", "Gray's Beach"].map(n => [n, "sources are digitalmaine.com (refuses this PC) or maine.gov"]),
    ["Little Beach (Ogunquit)", "ecode360.com refuses; maine.gov PDF"], ["Kinney Shores Beach", "sacomaine.org robots.txt; maine.gov PDF"],
    ["Page Farm & Home Museum", "umaine.edu refuses this PC"], ["Vinalhaven Historical Society Museum", "site didn't answer (expired certificate)"],
    ["Haystack Historical Society Museum (Old Mill Schoolhouse)", "homestead.com refuses; maine.gov"], ["Maine Ski & Snowboard Museum", "robots.txt asks us not to"],
    ["Osher Map Library", "robots.txt asks us not to"], ["Jackman-Moose River Valley Historical Society Museum", "source page didn't answer"],
  ]),
  fix: {},
};
