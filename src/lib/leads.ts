// Lead capture — static-site friendly.
// Submissions are saved to localStorage (always) and, if you paste a
// Formspree endpoint below, also POSTed there. Export anytime from the
// browser console: exportLeads()  or  exportLeadsCSV()

export type LeadType = 'trial' | 'investor'
export interface Lead {
  timestamp: string
  type: LeadType
  [key: string]: string
}

const KEY = 'cameltrack_leads'

// Optional: paste your Formspree form endpoint to also receive emails.
// e.g. 'https://formspree.io/f/abcdwxyz'
export const FORMSPREE_ENDPOINT = ''

export function getLeads(): Lead[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}

export async function saveLead(lead: Lead): Promise<void> {
  const all = getLeads()
  all.push(lead)
  localStorage.setItem(KEY, JSON.stringify(all))

  if (FORMSPREE_ENDPOINT) {
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(lead),
      })
    } catch { /* keep localStorage copy regardless */ }
  }
}

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}

export function exportLeads() {
  download(`cameltrack-leads-${Date.now()}.json`, JSON.stringify(getLeads(), null, 2), 'application/json')
}

export function exportLeadsCSV() {
  const rows = getLeads()
  if (!rows.length) { download('cameltrack-leads.csv', 'no leads yet', 'text/csv'); return }
  const cols = Array.from(new Set(rows.flatMap(r => Object.keys(r))))
  const esc = (v: string) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const csv = [cols.join(','), ...rows.map(r => cols.map(c => esc(r[c])).join(','))].join('\n')
  download(`cameltrack-leads-${Date.now()}.csv`, csv, 'text/csv')
}

// Expose export helpers on the console for easy data retrieval.
if (typeof window !== 'undefined') {
  ;(window as unknown as Record<string, unknown>).exportLeads = exportLeads
  ;(window as unknown as Record<string, unknown>).exportLeadsCSV = exportLeadsCSV
}
