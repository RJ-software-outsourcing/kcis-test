import { PDFDocument, PageSizes, StandardFonts, concatTransformationMatrix, grayscale, type PDFImage, type PDFPage } from 'pdf-lib'
const [height, width] = PageSizes.A4
const left = 29, right = 435, col = 378
const getImage = async (url: string) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Could not load ' + url)
  return response.arrayBuffer()
}

// Layout coordinates are in points, measured down from the top of the two-column spread.
// Use PDF primitives so lines, type and answer circles stay sharp at any scale.
export async function makeCanvas(title: string, footer: string, urls: Set<string>, load = getImage) {
  const doc = await PDFDocument.create()
  doc.setTitle(title)
  const fonts = await Promise.all([StandardFonts.Helvetica, StandardFonts.HelveticaBold, StandardFonts.HelveticaBoldOblique].map(f => doc.embedFont(f)))
  let page: PDFPage
  const images = new Map<string, PDFImage>()
  await Promise.all([...urls].map(async url => images.set(url, await doc.embedJpg(await load(url)))))
  const image = (src: string, x: number, y: number, w: number, h: number) => {
    const im = images.get(src)!
    const size = im.scaleToFit(w, h)
    page.drawImage(im, { ...size, x: x + (w - size.width) / 2, y: height - y - (h + size.height) / 2 })
  }
  const measure = (s: string, size = 11, style = 0) => fonts[style].widthOfTextAtSize(s, size)
  function text(s: string, x: number, y: number, size = 11, style = 0, max = width - left - x, center = false) {
    const actual = Math.min(size, size * max / (measure(s, size, style) || 1))
    if (actual < 8.5 || y > height - 16) throw new Error('Text does not fit: ' + s)
    const w = measure(s, actual, style)
    page.drawText(s, { x: center ? x + (max - w) / 2 : x, y: height - y, size: actual, font: fonts[style] })
    return w
  }
  function line(x: number, y: number, length: number, dashed = false, weight = 0.65, shade = dashed ? 0.52 : 0.15) {
    page.drawLine({ start: { x, y: height - y }, end: { x: x + length, y: height - y },
      thickness: weight, color: grayscale(shade), dashArray: dashed ? [4, 3] : undefined })
  }
  function rule(x: number, y: number, w: number, starter = '') {
    line(x, y, w)
    line(x, y + 10, w, true)
    line(x, y + 20, w)
    line(x, y + 29, w, false, 0.45)
    if (starter) text(starter, x + 5, y + 19, 17)
  }
  function box(x: number, y: number, w: number, h: number) {
    page.drawRectangle({ x, y: height - y - h, width: w, height: h, borderWidth: 0.85, borderColor: grayscale(0.1) })
  }
  const dot = (x: number, y: number) => page.drawCircle({ x, y: height - y, size: 4.5, borderWidth: 0.9, borderColor: grayscale(0) })
  function sheet(n: number, footerWidth = 55) {
    page = doc.addPage(PageSizes.A4)
    // Rotate the artwork clockwise at full size. Keep the page itself portrait
    // with no /Rotate flag so the printer can use its default A4 orientation.
    page.pushOperators(concatTransformationMatrix(0, -1, 1, 0, 0, width))
    text(String(n), left, 574, 9, 1)
    text(footer, right + col - footerWidth, 574, 9)
  }
  return { doc, text, line, measure, rule, box, sheet, image, left, right, col, dot, width }
}
