// Placeholder that keeps the map's height, then loads the map itself.
// Rendered with client:visible, so nothing below is fetched until it is near the screen.
import { lazy, Suspense, useEffect, useState } from "react";

const TravelMapView = lazy(() => import("./TravelMapView"));

export default function TravelMap({ lang }: { lang: "en" | "zh" }) {
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);

	return (
		<div className="travel-map">
			{mounted && (
				<Suspense fallback={null}>
					<TravelMapView lang={lang} />
				</Suspense>
			)}
		</div>
	);
}
