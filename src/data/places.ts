// Places on the About page map. Keep in step with "Places I've been" in about.astro.
import type { Bilingual } from "./projects";

type LngLat = [number, number];
type Side = "top" | "right" | "bottom" | "left";

export interface City {
	name: Bilingual;
	at: LngLat;
	/** Side the label sits on, so that neighbours do not overlap. */
	side: Side;
}

export interface Region {
	id: string;
	name: Bilingual;
	/** Where the region marker sits on the zoomed-out map. */
	at: LngLat;
	side: Side;
	cities: City[];
}

export const regions: Region[] = [
	{
		id: "canada",
		name: { en: "Canada", zh: "加拿大" },
		at: [-118.6, 50.2],
		side: "top",
		cities: [
			{ name: { en: "Vancouver", zh: "溫哥華" }, at: [-123.12, 49.28], side: "right" },
			{ name: { en: "Calgary", zh: "卡加利" }, at: [-114.07, 51.05], side: "right" },
			{ name: { en: "Banff National Park", zh: "班夫國家公園" }, at: [-116.0, 51.5], side: "top" },
		],
	},
	{
		id: "us-west",
		name: { en: "US West Coast", zh: "美國西岸" },
		at: [-122.37, 37.62],
		side: "left",
		cities: [
			{ name: { en: "San Francisco", zh: "舊金山" }, at: [-122.42, 37.77], side: "left" },
			{ name: { en: "Berkeley", zh: "柏克萊" }, at: [-122.27, 37.87], side: "top" },
			{ name: { en: "San Jose", zh: "聖荷西" }, at: [-121.89, 37.34], side: "bottom" },
			{ name: { en: "Yosemite National Park", zh: "優勝美地國家公園" }, at: [-119.54, 37.87], side: "right" },
			{ name: { en: "Redwood National Park", zh: "紅杉國家公園" }, at: [-124.0, 41.21], side: "right" },
		],
	},
	{
		id: "us-southwest",
		name: { en: "US Southwest", zh: "美國西南部" },
		at: [-112.01, 33.44],
		side: "bottom",
		cities: [
			{ name: { en: "Phoenix", zh: "鳳凰城" }, at: [-112.07, 33.45], side: "right" },
			{ name: { en: "Grand Canyon National Park", zh: "大峽谷國家公園" }, at: [-112.11, 36.06], side: "bottom" },
			{ name: { en: "Lower Antelope Canyon", zh: "下羚羊谷" }, at: [-111.41, 36.9], side: "top" },
			{ name: { en: "Las Vegas", zh: "拉斯維加斯" }, at: [-115.14, 36.17], side: "top" },
			{ name: { en: "Los Angeles", zh: "洛杉磯" }, at: [-118.24, 34.05], side: "bottom" },
		],
	},
	{
		id: "japan",
		name: { en: "Japan", zh: "日本" },
		at: [135.24, 34.43],
		side: "right",
		cities: [
			{ name: { en: "Osaka", zh: "大阪" }, at: [135.5, 34.69], side: "left" },
			{ name: { en: "Kyoto", zh: "京都" }, at: [135.77, 35.01], side: "right" },
		],
	},
	{
		id: "taiwan",
		name: { en: "Taiwan", zh: "台灣" },
		at: [120.9, 23.7],
		side: "right",
		cities: [
			{ name: { en: "Taipei", zh: "台北" }, at: [121.56, 25.04], side: "right" },
			{ name: { en: "Taichung", zh: "台中" }, at: [120.68, 24.15], side: "left" },
			{ name: { en: "Tainan", zh: "台南" }, at: [120.21, 22.99], side: "left" },
			{ name: { en: "Kaohsiung", zh: "高雄" }, at: [120.3, 22.63], side: "bottom" },
			{ name: { en: "Taitung", zh: "台東" }, at: [121.15, 22.76], side: "right" },
			{ name: { en: "Guangfu, Hualien", zh: "花蓮光復" }, at: [121.42, 23.67], side: "right" },
		],
	},
];

/** Airports only passed through. Shown at every zoom level, in a quieter style. */
export const transfers: City[] = [
	{ name: { en: "Hong Kong (transfer)", zh: "香港（轉機）" }, at: [113.91, 22.31], side: "bottom" },
];

/**
 * Flights to draw as great-circle routes, by IATA code. Only add flights that were
 * actually taken. Each pair is listed once: out and back share the same line.
 */
export const flights: { from: string; to: string }[] = [
	// Aug 2025, Japan
	{ from: "TPE", to: "KIX" },
	// Feb 2026, US Southwest
	{ from: "KHH", to: "HKG" },
	{ from: "HKG", to: "LAX" },
	{ from: "LAX", to: "PHX" },
	// Jul 2026, US West Coast
	{ from: "TPE", to: "SFO" },
	// Jul 2026, Canada
	{ from: "TPE", to: "HKG" },
	{ from: "HKG", to: "YVR" },
	{ from: "YVR", to: "YYC" },
];
