const fs = require('node:fs');
const assert = require('node:assert/strict');
const test = require('node:test');
const html = fs.readFileSync(__dirname+'/JCL-Analyser.html','utf8');
const analyse = Function(html.split('<script>')[1].split('</script>')[0]+';return analyse')();
const parse = s => analyse([['test',s]]);
test('continued allocation and cross-file link',()=>{
 const r=analyse([['a',"//A JOB\n//S EXEC PGM=P\n//OUT DD DSN='A.B',\n// DISP=(NEW,CATLG,DELETE)"],['b','//B JOB\n//S EXEC X\n//IN DD DSNAME=A.B,DISP=SHR']]);
 assert.equal(r.Links.length,1);
 assert.equal(r.Links[0].Source,'a:3');
 assert.equal(r.Steps[1].Type,'PROC');
});
test('quoted strings and comments',()=>assert.equal(parse("//S EXEC PGM=X,PARM='a b,c',COND=(4,LT) NOTE").Steps[0].COND,'(4,LT)'));
test('ignore inline cards',()=>assert.equal(parse("//A JOB\n//I DD DATA,DLM='@@'\n//BAD JOB\n@@\n//I DD *\nhello\n//B JOB").Jobs.length,2));
test('concatenation',()=>assert.equal(parse('//IN DD DSN=X\n// DD DSN=Y').DDs[1].DD,'IN'));
test('omit procedure bodies',()=>assert.equal(parse('//A JOB\n//P PROC\n//S EXEC PGM=P\n// PEND\n//X EXEC PROC=P').Steps.length,1));
test('exclude ambiguous links',()=>{
 for (const d of ['&&TEMP','&HLQ..DATA','A.B(+1)','*.X.OUT'])
 assert.equal(parse('//A JOB\n//O DD DSN='+d+',DISP=(NEW,CATLG)\n//B JOB\n//I DD DSN='+d+',DISP=OLD').Links.length,0);
});
test('flag orphan continuation',()=>assert.equal(parse('//A JOB\n//X DD DSN=A,').Review.length,1));
