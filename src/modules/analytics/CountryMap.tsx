import { geoNaturalEarth1, geoPath } from 'd3-geo'
import type { FeatureCollection, Geometry } from 'geojson'
import countryCodes from 'i18n-iso-countries'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import atlas from 'world-atlas/countries-110m.json'
import type { Country } from './types'

/** One hue, light to dark: more visitors, more ink. */
const SHADES = [
  'fill-accent/25',
  'fill-accent/45',
  'fill-accent/65',
  'fill-accent/80',
  'fill-accent',
]

const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>
const world = feature(topology, topology.objects.countries) as FeatureCollection<Geometry>
// Antarctica only takes up room.
const land = world.features.filter((country) => country.id !== '010')
const projection = geoNaturalEarth1().fitSize([800, 400], {
  type: 'FeatureCollection',
  features: land,
})
const path = geoPath(projection)

export function CountryMap({ countries }: { countries: Country[] }) {
  const max = Math.max(1, ...countries.map((country) => country.visitors))
  const visitorsById = new Map(
    countries.map((country) => [countryCodes.alpha2ToNumeric(country.code), country]),
  )

  return (
    <figure>
      <svg
        viewBox="0 0 800 400"
        role="img"
        aria-label="World map of visitors by country"
        className="h-auto w-full"
      >
        {land.map((shape, index) => {
          const country = visitorsById.get(String(shape.id))
          // A square root scale keeps small counts visible next to a large one.
          const level = country
            ? Math.ceil(Math.sqrt(country.visitors / max) * SHADES.length) - 1
            : -1
          return (
            <path
              key={String(shape.id ?? index)}
              d={path(shape) ?? ''}
              className={`stroke-paper ${SHADES[level] ?? 'fill-line'}`}
              strokeWidth="0.6"
            >
              {country && <title>{`${country.name}: ${country.visitors} visitors`}</title>}
            </path>
          )
        })}
      </svg>
      <figcaption className="mt-3 flex items-center gap-2 text-small text-muted">
        Fewer
        <svg aria-hidden="true" viewBox="0 0 90 8" className="h-2 w-24">
          {SHADES.map((shade, index) => (
            <rect key={shade} x={index * 18} width="16" height="8" rx="2" className={shade} />
          ))}
        </svg>
        More
      </figcaption>
    </figure>
  )
}
