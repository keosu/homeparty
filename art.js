const gradient = (id, a, b) =>
  `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const defs = `<defs>${[
  ['armor', '#fcffff', '#656bc0'],
  ['steel', '#585d94', '#10132b'],
  ['red', '#ff9451', '#f23638'],
  ['gold', '#fff963', '#ff9a12'],
  ['teal', '#5cf5ed', '#139bce'],
  ['leaf', '#c3ff47', '#10bf59'],
  ['cream', '#ffffff', '#ffd993'],
  ['white', '#fff', '#b6dafa'],
  ['pink', '#ffafdb', '#f8599f'],
  ['night', '#403687', '#171552'],
  ['glass', '#74eaff', '#406ffd'],
  ['carrot', '#ffb132', '#ff5323'],
]
  .map((g) => gradient(...g))
  .join('')}</defs>`
const shape = (body, stroke = '#422c46', sw = 5) =>
  `<g fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round">${body}</g>`
const pair = (body) => body + '<g transform="scale(-1 1)">' + body + '</g>'
const at = (x, y, s, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`
const mark =
  '<svg viewBox="0 0 72 54" fill="currentColor"><path d="M20 5H56L67 18L55 36H39L31 49H14L31 22H48L51 17H13ZM9 22H24L16 35H1Z"/></svg>'

function svg(body, box) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${defs}${body}</svg>`
}
const steel = 'url(#steel)',
  armor = 'url(#armor)',
  dark = '#0a0c22'
const plate = (d, c = steel, stroke = dark, w = 5) =>
  `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`
const ring = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${dark}" stroke-width="5"/>`
const star = plate(
  'M0 -43L12 -14L44 -12L20 8L26 37L0 21L-26 37L-20 8L-44 -12L-12 -14Z',
  'url(#gold)',
  '#fff6b0',
  4,
)
const glint = plate('M0 -39L6 -5L35 0L6 5L0 39L-6 5L-35 0L-6 -5Z', 'white', 'white', 1)
const gem =
  plate('M-47 -15L-23 -34H23L47 -15L0 39Z', 'url(#pink)', '#ffeafa', 4) +
  plate('M-45 -15H45M-24 -31L0 36L24 -31M-19 -15L0 -32L20 -15', 'none', '#fffcff', 3)
const storm =
  plate('M-31 12L-47 -7L-29 -25L-16 -26L-1 -44L26 -34L33 -19L47 -11L40 10Z', steel, '#c188ff', 3) +
  plate('M4 -21L-21 14H-8L-12 46L22 0H6Z', '#ffd128', '#fff', 3)
const bubble =
  ring(0, 0, 50, dark) +
  ring(0, 0, 41, 'url(#glass)') +
  plate('M-36 -16L-8 -35L15 -32L-7 -27Z', 'white', 'white', 2)
const blob =
  pair(
    plate('M0 -23L23 -33L49 -14L41 20L27 8L17 34H0', steel, '#090822', 5) +
      plate('M18 -22L31 -18L40 -8L19 -11Z', '#ef3860', '#ff586d', 2),
  ) +
  ring(0, 0, 23, dark) +
  ring(0, 0, 16, '#ff2b4f') +
  ring(0, 0, 7, '#fff')
const boss =
  at(0, 0, 1, blob) + plate('M-31 -17L-34 -47L-13 -36L0 -55L13 -36L34 -47L31 -17Z', 'url(#gold)')
function pony(c, phase) {
  const leg = (x, front, far) => {
    const stride = phase + (far ? Math.PI : 0) + (front ? 0 : 2.45)
    const angle = 48 * Math.cos(stride) + (front ? -17 : 18)
    const flex = Math.max(0, Math.sin(stride)) * 78
    const calf =
      plate('M-9 0L9 -3L6 36L14 48L9 52L-9 50L-6 28Z', far ? steel : armor) +
      plate('M-8 37H8L16 50H-9Z', c)
    return at(
      x,
      9,
      1,
      plate('M-16 -7L12 -12L9 38L-9 43L-18 12Z', far ? steel : c) +
        at(0, 38, 1, calf, (front ? 1 : -1) * (flex + 8)) +
        ring(0, 38, 10, steel),
      angle,
    )
  }
  return (
    plate('M-55 -23L-114 -42L-178 -20L-124 -22L-173 11L-107 -4L-154 34L-66 10Z', c) +
    plate('M-64 -16L-160 -25L-107 -12L-128 -3Z', '#fff', 'none') +
    leg(-63, false, true) +
    leg(49, true, true) +
    plate('M-100 -3L-85 -38L-47 -46L8 -40L70 -68L81 5L24 27L-54 21L-78 32Z') +
    plate('M-79 -36L-16 -33L56 -42L24 -8L-34 5L-81 -14Z', c) +
    plate('M-52 -34L16 -27L-1 -16L-42 -17Z', armor) +
    leg(-64, false, false) +
    leg(53, true, false) +
    ring(-68, -4, 25, c) +
    ring(-68, -4, 14, armor) +
    plate('M-1 -13L51 -83L90 -93L78 4L53 20L20 15Z', armor) +
    plate('M71 -85L-109 -71L-36 -61L-84 -45L1 -52L-29 -25L70 -59Z', c) +
    plate('M71 -77L-31 -65L34 -64L-13 -46Z', '#fff', 'none') +
    at(
      78,
      -59,
      1,
      plate(
        'M-39 -14L-32 -55L-5 -32L16 -62L20 -37L44 -27L70 17L62 33L44 33L21 16L-8 15L-26 39L-43 10Z',
        armor,
      ) +
        plate('M-31 -19L25 -33L47 -13L14 -16L-10 -7Z', c) +
        plate('M-16 -10L36 -14L61 17L39 11L15 0Z', dark) +
        plate('M-14 -10L27 -11L39 -4L23 -1Z', '#52ffff', 'none') +
        ring(-21, 2, 14, c),
      Math.sin(phase) * 5,
    ) +
    ring(49, -7, 26, steel) +
    ring(49, -7, 16, c) +
    ring(49, -7, 7, '#baffff')
  )
}
function ship(c) {
  return (
    pair(
      plate('M0 -139L31 -41L46 -62L52 -31L140 83L63 59L37 101L0 68Z', armor) +
        plate('M12 -74L37 -12L116 66L40 35L10 52Z', c) +
        plate('M25 51L50 67L39 137Z', '#46ffff'),
    ) +
    plate('M0 -91L24 -6L0 38L-24 -6Z', steel) +
    ring(0, 59, 15, c)
  )
}
function turret(c) {
  return (
    pair(
      plate('M0 -41L61 -78L111 -44L136 61L96 99L29 54L0 61Z', c) +
        plate('M41 -48L39 -139H73L83 -33Z', armor) +
        plate('M67 -37L103 -53L118 24L72 8Z', steel),
    ) +
    plate('M-67 -30L-35 -68L35 -68L67 -30L37 78H-37Z', armor) +
    plate('M-51 -34H51L30 22L0 34L-30 22Z', dark) +
    ring(0, -7, 24, c)
  )
}
function pilot(c, ice) {
  return (
    pair(
      plate('M0 -15L-89 -14L-135 35L-116 87L-85 64L-73 125L-22 126L-16 101L0 83Z', c) +
        plate('M0 24L-70 16L-46 85L0 99Z', armor),
    ) +
    plate('M-97 -33L-68 -102L-20 -125L62 -109L100 -46L83 14L12 57H-33L-91 21Z', c) +
    plate('M-72 -87L-3 -124L74 -89L31 -93L-62 -57Z', armor) +
    plate('M-86 -44L-46 -65L60 -61L91 -25L57 7L1 -7L-58 8L-90 -21Z', dark) +
    plate('M-73 -36L-37 -54H55L77 -36L-6 -24Z', ice ? '#7eeeff' : c, 'none') +
    plate('M-29 6L0 -4L27 6L20 33H-18Z', steel) +
    ring(0, 65, 17, c)
  )
}
