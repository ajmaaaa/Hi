import { useState } from 'react'

export default function SkillPill({ label }: { label: string }) {
  const [failed, setFailed] = useState(false)
  const icon = label === 'React Native' ? 'react' : label.toLowerCase().replace('.', '')

  return (
    <li>
      <span aria-hidden="true">
        {failed ? label.slice(0, 2) : (
          <img
            src={`/tech/icons/${icon}.webp`}
            alt=""
            width="48"
            height="48"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </span>
      {label}
    </li>
  )
}
