import { useRef, useEffect } from 'react'

export default function FadeIn({ children, className = '', as: Tag = 'div', style }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible')
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`fade-in ${className}`} style={style}>
      {children}
    </Tag>
  )
}
