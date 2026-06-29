// Single source of truth for the interactive app demo.
// Mirrors the marketing dashboards (LiveDashboard / Features) so the herd
// stays consistent everywhere on the site.

export type Status = 'healthy' | 'warning' | 'critical'

export const STATUS: Record<Status, { label: string; color: string }> = {
  healthy:  { label: 'Healthy',  color: '#0ABFBF' },
  warning:  { label: 'Warning',  color: '#C9A84C' },
  critical: { label: 'Critical', color: '#FF3B30' },
}

export interface Camel {
  id: string
  name: string
  nameAr: string
  breed: string
  age: string
  status: Status
  hr: number
  temp: number
  steps: number
  dist: number
  insight: string
  insightAr: string
  coords: { x: number; y: number } // % position on the herd map
}

export const herd: Camel[] = [
  { id: 'noor',  name: 'Noor',  nameAr: 'نور',  breed: 'Asayel',  age: '4 yrs', status: 'healthy',  hr: 42, temp: 38.2, steps: 4201, dist: 3.2, insight: 'All vitals normal. Active grazing detected this morning.', insightAr: 'جميع المؤشرات طبيعية', coords: { x: 30, y: 42 } },
  { id: 'layla', name: 'Layla', nameAr: 'ليلى', breed: 'Majahim', age: '6 yrs', status: 'warning',  hr: 56, temp: 39.8, steps: 1102, dist: 0.9, insight: 'Elevated temperature 39.8°C for 3+ hours. Vet check recommended.', insightAr: 'ارتفاع في درجة الحرارة — يُنصح بمراجعة الطبيب', coords: { x: 63, y: 30 } },
  { id: 'rania', name: 'Rania', nameAr: 'رانيا', breed: 'Sahel',   age: '3 yrs', status: 'critical', hr: 30, temp: 40.1, steps: 210,  dist: 0.2, insight: 'CRITICAL: No movement for 5 hours. Urgent veterinary attention needed.', insightAr: 'حرج: لا حركة منذ ٥ ساعات — تدخل عاجل', coords: { x: 47, y: 64 } },
  { id: 'majid', name: 'Majid', nameAr: 'ماجد', breed: 'Homor',   age: '5 yrs', status: 'healthy',  hr: 38, temp: 37.9, steps: 6830, dist: 5.1, insight: 'Peak activity today. Vitals excellent across the board.', insightAr: 'نشاط في الذروة — مؤشرات ممتازة', coords: { x: 73, y: 56 } },
]

export interface Alert {
  id: string
  camelId: string
  camel: string
  status: Status
  msg: string
  msgAr: string
  time: string
}

export const alerts: Alert[] = [
  { id: 'a1', camelId: 'rania', camel: 'Rania', status: 'critical', msg: 'No movement for 5h · Temp 40.1°C', msgAr: 'لا حركة منذ ٥ ساعات', time: '2 min ago' },
  { id: 'a2', camelId: 'layla', camel: 'Layla', status: 'warning',  msg: 'Elevated temperature 39.8°C, 3h+',  msgAr: 'ارتفاع درجة الحرارة',  time: '14 min ago' },
  { id: 'a3', camelId: 'noor',  camel: 'Noor',  status: 'healthy',  msg: 'Returned to safe zone · grazing',  msgAr: 'عاد إلى المنطقة الآمنة',  time: '1h ago' },
  { id: 'a4', camelId: 'majid', camel: 'Majid', status: 'healthy',  msg: 'Daily activity goal reached',       msgAr: 'تحقق هدف النشاط اليومي', time: '3h ago' },
]

const order: Record<Status, number> = { critical: 0, warning: 1, healthy: 2 }
export const sortedAlerts = [...alerts].sort((a, b) => order[a.status] - order[b.status])

// Heartbeat path used by the ECG visuals (shared with HeroVisual aesthetic)
export const ECG_PATH =
  'M0,30 L42,30 L50,30 L56,12 L62,48 L68,30 L112,30 L126,30 L132,22 L138,38 L144,30 L196,30 L206,30 L212,12 L218,48 L224,30 L268,30 L280,30 L286,22 L292,38 L298,30 L350,30'
