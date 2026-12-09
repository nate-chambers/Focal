// Render one fresh, ordered prompt manifest without normalizing the input files.
import {readFile,writeFile,realpath} from 'node:fs/promises'
import {resolve,dirname,relative,isAbsolute,sep} from 'node:path'
import {createHash} from 'node:crypto'

const [source, output] = process.argv.slice(2)
if (!source || !output) throw Error('Usage: node prompts.mjs manifest.json report.md')
const base = dirname(await realpath(source))
const rows = JSON.parse(await readFile(source,'utf8'))
if (!Array.isArray(rows) || !rows.length) throw Error('Supply a nonempty array of calls')
const report = ['# Exact image prompts\n']
const used = new Set()
for (const [i,row] of rows.entries()) {
  for (const field of ['asset','operation','status','file','references']) {
    if (typeof row[field] !== 'string' || !row[field].trim() || /[\r\n]/.test(row[field])) throw Error('Invalid '+field+' for call '+(i+1))
  }
  const path = await realpath(resolve(base,row.file))
  const rel = relative(base,path)
  if (isAbsolute(rel) || rel === '..' || rel.startsWith('..'+sep) || !rel.endsWith('.txt') || used.has(path)) {
    throw Error('Give each call its own .txt file inside the manifest directory')
  }
  used.add(path)
  const bytes = await readFile(path)
  const raw = new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes)
  if (!raw.trim()) throw Error('Empty prompt for '+row.asset)
  const sha = createHash('sha256').update(bytes).digest('hex')
  const fence = '~'.repeat(Math.max(3,...Array.from(raw.matchAll(/~+/g), m=>m[0].length+1)))
  report.push('## '+(i+1)+' · '+row.asset+' · '+row.operation+' · '+row.status,
    'References — '+row.references+'\n',
    'Source — '+row.file+' · '+bytes.length+' UTF-8 bytes · SHA-256 '+sha+'\n',
    fence+'text\n'+raw+(raw.endsWith('\n')?'':'\n')+fence+'\n')
}
await writeFile(output,report.join('\n'),{flag:'wx'})
console.log(rows.length+' prompt records written to '+output)
