#!/usr/bin/env node
// Checks that imports under src/ go one way, as ARCHITECTURE.md describes. Run: pnpm check:arch
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

/** What each layer may import, besides itself. `app` may import anything. */
const MAY_IMPORT = {
  screens: ['layout', 'modules', 'features', 'ui', 'lib', 'styles'],
  layout: ['modules', 'features', 'ui', 'lib', 'styles'],
  modules: ['features', 'ui', 'lib', 'styles'],
  features: ['ui', 'lib', 'styles'],
  ui: ['lib', 'styles'],
  lib: [],
  styles: [],
  test: ['lib'],
}
/** Folders whose children are separate units: one never imports another. */
const OWNED = ['screens', 'modules', 'features']
/** Units that are used from outside through their index file only. */
const BARRELLED = ['modules', 'features']

function locate(file) {
  const [top = '', second = ''] = file.split('/')
  if (top === 'components') return { layer: second, owner: '' }
  return { layer: top, owner: OWNED.includes(top) ? second : '' }
}

function problem(file, spec) {
  const target = spec.startsWith('@/')
    ? spec.slice(2)
    : path.posix.join(path.posix.dirname(file), spec)
  const from = locate(file)
  const to = locate(target)
  if (from.layer === to.layer && from.owner === to.owner) return null
  if (from.layer !== 'app') {
    if (from.layer === to.layer && from.owner) return `${from.layer} must not import each other`
    if (from.layer !== to.layer && !MAY_IMPORT[from.layer]?.includes(to.layer)) {
      return `${from.layer} must not import ${to.layer}`
    }
  }
  if (BARRELLED.includes(to.layer) && target !== `${to.layer}/${to.owner}`) {
    return `import it from @/${to.layer}/${to.owner}`
  }
  return null
}

const problems = []
for (const entry of readdirSync('src', { recursive: true })) {
  const file = String(entry).split(path.sep).join('/')
  if (!/\.tsx?$/.test(file)) continue
  const source = readFileSync(path.join('src', file), 'utf8')
  // Local imports only: the alias or a relative path. Packages and stylesheets are free.
  for (const [, spec] of source.matchAll(/(?:from|import)\s*\(?\s*['"]((?:@\/|\.)[^'"]*)['"]/g)) {
    const reason = spec.endsWith('.css') ? null : problem(file, spec)
    if (reason) problems.push(`src/${file}: "${spec}": ${reason}`)
  }
}

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('Architecture OK')
