
import React, { useEffect, useRef } from 'react';
import { 
  select, 
  forceSimulation, 
  forceLink, 
  forceManyBody, 
  forceCenter, 
  forceCollide, 
  drag, 
  zoom 
} from 'd3';
import { CausalNode, CausalEdge } from '../types';

interface Props {
  data: {
    nodes: CausalNode[];
    edges: CausalEdge[];
  };
}

const CausalGraph: React.FC<Props> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const simulationRef = useRef<any>(null);

  useEffect(() => {
    if (!svgRef.current || !data.nodes.length) return;

    const updateDimensions = () => {
      if (!svgRef.current) return;
      const width = svgRef.current.clientWidth;
      const height = svgRef.current.clientHeight;

      const svg = select(svgRef.current);
      svg.selectAll("*").remove();

      const simulation = forceSimulation(data.nodes as any)
        .force("link", forceLink(data.edges).id((d: any) => d.id).distance(220))
        .force("charge", forceManyBody().strength(-800))
        .force("center", forceCenter(width / 2, height / 2))
        .force("collision", forceCollide().radius(60));
      
      simulationRef.current = simulation;

      const g = svg.append("g");
      const defs = svg.append("defs");
      
      const filter = defs.append("filter").attr("id", "glow").attr("x", "-50%").attr("y", "-50%").attr("width", "200%").attr("height", "200%");
      filter.append("feGaussianBlur").attr("stdDeviation", "4").attr("result", "blur");
      const feMerge = filter.append("feMerge");
      feMerge.append("feMergeNode").attr("in", "blur");
      feMerge.append("feMergeNode").attr("in", "SourceGraphic");

      defs.append("marker")
        .attr("id", "arrowhead")
        .attr("viewBox", "0 -5 10 10")
        .attr("refX", 32)
        .attr("refY", 0)
        .attr("markerWidth", 6)
        .attr("markerHeight", 6)
        .attr("orient", "auto")
        .append("path")
        .attr("d", "M0,-5L10,0L0,5")
        .attr("fill", "rgba(34, 211, 238, 0.4)");

      const link = g.append("g")
        .selectAll("line")
        .data(data.edges)
        .join("line")
        .attr("stroke", "rgba(34, 211, 238, 0.15)")
        .attr("stroke-width", d => Math.max(1.5, d.strength * 5))
        .attr("marker-end", "url(#arrowhead)");

      const node = g.append("g")
        .selectAll("g")
        .data(data.nodes)
        .join("g")
        .attr("class", "cursor-pointer")
        .call(drag<any, any>()
          .on("start", (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x; d.fy = d.y;
          })
          .on("drag", (event, d) => {
            d.fx = event.x; d.fy = event.y;
          })
          .on("end", (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null; d.fy = null;
          }));

      node.filter((d: any) => d.type === 'singularity')
        .append("circle")
        .attr("r", d => d.val * 15 + 15)
        .attr("fill", "transparent")
        .attr("stroke", "#f472b6")
        .attr("stroke-width", 1)
        .style("opacity", 0.3)
        .attr("class", "animate-pulse");

      node.append("circle")
        .attr("r", d => d.val * 12 + 10)
        .attr("fill", d => {
          if (d.type === 'singularity') return "#f472b6";
          if (d.type === 'attractor') return "#c084fc";
          if (d.type === 'leverage-point') return "#22d3ee";
          return "#1e293b";
        })
        .attr("filter", d => (d.type === 'singularity' || d.type === 'leverage-point' ? "url(#glow)" : ""))
        .attr("stroke", "rgba(255,255,255,0.2)")
        .attr("stroke-width", 2);

      const labelGroup = node.append("g").attr("transform", "translate(22, 0)");
      
      labelGroup.append("text")
        .text(d => d.label)
        .attr("dy", "0.35em")
        .attr("fill", "white")
        .style("font-size", "13px")
        .style("font-weight", "500")
        .style("font-family", "Space Grotesk")
        .style("pointer-events", "none")
        .style("text-shadow", "0 2px 4px rgba(0,0,0,0.8)");

      labelGroup.append("text")
        .text(d => d.type.toUpperCase())
        .attr("dy", "1.6em")
        .attr("fill", "rgba(34, 211, 238, 0.4)")
        .style("font-size", "9px")
        .style("font-family", "JetBrains Mono")
        .style("letter-spacing", "0.15em")
        .style("pointer-events", "none");

      simulation.on("tick", () => {
        link
          .attr("x1", (d: any) => d.source.x)
          .attr("y1", (d: any) => d.source.y)
          .attr("x2", (d: any) => d.target.x)
          .attr("y2", (d: any) => d.target.y);

        node.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
      });

      svg.call(zoom<SVGSVGElement, unknown>()
        .scaleExtent([0.1, 8])
        .on("zoom", (event) => {
          g.attr("transform", event.transform);
        }));
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [data]);

  return <svg ref={svgRef} className="w-full h-full bg-transparent rounded-[3rem]" />;
};

export default CausalGraph;
