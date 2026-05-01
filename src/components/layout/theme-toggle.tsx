'use client'

import { motion } from 'framer-motion'
import { useThemeStore } from '@/stores/theme-store'

export function ThemeToggle() {
  const mode = useThemeStore((s) => s.mode)
  const toggle = useThemeStore((s) => s.toggle)

  return (
    <motion.button
      onClick={toggle}
      className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white/90 hover:bg-white/[0.08] transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
    >
      <AnimatedIcon mode={mode} />
    </motion.button>
  )
}

function AnimatedIcon({ mode }: { mode: string }) {
  if (mode === 'dark') {
    return (
      <motion.svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        key="sun"
      >
        <circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1.2" />
        <path d="M7 1V2.5M7 11.5V13M1 7H2.5M11.5 7H13M2.5 2.5L3.5 3.5M10.5 10.5L11.5 11.5M11.5 2.5L10.5 3.5M3.5 10.5L2.5 11.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </motion.svg>
    )
  }

  return (
    <motion.svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      initial={{ rotate: 90, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      exit={{ rotate: -90, opacity: 0 }}
      key="moon"
    >
      <path d="M11.5 8.5A5 5 0 0 1 5.5 2.5A4.5 4.5 0 1 0 11.5 8.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </motion.svg>
  )
}
