import { useEffect, useRef } from "react"

const SIZE = 180
const WATER_CENTER = 90
const WATER_RADIUS = 66

const colors = {
  background: "#0a1d2e",
  rim: "#082436",
  deep: "#0d3b54",
  mid: "#145374",
  highlight: "#1c6b91",
  stoneOutline: "#14181d",
  stoneShadow: "#5c636a",
  stoneBase: "#7c848c",
  stoneHighlight: "#9ea6ae",
  stoneGlint: "#bcc3cb",
  lily: "#5d8242",
  lilyHighlight: "#7ca358",
  lilyShadow: "#3d5929",
  lilyOutline: "#162411",
  petal: "#f7a8c4",
  petalHighlight: "#ffd9e8",
  petalShadow: "#c94a78",
  petalOutline: "#2b121c",
  leaf: "#c97a34",
  leafShadow: "#8f4b19",
  leafOutline: "#261307",
}

type SpriteKind = "lily" | "blossom" | "petal" | "leaf"

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Unable to create the koi pond canvas context")
  context.imageSmoothingEnabled = false
  return { canvas, context }
}

function drawPixel(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
) {
  context.fillStyle = color
  context.fillRect(Math.round(x), Math.round(y), 1, 1)
}

function fillCircle(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  color: string,
) {
  const roundedRadius = Math.round(radius)
  for (let y = -roundedRadius; y <= roundedRadius; y += 1) {
    const halfWidth = Math.floor(
      Math.sqrt(roundedRadius * roundedRadius - y * y),
    )
    context.fillStyle = color
    context.fillRect(
      Math.round(centerX) - halfWidth,
      Math.round(centerY) + y,
      halfWidth * 2 + 1,
      1,
    )
  }
}

function fillEllipse(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radiusX: number,
  radiusY: number,
  color: string,
) {
  const rx = Math.round(radiusX)
  const ry = Math.round(radiusY)
  for (let y = -ry; y <= ry; y += 1) {
    const halfWidth = Math.floor(
      rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))),
    )
    context.fillStyle = color
    context.fillRect(
      Math.round(centerX) - halfWidth,
      Math.round(centerY) + y,
      halfWidth * 2 + 1,
      1,
    )
  }
}

function createWaterAndStoneLayer() {
  const { canvas, context } = makeCanvas(SIZE, SIZE)
  context.fillStyle = colors.background
  context.fillRect(0, 0, SIZE, SIZE)

  fillCircle(context, WATER_CENTER, WATER_CENTER, 87, colors.stoneShadow)

  const random = (seed: number) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453
    return value - Math.floor(value)
  }
  const drawStone = (
    centerX: number,
    centerY: number,
    radiusX: number,
    radiusY: number,
    seed: number,
  ) => {
    fillEllipse(
      context,
      centerX,
      centerY,
      radiusX + 1,
      radiusY + 1,
      colors.stoneOutline,
    )
    fillEllipse(context, centerX, centerY, radiusX, radiusY, colors.stoneBase)

    for (let y = -radiusY + 1; y < radiusY; y += 1) {
      for (let x = -radiusX + 1; x < radiusX; x += 1) {
        const inside =
          (x * x) / (radiusX * radiusX) + (y * y) / (radiusY * radiusY) < 0.78
        if (!inside) continue
        if (y > 0 && (x + y + seed) % 2 === 0) {
          drawPixel(context, centerX + x, centerY + y, colors.stoneShadow)
        } else if (y < 0 && x < 0 && random(seed + x * 7 + y * 11) > 0.64) {
          drawPixel(context, centerX + x, centerY + y, colors.stoneHighlight)
        }
      }
    }

    drawPixel(context, centerX - 1, centerY - radiusY + 1, colors.stoneGlint)
    drawPixel(context, centerX, centerY - radiusY + 1, colors.stoneGlint)
  }

  const drawStoneRing = (
    count: number,
    radius: number,
    minRadiusX: number,
    maxRadiusX: number,
    minRadiusY: number,
    maxRadiusY: number,
    seedOffset: number,
  ) => {
    for (let index = 0; index < count; index += 1) {
      const seed = index + seedOffset
      const angle =
        ((index + (seedOffset % 3) / 3) / count) * Math.PI * 2
      const stoneRadius = radius + (random(seed + 83) - 0.5) * 1.5
      const centerX = Math.round(
        WATER_CENTER + Math.cos(angle) * stoneRadius,
      )
      const centerY = Math.round(
        WATER_CENTER + Math.sin(angle) * stoneRadius,
      )
      const radiusX =
        minRadiusX +
        Math.round(random(seed + 11) * (maxRadiusX - minRadiusX))
      const radiusY =
        minRadiusY +
        Math.round(random(seed + 29) * (maxRadiusY - minRadiusY))
      drawStone(centerX, centerY, radiusX, radiusY, seed)
    }
  }

  drawStoneRing(54, 77, 4, 6, 4, 5, 1)
  drawStoneRing(68, 84, 2, 3, 2, 3, 100)
  drawStoneRing(54, 70, 2, 3, 2, 3, 200)

  fillCircle(context, WATER_CENTER, WATER_CENTER, WATER_RADIUS, colors.rim)
  fillCircle(context, WATER_CENTER, WATER_CENTER, 62, colors.deep)
  fillCircle(context, WATER_CENTER, WATER_CENTER, 48, colors.mid)
  fillCircle(context, WATER_CENTER, WATER_CENTER, 12, colors.highlight)

  for (let y = -WATER_RADIUS; y <= WATER_RADIUS; y += 1) {
    for (let x = -WATER_RADIUS; x <= WATER_RADIUS; x += 1) {
      const distance = Math.sqrt(x * x + y * y)
      const dither = (x + y) % 2 === 0
      if (dither && distance >= 61 && distance <= 64) {
        drawPixel(context, WATER_CENTER + x, WATER_CENTER + y, colors.mid)
      } else if (dither && distance >= 47 && distance <= 50) {
        drawPixel(context, WATER_CENTER + x, WATER_CENTER + y, colors.deep)
      } else if (dither && distance >= 10 && distance <= 14) {
        drawPixel(context, WATER_CENTER + x, WATER_CENTER + y, colors.mid)
      }
    }
  }

  return canvas
}

function createLilySprite() {
  const { canvas, context } = makeCanvas(14, 14)
  const isInside = (x: number, y: number) => {
    const dx = x - 6.5
    const dy = y - 6.5
    const inCircle = dx * dx + dy * dy <= 39
    const inNotch = dx > 0 && dy < 0 && dy > -dx * 0.75
    return inCircle && !inNotch
  }

  for (let y = 0; y < 14; y += 1) {
    for (let x = 0; x < 14; x += 1) {
      if (!isInside(x, y)) continue
      const isEdge = [
        [x - 1, y],
        [x + 1, y],
        [x, y - 1],
        [x, y + 1],
      ].some(([nextX, nextY]) => !isInside(nextX, nextY))
      const color = isEdge
        ? colors.lilyOutline
        : y < 6 && x < 7
          ? colors.lilyHighlight
          : y > 8 && x > 7
            ? colors.lilyShadow
            : colors.lily
      drawPixel(context, x, y, color)
    }
  }

  drawPixel(context, 4, 4, colors.lilyHighlight)
  drawPixel(context, 5, 5, colors.lilyHighlight)
  return canvas
}

function createBlossomSprite() {
  const { canvas, context } = makeCanvas(11, 11)
  const petalAngles = [-90, -18, 54, 126, 198].map(
    (angle) => (angle * Math.PI) / 180,
  )
  const isPetal = (x: number, y: number) => {
    const centerDistanceX = x - 5
    const centerDistanceY = y - 5
    const insideCenter =
      centerDistanceX * centerDistanceX + centerDistanceY * centerDistanceY <=
      5.3
    const insidePetal = petalAngles.some((angle) => {
      const petalCenterX = 5 + Math.cos(angle) * 3.1
      const petalCenterY = 5 + Math.sin(angle) * 3.1
      const dx = x - petalCenterX
      const dy = y - petalCenterY
      return dx * dx + dy * dy <= 6.5
    })
    const distance = Math.hypot(centerDistanceX, centerDistanceY)
    const direction = Math.atan2(centerDistanceY, centerDistanceX)
    const isNotchedTip =
      distance >= 4.3 &&
      petalAngles.some((angle) => {
        const difference = Math.atan2(
          Math.sin(direction - angle),
          Math.cos(direction - angle),
        )
        return Math.abs(difference) < 0.2
      })

    return (insideCenter || insidePetal) && !isNotchedTip && y < 10
  }

  for (let y = 0; y < 11; y += 1) {
    for (let x = 0; x < 11; x += 1) {
      if (!isPetal(x, y)) continue
      const isEdge = [
        [x - 1, y - 1],
        [x, y - 1],
        [x + 1, y - 1],
        [x - 1, y],
        [x + 1, y],
        [x - 1, y + 1],
        [x, y + 1],
        [x + 1, y + 1],
      ].some(([nextX, nextY]) => !isPetal(nextX, nextY))
      const distanceFromCenter = Math.hypot(x - 5, y - 5)
      drawPixel(
        context,
        x,
        y,
        isEdge
          ? colors.petalOutline
          : distanceFromCenter <= 3 && (x + y) % 3 === 0
            ? colors.petalHighlight
            : colors.petal,
      )
    }
  }

  petalAngles.forEach((angle) => {
    drawPixel(
      context,
      Math.round(5 + Math.cos(angle) * 1.8),
      Math.round(5 + Math.sin(angle) * 1.8),
      colors.petalHighlight,
    )
  })
  drawPixel(context, 5, 5, colors.petalShadow)
  return canvas
}

function createLoosePetalSprite() {
  const { canvas, context } = makeCanvas(2, 3)
  drawPixel(context, 0, 0, colors.petalOutline)
  drawPixel(context, 1, 1, colors.petal)
  drawPixel(context, 0, 2, colors.petalHighlight)
  return canvas
}

function createLeafSprite() {
  const { canvas, context } = makeCanvas(7, 5)
  const rows = ["..##...", ".####..", "######.", ".####..", "..##..."]
  for (let y = 0; y < rows.length; y += 1) {
    for (let x = 0; x < rows[y].length; x += 1) {
      if (rows[y][x] !== "#") continue
      const isEdge =
        rows[y - 1]?.[x] !== "#" ||
        rows[y + 1]?.[x] !== "#" ||
        rows[y][x - 1] !== "#" ||
        rows[y][x + 1] !== "#"
      const color = isEdge
        ? colors.leafOutline
        : x > 3
          ? colors.leafShadow
          : colors.leaf
      drawPixel(context, x, y, color)
    }
  }
  drawPixel(context, 3, 2, colors.leafShadow)
  drawPixel(context, 4, 2, colors.leafShadow)
  return canvas
}

function createSprites(): Record<SpriteKind, HTMLCanvasElement> {
  return {
    lily: createLilySprite(),
    blossom: createBlossomSprite(),
    petal: createLoosePetalSprite(),
    leaf: createLeafSprite(),
  }
}

function createDecorations(sprites: Record<SpriteKind, HTMLCanvasElement>) {
  const { canvas, context } = makeCanvas(SIZE, SIZE)
  const drawSprite = (
    sprite: HTMLCanvasElement,
    x: number,
    y: number,
    width: number,
    height: number,
  ) => {
    context.drawImage(
      sprite,
      Math.round(x),
      Math.round(y),
      Math.round(width),
      Math.round(height),
    )
  }

  drawSprite(sprites.lily, 120, 50, 16, 16)
  drawSprite(sprites.lily, 37, 84, 14, 14)
  drawSprite(sprites.lily, 46, 121, 14, 14)
  drawSprite(sprites.blossom, 76, 48, 11, 11)
  drawSprite(sprites.blossom, 132, 77, 11, 11)
  drawSprite(sprites.blossom, 112, 125, 11, 11)
  drawSprite(sprites.petal, 62, 43, 4, 4)
  drawSprite(sprites.petal, 103, 56, 4, 4)
  drawSprite(sprites.petal, 91, 137, 4, 4)
  drawSprite(sprites.petal, 143, 111, 4, 4)
  drawSprite(sprites.leaf, 68, 33, 8, 6)
  drawSprite(sprites.leaf, 74, 138, 8, 6)

  return canvas
}

export function KoiPond() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) {
      throw new Error("Unable to initialize the koi pond canvas")
    }

    canvas.width = SIZE
    canvas.height = SIZE
    const baseLayer = createWaterAndStoneLayer()
    const sprites = createSprites()
    const decorationLayer = createDecorations(sprites)
    const koi = new Image()
    koi.src = "/profile-assets/koi.gif"

    let animationFrame = 0
    let startTime = 0

    const draw = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = (timestamp - startTime) / 1000
      context.imageSmoothingEnabled = false
      context.clearRect(0, 0, SIZE, SIZE)
      context.drawImage(baseLayer, 0, 0)
      context.drawImage(decorationLayer, 0, 0)

      if (koi.complete && koi.naturalWidth > 0) {
        const pathAngle = elapsed * 0.88
        const fishX = WATER_CENTER + Math.cos(pathAngle) * 25
        const fishY = WATER_CENTER + Math.sin(pathAngle) * 20
        const tangentAngle = Math.atan2(
          Math.cos(pathAngle) * 20,
          -Math.sin(pathAngle) * 25,
        )

        context.save()
        context.translate(Math.round(fishX), Math.round(fishY))
        context.rotate(
          Math.round(tangentAngle / (Math.PI / 8)) * (Math.PI / 8),
        )
        context.drawImage(
          koi,
          122,
          60,
          146,
          78,
          -18,
          Math.round(-10 + Math.sin(elapsed * 6.5) * 0.75),
          36,
          20,
        )
        context.restore()
      }

      animationFrame = window.requestAnimationFrame(draw)
    }

    animationFrame = window.requestAnimationFrame(draw)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [])

  return (
    <div className="tranquility-layout">
      <div className="pond-copy">
        <p className="eyebrow">静けさ · Seijaku</p>
        <h3>A Moment of Tranquility</h3>
        <p>A little piece of Japanese art in my digital world.</p>
      </div>

      <div className="pond-frame">
        <canvas
          ref={canvasRef}
          className="pixel-pond"
          width={SIZE}
          height={SIZE}
          role="img"
          aria-label="16-bit top-down pond scene with a grey river-stone border, calm stepped water, lily pads, cherry blossoms, fallen leaves, and a swimming koi"
        >
          16-bit pixel-art koi pond.
        </canvas>
      </div>
    </div>
  )
}
