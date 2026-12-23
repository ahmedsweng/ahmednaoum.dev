/** Three slightly different redraws of the same ink, cycled while something is hovered. */
export function LineBoil() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      {[1, 2, 3].map((seed) => (
        <filter key={seed} id={`boil-${seed}`} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="1" seed={seed * 7} />
          <feDisplacementMap
            in="SourceGraphic"
            scale="3"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      ))}
    </svg>
  )
}
