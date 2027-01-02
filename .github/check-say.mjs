import assert from 'node:assert/strict';
import {lstatSync,readdirSync,readFileSync} from 'node:fs';
const json=file=>JSON.parse(readFileSync(file,'utf8'));
const root='plugins/say';
function files(dir){
  const stat=lstatSync(dir);
  assert.ok(!stat.isSymbolicLink(),'No links in the plugin package');
  if(stat.isDirectory())return readdirSync(dir).flatMap(child=>files(dir+'/'+child));
  assert.ok(stat.isFile());
  return [dir.slice(root.length+1)];
}
assert.deepEqual(files(root).sort(),['.claude-plugin/icon.png','.claude-plugin/plugin.json','.mcp.json','LICENSE','README.md','skills/say/SKILL.md']);
const release=json('.claude-plugin/marketplace.json').plugins.filter(entry=>entry.source==='./plugins/say');
assert.equal(release.length,1);
const manifest=json(root+'/.claude-plugin/plugin.json');
assert.equal(manifest.name,'say-ventures');
assert.deepEqual(Object.keys(manifest).sort(),['author','description','homepage','name','privacyPolicyUrl','repository','version']);
assert.equal(manifest.version,release[0].version);
assert.equal(manifest.name,release[0].name);
assert.deepEqual(json(root+'/.mcp.json'),{mcpServers:{say:{type:'http',url:'https://say.ventures/api/say-gateway/mcp',oauth:{clientId:'91977644-5333-4d5f-9f04-4ae854b7953e',callbackPort:18456}}}});
for(const file of ['README.md','say-for-claude.md','.claude-plugin/marketplace.json',...files(root).filter(f=>!f.endsWith('.png')).map(f=>root+'/'+f)]){
  const content=readFileSync(file,'utf8');
  if(/BEGIN (?:RSA |EC )?PRIVATE KEY|Bearer\s+\S{12,}|client[_-]?secret\s*["']?\s*[:=]|eyJ[\w-]{15,}\.[\w-]{10,}\.|sb_secret_|sk-ant-/i.test(content))throw Error('Potential credential in '+file);
}
console.log('Say package contents, version and remote OAuth configuration verified');
// Keep setup commands and site addresses in the repository guide.
for(const file of ['README.md','skills/say/SKILL.md']){
  const body=readFileSync(root+'/'+file,'utf8');
  assert.doesNotMatch(body,/\x60|https?:\/\/|\b[a-z]+\.[a-z]+\.[a-z]+\b|^\s*\/plugin\b/im,file);
}
assert.equal(release[0].description,manifest.description);
const skill=readFileSync(root+'/skills/say/SKILL.md','utf8');
assert.ok(skill.includes('description: '+manifest.description));
for(const term of ['bookmark','preferences','extra access','delete','send','list','profile','post','app']){
  for(const copy of [manifest.description,readFileSync(root+'/README.md','utf8')]){
    assert.ok(copy.toLowerCase().includes(term),'Missing permission disclosure for '+term);
  }
}
