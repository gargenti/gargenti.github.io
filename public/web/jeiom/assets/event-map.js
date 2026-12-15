/* global L */
const venues = [
  {
    name: "Autodromo di Monza",
    coordinates: [45.61764025044692, 9.282306622713907],
    address: "Viale di Vedano, 5, 20900 Monza MB",
  },
  {
    name: "Helios Hotel",
    coordinates: [45.592459961771276, 9.253818926351109],
    address: "Viale Elvezia, 4, 20900 Monza MB",
  },
  {
    name: "Teatro Villoresi",
    coordinates: [45.58709883725617, 9.277686249837224],
    address: "Piazza Carrobiolo, 6, 20900 Monza MB",
  },
  {
    name: "B&B Hotel",
    coordinates: [45.590184842092434, 9.24894713874697],
    address: "Via Lario, 19, 20900 Monza MB",
  },
  {
    name: "Officine de Rolandi",
    coordinates: [45.49632416018277, 9.144416322222543],
    address: "Via Privata Battista De Rolandi, 14, 20156 Milano MI",
  },
];

const mapElement = document.getElementById("map-fg");
const mapObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  mapObserver.disconnect();
  showEventMap();
});
mapObserver.observe(mapElement);

function showEventMap() {
  // Geographic extent of the local Web Mercator image.
  const basemapBounds = L.latLngBounds([45.40, 8.90], [45.72, 9.52]);
  const map = L.map(mapElement, {
    maxBounds: basemapBounds,
    maxBoundsViscosity: 1,
    minZoom: 11.5,
    maxZoom: 14,
    scrollWheelZoom: false,
    zoomSnap: 0.25,
  });
  map.attributionControl.setPrefix(false);
  L.imageOverlay(mapElement.dataset.basemap, basemapBounds, {
    className: "event-basemap",
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  const icon = L.divIcon({ className: "venue-marker", iconSize: [14, 14] });
  const markers = venues.map(({ name, coordinates, address }) => {
    const popup = document.createElement("div");
    const heading = document.createElement("strong");
    heading.textContent = name;
    const addressLine = document.createElement("span");
    addressLine.className = "venue-address";
    addressLine.textContent = address;
    const directions = document.createElement("a");
    directions.className = "venue-directions";
    directions.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${address}`)}`;
    directions.target = "_blank";
    directions.rel = "noopener noreferrer";
    directions.textContent = "Apri su Google Maps";
    popup.append(heading, addressLine, directions);

    return L.marker(coordinates, { icon, title: name })
      .addTo(map)
      .bindPopup(popup, { maxWidth: 225, minWidth: 160 });
  });

  map.fitBounds(L.featureGroup(markers).getBounds(), { padding: [24, 24] });
  for (const marker of markers) {
    marker.getElement().setAttribute("aria-label", marker.options.title);
  }
}
