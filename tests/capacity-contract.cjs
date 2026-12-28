'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const script=read('planner.js');
const contracts={
  "en": {
    "note": "Fictional small-capacity case: start with 1 VM, 1 TB and 1 Gbit/s at 10% annual growth for five years. Year one displays 1, 1, 1, although unrounded demand is 1.1 VMs, 1.12 TB and 1.08 Gbit/s. Year five displays 2, 2, 1; bandwidth demand before rounding is about 1.47 Gbit/s. The calculation compounds from the original quantities; rounding is only for display, not rounding up for procurement. Equal displayed units do not mean zero growth. Check service limits, headroom and purchase increments using unrounded demand, not this table alone.",
    "label": "Estimate a separate cloud cost scenario",
    "limit": "The separate estimator requires its own vCPU, RAM, hours and region factor. VM count is not vCPU count; no values are imported, and neither tool approves purchases.",
    "href": "https://ziontechgroup.com/cloud-cost-estimator/#estimator-title",
    "lang": "en"
  },
  "pt": {
    "note": "Caso fictício de pequena capacidade: comece com 1 VM, 1 TB e 1 Gbit/s, crescimento anual de 10% por cinco anos. O primeiro ano exibe 1, 1, 1, mas a demanda sem arredondamento é 1,1 VM, 1,12 TB e 1,08 Gbit/s. O quinto ano exibe 2, 2, 1; a demanda de banda sem arredondar é aproximadamente 1,47 Gbit/s. O cálculo usa as quantidades originais com crescimento composto; o arredondamento é apenas de exibição, não para cima para compras. Unidades exibidas iguais não significam crescimento zero. Confira limites de serviço, folga e incrementos de compra com a demanda sem arredondamento, não só nesta tabela.",
    "label": "Estime um cenário separado de custo de nuvem",
    "limit": "O estimador separado exige vCPU, RAM, horas e fator regional próprios. Quantidade de VMs não é quantidade de vCPUs; nenhum valor é importado e nenhuma ferramenta aprova compras.",
    "href": "https://ziontechgroup.com/cloud-cost-estimator/index-pt-br.html#estimator-title",
    "lang": "pt-BR"
  },
  "es": {
    "note": "Caso ficticio de capacidad pequeña: parte de 1 MV, 1 TB y 1 Gbit/s con crecimiento anual del 10 % durante cinco años. El primer año muestra 1, 1, 1, pero la demanda sin redondear es 1,1 MV, 1,12 TB y 1,08 Gbit/s. El quinto año muestra 2, 2, 1; la demanda de ancho de banda sin redondear es de unos 1,47 Gbit/s. El cálculo compone el crecimiento desde las cantidades originales; el redondeo es solo de presentación, no al alza para compras. Unidades mostradas iguales no significan crecimiento cero. Comprueba los límites del servicio, el margen de capacidad y los incrementos de compra con la demanda sin redondear, no solo con esta tabla.",
    "label": "Estima un escenario independiente de costes en la nube",
    "limit": "El estimador independiente requiere sus propios valores de vCPU, RAM, horas y factor regional. El número de MV no es el de vCPU; no se importan valores y ninguna herramienta aprueba compras.",
    "href": "https://ziontechgroup.com/cloud-cost-estimator/index-es.html#estimator-title",
    "lang": "es"
  },
  "fr": {
    "note": "Cas fictif de petite capacité : partez de 1 VM, 1 To et 1 Gbit/s, avec une croissance annuelle de 10 % pendant cinq ans. La première année affiche 1, 1, 1, mais la demande non arrondie vaut 1,1 VM, 1,12 To et 1,08 Gbit/s. La cinquième année affiche 2, 2, 1 ; la bande passante non arrondie est d’environ 1,47 Gbit/s. Le calcul compose la croissance à partir des quantités initiales ; l’arrondi concerne uniquement l’affichage, pas l’arrondi supérieur pour l’achat. Des unités affichées identiques ne signifient pas une croissance nulle. Vérifiez les limites de service, la marge de capacité et les paliers d’achat à partir de la demande non arrondie, pas de ce seul tableau.",
    "label": "Estimer un scénario distinct de coûts cloud",
    "limit": "L’estimateur distinct exige ses propres valeurs de vCPU, RAM, heures et facteur régional. Le nombre de VM n’est pas le nombre de vCPU ; aucune valeur n’est importée et aucun outil n’approuve les achats.",
    "href": "https://ziontechgroup.com/cloud-cost-estimator/index-fr.html#estimator-title",
    "lang": "fr"
  },
  "de": {
    "note": "Fiktiver Fall geringer Kapazität: Beginnen Sie mit 1 VM, 1 TB und 1 Gbit/s, bei 10 % jährlichem Wachstum über fünf Jahre. Das erste Jahr zeigt 1, 1, 1, obwohl der ungerundete Bedarf 1,1 VM, 1,12 TB und 1,08 Gbit/s beträgt. Das fünfte Jahr zeigt 2, 2, 1; der ungerundete Bandbreitenbedarf liegt bei etwa 1,47 Gbit/s. Das Wachstum wird aus den ursprünglichen Mengen aufgezinst; die Rundung dient nur der Anzeige, nicht dem Aufrunden für Beschaffung. Gleiche angezeigte Einheiten bedeuten kein Nullwachstum. Prüfen Sie Servicegrenzen, Kapazitätsreserven und Beschaffungsschritte anhand des ungerundeten Bedarfs, nicht nur dieser Tabelle.",
    "label": "Ein separates Cloud-Kostenszenario schätzen",
    "limit": "Der separate Schätzer benötigt eigene Angaben zu vCPU, RAM, Stunden und Regionalfaktor. Die VM-Anzahl ist nicht die vCPU-Anzahl; keine Werte werden übernommen, und keines der Werkzeuge genehmigt Einkäufe.",
    "href": "https://ziontechgroup.com/cloud-cost-estimator/index-de.html#estimator-title",
    "lang": "de"
  }
};
function staticCheck(html,v){
 const note='<p id="capacity-rounding-note">'+v.note+'</p>';
 const link='<a id="cloud-cost-scenario-link" href="'+v.href+'" lang="'+v.lang+'" hreflang="'+v.lang+'" aria-describedby="cloud-cost-scenario-note">'+v.label+'</a>';
 assert.ok(html.includes(note));assert.ok(html.includes(link));assert.ok(html.includes('<p id="cloud-cost-scenario-note">'+v.limit+'</p>'));
 assert.equal((html.match(/(?:^|\s)id="cloud-cost-scenario-link"/g)||[]).length,1);
 assert.equal((html.match(/<a /g)||[]).length,17);assert.ok(html.includes('<html lang="'+v.lang+'">'));
 assert.ok(read('README.md').includes(v.href));assert.equal(new URL(v.href).search,'');
}
function fixture(html,lang){
 const element=()=>({textContent:'',children:[],fn:{},attrs:{},
  append(...children){this.children.push(...children);},createTHead(){return this.head=element();},createTBody(){return this.body=element();},insertRow(){let row=element();this.children.push(row);return row;},insertCell(){let cell=element();this.children.push(cell);return cell;},replaceChildren(...children){this.children=children;},addEventListener(e,f){this.fn[e]=f;},
  setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];},focus(){this.focused=true;}
 });
 const data=JSON.parse(html.match(/data-text="([^"]+)"/)[1].replaceAll('&quot;','"').replaceAll('&amp;','&'));
 const fields=[50,20,10,25,3].map(n=>Object.assign(element(),{value:String(n),defaultValue:String(n),validity:{valid:true}}));
 const result=element(),warning=element(),demo=element();
 const form=Object.assign(element(),{dataset:{tool:'capacity',text:JSON.stringify(data)},hidden:true,querySelectorAll:()=>fields,
 querySelector:s=>({'#result':result,'.error':warning,'#demo':demo}[s])});
 vm.runInNewContext(script,{Intl,document:{documentElement:{lang},querySelector:()=>form,createElement:element},setTimeout:f=>f()});
 const snapshot=()=>result.children.length?{label:result.children[0].textContent,header:result.children[1].head.children[0].children.map(x=>x.textContent),rows:result.children[1].body.children.map(r=>r.children.map(c=>String(c.textContent))),note:result.children[2].textContent}:null;
 return {data,fields,result,warning,form,demo,snapshot,run(values){fields.forEach((f,i)=>{f.value=String(values[i]);f.validity.valid=true;});form.fn.input();return snapshot();}};
}
for(const [code,v] of Object.entries(contracts)){
 test(code+' exact native comparison, demand rounding, defaults and privacy',()=>{
  const html=read((code==='en'?'':code+'/')+'index.html');
  staticCheck(html,v);
  assert.throws(()=>staticCheck(html.replace(v.href,'https://ziontechgroup.com/'),v));
  assert.throws(()=>staticCheck(html.replace('id="cloud-cost-scenario-link"','data-id="cloud-cost-scenario-link"'),v));
  assert.throws(()=>staticCheck(html.replace(v.note,'Automatic procurement approval'),v));
  assert.doesNotMatch(script,/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|innerHTML)\b/);
  assert.doesNotMatch(read('README.md'),/Forecasts CPU\/memory\/storage growth from|Commitment optimizer with savings estimates/);
  const f=fixture(html,v.lang),n=x=>new Intl.NumberFormat(v.lang,{maximumFractionDigits:2}).format(x),d=f.data;
  assert.equal(f.form.hidden,false);
  const rows=values=>({label:d.label,header:d.columns,rows:values.map(r=>r.map((x,i)=>i? n(x):String(x))),note:d.messages[0]});
  const defaults=[[0,50,20,10],[1,63,26,12],[2,78,34,14],[3,98,44,17]];
  assert.deepEqual(f.snapshot(),rows(defaults));
  assert.deepEqual(f.run([1,1,1,10,5]),rows([[0,1,1,1],[1,1,1,1],[2,1,1,1],[3,1,1,1],[4,1,2,1],[5,2,2,1]]));
  assert.deepEqual(f.run([50,20,10,0,1]),rows([[0,50,20,10],[1,50,20,10]]));
  assert.deepEqual(f.run([10,10,10,100,2]),rows([[0,10,10,10],[1,20,22,18],[2,40,48,32]]));
  f.fields[4].validity.valid=false;f.form.fn.input();assert.equal(f.result.children.length,0);assert.equal(f.fields[4].attrs['aria-invalid'],'true');
  assert.equal(f.warning.textContent,d.error);f.fields[4].validity.valid=true;f.demo.fn.click();
  assert.deepEqual(f.snapshot(),rows(defaults));assert.equal(f.result.focused,true);
 });
}
