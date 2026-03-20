import { useEffect, useState } from 'react'

export function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)

    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleHover = (e) => {
      const target = e.target
      const isInteractive = target && target.closest && target.closest('button, a, .hover-glow')
      setIsHovering(!!isInteractive)
    }

    window.addEventListener('mousemove', updatePosition)
    window.addEventListener('mouseover', handleHover)

    return () => {
      window.removeEventListener('mousemove', updatePosition)
      window.removeEventListener('mouseover', handleHover)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  if (isMobile) return null

  return (
    <>
      <div 
        className={`fixed top-0 left-0 rounded-full border border-primary/50 pointer-events-none z-[9999] transition-all duration-300 ease-out flex items-center justify-center ${
          isHovering ? 'w-16 h-16 bg-primary/10 border-primary blur-0' : 'w-8 h-8 bg-transparent'
        }`}
        style={{ transform: `translate(${position.x - (isHovering ? 32 : 16)}px, ${position.y - (isHovering ? 32 : 16)}px)` }}
      >
        <div className={`rounded-full bg-primary transition-all duration-300 ${isHovering ? 'w-2 h-2' : 'w-1 h-1'}`} />
      </div>
      <div 
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none z-[9998] transition-transform duration-700 ease-out -translate-x-1/2 -translate-y-1/2 opacity-30"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
    </>
  )
}
