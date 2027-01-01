import type { ReactNode } from "react"

// Invented poster art, drawn in a 100 by 150 box.
export const ARTWORKS: ReactNode[] = [
  <>
    <rect width="100" height="150" fill="var(--pink-light)" />
    <circle cx="68" cy="34" r="17" fill="var(--red)" />
    <path d="M44 22v66H14z" fill="var(--green)" />
    <path d="M0 92q12-10 25 0t25 0 25 0 25 0v58H0z" fill="var(--green)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--red)" />
    <g fill="none" stroke="var(--pink-light)" strokeWidth="1.8">
      <path d="M100 0 0 26M100 0 12 78M100 0 52 96M100 0 88 100M72 7q0 8 5 13 6 5 9 5 5 2 11 1M44 15q2 16 10 26 10 10 21 13 10 2 21-1M16 22q4 26 18 38 14 16 32 22 14 3 28 0" />
    </g>
    <path d="M0 100h100v50H0z" fill="var(--green)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--green)" />
    <path d="M22 44 100 6v76z" fill="var(--red)" />
    <path d="M22 44 100 30v28z" fill="var(--pink-light)" />
    <circle cx="20" cy="44" r="12" fill="var(--pink)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--green)" />
    <circle cx="74" cy="30" r="19" fill="var(--red)" />
    <path d="M-2 104 62 40l5 5L3 109z" fill="var(--pink)" />
    <circle cx="22" cy="22" r="2" fill="var(--pink-light)" />
    <circle cx="38" cy="44" r="1.6" fill="var(--pink-light)" />
    <circle cx="86" cy="76" r="2" fill="var(--pink-light)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--red)" />
    <circle cx="50" cy="52" r="30" fill="var(--pink-light)" />
    <path d="M0 62h100v88H0z" fill="var(--green)" />
    <path d="M46 62h8l26 34H20z" fill="var(--pink)" />
    <path d="M49 66h2l1 8h-4zM48 80h4l1 12h-6z" fill="var(--green)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--pink-light)" />
    <path d="M50 34q-20-14-42-6v62q22-8 42 6z" fill="var(--green)" />
    <path d="M50 34q20-14 42-6v62q-22-8-42 6z" fill="var(--red)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--pink-light)" />
    <path
      d="M20 46c0-28 18-38 34-36 22 2 30 20 28 40-2 18 6 30-4 38-8 6-10-6-18-2-8 6-6 20-16 18-12-4-4-18-12-26-8-6-12-16-12-32z"
      fill="var(--green)"
    />
    <circle cx="42" cy="46" r="6" fill="var(--red)" />
    <path d="M58 40h14v6H58z" fill="var(--red)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--red)" />
    <path d="M50 78 -30 0h9z" fill="var(--pink-light)" />
    <path d="M50 78 -6 0h9z" fill="var(--pink-light)" />
    <path d="M50 78 18 0h9z" fill="var(--pink-light)" />
    <path d="M50 78 42 0h9z" fill="var(--pink-light)" />
    <path d="M50 78 66 0h9z" fill="var(--pink-light)" />
    <path d="M50 78 90 0h9z" fill="var(--pink-light)" />
    <path d="M50 78 114 0h9z" fill="var(--pink-light)" />
    <path d="M16 100a34 34 0 0 1 68 0z" fill="var(--green)" />
    <path d="M0 100h100v50H0z" fill="var(--green)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--green)" />
    <path d="M18 34l15 76h-30z" fill="var(--pink)" />
    <path d="M82 28l15 82h-30z" fill="var(--pink)" />
    <path d="M50 14l15 96h-30z" fill="var(--red)" />
    <path d="M34 58l15 52h-30z" fill="var(--pink-light)" />
    <path d="M68 62l15 48h-30z" fill="var(--pink-light)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--red)" />
    <path d="M0 0h100v104H0z" fill="var(--green)" />
    <path d="M26 18h48v86H26z" fill="var(--red)" />
    <path d="M40 34h20v70H40z" fill="var(--pink-light)" />
    <path d="M0 104h100v46H0z" fill="var(--red)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--green)" />
    <circle cx="50" cy="60" r="44" fill="var(--pink)" />
    <circle cx="50" cy="60" r="34" fill="var(--green)" />
    <circle cx="50" cy="60" r="24" fill="var(--pink)" />
    <circle cx="50" cy="60" r="14" fill="var(--red)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--red)" />
    <path
      d="M50 104C6 70 8 24 32 24c10 0 16 8 18 14 2-6 8-14 18-14 24 0 26 46-18 80z"
      fill="var(--green)"
    />
    <path d="M30 50l8 16 8-16 8 16 8-16 8 16v8H30z" fill="var(--pink-light)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--pink-light)" />
    <path d="M48 0h4v20h-4z" fill="var(--green)" />
    <circle cx="50" cy="52" r="34" fill="var(--green)" />
    <path d="M17 44h66v5H17zM19 62h62v5H19zM46 18h8v68h-8z" fill="var(--pink-light)" />
    <path d="M54 49h16v13H54z" fill="var(--red)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--green)" />
    <circle cx="50" cy="46" r="26" fill="var(--red)" />
    <path d="M0 72h100v6H0zM0 86h100v6H0zM0 100h100v6H0z" fill="var(--pink-light)" />
    <path d="M8 60h10v50H8z" fill="var(--pink)" />
    <path d="M82 60h10v50H82z" fill="var(--pink)" />
  </>,
  <>
    <rect width="100" height="150" fill="var(--red)" />
    <path d="M38 44h24v60H38z" fill="var(--pink-light)" />
    <path d="M50 8c12 14 10 28 0 30-10-2-12-16 0-30z" fill="var(--green)" />
    <path d="M20 104h60v8H20z" fill="var(--green)" />
  </>,
]
