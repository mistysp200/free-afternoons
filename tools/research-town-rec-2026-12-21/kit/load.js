const fs=require('fs'),vm=require('vm'),R='/home/claude/free-afternoons/';
exports.load=s=>{const c={window:{}};vm.createContext(c);const T={"":"ME_TOWNS",nh:"NH_TOWNS"}[s];
 vm.runInContext(fs.readFileSync(R+(s?s+'/':'')+'places.js','utf8')+';this.P=PLACES',c);
 const c2={window:{}};vm.createContext(c2);const src=fs.readFileSync(R+(s?s+'/':'')+'towns.js','utf8');const nm=/const (\w+_TOWNS)/.exec(src)[1];vm.runInContext(src+`;this.T=${nm}`,c2);return{P:c.P,T:c2.T,nm}};
