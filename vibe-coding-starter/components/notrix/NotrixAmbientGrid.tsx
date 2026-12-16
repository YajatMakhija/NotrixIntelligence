const horizontalBeams = [
  { top: 128, duration: '9s', delay: '-2s' },
  { top: 320, duration: '12.5s', delay: '-7s' },
  { top: 576, duration: '14s', delay: '-4s' },
  { top: 768, duration: '10.5s', delay: '-9s' },
] as const;

const verticalBeams = [
  { pos: { left: 192 }, duration: '11s', delay: '-3s' },
  { pos: { left: 512 }, duration: '13.5s', delay: '-8s' },
  { pos: { right: 256 }, duration: '9.5s', delay: '-1.5s' },
] as const;

const gridNodes = [
  { pos: { left: 192, top: 128 }, duration: '4.6s', delay: '0s' },
  { pos: { left: 512, top: 320 }, duration: '5.4s', delay: '-2.1s' },
  { pos: { right: 256, top: 320 }, duration: '6.1s', delay: '-3.4s' },
  { pos: { left: 192, top: 576 }, duration: '5.0s', delay: '-1.2s' },
] as const;

export function NotrixAmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle 64px architectural line grid adapted to dark and light .notrix-site tokens */}
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_30%,black_45%,transparent_100%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(var(--n-400) / 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--n-400) / 0.14) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Horizontal grid-aligned drifting memory pulses */}
      {horizontalBeams.map((beam) => (
        <span
          key={beam.top}
          className="absolute left-0 h-px w-40 bg-gradient-to-r from-transparent via-secondary-500/80 to-transparent motion-reduce:hidden"
          style={{
            top: beam.top,
            animation: `notrix-grid-x ${beam.duration} linear ${beam.delay} infinite`,
          }}
        />
      ))}

      {/* Vertical grid-aligned drifting memory pulses */}
      {verticalBeams.map((beam, idx) => (
        <span
          key={idx}
          className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-secondary-500/70 to-transparent motion-reduce:hidden"
          style={{
            ...beam.pos,
            animation: `notrix-grid-y ${beam.duration} linear ${beam.delay} infinite`,
          }}
        />
      ))}

      {/* Subtle grid intersection node pings */}
      {gridNodes.map((node, idx) => (
        <span
          key={idx}
          className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary-500 shadow-[0_0_12px_2px_rgba(59,130,246,0.55)] motion-reduce:hidden"
          style={{
            ...node.pos,
            animation: `notrix-node-pulse ${node.duration} ease-in-out ${node.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
