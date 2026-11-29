import { useState } from 'react';
import {
    ComposableMap,
    Geographies,
    Geography,
    Marker,
    ZoomableGroup,
} from "react-simple-maps";
import { motion, AnimatePresence } from 'framer-motion';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const markers = [
    { id: 1, name: "Amalfi Coast", coordinates: [14.6027, 40.6340], image: "/images/amalfi.jpg" },
    { id: 2, name: "Santorini", coordinates: [25.4615, 36.3932], image: "/images/santorini.jpg" },
    { id: 3, name: "Bali", coordinates: [115.1889, -8.4095], image: "/images/bali.jpg" },
    { id: 4, name: "Maldives", coordinates: [73.2207, 3.2028], image: "/images/maldives.jpg" },
    { id: 5, name: "Kyoto", coordinates: [135.7681, 35.0116], image: "/images/kyoto.jpg" },
    { id: 6, name: "Istanbul", coordinates: [28.9784, 41.0082], image: "/images/istanbul.jpg" },
    { id: 7, name: "Tulum", coordinates: [-87.4639, 20.2114], image: "/images/tulum.jpg" },
    { id: 8, name: "Lofoten", coordinates: [14.4049, 68.2094], image: "/images/norway.jpg" },
    { id: 9, name: "Sri Lanka", coordinates: [80.7718, 7.8731], image: "/images/srilanka.jpg" },
    { id: 10, name: "Marrakech", coordinates: [-7.9811, 31.6295], image: "/images/marrakech.jpg" },
    { id: 11, name: "Reykjavik", coordinates: [-21.8277, 64.1265], image: "/images/reykjavik.jpg" },
    { id: 12, name: "Sydney", coordinates: [151.2093, -33.8688], image: "/images/sydney.jpg" },
    { id: 13, name: "Rio de Janeiro", coordinates: [-43.1729, -22.9068], image: "/images/rio.jpg" },
    { id: 14, name: "Banff", coordinates: [-115.5708, 51.1784], image: "/images/canada.jpg" }
];

export default function WorldMap() {
    const [hoveredMarker, setHoveredMarker] = useState<number | null>(null);

    return (
        <div className="w-full h-[300px] md:h-[500px] bg-[#1A3C34] rounded-3xl overflow-hidden relative shadow-2xl border border-[#C5A059]/30">

            <ComposableMap projection="geoMercator" projectionConfig={{ scale: 120 }} className="w-full h-full">
                <ZoomableGroup center={[0, 20]} zoom={1}>
                    <Geographies geography={geoUrl}>
                        {({ geographies }) =>
                            geographies.map((geo) => (
                                <Geography
                                    key={geo.rsmKey}
                                    geography={geo}
                                    fill="#2C4C44"
                                    stroke="#1A3C34"
                                    strokeWidth={0.5}
                                    style={{
                                        // @ts-expect-error react-simple-maps style types
                                        default: { outline: "none" },
                                        hover: { fill: "#3E655B", outline: "none", transition: "all 250ms" },
                                        pressed: { outline: "none" },
                                    }}
                                />
                            ))
                        }
                    </Geographies>

                    {markers.map((marker) => (
                        <Marker
                            key={marker.id}
                            coordinates={marker.coordinates as [number, number]}
                            onMouseEnter={() => setHoveredMarker(marker.id)}
                            onMouseLeave={() => setHoveredMarker(null)}
                        >
                            <motion.g
                                className="cursor-pointer drop-shadow-lg"
                                whileHover={{ scale: 1.3 }}
                                animate={{ scale: hoveredMarker === marker.id ? 1.3 : 1 }}
                                style={{ transformOrigin: 'center' }}
                            >
                                <circle r={14} fill="#FFF" stroke="#C5A059" strokeWidth={2} />
                                <clipPath id={`clip-${marker.id}`}>
                                    <circle r={12} />
                                </clipPath>
                                <image
                                    href={marker.image}
                                    x={-12}
                                    y={-12}
                                    width={24}
                                    height={24}
                                    clipPath={`url(#clip-${marker.id})`}
                                    preserveAspectRatio="xMidYMid slice"
                                />
                            </motion.g>

                            <AnimatePresence>
                                {hoveredMarker === marker.id && (
                                    <motion.g
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: -20 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="pointer-events-none"
                                    >
                                        <foreignObject x={-80} y={-110} width={160} height={120} className="overflow-visible">
                                            <div className="bg-white p-2 rounded-xl shadow-xl flex flex-col items-center border border-[#C5A059]/30">
                                                <img src={marker.image} alt={marker.name} className="w-full h-14 object-cover rounded-lg mb-1" />
                                                <span className="text-[#1A3C34] text-xs font-bold whitespace-nowrap">{marker.name}</span>
                                            </div>
                                        </foreignObject>
                                    </motion.g>
                                )}
                            </AnimatePresence>
                        </Marker>
                    ))}
                </ZoomableGroup>
            </ComposableMap>

            <div className="absolute top-6 left-6 pointer-events-none">
                <h2 className="text-3xl font-serif text-white mb-2">Explore the Atlas</h2>
                <p className="text-white/60 text-sm">Hover over a pin to discover your next destination.</p>
            </div>
        </div>
    );
}