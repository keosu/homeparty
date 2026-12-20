// Original vector portraits. Each image has an isolated SVG gradient namespace.
const portraits = [
  ['ff4639', '9b133c', 'fff18b'],
  ['ffac22', 'b43413', 'fff895'],
  ['36ddff', '264ccb', 'afffff'],
  ['bd97ff', '5732aa', 'ffefac'],
  ['4193ff', '122897', 'ffe77c'],
  ['ff74ad', '9c1667', 'fff4eb'],
  ['ff8140', 'b90f3d', 'fffd88'],
  ['4ce5bb', '046967', 'ff487f'],
  ['22cdff', '1846be', 'ffcf55'],
  ['ffd945', 'de4a10', '68f5ff'],
  ['a6ec3b', '127353', 'ffe342'],
  ['c6ccff', '5437bb', '6bffff'],
].map(([base, shade, light], i) => {
  const ink = '#11132c',
    white = '#fff',
    gold = 'url(#gold)',
    metal = 'url(#metal)',
    main = 'url(#main)',
    glow = '#' + light
  const path = (fill, d) => '<path fill="' + fill + '" d="' + d + '"/>'
  const pair = (fill, d) => {
    const p = path(fill, d)
    return p + '<g transform="translate(100 0) scale(-1 1)">' + p + '</g>'
  }
  const orb = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'
  const grad = (id, a, b) =>
    '<linearGradient id="' +
    id +
    '" x2="0" y2="1"><stop stop-color="#' +
    a +
    '"/><stop offset="1" stop-color="#' +
    b +
    '"/></linearGradient>'
  let art =
    path(main, 'M0 0H100V100H0Z') +
    path('#ffffff26', 'M0 0H80L0 67ZM100 23V42L22 100H2Z') +
    orb(50, 52, 41, '#ffffff33') +
    orb(50, 52, 39, '#1c173a55')
  art +=
    path(ink, 'M0 100L9 86L40 72H60L91 86L100 100Z') +
    pair(main, 'M1 100L11 87L37 76L49 100Z') +
    pair(gold, 'M12 86L39 78L47 97L34 85Z')
  if ([0, 1, 2, 3, 4].includes(i)) {
    const hair = [ink, '#7d2618', metal, '#292259', ink][i]
    if (i === 0)
      for (const x of [23, 77])
        art +=
          orb(x, 24, 16, ink) + orb(x, 22, 11, '#373554') + orb(x, 25, 10, ink) + orb(x, 33, 10, gold)
    if (i === 1)
      art +=
        pair(hair, 'M50 3L39 16L21 6L25 24L6 19L16 45L3 38L12 68L6 75L36 88L50 72Z') +
        pair(main, 'M48 8L34 24L16 16L27 39L44 37Z')
    if (i === 2)
      art +=
        pair(gold, 'M34 37L14 19L16 1L22 14L35 16L30 4L45 21Z') +
        pair(metal, 'M30 28L11 84L25 76L18 93L49 77Z')
    if (i === 3)
      art +=
        orb(50, 18, 17, hair) +
        path(gold, 'M12 12Q12 48 50 48Q88 48 88 12Q70 39 50 36Q30 39 12 12') +
        pair(hair, 'M25 36Q3 61 12 94L42 81Z')
    if (i === 4) art += orb(50, 15, 13, ink) + path(gold, 'M34 16H66L60 26H40Z')
    art +=
      orb(50, 48, 35, hair) +
      pair('#ec9161', 'M26 53Q10 45 18 64L32 72Z') +
      path('url(#skin)', 'M22 46L50 24L78 46L75 68Q73 77 50 86Q27 77 25 68Z') +
      path('#ffedd2', 'M27 51L50 32L73 51L69 69L50 82L31 69Z')
    if (i === 1) art += pair(hair, 'M50 52Q34 28 22 54L21 35H50Z M22 56L17 77L34 72L32 79L46 85L30 70Z')
    else art += pair(hair, 'M50 27Q46 41 28 48L24 65L18 39L36 23H50Z')
    art += pair(
      i === 2 ? '#74a6e0' : i === 1 ? '#cb5321' : '#504677',
      'M23 37Q26 20 46 20Q31 25 23 37M28 37L35 28L42 26Z',
    )
    if (i === 3) {
      art +=
        pair(ink, 'M25 49Q34 42 44 50Q34 46 25 49M25 52Q35 56 44 55L42 58Q37 69 32 57Z') +
        pair('#9a5fc6', 'M34 58L40 58Q37 66 34 58') +
        pair(white, 'M34 57H37V59H34Z') +
        pair('#ff9c93', 'M27 63Q34 62 37 66L28 66Z') +
        path('#bd3259', 'M43 71Q50 73 57 71Q50 78 43 71')
    } else if (i === 1) {
      art +=
        pair('#cc6826', 'M26 52L30 41Q44 43 50 55L50 61Z') +
        pair(white, 'M27 50L46 57Q31 70 27 50') +
        pair(ink, 'M24 45L46 55V58L40 56Q35 66 32 53Z') +
        pair('#ff4312', 'M34 54L38 55L37 59Z') +
        path('#da8548', 'M29 67Q46 55 70 64L70 72L50 83L33 75Z') +
        path(ink, 'M44 64L56 64L50 67Z M32 69Q52 73 69 65Q54 87 32 69') +
        path(white, 'M37 70Q52 73 65 68Q54 80 37 70')
    } else
      art +=
        pair(white, 'M29 55L46 59Q36 74 29 55') +
        pair(ink, 'M26 51L46 58L45 61L42 60Q37 70 33 57Z M27 46L46 53L45 55Z') +
        pair('#fff', 'M36 58H39V60H36Z') +
        pair('#ff9974', 'M28 65L37 66L31 68Z') +
        path('#bc5550', 'M47 67L51 64L52 68Z') +
        path(
          ink,
          i === 2
            ? 'M41 73L60 70L51 74Z'
            : i === 4
              ? 'M44 74L51 72L56 74Z'
              : 'M42 73Q51 75 59 71Q53 79 42 73',
        )
    if (i === 0)
      art +=
        path('#ffecd0', 'M54 55L71 48L71 63L55 63Z') +
        path(ink, 'M54 60Q62 50 74 53L67 55L71 57L65 56Z M55 51L71 44L69 48Z')
    if (i === 0)
      art +=
        path(ink, 'M29 33L53 21L72 37L50 30L37 45L39 37Z') +
        path(
          main,
          'M49 52Q42 48 51 37L51 44L55 42Q56 49 49 52M9 75Q48 99 89 72L77 91L98 84L93 100H25Z',
        ) +
        path('#ff8951', 'M23 83L51 89L81 81L51 95Z')
    if (i === 1)
      art +=
        pair(gold, 'M13 32L50 36V44L14 39Z') +
        orb(50, 39, 10, gold) +
        orb(50, 39, 6, hair) +
        path(gold, 'M43 39Q50 28 55 40L49 43L51 38Z')
    if (i === 2)
      art +=
        pair('#376ac4', 'M49 23L39 42L17 52L31 48L20 75L29 63L27 85L16 61L21 37Z') +
        path(main, 'M50 10L62 28L50 48L38 28Z') +
        path(white, 'M50 17L54 28L50 39L46 28Z')
    if (i === 3)
      art +=
        path(gold, 'M39 24Q44 40 61 28Q48 49 39 24') +
        orb(55, 24, 4, white) +
        pair(gold, 'M20 61L24 74L19 83L16 75Z') +
        path(main, 'M50 42L53 47L50 51L47 47Z')
    if (i === 4)
      art +=
        pair(gold, 'M50 37L21 26L10 14L15 42L31 52L24 38L50 46Z') +
        path(gold, 'M50 17L61 39L50 52L39 39Z') +
        path(ink, 'M50 26Q61 38 50 47Q39 38 50 26') +
        orb(50, 37, 3, glow)
  } else if (i === 5 || i === 11) {
    const fox = i === 5
    art +=
      pair(ink, fox ? 'M11 58L3 4L49 33Z' : 'M10 46Q-5 1 38 16L50 40Z') +
      pair(metal, fox ? 'M16 51L8 11L43 36Z' : 'M15 43Q2 10 37 21L47 41Z') +
      pair(main, 'M19 43L15 23L39 40Z') +
      pair(white, 'M50 21L21 33L16 53L4 48L12 68L7 70L34 81L50 92Z') +
      pair('#b5c0df', 'M50 92L12 70L28 71L10 56L35 65Z') +
      pair(
        main,
        fox
          ? 'M50 21L22 33L43 32L50 51Z M15 35L45 60L25 62Z'
          : 'M50 21L23 32L46 32L50 52Z M19 37L46 56L27 49Z',
      ) +
      pair(ink, 'M18 48L46 59L43 66L30 63Z M12 66L31 69L16 72Z') +
      pair(glow, 'M26 55L42 60L39 63L32 61Z') +
      path(ink, 'M41 71L50 69L59 71L50 78Z') +
      pair(ink, 'M50 75L41 81L50 79Z')
    art += fox
      ? path(gold, 'M50 14L56 28L50 43L44 28Z')
      : pair(ink, 'M50 28L31 34L46 36L37 41L50 46Z M22 44L15 53L16 38Z')
  } else {
    art +=
      path(ink, 'M17 61L21 32L39 17H61L79 32L83 61L70 81L50 92L30 81Z') +
      pair(main, 'M50 19L30 25L20 45L23 65L50 80Z') +
      pair('#ffffff70', 'M27 37L34 26L48 21L38 31Z') +
      pair(ink, 'M16 39L50 55V78L23 67Z')
    art +=
      pair([6, 9].includes(i) ? metal : main, 'M12 47L27 63L50 73V88L30 78L34 72L20 69Z') +
      pair(ink, 'M50 66L35 74L50 85Z') +
      path(metal, 'M50 68L56 76L50 86L44 76Z')
    if (i === 6)
      art +=
        pair(gold, 'M50 62L9 21L6 39L22 43L9 44L20 55Z') +
        path(metal, 'M50 3L64 35L50 61L36 35Z') +
        path(main, 'M50 15L58 34L50 48L42 34Z')
    if (i === 7)
      art += pair(metal, 'M49 48L18 1L20 18L41 49Z') + pair(ink, 'M48 54Q26 19 14 43L23 64L41 69Z')
    if (i === 8)
      art +=
        pair(gold, 'M48 49L28 28L3 9L15 38L7 31L13 53L32 48Z') +
        pair(main, 'M49 16L20 30L42 43L50 64Z M13 50L26 68L8 79L24 78L16 89L39 75Z')
    if (i === 9)
      art +=
        pair(metal, 'M50 19L26 10L35 32L50 44Z M30 51L1 25L8 46L1 42L16 63Z') +
        pair(ink, 'M50 40L17 38L25 62L50 70Z')
    if (i === 10)
      art +=
        pair(main, 'M50 37Q8 36 10 5Q41 9 50 37M21 50L4 34L9 55L4 65L22 72Z') +
        path('#deff79', 'M50 45Q28 10 70 2L64 23Z') +
        path(ink, 'M50 44L63 66L37 66Z')
    art +=
      pair(
        glow,
        i === 7
          ? 'M45 55Q23 26 19 44Q25 68 41 64Z'
          : i === 9
            ? 'M50 47L24 44L30 59L50 65Z'
            : 'M45 57L22 48L32 62L45 63Z',
      ) + pair(white, 'M30 53L42 58L36 59Z')
    if (i === 10)
      art += orb(50, 73, 15, ink) + orb(50, 73, 12, main) + orb(50, 73, 8, ink) + orb(48, 71, 4, glow)
  }
  return {
    color: '#' + base,
    src:
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 100 100"><defs>' +
          grad('main', base, shade) +
          grad('gold', 'fffaa4', 'ff8813') +
          grad('metal', 'ffffff', '82a1df') +
          grad('skin', 'ffd896', 'ef8359') +
          '</defs>' +
          art +
          '</svg>',
      ),
  }
})
