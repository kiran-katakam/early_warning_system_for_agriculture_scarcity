import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { DISTRICT_STATS, RISK_META, YEARLY_RISK, YEARS } from '../data.js'

const RISK_COLOR = {
  Low:      '#2E7D50',
  Moderate: '#E8A020',
  High:     '#D95F02',
  Critical: '#B71C1C',
}

export default function APMap({ selectedYear, onDistrictHover, onDistrictClick, activeDistrict }) {
  const svgRef = useRef(null)
  const [geo, setGeo] = useState(null)

  useEffect(() => {
    fetch('/ap_districts.geojson')
      .then(r => r.json())
      .then(setGeo)
  }, [])

  useEffect(() => {
    if (!geo || !svgRef.current) return

    const W = svgRef.current.clientWidth || 520
    const H = 520

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const projection = d3.geoMercator().fitSize([W, H], geo)
    const path = d3.geoPath().projection(projection)

    const g = svg.append('g')

    // District fills
    g.selectAll('path')
      .data(geo.features)
      .join('path')
      .attr('d', path)
      .attr('fill', d => {
        const name = d.properties.district
        const stats = DISTRICT_STATS[name]
        if (!stats) return '#1e2e24'
        // If year selected, use that year's risk
        if (selectedYear !== null) {
          const idx = YEARS.indexOf(selectedYear)
          const yearRisk = YEARLY_RISK[name]?.[idx] ?? stats.avg_risk
          if (yearRisk < 0.25) return RISK_COLOR.Low
          if (yearRisk < 0.50) return RISK_COLOR.Moderate
          if (yearRisk < 0.75) return RISK_COLOR.High
          return RISK_COLOR.Critical
        }
        return RISK_COLOR[stats.dominant_label] || '#1e2e24'
      })
      .attr('fill-opacity', d => {
        const name = d.properties.district
        if (activeDistrict && activeDistrict !== name) return 0.35
        return 0.85
      })
      .attr('stroke', d => {
        const name = d.properties.district
        if (activeDistrict === name) return '#fff'
        return '#0a0f0d'
      })
      .attr('stroke-width', d => activeDistrict === d.properties.district ? 2 : 0.8)
      .style('cursor', 'pointer')
      .style('transition', 'fill-opacity 0.2s, stroke-width 0.15s')
      .on('mouseover', (event, d) => {
        const name = d.properties.district
        onDistrictHover(name)
        d3.select(event.currentTarget)
          .attr('stroke', '#fff')
          .attr('stroke-width', 2)
          .attr('fill-opacity', 1)
      })
      .on('mouseout', (event, d) => {
        const name = d.properties.district
        onDistrictHover(null)
        d3.select(event.currentTarget)
          .attr('stroke', activeDistrict === name ? '#fff' : '#0a0f0d')
          .attr('stroke-width', activeDistrict === name ? 2 : 0.8)
          .attr('fill-opacity', activeDistrict && activeDistrict !== name ? 0.35 : 0.85)
      })
      .on('click', (event, d) => {
        onDistrictClick(d.properties.district)
      })

    // District labels
    g.selectAll('text')
      .data(geo.features)
      .join('text')
      .attr('x', d => path.centroid(d)[0])
      .attr('y', d => path.centroid(d)[1])
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .style('font-family', "'DM Sans', sans-serif")
      .style('font-size', '9px')
      .style('font-weight', '500')
      .style('fill', '#fff')
      .style('fill-opacity', 0.75)
      .style('pointer-events', 'none')
      .text(d => {
        const name = d.properties.district
        // Abbreviate long names
        const abbr = { 'EAST GODAVARI': 'E.GODAVARI', 'WEST GODAVARI': 'W.GODAVARI', 'VISAKHAPATNAM': 'VIZAG' }
        return abbr[name] || name
      })

  }, [geo, selectedYear, activeDistrict])

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="520"
      style={{ display: 'block' }}
    />
  )
}
