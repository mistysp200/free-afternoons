/* Settings for the local map-pin lookup: one row per region. Adding a region = adding one row here.

   The routine, for any region (files go in %LOCALAPPDATA%\FreeAfternoonsMapData, never in the repo):
     npm install --prefix "$env:LOCALAPPDATA\FreeAfternoonsMapData" --ignore-scripts osm-pbf-parser-node@1.1.4     once per computer (PowerShell)
     node tools/local-pins/fetch.js me        skips files under 30 days old; --only osm|addr|areas for one kind
     node tools/local-pins/build.js me
     node tools/local-pins/overture.js me     the second source, Overture Maps places (how it is used: top of that file)
     node tools/local-pins/lookup.js me       then review research/pins/local/me.md; set "ok" / "clear" in me.json
     node tools/local-pins/apply.js me --write
     node tools/local-pins/drive.js me        drive times for the moved places only
     node tools/check.js
   Before new listings go on: lookup.js me --file new.json. A club or team with no building of its own: look up its
   field by name, or give the row an "address" from its own site.

   Adding a region: fill in a row (`osm` is the path on download.geofabrik.de; open an arcgis layer's address with
   ?f=json for its column names; addr: null and areas: [] both work), read the terms, and put its credit in the
   data-credit sentence through that region's build script.
   Every address below was read on Dec 21-22, 2026 from the source's own page (terms: see `terms`).

   dir     folder holding places.js and towns.js ("" is the main site)
   towns   the variable in towns.js
   st      a listing that carries another st (NY, PA) is skipped: it is outside this region's files
   osm     OpenStreetMap extracts at download.geofabrik.de (the path without "-latest.osm.pbf")
   addr    official address points (or null when the state publishes none)
           kind "arcgis": layer = the layer's address; where = which rows; f = which column is which
           kind "nar":    Statistics Canada's National Address Register, one big zip of CSV files
   areas   official park and preserve outlines, same shape as an arcgis addr row; name = columns to try in order
   box     [south, west, north, east]: the part of Overture Maps' places that overture.js keeps (the second source)
   levels  admin_level values that count as a town in OpenStreetMap here
   ruralKm how far outside the town's own line a match may sit when no other town's land is there
           (Alberta towns are islands inside counties; New England and New Jersey towns touch, so 0) */
"use strict";
module.exports = {
  me: { name: "Maine", dir: "", towns: "ME_TOWNS", st: "ME", levels: [6, 7, 8, 9], ruralKm: 0, box: [42.9, -71.2, 47.6, -66.8],
    osm: ["north-america/us/maine"],
    addr: { kind: "arcgis", label: "Maine E911 address points",
      layer: "https://services1.arcgis.com/RbMX0mRVOFNTdLzd/ArcGIS/rest/services/Maine_E911_Addresses_Feature/FeatureServer/0", where: "1=1",
      f: { num: "ADDRESS_NUMBER", street: ["ST_FULLNAME", "RDNAME"], town: "TOWN", postal: ["POSTCOMM", "MSAGCOMM"], name: ["LANDMARK", "LOC"], type: "PLACE_TYPE", place: "PLACEMENT" },
      credit: "Maine Emergency Services Communication Bureau, Maine municipalities, Maine counties", terms: "Access: Public. Use: No restrictions and user accepts risk." },
    areas: [{ label: "Maine Conserved Lands", layer: "https://services1.arcgis.com/RbMX0mRVOFNTdLzd/arcgis/rest/services/Maine_Conserved_Lands_All/FeatureServer/0", where: "1=1",
      f: { name: ["PARCEL_NAME", "PROJECT"] }, credit: "Maine Dept. of Agriculture, Conservation and Forestry and partners", terms: "Approximate boundaries, not a survey; access is not implied. No reuse terms stated." }] },

  nh: { name: "New Hampshire", dir: "nh", towns: "NH_TOWNS", st: "NH", levels: [7, 8, 9], ruralKm: 0, box: [42.6, -72.7, 45.4, -70.5],
    osm: ["north-america/us/new-hampshire"],
    addr: null, // the state's 9-1-1 address file is not shared (RSA 106-H:14); OpenStreetMap's own addresses are used
    areas: [{ label: "NH Conservation and Public Lands", layer: "https://nhgeodata.unh.edu/nhgeodata/rest/services/EC/Conservation/MapServer/6", where: "1=1",
      f: { name: ["NAME", "P_NAME", "NAMEALT", "P_NAMEALT"] }, credit: "NH GRANIT", terms: "Read Dec 22, 2026: access constraints none; use constraint 'Not for legal use'. No pin uses it yet; credit NH GRANIT if one does." }] },

  nj: { name: "North Jersey", dir: "nnj", towns: "NJ_TOWNS", st: "NJ", levels: [7, 8, 9], ruralKm: 0, box: [40.1, -75.3, 41.4, -73.8],
    osm: ["north-america/us/new-jersey"],
    addr: { kind: "arcgis", label: "NJOGIS address points",
      layer: "https://services2.arcgis.com/XVOqAjTOJ5P6ngMu/ArcGIS/rest/services/AddressPoints/FeatureServer/0",
      // the 12 northern counties only (about 2.4 of 3.8 million points); the codes are the layer's own county codes
      where: "STATUS='A' AND COUNTY IN ('882271','882276','882278','882228','882230','882231','882232','882234','882235','882236','882237','882910')",
      f: { num: "ADD_NUMBER", street: ["PRIMENAME"], town: "INC_MUNI", postal: ["POST_COMM", "UNINC_COMM", "MSAGCOMM"], name: ["LANDMKNAME"], type: "PLACE_TYPE", place: "PLACEMENT" },
      credit: "NJ Office of Information Technology, Office of GIS (NJOGIS)", terms: "Free to use, including commercially, without permission. Credit requested. A changed copy must not be presented as the original." },
    areas: [{ label: "NJ State, Local and Nonprofit Open Space", layer: "https://maps.nj.gov/arcgis/rest/services/Framework/Cadastral/MapServer/1", where: "1=1",
      f: { name: ["FEE_SIMPLE_NAME", "FEE_SIMPLE_ALTRNT_NAME", "NAME_LABEL"] }, credit: "NJDEP Green Acres", terms: "Read Dec 22, 2026 (NJDEP Data Distribution Agreement): use allowed; the data itself may not be passed on without its metadata. No pin uses it yet; if one does, add: 'This publication was developed using New Jersey Department of Environmental Protection Geographic Information System digital data, but this secondary product has not been verified by NJDEP and is not state-authorized or endorsed.'" }] },

  rd: { name: "Central Alberta", dir: "reddeer", towns: "AB_TOWNS", st: "AB", levels: [5, 6, 7, 8, 9], ruralKm: 12, box: [50.6, -115.8, 54.2, -110.9],
    osm: ["north-america/canada/alberta"],
    addr: { kind: "nar", label: "Statistics Canada National Address Register", url: "https://www150.statcan.gc.ca/n1/pub/46-26-0002/2022001/202612.zip", prov: "48",
      page: "https://www150.statcan.gc.ca/n1/pub/46-26-0002/462600022022001-eng.htm", // lists every release; put the newest zip in `url` at each refresh
      credit: "Adapted from Statistics Canada, National Address Register, December 2026. This does not constitute an endorsement by Statistics Canada of this product.", terms: "Statistics Canada Open Licence" },
    areas: [{ label: "Parks and Protected Areas of Alberta", layer: "https://geospatial.alberta.ca/titan/rest/services/boundary/parks_protected_areas_alberta/FeatureServer/0", where: "1=1", json: true,
      f: { name: ["OC_NAME", "NAME"] }, credit: "Alberta Parks, Government of Alberta", terms: "Read Dec 22, 2026: Open Government Licence - Alberta. No pin uses it yet; if one does, add: 'Contains information licensed under the Open Government Licence – Alberta.'" }] },

  /* New York and Pennsylvania only serve North Jersey's listings with st:"NY" or "PA": no site of their own, so use
     lookup.js ny --file new.json (or --find). OpenStreetMap files only; its own addresses stand in for state ones. */
  ny: { name: "New York (for North Jersey)", dir: null, towns: null, st: "NY", levels: [5, 7, 8, 9], ruralKm: 0, box: [40.4, -75.4, 42.1, -73.3],
    osm: ["north-america/us/new-york"], addr: null, areas: [] },
  pa: { name: "Pennsylvania (for North Jersey)", dir: null, towns: null, st: "PA", levels: [7, 8, 9], ruralKm: 0, box: [39.9, -76.2, 41.9, -74.6],
    osm: ["north-america/us/pennsylvania"], addr: null, areas: [] },

  /* Vermont is ready to go but has no site yet: set `dir` once vt/places.js and vt/towns.js exist. */
  vt: { name: "Vermont", dir: null, towns: "VT_TOWNS", st: "VT", levels: [7, 8, 9], ruralKm: 0, box: [42.7, -73.5, 45.1, -71.4],
    osm: ["north-america/us/vermont"],
    addr: { kind: "arcgis", label: "Vermont E911 address points",
      layer: "https://services1.arcgis.com/BkFxaEFNwHqX3tAw/ArcGIS/rest/services/FS_VCGI_OPENDATA_Emergency_SiteStructureAddressPoint_point_SP_v1_VIEW/FeatureServer/0", where: "1=1",
      f: { num: "Add_Number", street: ["PRIMARYNAME", "ALIAS1"], town: "VCGI_TWNNM", postal: ["Post_Comm", "Inc_Muni"], name: [], type: "SITETYPE", place: null },
      credit: "Vermont Enhanced 911 Board / VCGI", terms: "Public; only a no-warranty statement is given. The state's open data policy bars reselling an unchanged copy." },
    areas: [] },
};
