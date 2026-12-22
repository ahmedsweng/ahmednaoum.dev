import * as flags from 'country-flag-icons/react/3x2'
import type { Country } from './types'

const SHOWN = 8

export function CountryList({ countries }: { countries: Country[] }) {
  return (
    <div>
      <table className="w-full text-small tabular-nums">
        <thead>
          <tr className="text-muted">
            <th className="pb-2 text-left font-medium">Country</th>
            <th colSpan={2} className="pb-2 text-right font-medium">
              Visitors
            </th>
          </tr>
        </thead>
        <tbody>
          {countries.slice(0, SHOWN).map(({ code, name, visitors, share }) => {
            // Server component: the whole flag set never reaches the browser.
            // biome-ignore lint/performance/noDynamicNamespaceImportAccess: see above
            const Flag = flags[code as keyof typeof flags]
            return (
              <tr key={code}>
                <td className="py-1.5">
                  <span className="flex items-center gap-3">
                    {Flag && <Flag aria-hidden="true" className="h-3 w-[1.125rem] rounded-[2px]" />}
                    {name}
                  </span>
                </td>
                <td className="text-right font-medium">{visitors}</td>
                <td className="w-12 text-right text-muted">{Math.round(share * 100)}%</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {countries.length > SHOWN && (
        <p className="mt-3 text-small text-muted">+{countries.length - SHOWN} more on the map</p>
      )}
    </div>
  )
}
