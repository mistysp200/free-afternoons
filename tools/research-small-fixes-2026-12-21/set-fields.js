/* node tools/research-small-fixes-2026-12-21/set-fields.js <dir> <file.json> : runs tools/set-field.js once per field for rows shaped {n, t, set:{field: value}} (null removes a field). */
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
const [dir,f]=process.argv.slice(2),rows=JSON.parse(fs.readFileSync(f,'utf8')),by={};
for(const r of rows)for(const [k,v] of Object.entries(r.set))(by[k]=by[k]||[]).push({n:r.n,t:r.t,v});
const tmp=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'sf-')),'v.json');
for(const [k,vals] of Object.entries(by)){fs.writeFileSync(tmp,JSON.stringify(vals));process.stdout.write(execFileSync(process.execPath,[path.join('tools','set-field.js'),dir,k,tmp]))}
