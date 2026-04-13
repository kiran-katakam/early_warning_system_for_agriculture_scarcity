import { useState } from 'react'
import APMap from './components/APMap.jsx'
import DistrictCard from './components/DistrictCard.jsx'
import TrendChart from './components/TrendChart.jsx'
import { DISTRICT_STATS, FINDINGS, YEARS, YEARLY_RISK, RISK_META, CLUSTER_META } from './data.js'

const RISK_COLOR = { Low: '#2E7D50', Moderate: '#E8A020', High: '#D95F02', Critical: '#B71C1C' }

function getRisk(r) { return r < 0.25 ? 'Low' : r < 0.5 ? 'Moderate' : r < 0.75 ? 'High' : 'Critical' }

export default function App() {
  const [hoveredDistrict, setHoveredDistrict] = useState(null)
  const [pinnedDistrict, setPinnedDistrict] = useState(null)
  const [selectedYear, setSelectedYear] = useState(null)
  const [activeTab, setActiveTab] = useState('map') // map | clusters | trends

  const activeDistrict = hoveredDistrict || pinnedDistrict

  const handleDistrictClick = (name) => {
    setPinnedDistrict(prev => prev === name ? null : name)
  }

  // Sort districts by risk for ranking panel
  const rankedDistricts = Object.entries(DISTRICT_STATS)
    .sort((a, b) => b[1].avg_risk - a[1].avg_risk)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: 'var(--font-body)' }}>

      {/* Header */}
      <header style={{
        borderBottom: '1px solid #1e2e24',
        padding: '0 2rem',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
        background: '#0a0f0ddd',
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #2E7D50, #3ddc84)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>◈</div>
          <div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15, color: '#e8ede9', letterSpacing: '-0.02em' }}>
              AP Water Scarcity EWS
            </div>
            <div style={{ fontSize: 11, color: '#6b8a73', fontFamily: 'var(--font-mono)' }}>
              DWDM Project · VIT-AP · 23BCE9783
            </div>
          </div>
        </div>

        {/* Year scrubber */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, color: '#6b8a73', fontFamily: 'var(--font-mono)' }}>YEAR</span>
          <button
            onClick={() => setSelectedYear(null)}
            style={{
              background: selectedYear === null ? '#2E7D50' : 'transparent',
              border: '1px solid #1e2e24', borderRadius: 5,
              color: selectedYear === null ? '#fff' : '#6b8a73',
              padding: '3px 8px', fontSize: 11, fontFamily: 'var(--font-mono)',
            }}
          >AVG</button>
          {[2000, 2002, 2004, 2006, 2008, 2010, 2012, 2014].map(y => (
            <button key={y}
              onClick={() => setSelectedYear(prev => prev === y ? null : y)}
              style={{
                background: selectedYear === y ? '#2E7D50' : 'transparent',
                border: '1px solid #1e2e24', borderRadius: 5,
                color: selectedYear === y ? '#fff' : '#6b8a73',
                padding: '3px 8px', fontSize: 11, fontFamily: 'var(--font-mono)',
                transition: 'all 0.15s',
              }}
            >{y}</button>
          ))}
        </div>
      </header>

      {/* Key stats bar */}
      <div style={{ borderBottom: '1px solid #1e2e24', padding: '0.75rem 2rem', display: 'flex', gap: '2rem', overflowX: 'auto' }}>
        {FINDINGS.map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <span style={{ fontSize: 16 }}>{f.icon}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 500, color: '#e8ede9' }}>{f.stat}</div>
              <div style={{ fontSize: 10, color: '#6b8a73' }}>{f.label}</div>
            </div>
            {i < FINDINGS.length - 1 && <div style={{ width: 1, height: 32, background: '#1e2e24', marginLeft: 10 }} />}
          </div>
        ))}
      </div>

      {/* Nav tabs */}
      <div style={{ borderBottom: '1px solid #1e2e24', padding: '0 2rem', display: 'flex', gap: 0 }}>
        {[['map', '◈ Map'], ['clusters', '⬡ Clusters'], ['trends', '↗ Trends']].map(([tab, label]) => (
          <button key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: 'none', border: 'none', outline: 'none',
              padding: '0.75rem 1.25rem',
              fontSize: 12, fontFamily: 'var(--font-mono)',
              color: activeTab === tab ? '#3ddc84' : '#6b8a73',
              borderBottom: activeTab === tab ? '2px solid #3ddc84' : '2px solid transparent',
              marginBottom: -1,
              transition: 'color 0.15s',
            }}
          >{label}</button>
        ))}
      </div>

      {/* Main content */}
      <div style={{ display: 'flex', gap: 0, padding: '1.5rem 2rem', minHeight: 'calc(100vh - 180px)' }}>

        {activeTab === 'map' && (
          <>
            {/* Map */}
            <div style={{ flex: '0 0 520px', background: '#111a15', borderRadius: 12, border: '1px solid #1e2e24', overflow: 'hidden' }}>
              <div style={{ padding: '0.875rem 1rem', borderBottom: '1px solid #1e2e24', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#6b8a73' }}>
                  ANDHRA PRADESH · {selectedYear ? selectedYear : 'ALL YEARS AVG'}
                </span>
                {/* Legend */}
                <div style={{ display: 'flex', gap: 10 }}>
                  {Object.entries(RISK_META).map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: v.color }} />
                      <span style={{ fontSize: 9, color: '#6b8a73', fontFamily: 'var(--font-mono)' }}>{k}</span>
                    </div>
                  ))}
                </div>
              </div>
              <APMap
                selectedYear={selectedYear}
                onDistrictHover={setHoveredDistrict}
                onDistrictClick={handleDistrictClick}
                activeDistrict={activeDistrict}
              />
            </div>

            {/* Detail panel */}
            <div style={{ flex: '0 0 280px', marginLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: '#111a15', border: '1px solid #1e2e24', borderRadius: 12, overflow: 'hidden', flex: 1 }}>
                {pinnedDistrict && (
                  <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid #1e2e24', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 10, color: '#3ddc84', fontFamily: 'var(--font-mono)' }}>● PINNED</span>
                    <button onClick={() => setPinnedDistrict(null)}
                      style={{ background: 'none', border: 'none', color: '#6b8a73', fontSize: 16, cursor: 'pointer' }}>×</button>
                  </div>
                )}
                <DistrictCard district={activeDistrict} selectedYear={selectedYear} />
              </div>

              {/* Trend sparkline */}
              {activeDistrict && (
                <div style={{ background: '#111a15', border: '1px solid #1e2e24', borderRadius: 12, padding: '0.875rem' }}>
                  <div style={{ fontSize: 10, color: '#6b8a73', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
                    RISK TREND 2000–2014
                  </div>
                  <TrendChart district={activeDistrict} />
                </div>
              )}
            </div>

            {/* Ranking panel */}
            <div style={{ flex: 1, marginLeft: '1rem' }}>
              <div style={{ background: '#111a15', border: '1px solid #1e2e24', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ padding: '0.875rem 1rem', borderBottom: '1px solid #1e2e24' }}>
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#6b8a73' }}>DISTRICT RANKING</span>
                </div>
                <div style={{ padding: '0.5rem 0' }}>
                  {rankedDistricts.map(([name, stats], i) => {
                    const yearIdx = selectedYear !== null ? YEARS.indexOf(selectedYear) : null
                    const risk = yearIdx !== null ? (YEARLY_RISK[name]?.[yearIdx] ?? stats.avg_risk) : stats.avg_risk
                    const label = getRisk(risk)
                    const color = RISK_COLOR[label]
                    const isActive = activeDistrict === name

                    return (
                      <div key={name}
                        onClick={() => handleDistrictClick(name)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 10,
                          padding: '0.5rem 1rem',
                          background: isActive ? '#1e2e24' : 'transparent',
                          cursor: 'pointer',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={() => setHoveredDistrict(name)}
                        onMouseLeave={() => setHoveredDistrict(null)}
                      >
                        <span style={{ fontSize: 10, color: '#6b8a73', fontFamily: 'var(--font-mono)', width: 16, textAlign: 'right' }}>
                          {i + 1}
                        </span>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: 12, color: isActive ? '#e8ede9' : '#a0b8a8' }}>{name}</span>
                        <div style={{ width: 80, background: '#0a0f0d', borderRadius: 3, height: 4, overflow: 'hidden' }}>
                          <div style={{ width: `${risk * 100}%`, background: color, height: '100%', borderRadius: 3, transition: 'width 0.3s' }} />
                        </div>
                        <span style={{ fontSize: 11, color, fontFamily: 'var(--font-mono)', width: 40, textAlign: 'right' }}>
                          {risk.toFixed(3)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'clusters' && (
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', alignContent: 'start' }}>
            {Object.entries(CLUSTER_META).map(([cluster, meta]) => {
              const districts = Object.entries(DISTRICT_STATS).filter(([, s]) => s.cluster === cluster)
              return (
                <div key={cluster} style={{ background: '#111a15', border: `1px solid ${meta.color}33`, borderRadius: 12, overflow: 'hidden' }}>
                  <div style={{ padding: '0.875rem 1rem', borderBottom: `1px solid ${meta.color}33`, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: meta.color }} />
                    <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15, color: '#e8ede9' }}>{cluster}</span>
                  </div>
                  <div style={{ padding: '0.75rem 1rem' }}>
                    <p style={{ fontSize: 12, color: '#6b8a73', marginBottom: 12, lineHeight: 1.6 }}>{meta.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {districts.map(([name]) => (
                        <span key={name}
                          onClick={() => { setPinnedDistrict(name); setActiveTab('map') }}
                          style={{
                            padding: '3px 10px', borderRadius: 20,
                            background: meta.color + '18', border: `1px solid ${meta.color}44`,
                            fontSize: 11, color: meta.color, cursor: 'pointer',
                          }}>{name}</span>
                      ))}
                    </div>
                    {/* Avg stats */}
                    <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                      {['avg_risk', 'functionality', 'encroachment'].map(key => {
                        const avg = districts.reduce((s, [, v]) => s + v[key], 0) / (districts.length || 1)
                        const labels = { avg_risk: 'avg risk', functionality: 'functionality', encroachment: 'encroachment' }
                        return (
                          <div key={key} style={{ background: '#0a0f0d', borderRadius: 6, padding: '8px 10px', textAlign: 'center' }}>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: '#e8ede9' }}>{avg.toFixed(2)}</div>
                            <div style={{ fontSize: 9, color: '#6b8a73', marginTop: 2 }}>{labels[key]}</div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'trends' && (
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', alignContent: 'start' }}>
            {rankedDistricts.map(([name, stats]) => {
              const color = RISK_COLOR[getRisk(stats.avg_risk)]
              return (
                <div key={name} style={{ background: '#111a15', border: '1px solid #1e2e24', borderRadius: 10, overflow: 'hidden', cursor: 'pointer' }}
                  onClick={() => { setPinnedDistrict(name); setActiveTab('map') }}
                >
                  <div style={{ padding: '0.625rem 0.875rem', borderBottom: '1px solid #1e2e24', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#e8ede9' }}>{name}</span>
                    <span style={{ fontSize: 11, color, fontFamily: 'var(--font-mono)' }}>{stats.avg_risk.toFixed(3)}</span>
                  </div>
                  <div style={{ padding: '0.5rem' }}>
                    <TrendChart district={name} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #1e2e24', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: '#6b8a73', fontFamily: 'var(--font-mono)' }}>
          Data: data.gov.in · Kaggle IMD · Water Body Census AP · 2000–2014
        </span>
        <span style={{ fontSize: 11, color: '#6b8a73', fontFamily: 'var(--font-mono)' }}>
          VIT-AP DWDM Project · 23BCE9783 · 23BCE9444 · 23BCE9445
        </span>
      </footer>
    </div>
  )
}