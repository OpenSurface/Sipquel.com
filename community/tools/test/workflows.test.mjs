// Static guards on the workflow files: no untrusted text in shell steps,
// least privilege, and never pull_request_target.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const dir = path.resolve(here, '..', '..', '..', '.github', 'workflows')
// A Windows checkout (core.autocrlf) reads the YAML with CRLF; the checks are about content.
const files = fs.readdirSync(dir).filter(f => f.endsWith('.yml')).map(f => [f, fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n')])

// Expressions that carry text an outsider controls.
const UNTRUSTED = /\$\{\{\s*(github\.event\.(issue|comment|review|pull_request|discussion|head_commit|commits|pages|workflow_run)\.[^}]*(body|title|name|ref|label|message|email|login|head_branch|display_title)|github\.head_ref|inputs\.)[^}]*\}\}/

function runBlocks(yml) {
  // Every "run:" value, single-line or block.
  const lines = yml.split('\n')
  const blocks = []
  for (let i = 0; i < lines.length; i++) {
    const m = /^(\s*)(?:- )?run:\s*(.*)$/.exec(lines[i])
    if (!m) continue
    const indent = m[1].length
    const block = [m[2]]
    if (/^[|>]/.test(m[2])) {
      for (i++; i < lines.length && (lines[i].trim() === '' || lines[i].search(/\S/) > indent); i++) block.push(lines[i])
      i--
    }
    blocks.push(block.join('\n'))
  }
  return blocks
}

test('no run step interpolates text an outsider controls', () => {
  for (const [f, yml] of files) for (const block of runBlocks(yml)) assert.ok(!UNTRUSTED.test(block), `${f}: ${block}`)
})

test('no run step interpolates any expression at all in the recipe workflows', () => {
  for (const [f, yml] of files.filter(([f]) => f.startsWith('recipe-'))) {
    for (const block of runBlocks(yml)) assert.ok(!block.includes('${{'), `${f}: pass values through env instead: ${block}`)
  }
})

test('pull_request_target is never used', () => {
  for (const [f, yml] of files) assert.ok(!/pull_request_target/.test(yml.replace(/^\s*#.*$/gm, '')), f)
})

test('every recipe workflow starts from no permissions or read-only', () => {
  for (const [f, yml] of files.filter(([f]) => f.startsWith('recipe-'))) {
    assert.match(yml, /^permissions:\s*(\{\}|\n\s+contents: read\s*$)/m, f)
  }
})

test('checkouts of pull request content never keep credentials', () => {
  for (const [f, yml] of files.filter(([f]) => ['recipe-validate.yml', 'recipe-gate.yml'].includes(f))) {
    const checkouts = yml.split('uses: actions/checkout').slice(1)
    for (const c of checkouts) assert.match(c.slice(0, 400), /persist-credentials: false/, f)
  }
})

test('the intake parses with a read-only token and writes in a separate job', () => {
  const yml = files.find(([f]) => f === 'recipe-intake.yml')[1]
  const parse = yml.slice(yml.indexOf('  parse:'), yml.indexOf('  write:'))
  const write = yml.slice(yml.indexOf('  write:'))
  assert.ok(!/: write/.test(parse), 'parse job must not hold write permissions')
  assert.match(parse, /persist-credentials: false/)
  assert.match(parse, /intake\.mjs parse/)
  assert.match(write, /intake\.mjs apply/)
  assert.ok(!/intake\.mjs parse/.test(write))
})

test('recipe-validate re-runs when a pull request description is edited (the CC0 box)', () => {
  const yml = files.find(([f]) => f === 'recipe-validate.yml')[1]
  assert.match(yml, /pull_request:\n\s+types: \[opened, synchronize, reopened, edited\]/)
})
