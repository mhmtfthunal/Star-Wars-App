/**
 * Starfield Background Animation
 * Creates an animated starfield with multiple layers and parallax effect
 */

interface Star {
  x: number
  y: number
  z: number
  size: number
  opacity: number
  twinkleSpeed: number
  twinkleOffset: number
}

class Starfield {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private stars: Star[] = []
  private animationId: number | null = null
  private mouseX: number = 0
  private mouseY: number = 0
  private targetMouseX: number = 0
  private targetMouseY: number = 0
  private isActive: boolean = true

  // Settings
  private readonly STAR_COUNT = 300
  private readonly MAX_DEPTH = 3
  private readonly PARALLAX_STRENGTH = 0.02

  constructor(canvasId: string) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement
    if (!canvas) {
      throw new Error(`Canvas with id "${canvasId}" not found`)
    }

    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      throw new Error('Could not get canvas context')
    }
    this.ctx = ctx

    this.init()
  }

  private init(): void {
    this.resize()
    this.createStars()
    this.setupEventListeners()
    this.animate()
  }

  private resize(): void {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  private createStars(): void {
    this.stars = []

    for (let i = 0; i < this.STAR_COUNT; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        z: Math.random() * this.MAX_DEPTH,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.01,
        twinkleOffset: Math.random() * Math.PI * 2
      })
    }
  }

  private setupEventListeners(): void {
    window.addEventListener('resize', () => this.handleResize())

    // Mouse parallax effect
    window.addEventListener('mousemove', (e) => {
      this.targetMouseX = (e.clientX - window.innerWidth / 2) * this.PARALLAX_STRENGTH
      this.targetMouseY = (e.clientY - window.innerHeight / 2) * this.PARALLAX_STRENGTH
    })

    // Pause animation when tab is not visible
    document.addEventListener('visibilitychange', () => {
      this.isActive = !document.hidden
    })
  }

  private handleResize(): void {
    this.resize()
    this.createStars()
  }

  private animate(): void {
    if (!this.isActive) {
      this.animationId = requestAnimationFrame(() => this.animate())
      return
    }

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    // Smooth mouse parallax
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.1
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.1

    const time = Date.now() * 0.001

    // Draw stars
    this.stars.forEach((star) => {
      // Calculate parallax based on depth (z)
      const parallaxX = this.mouseX * (1 - star.z / this.MAX_DEPTH)
      const parallaxY = this.mouseY * (1 - star.z / this.MAX_DEPTH)

      const x = star.x + parallaxX
      const y = star.y + parallaxY

      // Twinkle effect
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset)
      const opacity = star.opacity + twinkle * 0.3

      // Size based on depth
      const depthScale = 1 - star.z / this.MAX_DEPTH * 0.7
      const size = star.size * depthScale

      // Color based on depth (deeper = bluer, closer = whiter)
      const blueAmount = star.z / this.MAX_DEPTH
      const r = 220 + (1 - blueAmount) * 35
      const g = 220 + (1 - blueAmount) * 35
      const b = 255

      // Draw star
      this.ctx.beginPath()
      this.ctx.arc(x, y, size, 0, Math.PI * 2)
      this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`
      this.ctx.fill()

      // Add glow for larger stars
      if (size > 1.5) {
        this.ctx.shadowBlur = 4
        this.ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${opacity * 0.5})`
        this.ctx.fill()
        this.ctx.shadowBlur = 0
      }
    })

    // Occasional shooting star
    if (Math.random() < 0.001) {
      this.drawShootingStar()
    }

    this.animationId = requestAnimationFrame(() => this.animate())
  }

  private drawShootingStar(): void {
    const startX = Math.random() * this.canvas.width
    const startY = Math.random() * this.canvas.height * 0.3
    const angle = Math.random() * Math.PI / 4 + Math.PI / 6
    const length = Math.random() * 100 + 50

    const endX = startX + Math.cos(angle) * length
    const endY = startY + Math.sin(angle) * length

    const gradient = this.ctx.createLinearGradient(startX, startY, endX, endY)
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.8)')
    gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.4)')
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0)')

    this.ctx.strokeStyle = gradient
    this.ctx.lineWidth = 2
    this.ctx.beginPath()
    this.ctx.moveTo(startX, startY)
    this.ctx.lineTo(endX, endY)
    this.ctx.stroke()
  }

  public destroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
    window.removeEventListener('resize', () => this.handleResize())
  }
}

// Initialize starfield when DOM is ready
export function initStarfield(): void {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      new Starfield('starfield')
    })
  } else {
    new Starfield('starfield')
  }
}

// Auto-initialize
initStarfield()
