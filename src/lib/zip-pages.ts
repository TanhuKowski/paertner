/**
 * A page for the larger ZIP codes named on the Virginia and Maryland area pages, at /areas/<area>-<zip>.
 * Washington, DC ZIP codes have no page of their own (owner's decision, 2026-12-24).
 * The places listed for each ZIP code are the better known ones in or mostly in it. About two thirds were checked
 * against public ZIP code references on 2026-12-24; neighborhood edges rarely follow ZIP lines exactly.
 */
import { AREA_PAGES, type AreaPage } from "@/lib/area-pages";

export const ZIP_PLACES: Record<string, string[]> = {
  // Arlington, VA
  "22201": ["Clarendon", "Courthouse", "Lyon Village", "Virginia Square"],
  "22202": ["Crystal City", "Pentagon City", "Aurora Highlands"],
  "22203": ["Ballston", "Buckingham", "Arlington Forest"],
  "22204": ["Columbia Pike", "Arlington Heights", "Douglas Park"],
  "22205": ["Westover", "Dominion Hills", "Tara-Leeway Heights"],
  "22206": ["Shirlington", "Fairlington", "Green Valley"],
  "22207": ["Cherrydale", "Lee Heights", "Donaldson Run", "Yorktown"],
  "22209": ["Rosslyn", "Fort Myer Heights", "Radnor", "Colonial Village"],
  "22213": ["East Falls Church", "Williamsburg"],
  // Alexandria, VA
  "22301": ["Del Ray", "Rosemont"],
  "22302": ["Bradlee", "Fairlington", "North Ridge", "Taylor Run"],
  "22304": ["West End", "Landmark", "Cameron Station", "Seminary Hill"],
  "22305": ["Arlandria", "Lynhaven", "Beverly Hills"],
  "22311": ["Mark Center", "Beauregard"],
  "22312": ["Lincolnia"],
  "22314": ["Old Town", "Carlyle", "Eisenhower East"],
  // Fairfax, VA
  "22030": ["City of Fairfax", "Old Town Fairfax", "George Mason University"],
  "22031": ["Mantua", "Merrifield"],
  "22032": ["Kings Park West", "Long Branch"],
  "22033": ["Fair Oaks", "Fair Lakes", "Greenbriar"],
  // Falls Church, VA
  "22041": ["Bailey's Crossroads", "Skyline", "Lake Barcroft"],
  "22042": ["Jefferson", "West Falls Church", "Sleepy Hollow"],
  "22043": ["Pimmit Hills", "Idylwood"],
  "22044": ["Seven Corners", "Lake Barcroft", "Sleepy Hollow"],
  "22046": ["City of Falls Church", "Broad Street", "West Falls"],
  // McLean and Tysons, VA
  "22101": ["Downtown McLean", "Chesterbrook", "Langley"],
  "22102": ["Tysons East", "McLean Metro station"],
  "22182": ["Tysons West", "Spring Hill", "Wolf Trap", "Vienna"],
  // Reston, VA
  "20190": ["Reston Town Center", "Lake Anne", "Wiehle-Reston East"],
  "20191": ["South Lakes", "Hunters Woods", "Sunrise Valley"],
  "20194": ["North Point", "North Reston"],
  // Bethesda, MD
  "20814": ["Downtown Bethesda", "Woodmont Triangle", "Battery Lane"],
  "20816": ["Westbard", "Brookmont"],
  "20817": ["Bradley Hills", "Carderock", "Wyngate"],
  // Silver Spring, MD
  "20901": ["Four Corners", "Woodmoor", "Indian Spring"],
  "20902": ["Wheaton", "Kemp Mill", "Glenmont"],
  "20903": ["Hillandale", "Oakview"],
  "20904": ["White Oak", "Colesville", "Fairland"],
  "20905": ["Colesville", "Cloverly"],
  "20906": ["Aspen Hill", "Glenmont", "Leisure World"],
  "20910": ["Downtown Silver Spring", "Fenton Village", "Woodside", "Forest Glen"],
  // Rockville, MD
  "20850": ["Rockville Town Square", "King Farm", "Fallsgrove", "East Rockville"],
  "20851": ["Twinbrook"],
  "20852": ["Rockville Pike", "North Bethesda", "Pike & Rose"],
  "20853": ["Norbeck", "Aspen Hill", "Manor Park"],
};

export type ZipPage = { zip: string; slug: string; area: AreaPage; places: string[] };

/** Only the main business districts get a page (owner's decision, 2026-12-24); the other ZIP codes stay as plain text. */
export const BIG_ZIPS = new Set([
  "22201", "22202", "22203", "22209", // Arlington
  "22314", "22301", "22304", // Alexandria
  "22030", "22033", // Fairfax
  "22046", "22041", // Falls Church
  "22102", "22101", "22182", // McLean and Tysons
  "20190", "20191", // Reston
  "20814", "20817", // Bethesda
  "20910", "20902", // Silver Spring
  "20850", "20852", // Rockville
]);

export const ZIP_PAGES: ZipPage[] = AREA_PAGES.filter((a) => a.state !== "DC").flatMap((area) =>
  area.zips.filter((zip) => BIG_ZIPS.has(zip)).map((zip) => ({ zip, slug: area.slug + "-" + zip, area, places: ZIP_PLACES[zip] ?? [] })),
);

const BY_ZIP = new Map(ZIP_PAGES.map((p) => [p.zip, p]));
export const hasZipPage = (zip: string) => BY_ZIP.has(zip);
export const zipPath = (zip: string) => "/areas/" + (BY_ZIP.get(zip)?.slug ?? "");
export const zipPage = (slug: string) => ZIP_PAGES.find((p) => p.slug === slug);
/** "Clarendon, Courthouse and Lyon Village" */
export const listOf = (items: string[]) => (items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " and " + items[items.length - 1]);
