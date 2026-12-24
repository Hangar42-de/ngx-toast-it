#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
root=$PWD
npm run build
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
npm pack ./dist/ngx-toast-it --pack-destination "$work" >/dev/null
cp vendor/hangar42-ngx-injector-1.0.0-beta.0.tgz "$work/"
cp -r src "$work/"
cp tsconfig.app.json "$work/"
WORK="$work" node --input-type=module <<'JS'
import fs from 'node:fs';
const w=process.env.WORK;
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,x)=>fs.writeFileSync(w+'/'+p,JSON.stringify(x,null,2));
const p=read('package.json');p.name='toast-packed-consumer';
p.dependencies['@hangar42/ngx-toast-it']='file:hangar42-ngx-toast-it-2.0.0-beta.0.tgz';
p.dependencies['@hangar42/ngx-injector']='file:hangar42-ngx-injector-1.0.0-beta.0.tgz';
p.scripts={build:'ng build toast-module'};write('package.json',p);
const a=read('angular.json');delete a.projects['ngx-toast-it'];
a.projects['toast-module'].architect.test={builder:'@angular/build:unit-test',options:{tsConfig:'tsconfig.spec.json',runner:'vitest',runnerConfig:false,polyfills:['zone.js','zone.js/testing']}};write('angular.json',a);
const t=read('tsconfig.json');delete t.compilerOptions.paths;write('tsconfig.json',t);
write('tsconfig.spec.json',{extends:'./tsconfig.json',compilerOptions:{types:['vitest/globals']},include:['src/**/*.spec.ts']});
for(const f of ['src/app/app.module.ts','src/app/test-button/test-button.component.ts']) fs.writeFileSync(w+'/'+f,fs.readFileSync(w+'/'+f,'utf8').replaceAll("from 'ngx-toast-it'","from '@hangar42/ngx-toast-it'"));
JS
cp scripts/packed-consumer.spec.ts "$work/src/packed.spec.ts"
cd "$work"
npm install --ignore-scripts --no-audit
npm run build
npx ng test toast-module --watch=false
