import { collectStaticFindings } from '@/lib/audit/collect';
import { flattenStrings } from '@/lib/audit/text';
import type { Finding } from '@/lib/audit/types';
import { EDITION_CONTENT } from '@/lib/editionContent';
import { EDITIONS } from '@/lib/editions';
import { journeyData } from '@/lib/journey-data';
import en from '@/messages/en.json';
import ja from '@/messages/ja.json';

import styles from './data.module.css';

// Content view: the data itself, readable, with each item's gaps flagged next
// to it. Deliberately unstyled. Compiled-in data only, so no network and no
// donation data. See docs/adr/0002-data-audit-and-data-pages.md.

function Flags({ findings }: { findings: Finding[] }) {
  if (findings.length === 0) {
    return null;
  }
  return (
    <>
      {findings.map((f, i) => (
        <div className={`${styles.flag} ${styles[f.severity]}`} key={`${f.message}-${i}`}>
          {f.severity}: {f.message}
        </div>
      ))}
    </>
  );
}

function groupByWhere(findings: Finding[]): Map<string, Finding[]> {
  const map = new Map<string, Finding[]>();
  for (const f of findings) {
    map.set(f.where, [...(map.get(f.where) ?? []), f]);
  }
  return map;
}

function yesNo(value: unknown): string {
  return value ? 'yes' : 'no';
}

export default function DataContentPage() {
  const findings = collectStaticFindings();
  const byWhere = groupByWhere(findings);
  const flagsAt = (where: string, contains?: string): Finding[] =>
    (byWhere.get(where) ?? []).filter((f) => (contains ? f.message.includes(contains) : true));

  const enFlat = flattenStrings(en);
  const jaFlat = flattenStrings(ja);
  const keys = [...new Set([...Object.keys(enFlat), ...Object.keys(jaFlat)])].sort();
  const namespaces = [...new Set(keys.map((k) => k.split('.')[0]))];

  return (
    <main>
      <h1>Content</h1>
      <p>
        The compiled-in content, with gaps flagged beside each item. Red rows have an error, amber
        rows a warning. For a health summary and R2 data see <a href="/data/health">Health</a>.
      </p>
      <ul>
        <li>
          <a href="#journey">Journey days ({journeyData.length})</a>
        </li>
        <li>
          <a href="#editions">Edition content (2022-2025)</a>
        </li>
        <li>
          <a href="#strings">UI strings ({keys.length}, EN and JA)</a>
        </li>
      </ul>

      <h2 id="journey">Journey days</h2>
      {journeyData.map((day) => (
        <section id={day.dayKey} key={day.dayKey}>
          <h3>
            {day.dayKey}: {day.startPoint} to {day.destination}
          </h3>
          <Flags findings={flagsAt(day.dayKey)} />
          <table>
            <thead>
              <tr>
                <th>Field</th>
                <th>EN</th>
                <th>JA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>startPoint</td>
                <td>{day.startPoint}</td>
                <td>{day.startPointJa}</td>
              </tr>
              <tr>
                <td>destination</td>
                <td>{day.destination}</td>
                <td>{day.destinationJa}</td>
              </tr>
            </tbody>
          </table>
          <p>
            Distance {day.distanceKm ?? '?'} km, raised {day.amountRaised ?? '?'}{' '}
            {day.amountRaisedCurrency ?? ''}, calories {day.caloriesBurnt ?? '?'}, avg temp{' '}
            {day.avgTempCelsius ?? '?'} C. Map embed: {yesNo(day.mapEmbedUrl)}, Twitch:{' '}
            {yesNo(day.twitchUrl)}, YouTube: {yesNo(day.youtubeUrl)}, Reddit: {yesNo(day.redditUrl)}
            .
          </p>

          {day.mapLocations && day.mapLocations.length > 0 ? (
            <>
              <h4>Locations ({day.mapLocations.length})</h4>
              <table>
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Category</th>
                    <th>EN</th>
                    <th>JA</th>
                    <th>Flags</th>
                  </tr>
                </thead>
                <tbody>
                  {day.mapLocations.map((loc) => (
                    <tr key={loc.id}>
                      <td>{loc.id}</td>
                      <td>{loc.category}</td>
                      <td>{loc.title}</td>
                      <td>{loc.titleJa}</td>
                      <td>
                        <Flags findings={flagsAt(`${day.dayKey} / ${loc.id}`)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : null}

          {day.guests && day.guests.length > 0 ? (
            <>
              <h4>Guests ({day.guests.length})</h4>
              <table>
                <thead>
                  <tr>
                    <th>EN</th>
                    <th>JA</th>
                    <th>Handle</th>
                    <th>Flags</th>
                  </tr>
                </thead>
                <tbody>
                  {day.guests.map((g) => (
                    <tr key={g.handler}>
                      <td>{g.name}</td>
                      <td>{g.nameJa}</td>
                      <td>{g.handler}</td>
                      <td>
                        <Flags findings={flagsAt(`${day.dayKey} / guest`, `"${g.name}"`)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : null}

          {day.donationWars && day.donationWars.length > 0 ? (
            <>
              <h4>Donation wars ({day.donationWars.length})</h4>
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>EN</th>
                    <th>JA</th>
                    <th>Flags</th>
                  </tr>
                </thead>
                <tbody>
                  {day.donationWars.map((w) => (
                    <tr key={`${w.type}-${w.startTimestamp}`}>
                      <td>{w.type}</td>
                      <td>{w.title}</td>
                      <td>{w.titleJa}</td>
                      <td>
                        <Flags findings={flagsAt(`${day.dayKey} / donation war`, `"${w.title}"`)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : null}

          {day.landmarks && day.landmarks.length > 0 ? (
            <p>Landmarks (EN only, no JA field in the data model): {day.landmarks.join(', ')}</p>
          ) : null}
        </section>
      ))}

      <h2 id="editions">Edition content (2022-2025)</h2>
      <p>Optional narrative content per legacy year. A section is hidden on the page when empty.</p>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Days</th>
            <th>Recap video</th>
            <th>Route map</th>
            <th>News links</th>
            <th>Highlights</th>
            <th>Photos</th>
          </tr>
        </thead>
        <tbody>
          {EDITIONS.filter((e) => EDITION_CONTENT[e.year]).map((e) => {
            const c = EDITION_CONTENT[e.year];
            return (
              <tr key={e.year}>
                <td>{e.year}</td>
                <td>{e.dayCount}</td>
                <td>{c.recapVideoUrl ?? 'missing'}</td>
                <td>{c.routeMapImageSrc ?? 'missing'}</td>
                <td>{c.newsLinks?.length ?? 0}</td>
                <td>
                  {c.highlights?.length ?? 0} / {e.dayCount}
                </td>
                <td>{c.photos?.length ?? 0}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h2 id="strings">UI strings</h2>
      <p>
        {keys.length} keys in {namespaces.length} groups. Long strings and anything flagged are
        worth reading first.
      </p>
      {namespaces.map((ns) => (
        <section id={`ns-${ns}`} key={ns}>
          <h3>{ns}</h3>
          <table>
            <thead>
              <tr>
                <th>Key</th>
                <th>EN</th>
                <th>JA</th>
                <th>Flags</th>
              </tr>
            </thead>
            <tbody>
              {keys
                .filter((k) => k.split('.')[0] === ns)
                .map((k) => (
                  <tr key={k}>
                    <td>{k.slice(ns.length + 1) || k}</td>
                    <td>{enFlat[k]}</td>
                    <td>{jaFlat[k]}</td>
                    <td>
                      <Flags findings={flagsAt(k)} />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ))}
    </main>
  );
}
