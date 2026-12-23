import "./map.css";
import { type LocationData } from "../utils/types"
import { MapContainer, ImageOverlay, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import map from "../assets/map/Cyrodiil-Map-5055x3456.webp";
import Icons from "../ui/components/shared/icons";

import icon from '../assets/icons/question-mark.svg';
import 'leaflet/dist/leaflet.css';
import { useNavigate, useLocation } from "react-router";

const getMarkerIcon = (locationType: string) => {
    const element = Icons({
        showText: false,
        text: locationType,
    });

    const children = element.props.children;
    const img = Array.isArray(children) ? children[0] : children;
    const iconUrl = img?.props?.src;

    if (!iconUrl) {
        return L.icon({
            iconUrl: icon,
            iconSize: [24, 24],
            iconAnchor: [12, 18],
            popupAnchor: [0, -18],
        });
    }

    return L.icon({
        iconUrl,
        iconSize: [24, 24],
        iconAnchor: [12, 18],
        popupAnchor: [0, -18],
    });
};

interface MapProps {
    locations: LocationData[] | undefined;
}

// Map dimensions
const IMG_WIDTH = 5055;
const IMG_HEIGHT = 3456;
const IMAGE_BOUNDS: L.LatLngBoundsExpression = [[0, 0], [IMG_HEIGHT, IMG_WIDTH]];

function gridToLeaflet(gridX: number, gridY: number): L.LatLngTuple {
    const CELL_SIZE_PX = 32;  // 5150 width / 156 cells

    const ORIGIN_LEAFLET_X = 2050;
    const ORIGIN_LEAFLET_Y = 1420;

    const finalLeafletX = ORIGIN_LEAFLET_X - (CELL_SIZE_PX / 2) + (gridX * CELL_SIZE_PX);
    const finalLeafletY = ORIGIN_LEAFLET_Y - (CELL_SIZE_PX / 2) + (gridY * CELL_SIZE_PX);

    return [finalLeafletY, finalLeafletX];
}

const PopupBoundaryHandle = () => {
    const map = useMap();
    
    useMapEvents({
        popupopen(e) {
            const popup = e.popup;
            const popupEl = popup.getElement();
            const mapEl = map.getContainer();

            if (!popupEl || !mapEl) return;

            const padding = 8;
            const markerOffset = 18;

            popup.options.offset = L.point(0, 0);
            popup.update();

            requestAnimationFrame(() => {
                const popupRect = popupEl.getBoundingClientRect();
                const mapRect = mapEl.getBoundingClientRect();

                let offsetX = 0;
                let offsetY = 0;

                if (popupRect.top < mapRect.top + padding) {
                    offsetY = popupRect.height + markerOffset;
                }
                else if (popupRect.bottom > mapRect.bottom - padding) {
                    // Open above marker
                    offsetY = -(popupRect.height + markerOffset);
                }

                if (popupRect.left < mapRect.left + padding) {
                    offsetX = mapRect.left + padding - popupRect.left;
                } 
                else if (popupRect.right > mapRect.right - padding) {
                    offsetX = mapRect.right - padding - popupRect.right;
                }

                if (offsetX !== 0 || offsetY !== 0) {
                    popup.options.offset = L.point(offsetX, offsetY);
                    popup.update();
                }
            })
        }
    })

    return null;
}

// const MapControls = ({ onZoomChange }: {
//     onZoomChange: (zoom: number) => void;
// }) => {
//     const mapInstance = useMap();

//     useMapEvents({
//         click(e) {
//             console.log(`Leaflet Y: ${e.latlng.lat}, Leaflet X: ${e.latlng.lng}`);
//         },
//         zoomend() {
//             onZoomChange(mapInstance.getZoom());
//         },
//     });

//     return null;
// };

export const Map = (props: MapProps) => {
    const { locations } = props;

    const navigate = useNavigate();
    const location = useLocation();

    function slugify(value: string) {
        return value
            .toLowerCase()
            .trim()
            .replace(/['']/g, "")
            .replace(/\s+/g, "-");
    }

    // const [zoom, setZoom] = useState(0);

    const handleClickName = (name: string) => {
        navigate(`/locations/${slugify(name)}`, {
            state: { 
                drawer: true,
                backgroundLocation: location.state?.backgroundLocation ?? location,
            },
        });
    };
    
    return (
        <div className="map__container">
            <div className="map">
                <MapContainer 
                    className="map__leaflet"
                    crs={L.CRS.Simple}
                    minZoom={-2}
                    maxZoom={2}
                    bounds={IMAGE_BOUNDS}
                    maxBounds={IMAGE_BOUNDS}
                    maxBoundsViscosity={1.0}
                    style={{ width: '100%', height: '100%', backgroundColor: "transparent"  }}
                    
                >
                    {/* <MapControls onZoomChange={setZoom} /> */}
                    <PopupBoundaryHandle />
                    <ImageOverlay 
                        url={map}
                        bounds={IMAGE_BOUNDS}
                        attribution="Beyond Skyrim: Cyrodiil"
                    />

                    {locations?.map((loc) => {
                        const locationOrigin = loc.cells.find(l => l.gridX !== null && l.gridY !== null);

                        if (!locationOrigin) {
                            return null;
                        };
                        
                        const position = gridToLeaflet(locationOrigin.gridX, locationOrigin.gridY);
                        // const size = 24 + zoom * 4;

                        const baseIcon = getMarkerIcon(loc.locationType ?? "");

                        if (loc.cells[1]?.gridX !== null && loc.cells[1]?.gridY !== null) {
                            
                            return (
                                <Marker key={loc.id} position={position} icon={baseIcon}>
                                    <Popup className="custom-popup"> 
                                        <h3 className="location-name">{loc.name}</h3>
                                        <p>{loc.parentLocation}</p>
                                        <small className="location-data" style={{ color: '#999' }}>
                                            <span className="location-data__cell">Cell: {locationOrigin.editorID} <br></br></span>
                                            <span className="location-data__grid">Grid: ({locationOrigin.gridX}, {locationOrigin.gridY})</span>
                                        </small>
                                        <button className="location-open-button" onClick={() => {handleClickName(loc.name)}}>
                                            View
                                        </button>                                  
                                    </Popup>
                                </Marker>
                            )
                        } else {
                            return null;
                        };
                    })}
                </MapContainer>
            </div>
        </div>
    )
}