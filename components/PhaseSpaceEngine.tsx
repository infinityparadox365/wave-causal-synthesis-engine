
import React, { useEffect, useRef } from 'react';
import { 
  select, 
  scaleLinear, 
  axisBottom, 
  axisLeft 
} from 'd3';
import { Attractor } from '../types';

interface Props {
  data: {
    attractors: Attractor[];
    resonanceFrequency: string;
  };
}

const PhaseSpaceEngine: React.FC<Props> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data.attractors.length) return;

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
    const padding = 60;

    // Use named d3 imports to fix property access errors
    const svg = select(svgRef.current);
    svg.selectAll("*").remove();

    const xScale = scaleLinear().domain([-100, 100]).range([padding, width - padding]);
    const yScale = scaleLinear().domain([-100, 100]).range([height - padding, padding]);

    const g = svg.append("g");

    // Grid lines
    g.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${height / 2})`)
      .call(axisBottom(xScale).ticks(10).tickSize(-height).tickFormat(() => ""))
      .attr("stroke-opacity", 0.05);

    g.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(${width / 2},0)`)
      .call(axisLeft(yScale).ticks(10).tickSize(-width).tickFormat(() => ""))
      .attr("stroke-opacity", 0.05);

    // X/Y Axis Labels
    g.append("text")
      .attr("x", width - 20)
      .attr("y", height / 2 + 15)
      .attr("fill", "rgba(34, 211, 238, 0.4)")
      .attr("font-family", "JetBrains Mono")
      .attr("font-size", "10px")
      .attr("text-anchor", "end")
      .text("SYNTROPY →");

    g.append("text")
      .attr("x", width / 2 + 10)
      .attr("y", 20)
      .attr("fill", "rgba(34, 211, 238, 0.4)")
      .attr("font-family", "JetBrains Mono")
      .attr("font-size", "10px")
      .text("VELOCITY ↑");

    // Resonance Rings
    const resonanceData = [20, 40, 60, 80];
    g.selectAll(".resonance-ring")
      .data(resonanceData)
      .join("circle")
      .attr("cx", width / 2)
      .attr("cy", height / 2)
      .attr("r", d => d * 4)
      .attr("fill", "none")
      .attr("stroke", "rgba(34, 211, 238, 0.03)")
      .attr("stroke-width", 1);

    // Attractors
    const nodes = g.selectAll(".attractor")
      .data(data.attractors)
      .join("g")
      .attr("transform", d => `translate(${xScale(d.coordinates.x)},${yScale(d.coordinates.y)})`);

    // Aura
    nodes.append("circle")
      .attr("r", d => d.pullStrength * 15)
      .attr("fill", d => d.category === 'SYNTROPIC' ? "rgba(34, 211, 238, 0.1)" : "rgba(244, 114, 182, 0.1)")
      .attr("class", "animate-pulse");

    // Core
    nodes.append("circle")
      .attr("r", 4)
      .attr("fill", d => d.category === 'SYNTROPIC' ? "#22d3ee" : d.category === 'ENTROPIC' ? "#f472b6" : "#94a3b8")
      .attr("stroke", "white")
      .attr("stroke-width", 1);

    // Labels
    nodes.append("text")
      .text(d => d.label)
      .attr("y", -15)
      .attr("text-anchor", "middle")
      .attr("fill", "white")
      .style("font-size", "10px")
      .style("font-family", "JetBrains Mono")
      .style("text-transform", "uppercase");

    // Force pull lines (from center)
    nodes.append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", d => (width/2 - xScale(d.coordinates.x)) / 2)
      .attr("y2", d => (height/2 - yScale(d.coordinates.y)) / 2)
      .attr("stroke", "rgba(255,255,255,0.05)")
      .attr("stroke-dasharray", "2,2");

  }, [data]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold gradient-text">Phase-Space Engine</h3>
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Attractor Mapping V2.0</p>
        </div>
        <div className="px-4 py-2 glass rounded-xl border border-cyan-500/20">
          <span className="text-[10px] font-mono text-cyan-400">RESONANCE FREQUENCY: {data.resonanceFrequency}</span>
        </div>
      </div>
      <div className="flex-1 glass rounded-3xl overflow-hidden relative border border-white/5">
        <svg ref={svgRef} className="w-full h-full" />
      </div>
    </div>
  );
};

export default PhaseSpaceEngine;
