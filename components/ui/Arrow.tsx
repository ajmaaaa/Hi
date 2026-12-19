const paths = {
  out: 'M5 19 19 5M5 5h14v14',
  right: 'M3 12h18M13 4l8 8-8 8',
  left: 'M21 12H3M11 4l-8 8 8 8',
  down: 'M12 3v18M4 13l8 8 8-8',
  download: 'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5',
  drag: 'M1 12h22M7 6l-6 6 6 6m10-12 6 6-6 6',
}

export default function Arrow({ direction, className = 'size-5' }: {
  direction: keyof typeof paths
  className?: string
}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[direction]} />
    </svg>
  )
}
