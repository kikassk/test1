/**
 * Скачивает кандидатов фото с Wikimedia Commons (CC / public domain)
 * в frontend/public/img/_cand/<слот>-N.jpg
 * Запуск: node scripts/fetch-images.mjs
 */
import { writeFile, mkdir, readdir, unlink } from "node:fs/promises"
import path from "node:path"

const OUT = path.resolve("frontend/public/img/_cand")
const API = "https://commons.wikimedia.org/w/api.php"
const UA = "registration-site-img/1.0 (local build; contact: dev@example.com)"
const PER_SLOT = 4

// слот: [имя, запросы по очереди]
const slots = {
  hero: ["living room sofa", "livingroom interior", "wohnzimmer"],
  lead: ["apartment interior armchair", "reading chair window", "interior armchair lamp"],
  trust: ["modern apartment interior", "flat interior daylight", "kitchen dining room interior"],
  documents: ["passport desk", "documents table papers", "paperwork desk"],
  included: ["folder documents", "documents office desk", "stack of papers desk"],
  benefits: ["contract signature pen", "signing document", "legal document pen"],
}

async function search(q, limit = 25) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `filetype:bitmap ${q}`,
    gsrnamespace: "6",
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: "1600",
    format: "json",
  })
  const res = await fetch(`${API}?${params}`, { headers: { "User-Agent": UA } })
  if (!res.ok) throw new Error(`search ${res.status}`)
  const data = await res.json()
  return Object.values(data?.query?.pages ?? {})
    .map((p) => {
      const ii = p.imageinfo?.[0]
      if (!ii) return null
      const meta = ii.extmetadata ?? {}
      return {
        title: p.title,
        url: ii.thumburl || ii.url,
        width: ii.thumbwidth || ii.width,
        height: ii.thumbheight || ii.height,
        license: meta.LicenseShortName?.value ?? "",
        artist: (meta.Artist?.value ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").slice(0, 70),
      }
    })
    .filter(Boolean)
}

async function main() {
  await mkdir(OUT, { recursive: true })
  for (const f of await readdir(OUT).catch(() => [])) {
    if (f.endsWith(".jpg")) await unlink(path.join(OUT, f))
  }

  const report = []
  for (const [slot, queries] of Object.entries(slots)) {
    let picked = []
    for (const q of queries) {
      try {
        const res = await search(q)
        picked.push(
          ...res.filter(
            (r) =>
              r.width >= 1200 &&
              r.height >= 700 &&
              r.width / r.height >= 1.25 &&
              /jpe?g/i.test(r.title),
          ),
        )
      } catch (e) {
        report.push(`${slot}: поиск «${q}» — ${e.message}`)
      }
      if (picked.length >= PER_SLOT * 3) break
    }

    // дедуп по названию, без повторов уже скачанного в других слотах
    const seen = new Set()
    const unique = picked.filter((r) => (seen.has(r.title) ? false : (seen.add(r.title), true)))
    let n = 0
    for (const r of unique) {
      if (n >= PER_SLOT) break
      try {
        const dl = await fetch(r.url, { headers: { "User-Agent": UA } })
        if (!dl.ok) continue
        const buf = Buffer.from(await dl.arrayBuffer())
        if (buf.length < 40_000) continue
        const file = `${slot}-${n + 1}.jpg`
        await writeFile(path.join(OUT, file), buf)
        report.push(`${file} | ${r.title} | ${r.width}x${r.height} | ${r.license} | ${r.artist}`)
        n++
      } catch {
        /* пропускаем */
      }
    }
    if (n === 0) report.push(`${slot}: НИЧЕГО НЕ СКАЧАНО`)
  }
  console.log(report.join("\n"))
}

main()
