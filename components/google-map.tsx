interface GoogleMapProps {
  className?: string
}

const address = "525 Avenue des Colombières, 74490 Saint-Jeoire, France"
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`

// Address coordinates resolved once from the IGN geocoding service (housenumber match).
// Public map embed: no Google Maps JavaScript SDK, API key or runtime geocoding request.
export default function GoogleMap({ className = "" }: GoogleMapProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-300 bg-stone-50 text-stone-900">
      <iframe
        title="Carte du cabinet d’ostéopathie à Saint-Jeoire en Faucigny"
        src="https://www.openstreetmap.org/export/embed.html?bbox=6.446971%2C46.134273%2C6.458971%2C46.140273&layer=mapnik&marker=46.137273%2C6.452971"
        className={`w-full min-h-[320px] border-0 ${className}`}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed">525 Av. des Colombières · Bâtiment Odyssée Ouest, entrée A<br />74490 Saint-Jeoire en Faucigny</p>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-md bg-sage-700 px-5 py-3 text-center text-sm font-medium text-white hover:bg-sage-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-700">Ouvrir l’itinéraire</a>
      </div>
    </div>
  )
}
