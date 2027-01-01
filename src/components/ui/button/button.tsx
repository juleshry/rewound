import { createLink } from "@tanstack/react-router"
import type { ComponentProps } from "react"
import styles from "./button.module.css"

interface ButtonLook {
  variant?: "filled" | "outlined" | "text"
  wide?: boolean
}

export function Button({ variant, wide, ...props }: ComponentProps<"button"> & ButtonLook) {
  return <button type="button" {...props} className={buttonClass({ variant, wide })} />
}

/** A link that looks like a button, with the same typed `to` and `search` as `Link`. */
export const ButtonLink = createLink(StyledAnchor)

function StyledAnchor({ variant, wide, children, ...props }: ComponentProps<"a"> & ButtonLook) {
  return (
    <a {...props} className={buttonClass({ variant, wide })}>
      {children}
    </a>
  )
}

function buttonClass({ variant = "filled", wide = false }: ButtonLook): string {
  return [styles.button, styles[variant], wide && styles.wide].filter(Boolean).join(" ")
}
