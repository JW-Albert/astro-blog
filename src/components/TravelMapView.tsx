import { useEffect, useState } from "react";
import { FlightAirport, FlightRoutes } from "@/components/ui/flight";
import { Map, MapControls, useMap } from "@/components/ui/map";
import { flights, regions, transfers, type City, type Region } from "@/data/places";
// Inlined: Astro would otherwise link this stylesheet in the page head, before the map is needed.
import css from "./travel-map.css?inline";

type Lang = "en" | "zh";
type Theme = "light" | "dark";

const NOLABELS = {
	light: "https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json",
	dark: "https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json",
};
/** Land and water in the site's greens, in place of the basemap's greys. */
const GROUND = {
	light: { land: "#f1f5f3", water: "#d5e5dd" },
	dark: { land: "#24392f", water: "#182a24" },
};
const ACCENT = { light: "#17594a", dark: "#74c4a7" };

/** Longitudes run past 180 so that the Pacific sits in the middle of the map. */
const OVERVIEW: [[number, number], [number, number]] = [[104, 12], [278, 58]];
/** City markers replace region markers from this zoom level. */
const CITY_ZOOM = 3;
/** Below this, an opened region's neighbours show only a dot, so that labels do not collide. */
const ALL_LABELS_ZOOM = 5;
/** Leaves room for the labels, also on a phone. */
const REGION_PADDING = { top: 60, bottom: 60, left: 64, right: 160 };

const TEXT = {
	en: {
		all: "Show all",
		locale: {
			"CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + scroll to zoom the map",
			"CooperativeGesturesHandler.MacHelpText": "Use \u2318 + scroll to zoom the map",
			"CooperativeGesturesHandler.MobileHelpText": "Use two fingers to move the map",
		},
	},
	zh: {
		all: "顯示全部",
		locale: {
			"CooperativeGesturesHandler.WindowsHelpText": "按住 Ctrl 並捲動來縮放地圖",
			"CooperativeGesturesHandler.MacHelpText": "按住 \u2318 並捲動來縮放地圖",
			"CooperativeGesturesHandler.MobileHelpText": "用兩指移動地圖",
		},
	},
};

/** The site keeps its theme in html[data-theme]. */
function useSiteTheme(): Theme {
	const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
	const [theme, setTheme] = useState(read);
	useEffect(() => {
		const observer = new MutationObserver(() => setTheme(read()));
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
		return () => observer.disconnect();
	}, []);
	return theme;
}

function boundsOf(cities: City[]): [[number, number], [number, number]] {
	const lng = cities.map((c) => c.at[0]);
	const lat = cities.map((c) => c.at[1]);
	return [[Math.min(...lng), Math.min(...lat)], [Math.max(...lng), Math.max(...lat)]];
}

function Places({ lang }: { lang: Lang }) {
	const { map } = useMap();
	const [close, setClose] = useState(false);
	const [allLabels, setAllLabels] = useState(false);
	const [opened, setOpened] = useState<string | null>(null);

	useEffect(() => {
		if (!map) return;
		const update = () => {
			setClose(map.getZoom() >= CITY_ZOOM);
			setAllLabels(map.getZoom() >= ALL_LABELS_ZOOM);
		};
		update();
		map.on("zoom", update);
		return () => {
			map.off("zoom", update);
		};
	}, [map]);

	const open = (region: Region) => {
		setOpened(region.id);
		map?.fitBounds(boundsOf(region.cities), { padding: REGION_PADDING, maxZoom: 8 });
	};
	const showAll = () => {
		setOpened(null);
		map?.fitBounds(OVERVIEW, { padding: 8 });
	};

	if (!close) {
		return regions.map((r) => (
			<FlightAirport
				key={r.id}
				longitude={r.at[0]}
				latitude={r.at[1]}
				markerContent={
					<button type="button" className={`place region ${r.side}`} onClick={() => open(r)}>
						<span>{r.name[lang]}</span>
					</button>
				}
			/>
		));
	}
	return (
		<>
			{regions.flatMap((r) => r.cities.map((c) => (
				<FlightAirport
					key={c.name.en}
					longitude={c.at[0]}
					latitude={c.at[1]}
					markerContent={<div className={`place ${c.side}`}>{(allLabels || !opened || opened === r.id) && <span>{c.name[lang]}</span>}</div>}
				/>
			)))}
			<button type="button" className="show-all" onClick={showAll}>
				{TEXT[lang].all}
			</button>
		</>
	);
}

function Ground({ theme }: { theme: Theme }) {
	const { map } = useMap();
	useEffect(() => {
		if (!map) return;
		const { land, water } = GROUND[theme];
		// Runs again whenever the theme swaps the style. Each change is made only once,
		// because changing a layer fires styledata again.
		const paint = () => {
			if (!map.getLayer("water") || map.getPaintProperty("water", "fill-color") === water) return;
			map.setPaintProperty("water", "fill-color", water);
			for (const layer of map.getStyle().layers) {
				if (layer.type === "background") map.setPaintProperty(layer.id, "background-color", land);
				else if (layer.type === "fill" && layer.id !== "water") map.setLayoutProperty(layer.id, "visibility", "none");
			}
		};
		paint();
		map.on("styledata", paint);
		return () => {
			map.off("styledata", paint);
		};
	}, [map, theme]);
	return null;
}

export default function TravelMapView({ lang }: { lang: Lang }) {
	const theme = useSiteTheme();
	return (
		<>
		<style>{css}</style>
		<Map
			theme={theme}
			styles={NOLABELS}
			bounds={OVERVIEW}
			fitBoundsOptions={{ padding: 8 }}
			renderWorldCopies
			cooperativeGestures
			dragRotate={false}
			pitchWithRotate={false}
			maxZoom={11}
			locale={TEXT[lang].locale}
		>
			<FlightRoutes routes={flights} color={ACCENT[theme]} width={1.5} interactive={false} hoverEffect={false} />
			<Ground theme={theme} />
			{transfers.map((t) => (
				<FlightAirport
					key={t.name.en}
					longitude={t.at[0]}
					latitude={t.at[1]}
					markerContent={<div className={`place transfer ${t.side}`}><span>{t.name[lang]}</span></div>}
				/>
			))}
			<Places lang={lang} />
			<MapControls position="top-right" />
		</Map>
		</>
	);
}
