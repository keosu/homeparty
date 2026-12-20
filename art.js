const gradient = (id, a, b) =>
  `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const defs = `<defs>${[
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
const eye = `<ellipse rx="11" ry="17" fill="#272039" stroke="none"/><circle cx="3" cy="-7" r="4.6" fill="white" stroke="none"/>`
const smile = `<path d="M-19 0Q0 6 19 0C16 31 -14 31 -19 0" fill="#57233b" stroke-width="4"/><path d="M-12 14Q-2 6 12 14Q1 28 -12 14" fill="#ff7781" stroke="none"/>`
const star = shape(
  `<path fill="url(#gold)" d="M-10 -15Q0 -41 10 -15L27 -13Q36 -11 17 6L20 23Q20 30 0 19Q-23 33 -20 22L-17 6Q-39 -13 -26 -13Z"/><path stroke="white" d="M-14 -8L-8 -9L-2 -20"/>`,
  '#e67c14',
  3,
)
const glint = '<path d="M0 -18Q3 -3 14 0Q3 3 0 18Q-3 3 -14 0Q-3 -3 0 -18" fill="white" stroke="none"/>'
const wing = `<path fill="url(#red)" d="M42 37Q99 -18 153 -7Q116 18 130 49Q104 40 99 72Q86 54 49 82Z"/><path d="M73 40Q108 9 133 2Q105 15 99 52Q98 31 73 40" fill="#ffcc59" stroke="none"/>`
const dragon = shape(
  `
${pair(wing)}
<path fill="url(#red)" d="M-42 61Q-105 108 -130 62Q-131 144 -5 108"/>
<path fill="url(#gold)" d="M-125 73Q-160 62 -140 26Q-140 40 -121 45L-120 33Q-93 63 -125 73"/>
${pair('<ellipse cx="52" cy="96" rx="25" ry="21" fill="url(#red)"/>')}
<ellipse cy="55" rx="63" ry="63" fill="url(#red)"/>
<ellipse cy="78" rx="42" ry="36" fill="url(#cream)" stroke="none"/>
<path fill="#06c5c5" d="M35 37Q82 18 95 42L120 66L94 62L84 82Z"/>
<path fill="#02b8c8" d="M-63 27Q0 53 61 28L55 52Q-4 75 -63 47Z"/>
${at(0, 54, 0.53, star)}
${pair('<path fill="url(#red)" d="M49 53C56 16 104 17 95 54C90 84 54 85 49 67"/><path d="M67 45L66 38M81 47L82 40" stroke="#c13735" stroke-width="4"/>')}
${pair('<path fill="url(#cream)" d="M47 -79Q83 -93 86 -122Q109 -72 71 -48Z"/><path fill="url(#red)" d="M59 -48L110 -67L98 -42L112 -42Q105 -13 69 -5Z"/>')}
<path fill="url(#gold)" d="M-31 -78L-27 -117L-11 -106L9 -138L19 -108L39 -116L38 -74Z"/>
<path fill="url(#red)" d="M-85 -28Q-84 -95 0 -97Q84 -95 85 -28C108 64 -108 64 -85 -28"/>
<path fill="url(#cream)" stroke="none" d="M-66 4C-73 -35 -24 -36 0 -25C24 -36 73 -35 66 4C52 48 -52 48 -66 4"/>
${pair(at(40, -23, 1, eye) + '<ellipse cx="61" cy="-3" rx="13" ry="7" fill="#ff7972" stroke="none"/><path d="M9 -13L11 -10" stroke-width="4"/>')}
${at(0, 0, 1, smile)}
<path d="M-81 -59H81" stroke-width="16"/>
${pair(`<rect x="4" y="-95" width="72" height="52" rx="23" fill="url(#gold)"/><rect x="13" y="-87" width="54" height="36" rx="15" fill="url(#teal)" stroke-width="4"/><path d="M22 -66L34 -79M34 -62L50 -79" stroke="white" stroke-width="6"/>`)}
`,
  '#682d32',
  5,
)
const leaf = `<path fill="url(#leaf)" d="M-3 0C-27 -87 42 -94 80 -80C78 -19 38 -10 15 -17L7 3Z"/><path d="M4 -4Q16 -44 51 -59" stroke="#248936" stroke-width="5"/>`
const radish = shape(
  `
${at(0, -55, 1.17, leaf, -42)}${pair(at(0, -48, 1.17, leaf, 23))}
${pair('<ellipse fill="#34517b" cx="41" cy="107" rx="31" ry="18"/>')}
<path fill="url(#carrot)" d="M-87 0C-91 -91 91 -91 87 0Q78 88 12 119Q-6 130 -24 110Q-79 68 -87 0"/>
<path d="M-64 46H-42M55 62H31M-31 91H-12" stroke="#d94820" stroke-width="8"/>
<path d="M55 -41Q119 -74 126 -37L107 -32L131 -13Q84 -11 69 -25" fill="#ff4748"/>
<path d="M-86 -30Q0 -52 86 -30L89 -5Q0 -19 -89 -5Z" fill="#fa4246"/>
${at(0, -25, 0.72, star)}
${pair(at(38, 16, 1, eye) + '<path d="M22 1L48 -7"/><ellipse cx="56" cy="36" rx="12" ry="7" fill="#ff5646" stroke="none"/>')}
${at(0, 29, 0.78, smile)}
<ellipse cx="66" cy="74" rx="23" ry="22" fill="url(#cream)"/>
<g transform="translate(-57 77) rotate(-24)">
<rect x="-42" y="-24" width="105" height="60" rx="20" fill="url(#leaf)"/>
<rect x="-33" y="-28" width="53" height="67" rx="15" fill="#4bc342"/>
<ellipse cx="-38" cy="5" rx="35" ry="39" fill="#bff636"/><ellipse cx="-39" cy="5" rx="23" ry="27" fill="#135646"/><circle cx="-46" cy="0" r="16" fill="url(#leaf)" stroke="none"/><circle cx="-51" cy="-6" r="5" fill="white" stroke="none"/>
<ellipse cx="36" cy="30" rx="19" ry="17" fill="url(#cream)"/></g>
`,
  '#49322e',
  5,
)
const bunny = shape(
  `
<rect x="-70" y="14" width="140" height="76" rx="24" fill="#7755fc"/>
${pair('<path d="M19 70Q84 55 73 110Q43 140 14 101Z" fill="url(#white)"/><ellipse cx="52" cy="103" rx="23" ry="16" fill="url(#pink)"/>')}
<rect x="-48" y="21" width="96" height="77" rx="30" fill="url(#white)"/>
<rect x="-25" y="51" width="50" height="29" rx="9" fill="#534ac4"/><path d="M-13 65H0" stroke="#4bfbff"/><circle cx="13" cy="65" r="4" fill="#ff8aab" stroke="none"/>
${pair('<path d="M50 41Q86 18 99 51Q87 85 51 73" fill="url(#white)"/>')}
<circle cx="103" cy="36" r="25" fill="url(#pink)"/>
<path d="M-97 67L-124 -21" stroke-width="12"/>${at(-126, -26, 1.35, star, -15)}
<circle cx="-98" cy="45" r="23" fill="url(#pink)"/>
${pair('<rect x="76" y="-39" width="29" height="55" rx="13" fill="url(#pink)"/>')}
<rect x="-92" y="-99" width="184" height="148" rx="70" fill="url(#white)"/>
<rect x="-80" y="-84" width="160" height="122" rx="57" fill="url(#night)"/>
${pair('<path d="M10 -50C9 -161 77 -177 52 -47" fill="white"/><path d="M23 -61Q37 -133 44 -104L38 -58" fill="url(#pink)" stroke="none"/>')}
<ellipse cy="-11" rx="66" ry="48" fill="white"/>
${pair(at(33, -11, 0.88, eye) + '<ellipse cx="47" cy="6" rx="11" ry="7" fill="#ff9eb9" stroke="none"/>')}
${at(0, -1, 0.8, smile)}
<path d="M-70 -35Q-68 -50 -59 -55" stroke="white" stroke-width="7"/>
${at(68, -66, 0.76, star)}
`,
  '#302463',
  5,
)
const blob = shape(
  `<path d="M-40 18Q-41 -11 -28 -21L-33 -43L-10 -31Q0 -35 10 -31L33 -43L28 -21Q41 -11 40 18Q41 40 23 33Q9 45 0 34Q-10 45 -23 33Q-41 40 -40 18" fill="#a765ed"/>${pair('<path d="M7 -5L27 -15Q25 11 7 3Z" fill="white"/>')}<path d="M-8 18Q0 11 8 18"/>`,
  '#34205f',
  4,
)
const storm = shape(
  `<path d="M0 5L-17 31H-2L-8 51L23 19H9L24 5" fill="url(#gold)"/><path fill="#6e679f" d="M-25 20C-55 22 -54 -15 -31 -13C-25 -51 22 -47 29 -17C52 -18 60 17 32 20Z"/>${pair('<path d="M6 -5L22 -11Q19 8 7 4Z" fill="white"/>')}`,
  '#2c2456',
  4,
)
const gem = shape(
  '<path d="M-34 -11L-19 -28H19L34 -11L0 30Z" fill="url(#pink)"/><path d="M-31 -10H31M-16 -10L0 27L16 -10L0 -26L-16 -10" stroke="#fff4fa" stroke-width="3"/>',
  '#b23682',
  4,
)
const heroes = [dragon, radish, bunny]
function svg(body, box) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${defs}${body}</svg>`
}

const cloud =
  '<path fill="white" d="M-78 0C-100 -2 -97 -34 -65 -28C-61 -57 -26 -55 -16 -44C-1 -97 60 -78 53 -36C90 -45 100 -3 79 0Z"/>'
const planet = shape(
  '<circle r="52" fill="url(#pink)"/><path d="M-50 -16C-125 -9 -104 19 0 14S124 -18 51 -19Q129 -16 75 16Q0 47 -86 20Q-128 -8 -50 -16" fill="#ffe576" stroke="none"/><path d="M-30 -22Q-25 -33 -12 -37" stroke="#ffc7df" stroke-width="8"/>',
  '#9142cf',
  3,
)
const bush =
  '<path d="M-110 16Q-123 -26 -77 -20Q-69 -64 -24 -43Q3 -104 49 -43Q96 -47 85 -16Q129 -21 110 16Z"/>'
const tree =
  '<path fill="#279886" d="M-5 0L-9 -79H9L5 0Z"/><path fill="url(#leaf)" d="M0 -159C-30 -159 -78 -33 0 -34C75 -34 35 -159 0 -159"/><path d="M0 -26V-95M0 -58L20 -78M0 -72L-16 -89" fill="none" stroke="#2aab66" stroke-width="6" stroke-linecap="round"/>'
function scatter(n, x, y, w, h, body) {
  return Array.from({ length: n }, (_, i) =>
    at(
      x + ((47 * i + 13 * i * i) % w),
      y + ((151 * i + 3 * i * i) % h),
      0.22 + ((i * 17) % 43) / 65,
      body,
      (i % 2) * 20,
    ),
  ).join('')
}
function cover(i) {
  if (i >= 3) return specialCover(i)
  const bg = [
    `${at(10, 137, 0.85, cloud)}${at(297, 64, 0.64, cloud)}${at(305, 248, 0.94, cloud)}${at(20, 276, 0.88, cloud)}
 <path fill="#50bfe7" d="M0 273L60 221L150 304L258 233L320 283V430H0Z"/>
 <path fill="#2799ea" d="M0 292Q44 247 82 292Q121 266 192 307Q281 250 320 282V430H0Z"/>
 ${at(50, 57, 0.83, star, -18)}${at(283, 106, 0.64, star, 17)}${at(278, 257, 1.04, star, 15)}`,
    `<circle cx="80" cy="79" r="55" fill="#fffb8b"/>${at(42, 119, 0.75, cloud)}${at(310, 76, 0.6, cloud)}
 <path fill="#a5eb45" d="M0 136Q45 101 181 194Q258 107 320 110V430H0Z"/>
 ${at(288, 207, 1, tree)}${at(14, 223, 0.76, tree)}
 <g fill="#34c94e">${at(40, 268, 1.2, bush)}${at(260, 263, 1.4, bush)}</g>
 <path fill="#16b270" d="M0 252Q190 304 320 232V430H0Z"/>
 ${at(278, 59, 0.65, blob, 18)}${at(264, 235, 0.91, blob, -12)}${at(50, 71, 0.25, leaf, 18)}`,
    `${scatter(26, 9, 10, 308, 325, glint)}${at(62, 65, 0.62, planet, -26)}
 <path d="M0 256L134 178L0 293M320 48L200 173L320 94" fill="#ffffff" opacity=".1"/>
 ${at(286, 109, 0.55, star, 16)}${at(41, 249, 0.69, star, -14)}
 <path fill="#ae86ff" d="M0 310Q128 203 320 284V430H0Z"/><ellipse cx="253" cy="287" rx="27" ry="10" fill="#8859e2"/><ellipse cx="86" cy="290" rx="18" ry="7" fill="#8859e2"/>`,
  ][i]
  const grad = [
    ['#15b9fd', '#89edfe'],
    ['#6fdce3', '#f4ff9c'],
    ['#4532bc', '#d571ff'],
  ][i]
  const color = ['#1577e9', '#099e61', '#742bd7'][i]
  return svg(
    `<defs>${gradient('bg' + i, ...grad)}<linearGradient id="fade${i}" x2="0" y2="1"><stop stop-color="${color}" stop-opacity="0"/><stop offset=".59" stop-color="${color}"/></linearGradient></defs>
 <path fill="url(#bg${i})" d="M0 0H320V430H0Z"/>${bg}
 <path fill="url(#fade${i})" d="M0 245H320V430H0Z"/>
 <g class="float">${at(161, i === 1 ? 187 : 169, [0.94, 0.84, 0.99][i], heroes[i], [-9, 8, 9][i])}</g>
 ${at(35, 187, 0.68, glint)}${at(239, 40, 0.73, glint)}${at(85, 277, 0.61, glint)}${at(277, 182, 0.45, glint)}`,
    '0 0 320 430',
  )
}
function scenery() {
  const balloon = shape(
    '<path fill="#ff9461" d="M-12 22C-91 -62 92 -62 12 22Z"/><path fill="#fff9ce" d="M-5 22C-43 -62 43 -62 5 22Z"/><rect x="-9" y="26" width="18" height="12" rx="4" fill="#db8555"/>',
    'none',
  )
  const flowers = ['#fff', '#ffe954', '#ff97a9'].map(
    (c) =>
      pair(
        `<circle cx="5" cy="0" r="5" fill="${c}"/><circle cy="5" r="5" fill="${c}"/><circle cy="-5" r="5" fill="${c}"/>`,
      ) + '<circle r="4" fill="#ffb439"/>',
  )
  return svg(
    `<defs>${gradient('skyFill', '#52caff', '#dbffff')}${gradient('hill', '#bbed5e', '#65d97a')}</defs>
 <path fill="url(#skyFill)" d="M0 0H1600V900H0Z"/>
 <g opacity=".7">${at(27, 270, 1.67, cloud)}${at(1475, 240, 1.82, cloud)}${at(1080, 112, 0.67, cloud)}${at(450, 127, 0.62, cloud)}${at(143, 550, 2.7, cloud)}${at(1515, 580, 2.57, cloud)}</g>
 ${at(1206, 135, 0.78, balloon, 11)}
 ${scatter(21, 19, 15, 1570, 655, glint)}
 <path fill="#75dcce" d="M0 538Q91 459 324 682Q539 431 815 692Q1210 400 1451 667Q1542 558 1600 555V900H0Z"/>
 <path fill="#49cba2" d="M0 681Q184 531 421 755Q698 534 912 774Q1229 581 1600 672V900H0Z"/>
 <path fill="url(#hill)" d="M0 647Q715 868 1600 622V900H0Z"/>
 <path fill="#c6f873" d="M0 738Q271 679 810 843Q1161 879 1600 737V900H0Z"/>
 <path fill="url(#hill)" d="M0 786Q888 965 1600 717V900H0Z"/>
 ${at(46, 733, 1.56, tree)}${at(143, 750, 0.94, tree)}${at(1561, 715, 1.49, tree)}
 <g fill="#29c679">${at(0, 801, 1.7, bush)}${at(1492, 815, 1.8, bush)}</g>
 <g fill="#14b587">${at(26, 895, 2, bush)}${at(1603, 899, 2.4, bush)}</g>
 ${flowers.map((f, i) => scatter(6, 25 + i * 83, 797 + i * 25, 1520, 63, f)).join('')}`,
    '0 0 1600 900',
  ).replace('<svg ', '<svg preserveAspectRatio="none" ')
}
const logo = svg(
  shape(
    `<path fill="url(#gold)" d="M-18 -29Q-3 -78 18 -30Q80 -31 35 10Q54 67 0 39Q-61 66 -35 10Q-82 -26 -18 -29Z"/>
<path d="M-31 13Q-29 -15 -12 -9L12 -9Q29 -16 32 17Q33 35 13 20H-13Q-35 36 -31 13" fill="white"/>
<path d="M-21 6H-8M-14 -1V13"/><circle cx="12" cy="9" r="4.5" fill="#ff5250" stroke="none"/><circle cx="21" cy="1" r="4.5" fill="#25cff2" stroke="none"/>`,
    '#17487c',
    5,
  ),
  '-61 -61 122 122',
)

// Galloping pony. Forelegs and hind legs swing in opposing pairs.
function pony(c = '#f23e46', stride = 0) {
  const leg = (x, a, fill) =>
    at(
      x,
      52,
      1,
      `<rect width="29" height="63" x="-14" rx="14" fill="${fill}"/><path d="M-14 38Q10 34 15 39L23 58Q10 67 -14 60Z" fill="#543245"/>`,
      a,
    )
  return shape(
    `<path d="M-61 20Q-104 -32 -146 19L-127 18Q-163 52 -147 75Q-133 55 -92 61Q-73 65 -61 20" fill="#743347"/>
 <path d="M-83 21Q-119 6 -135 51" stroke="#c55a46" stroke-width="11"/>
 ${leg(-48, 28 + stride, '#d35b25')}${leg(40, -30 - stride, '#ce4a24')}
 <path d="M-31 0L-66 -22L-34 -30Q-75 -64 -27 -86L-45 -96Q20 -145 50 -77L38 3" fill="#763345"/>
 <path d="M-48 7Q-15 9 -6 -33L70 -7Q81 92 -8 84C-116 89 -104 0 -48 7" fill="url(#carrot)"/>
 ${leg(-55, -22 - stride, '#ff9335')}${leg(30, 31 + stride, '#ff963b')}
 <path d="M-65 5L11 -4L-1 46Q-73 70 -65 5" fill="${c}"/>${at(-38, 29, 0.6, star)}
 <path d="M24 -91Q-1 -117 7 -144Q41 -137 51 -103M70 -90L102 -140Q125 -112 96 -80" fill="#ff9d35"/>
 <path d="M-6 -13Q-32 -103 48 -107Q101 -116 118 -46Q175 40 58 38Q-5 36 -6 -13" fill="url(#carrot)"/>
 <path d="M68 -91L91 -93L108 -33L93 -21Z" fill="#fff2ce" stroke="none"/>
 <ellipse cx="97" cy="-3" rx="49" ry="39" fill="#ffdeac"/>
 <path d="M115 11Q103 18 94 10M130 -9L128 -14M96 -11L93 -15"/>
 ${at(37, -29, 1.2, eye)}<ellipse cx="23" cy="-4" rx="16" ry="8" fill="#fe6651" stroke="none"/>
 <path fill="#793442" d="M-17 -58Q-14 -112 33 -111L114 -85Q102 -50 59 -57L71 -75Q14 -53 15 -86Z"/>
 <path d="M-20 -74Q-16 -130 49 -125Q107 -124 113 -90L137 -85Q124 -65 61 -82Q27 -91 -20 -74" fill="${c}"/>
 <path d="M15 -99Q23 -112 51 -113" stroke="white" stroke-width="9"/>${at(77, -101, 0.6, star)}
 <path d="M-8 -17Q9 17 48 18L42 41Q-1 36 -18 -6L-68 -1L-50 -17L-70 -40Z" fill="${c}"/>
 `,
    '#582334',
    5,
  )
}
const bubble = shape(
  `<circle r="49" fill="url(#teal)" fill-opacity=".77"/><path d="M-34 -14Q-29 -31 -7 -36M8 38Q31 35 38 9" stroke="#fff" stroke-width="8"/><circle cx="11" cy="-35" r="5" stroke="none" fill="white"/>`,
  '#ebffff',
  4,
)
function critter(c, ice = false) {
  const fur = ice ? '#254879' : '#ffb348'
  return shape(
    `
 ${pair(`<ellipse cx="48" cy="101" rx="35" ry="19" fill="#ff8a24"/><ellipse cx="77" cy="42" rx="24" ry="44" transform="rotate(-42 77 42)" fill="${fur}"/>`)}
 <ellipse cy="49" rx="70" ry="61" fill="${fur}"/><ellipse cy="62" rx="47" ry="40" fill="white" stroke="none"/>
 ${ice ? '<path d="M47 16L111 6L93 28L120 47L58 48Z" fill="' + c + '"/>' : pair('<circle cx="76" cy="-74" r="32" fill="#fead4b"/><circle cx="77" cy="-74" r="17" fill="#fa7172" stroke="none"/>')}
 <rect x="-70" y="12" width="140" height="37" rx="18" fill="${c}"/>
 <rect x="-98" y="-110" width="196" height="149" rx="74" fill="${fur}"/>
 <path d="M0 -49C-74 -106 -115 25 0 31C115 25 74 -106 0 -49" fill="#fff9ec" stroke="none"/>
 ${pair(at(40, -25, 1.13, eye) + '<ellipse cx="59" cy="0" rx="15" ry="8" fill="#ff8f93" stroke="none"/>')}
 ${
   ice
     ? `<path d="M-23 -5Q0 -30 23 -5Q2 26 -23 -5" fill="url(#gold)"/>
 <circle cy="-131" r="21" fill="white"/><path d="M-86 -68Q-66 -136 0 -122Q67 -130 83 -67Z" fill="${c}"/>
 <rect x="-94" y="-88" width="188" height="32" rx="16" fill="white"/>${at(0, -78, 0.83, star)}`
     : `<path d="M-10 -10Q0 -17 10 -10Q0 6 -10 -10" fill="#44283b"/>${at(0, 2, 0.7, smile)}
 ${pair('<rect x="9" y="-103" width="72" height="50" rx="21" fill="' + c + '"/><rect x="17" y="-95" width="56" height="34" rx="15" fill="url(#glass)"/><path d="M29 -75L39 -86M44 -73L55 -85" stroke="white"/>')}`
 }
 ${at(-43, 50, 0.5, star)}
 `,
    '#292950',
    5,
  )
}
function specialCover(i) {
  const n = i - 3
  const bottom = ['#f15128', '#047bc5', '#4b43cd'][n]
  const backdrop = [
    `<circle cx="244" cy="70" r="54" fill="#fff5ad"/>${at(48, 87, 0.77, cloud)}
 <path d="M0 147Q110 77 320 152V430H0" fill="#80c74b"/>
 <path d="M0 198L320 121V430H0" fill="#ffa740"/>
 <path d="M0 249L320 166M0 284L320 199" stroke="#fff9ae" stroke-width="6"/>
 <g transform="rotate(-18 40 66)"><path d="M39 45V146" stroke="#614352" stroke-width="6"/><path d="M40 44H130V92H40" fill="white"/>${Array.from({ length: 9 }, (_, j) => `<rect x="${40 + (j % 3) * 30 + (Math.floor(j / 3) % 2) * 15}" y="${44 + Math.floor(j / 3) * 16}" width="15" height="16" fill="#283251"/>`).join('')}</g>`,
    `${at(274, 96, 0.97, bubble)}${at(270, 95, 0.73, gem, 13)}${at(67, 65, 0.42, bubble)}
 <path fill="#ffffff60" d="M0 202Q40 164 110 207T320 164V430H0Z"/><path fill="#56bcff" d="M0 204Q97 178 164 237T320 194V430H0Z"/>`,
    `${scatter(28, 12, 15, 304, 283, glint)}<path d="M0 113L70 47L167 182L238 81L320 135V320H0Z" fill="#a0dafa"/>
 <path d="M0 113L70 47L100 93L70 81L42 97L45 88ZM183 162L238 81L320 135L263 116L247 130L230 118Z" fill="white"/>
 <path d="M0 189Q176 245 320 161V315H0" fill="#fff"/>${at(262, 74, 0.73, blob, 17)}`,
  ][n]
  const hero = [
    at(156, 163, 0.93, pony(), -11),
    at(160, 169, 0.98, critter('#f33c69'), 10) + at(63, 201, 1.08, bubble) + at(59, 199, 0.97, star),
    at(159, 177, 0.94, critter('#fe4665', true), -12) +
      at(249, 202, 1, '<circle r="54" fill="url(#white)" stroke="#4774dd" stroke-width="5"/>' + glint),
  ][n]
  return svg(
    `<defs>${gradient('world' + n, ['#ff9765', '#02bbec', '#554ed8'][n], ['#ffe86a', '#82fff3', '#b1fcff'][n])}
 <linearGradient id="bottom${n}" x2="0" y2="1"><stop stop-color="${bottom}" stop-opacity="0"/><stop offset=".5" stop-color="${bottom}"/></linearGradient></defs>
 <rect width="320" height="430" fill="url(#world${n})"/>${backdrop}
 <rect y="224" width="320" height="210" fill="url(#bottom${n})"/>
 <g class="float">${hero}</g>
 ${at(32, 132, 0.8, glint)}${at(282, 151, 0.9, glint)}${at(245, 36, 0.76, glint)}${at(83, 269, 0.82, glint)}${at(274, 254, 0.68, star, 19)}`,
    '0 0 320 430',
  )
}
