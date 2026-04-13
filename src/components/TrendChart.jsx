import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { YEARLY_RISK, YEARS, DISTRICT_STATS } from '../data.js'

const RISK_COLOR = { Low:'#2E7D50', Moderate:'#E8A020', High:'#D95F02', Critical:'#B71C1C' }

function getRisk(r) { return r<0.25?'Low':r<0.5?'Moderate':r<0.75?'High':'Critical' }

export default function TrendChart({ district }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const data = district ? YEARLY_RISK[district] : null
    const W = ref.current.clientWidth || 340
    const H = 120
    const margin = { top: 12, right: 12, bottom: 24, left: 32 }

    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()

    if (!data) {
      // Show all districts faintly
      const allDistricts = Object.keys(YEARLY_RISK)
      const x = d3.scaleLinear().domain([0, YEARS.length - 1]).range([margin.left, W - margin.right])
      const y = d3.scaleLinear().domain([0, 1]).range([H - margin.bottom, margin.top])
      const line = d3.line().x((d, i) => x(i)).y(d => y(d)).curve(d3.curveCatmullRom)

      allDistricts.forEach(d => {
        svg.append('path').datum(YEARLY_RISK[d])
          .attr('fill', 'none').attr('stroke', '#1e2e24').attr('stroke-width', 1)
          .attr('d', line)
      })

      // X axis
      svg.append('g').attr('transform', `translate(0,${H - margin.bottom})`)
        .call(d3.axisBottom(x).tickValues([0,4,9,14]).tickFormat(i => YEARS[i]))
        .call(g => g.select('.domain').remove())
        .call(g => g.selectAll('line').remove())
        .call(g => g.selectAll('text').style('fill','#6b8a73').style('font-size','9px'))
      return
    }

    const x = d3.scaleLinear().domain([0, YEARS.length - 1]).range([margin.left, W - margin.right])
    const y = d3.scaleLinear().domain([0, 1]).range([H - margin.bottom, margin.top])

    // Risk bands
    const bands = [
      { y1: 0, y2: 0.25, color: '#2E7D50' },
      { y1: 0.25, y2: 0.50, color: '#E8A020' },
      { y1: 0.50, y2: 0.75, color: '#D95F02' },
      { y1: 0.75, y2: 1.0,  color: '#B71C1C' },
    ]
    bands.forEach(b => {
      svg.append('rect')
        .attr('x', margin.left).attr('y', y(b.y2))
        .attr('width', W - margin.left - margin.right)
        .attr('height', y(b.y1) - y(b.y2))
        .attr('fill', b.color).attr('opacity', 0.07)
    })

    // Area fill
    const area = d3.area().x((d, i) => x(i)).y0(H - margin.bottom).y1(d => y(d)).curve(d3.curveCatmullRom)
    const avgRisk = DISTRICT_STATS[district]?.avg_risk || 0.5
    const mainColor = RISK_COLOR[getRisk(avgRisk)]

    svg.append('path').datum(data)
      .attr('fill', mainColor).attr('fill-opacity', 0.12)
      .attr('d', area)

    // Line
    const line = d3.line().x((d, i) => x(i)).y(d => y(d)).curve(d3.curveCatmullRom)
    svg.append('path').datum(data)
      .attr('fill', 'none').attr('stroke', mainColor).attr('stroke-width', 2)
      .attr('d', line)

    // Dots
    svg.selectAll('circle').data(data)
      .join('circle')
      .attr('cx', (d, i) => x(i)).attr('cy', d => y(d)).attr('r', 2.5)
      .attr('fill', d => RISK_COLOR[getRisk(d)])
      .attr('stroke', '#0a0f0d').attr('stroke-width', 1)

    // Axes
    svg.append('g').attr('transform', `translate(0,${H - margin.bottom})`)
      .call(d3.axisBottom(x).tickValues([0,4,9,14]).tickFormat(i => YEARS[i]))
      .call(g => g.select('.domain').remove())
      .call(g => g.selectAll('line').remove())
      .call(g => g.selectAll('text').style('fill','#6b8a73').style('font-size','9px'))

    svg.append('g').attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y).tickValues([0.25,0.5,0.75]).tickFormat(d => d.toFixed(2)))
      .call(g => g.select('.domain').remove())
      .call(g => g.selectAll('line').attr('stroke','#1e2e24'))
      .call(g => g.selectAll('text').style('fill','#6b8a73').style('font-size','9px'))

  }, [district])

  return <svg ref={ref} width="100%" height={120} style={{ display: 'block' }} />
}
