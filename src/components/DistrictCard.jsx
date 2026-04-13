import { DISTRICT_STATS, SUBDIVISION_MAP, YEARLY_RISK, YEARS, RISK_META, CLUSTER_META } from '../data.js'

const RISK_COLOR = { Low:'#2E7D50', Moderate:'#E8A020', High:'#D95F02', Critical:'#B71C1C' }

function Bar({ value, max = 100, color }) {
  return (
    <div style={{ background: '#1e2e24', borderRadius: 3, height: 6, overflow: 'hidden' }}>
      <div style={{ width: `${(value / max) * 100}%`, background: color, height: '100%', borderRadius: 3, transition: 'width 0.4s ease' }} />
    </div>
  )
}

export default function DistrictCard({ district, selectedYear }) {
  if (!district) return (
    <div style={{ padding: '2rem', color: '#6b8a73', textAlign: 'center', fontSize: 13, lineHeight: 1.8 }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>◈</div>
      Hover a district to preview<br />
      Click to pin details
    </div>
  )

  const stats = DISTRICT_STATS[district]
  if (!stats) return null

  const yearIdx = selectedYear !== null ? YEARS.indexOf(selectedYear) : null
  const yearRisk = yearIdx !== null && YEARLY_RISK[district] ? YEARLY_RISK[district][yearIdx] : stats.avg_risk

  const getRiskLabel = (r) => r < 0.25 ? 'Low' : r < 0.50 ? 'Moderate' : r < 0.75 ? 'High' : 'Critical'
  const riskLabel = getRiskLabel(yearRisk)
  const riskColor = RISK_COLOR[riskLabel]

  const clusterMeta = CLUSTER_META[stats.cluster]

  return (
    <div style={{ padding: '1.25rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontSize: 11, letterSpacing: '0.12em', color: '#6b8a73', marginBottom: 4, textTransform: 'uppercase', fontFamily: "'DM Mono', monospace" }}>
          {SUBDIVISION_MAP[district]}
        </div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 700, color: '#e8ede9', marginBottom: 8 }}>
          {district}
        </h2>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: riskColor + '22', border: `1px solid ${riskColor}55`, borderRadius: 6, padding: '4px 10px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: riskColor }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: riskColor, fontFamily: "'DM Mono', monospace" }}>
            {riskLabel.toUpperCase()} RISK
          </span>
          <span style={{ fontSize: 12, color: riskColor, fontFamily: "'DM Mono', monospace" }}>
            {yearRisk.toFixed(3)}
          </span>
        </div>
      </div>

      {/* Year note */}
      {selectedYear && (
        <div style={{ fontSize: 11, color: '#6b8a73', marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>
          Showing year: {selectedYear}
        </div>
      )}

      {/* Metrics */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: '1.25rem' }}>
        {[
          { label: 'Functionality rate', value: stats.functionality, unit: '%', color: '#2E7D50' },
          { label: 'Encroachment rate',  value: stats.encroachment,  unit: '%', color: '#D95F02' },
          { label: 'Capacity loss',      value: stats.capacity_loss, unit: '%', color: '#B71C1C' },
        ].map(m => (
          <div key={m.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: '#6b8a73' }}>{m.label}</span>
              <span style={{ fontSize: 12, color: '#e8ede9', fontFamily: "'DM Mono', monospace" }}>
                {m.value.toFixed(1)}{m.unit}
              </span>
            </div>
            <Bar value={m.value} max={100} color={m.color} />
          </div>
        ))}

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: '#6b8a73' }}>Avg yield</span>
            <span style={{ fontSize: 12, color: '#e8ede9', fontFamily: "'DM Mono', monospace" }}>
              {stats.avg_yield.toFixed(2)} t/ha
            </span>
          </div>
          <Bar value={stats.avg_yield} max={5} color='#3ddc84' />
        </div>
      </div>

      {/* Cluster badge */}
      <div style={{ background: '#111a15', borderRadius: 8, padding: '10px 12px', border: '1px solid #1e2e24' }}>
        <div style={{ fontSize: 10, color: '#6b8a73', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>K-Means Cluster</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: clusterMeta?.color }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#e8ede9' }}>{stats.cluster}</span>
        </div>
        <div style={{ fontSize: 11, color: '#6b8a73', lineHeight: 1.5 }}>{clusterMeta?.desc}</div>
      </div>
    </div>
  )
}
