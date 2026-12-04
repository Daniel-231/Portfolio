import React from "react";

// The page background: contour lines, like the height lines on a map, fanning
// out from two corners of the screen. Purely decorative.
//
// The lines are computed here rather than drawn by hand, so the look can be
// tuned with the numbers below. They are worked out once on the server; no
// JavaScript runs in the browser for this.
//
// Colour and position live in globals.css ("PAGE BACKGROUND").
//
// BOX, clusters and ringPath are exported because the share image
// (app/opengraph-image.tsx) draws the same lines.

// Each cluster is drawn in a 1000 x 1000 box with its centre on one corner, so
// a quarter of every ring is visible.
export const BOX = 1000;

type Corner = "top-right" | "bottom-left";

type Cluster = {
  corner: Corner;
  // Radius of the smallest ring, and the gap between one ring and the next
  firstRing: number;
  ringGap: number;
  ringCount: number;
  // Shifts the bumps along the rings, so the two clusters do not look alike
  phase: number;
};

export const clusters: Cluster[] = [
  { corner: "top-right", firstRing: 150, ringGap: 62, ringCount: 14, phase: 0.6 },
  { corner: "bottom-left", firstRing: 170, ringGap: 70, ringCount: 9, phase: 2.4 },
];

// Where each cluster's centre sits in its box, and the quarter turn (in
// degrees) that points back into the box from that corner.
const corners: Record<Corner, { cx: number; cy: number; startAngle: number }> = {
  "top-right": { cx: BOX, cy: 0, startAngle: 90 },
  "bottom-left": { cx: 0, cy: BOX, startAngle: 270 },
};

// Points per ring. More points give smoother curves and a larger page.
const POINTS = 16;

// How far a ring strays from a perfect circle at a given angle (1 = not at
// all). Two slow waves make it look hand-drawn. Every ring in a cluster uses
// the same shape, only larger, so rings can never cross.
const wobble = (angle: number, phase: number) =>
  1 + 0.09 * Math.sin(3 * angle + phase) + 0.05 * Math.sin(7 * angle + phase * 2);

// One ring as an SVG path: the visible quarter, plus a little extra at each
// end so the line runs off the edge of the box instead of stopping inside it.
export function ringPath(cluster: Cluster, ring: number): string {
  const { cx, cy, startAngle } = corners[cluster.corner];
  const radius = cluster.firstRing + ring * cluster.ringGap;

  const points = Array.from({ length: POINTS + 1 }, (_, i) => {
    const degrees = startAngle - 8 + (i / POINTS) * (90 + 16);
    const angle = (degrees * Math.PI) / 180;
    const r = radius * wobble(angle, cluster.phase);
    return [Math.round(cx + r * Math.cos(angle)), Math.round(cy + r * Math.sin(angle))];
  });

  // Join the points with curves instead of straight segments: each point is a
  // curve's control point and the curve ends halfway to the next point.
  const [first, ...rest] = points;
  let path = `M${first[0]} ${first[1]}`;
  for (let i = 0; i < rest.length - 1; i++) {
    const [x, y] = rest[i];
    const [nextX, nextY] = rest[i + 1];
    path += `Q${x} ${y} ${Math.round((x + nextX) / 2)} ${Math.round((y + nextY) / 2)}`;
  }
  const last = rest[rest.length - 1];
  return `${path}L${last[0]} ${last[1]}`;
}

export default function ContourBackground(): React.ReactNode {
  return (
    // aria-hidden: decoration only, nothing for a screen reader to announce
    <div className="contour-bg" aria-hidden="true">
      {clusters.map((cluster) => (
        <svg
          key={cluster.corner}
          className={`contour-cluster contour-${cluster.corner}`}
          viewBox={`0 0 ${BOX} ${BOX}`}
        >
          {Array.from({ length: cluster.ringCount }, (_, ring) => (
            <path key={ring} d={ringPath(cluster, ring)} />
          ))}
        </svg>
      ))}
    </div>
  );
}
