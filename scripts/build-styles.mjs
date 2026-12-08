import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import tailwind from '@tailwindcss/postcss'
import postcss from 'postcss'
import { applyBrandColors } from './brand-colors.mjs'
import { compiledStylesheet, stylesheet } from '../lib/site-files.mjs'

// Match utility declarations by value, regardless of the responsive selector
// around them. Keep those selectors, media queries and cascade positions.
const utilities = new Map(Object.entries({
  'display:block': 'block',
  'display:inline': 'inline',
  'display:inline-block': 'inline-block',
  'display:flex': 'flex',
  'display:inline-flex': 'inline-flex',
  'display:grid': 'grid',
  'display:none': 'hidden',
  'position:relative': 'relative',
  'position:absolute': 'absolute',
  'position:fixed': 'fixed',
  'position:sticky': 'sticky',
  'width:100%': 'w-full',
  'height:100%': 'h-full',
  'max-width:100%': 'max-w-full',
  'flex-direction:row': 'flex-row',
  'flex-direction:column': 'flex-col',
  'flex-wrap:wrap': 'flex-wrap',
  'flex-wrap:nowrap': 'flex-nowrap',
  'flex-grow:0': 'grow-0',
  'flex-grow:1': 'grow',
  'flex-shrink:0': 'shrink-0',
  'flex-shrink:1': 'shrink',
  'align-items:center': 'items-center',
  'align-items:flex-start': 'items-start',
  'align-items:flex-end': 'items-end',
  'align-items:stretch': 'items-stretch',
  'justify-content:center': 'justify-center',
  'justify-content:flex-start': 'justify-start',
  'justify-content:flex-end': 'justify-end',
  'justify-content:space-between': 'justify-between',
  'justify-content:space-around': 'justify-around',
  'text-align:left': 'text-left',
  'text-align:center': 'text-center',
  'text-align:right': 'text-right',
  'text-transform:uppercase': 'uppercase',
  'text-transform:lowercase': 'lowercase',
  'text-transform:none': 'normal-case',
  'overflow:hidden': 'overflow-hidden',
  'overflow:auto': 'overflow-auto',
  'object-fit:cover': 'object-cover',
  'object-fit:contain': 'object-contain',
}))

const source = await readFile(stylesheet, 'utf8')
const sheet = postcss.parse(source, { from: stylesheet })
applyBrandColors(sheet)
const expected = declarations(sheet)
let converted = 0

sheet.walkDecls(declaration => {
  if (declaration.parent.type !== 'rule') return
  const utility = utilities.get(declaration.prop + ':' + declaration.value)
  if (!utility) return

  // Tailwind's important modifier preserves the original rule's priority.
  const params = declaration.important ? utility + '!' : utility
  declaration.replaceWith(postcss.atRule({ name: 'apply', params }))
  converted++
})

sheet.prepend(postcss.atRule({ name: 'reference', params: '"tailwindcss/utilities"' }))
const result = await postcss([tailwind({ optimize: false })]).process(sheet, { from: stylesheet })

// Catch utility expansion or plugin upgrades that change captured CSS behavior.
const actual = declarations(result.root)
const mismatch = expected.findIndex((entry, index) => JSON.stringify(entry) !== JSON.stringify(actual[index]))
if (converted === 0 || actual.length !== expected.length || mismatch !== -1) {
  console.error({ mismatch, expected: expected[mismatch], actual: actual[mismatch], expectedLength: expected.length, actualLength: actual.length, extra: actual.slice(expected.length) })
  throw new Error('Tailwind compilation changed the branded CSS declarations')
}

await mkdir(dirname(compiledStylesheet), { recursive: true })
await writeFile(compiledStylesheet, result.css)
console.log('Compiled ' + converted + ' existing declarations with Tailwind CSS')

function declarations(root) {
  const entries = []
  root.walkDecls(declaration => {
    const context = []
    for (let parent = declaration.parent; parent && parent.type !== 'root'; parent = parent.parent) {
      context.unshift(parent.type === 'rule' ? parent.selector : '@' + parent.name + ' ' + parent.params)
    }
    entries.push([context, declaration.prop, declaration.value, Boolean(declaration.important)])
  })
  return entries
}



