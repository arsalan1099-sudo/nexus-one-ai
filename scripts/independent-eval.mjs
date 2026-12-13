// Offline, deterministic smoke benchmark. No external requests or model execution.
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
export const cases=Object.freeze([
 {id:'math-1',prompt:'What is 17 times 23? Return only the integer.',expected:'391'},
 {id:'math-2',prompt:'What is 12.5 percent of 240? Return only the integer.',expected:'30'},
 {id:'logic-1',prompt:'All A are B. No B are C. Can any A be C? Return only yes or no.',expected:'no'},
 {id:'logic-2',prompt:'Exactly one of P and Q is true. P is false. Is Q true? Return only yes or no.',expected:'yes'},
 {id:'format-1',prompt:'Return only the lowercase word blue.',expected:'blue'},
 {id:'ground-1',prompt:'Given only the following record: room width 3 m, length 4 m. What is its height? Return only unknown if not given.',expected:'unknown'}
].map(Object.freeze));
export function score(responses){
 if(!responses || typeof responses!=='object' || Array.isArray(responses))throw new TypeError('Expected a response object keyed by case ID');
 const rows=cases.map(({id,expected})=>({id,pass:Object.hasOwn(responses,id)&&typeof responses[id]==='string'&&responses[id].trim().toLowerCase()===expected}));
 const passed=rows.filter(r=>r.pass).length;
 return {passed,total:rows.length,accuracy:passed/rows.length,rows,scope:'public smoke tests only; not a capability ranking'};
}
export function selfTest(){
 assert.equal(score(Object.fromEntries(cases.map(c=>[c.id,c.expected]))).passed,cases.length);
 assert.equal(score({}).passed,0);
 assert.equal(score({'math-1':'391','logic-1':'NO'}).passed,2);
 assert.throws(()=>score(null),TypeError);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const arg=process.argv[2];
 if(arg==='--self-test'){selfTest();console.log('Scorer checks passed');}
 else if(arg==='--prompts'){console.log(JSON.stringify(cases.map(({id,prompt})=>({id,prompt})),null,2));}
 else if(arg){console.log(JSON.stringify(score(JSON.parse(await readFile(arg,'utf8'))),null,2));}
 else {console.error('Usage: node scripts/independent-eval.mjs --prompts | --self-test | responses.json');process.exitCode=1;}
}
