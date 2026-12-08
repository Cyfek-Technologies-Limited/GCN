const gold = '#f5c538'
const orangeToGold = new Map(Object.entries({
  e45f00: gold,
  ff8f3e: gold,
  ff710b: gold,
  ff7918: gold,
  ff9a19: gold,
  fd7e14: gold,
  f16500: gold,
  fd6a00: gold,
  ffa565: '#f9d867',
  ffb27a: '#fbe18d',
  ffc398: '#fceab0',
  ffc59b: '#fceab0',
  ffcca8: '#fcebb4',
  ffcdab: '#fcebb4',
  ffd4b8: '#fdefc3',
  ffd4b5: '#fdefc3',
  ffdcc5: '#fdf2ce',
  ffeadb: '#fff6db',
  fff3eb: '#fffae9',
  be4f00: '#dbab24',
  b84d00: '#d5a31d',
  b14a00: '#cb9a19',
  d55a00: '#e8b72a',
  d25a02: '#e8b72a',
  d15700: '#e8b72a',
  e97f33: '#edbf32',
  a44400: '#b68a14',
  '983f00': '#a57b10',
  '923d00': '#9c740e',
  '853800': '#8a660d',
  '783200': '#79590c',
  '773100': '#735409',
  fadfcc: '#f9edc6',
  f7d2b8: '#f5e5af',
  f4c3a1: '#edd795',
  '441c00': '#403000',
}))

export function applyBrandColors(sheet) {
  sheet.walkRules(rule => {
    const hasBrandFill = rule.nodes.some(node => (
      node.type === 'decl' &&
      ['background', 'background-color'].includes(node.prop) &&
      /^(?:#(?:e45f00|be4f00|b14a00|b84d00|ff8f3e)|rgb\(228 95 0\b)/i.test(node.value)
    ))

    for (const node of rule.nodes) {
      if (node.type !== 'decl') continue
      if (hasBrandFill && node.prop === 'color' && /^#(?:fff|ffffff|f2f2f2)$/i.test(node.value)) {
        node.value = '#1a1a1a'
        continue
      }

      node.value = node.value
        .replace(/(#|%23)([0-9a-f]{6})\b/gi, (match, prefix, color) => {
          const replacement = orangeToGold.get(color.toLowerCase())
          return replacement ? prefix + replacement.slice(1) : match
        })
        .replace(/\b(rgb\()228 95 0(?=\s*\/)/g, (_, prefix) => prefix + '245 197 56')
        .replace(/\b(rgba?\()\s*(?:228\s*,\s*95\s*,\s*0|232\s*,\s*119\s*,\s*38)(?=\s*[,)]|$)/g,
          (_, prefix) => prefix + '245,197,56')
    }
  })
}
