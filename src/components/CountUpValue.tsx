import { useEffect, useMemo, useState } from 'react'

interface CountUpValueProps {
  value: number
  durationMs?: number
  prefix?: string
  suffix?: string
  decimals?: number
}

export default function CountUpValue({
  value,
  durationMs = 1000,
  prefix = '',
  suffix = '',
  decimals = 0,
}: CountUpValueProps) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const frameInterval = 16
    const totalSteps = Math.max(1, Math.floor(durationMs / frameInterval))
    const step = value / totalSteps
    let currentStep = 0

    const timer = window.setInterval(() => {
      currentStep += 1
      const nextValue = Math.min(value, step * currentStep)
      setDisplay(nextValue)

      if (currentStep >= totalSteps) {
        window.clearInterval(timer)
      }
    }, frameInterval)

    return () => window.clearInterval(timer)
  }, [value, durationMs])

  const formatted = useMemo(() => {
    return `${prefix}${display.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`
  }, [display, prefix, suffix, decimals])

  return <span>{formatted}</span>
}
