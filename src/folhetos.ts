// @ts-nocheck
/* Código legado do módulo migrado para TypeScript; regras de geração e layout preservadas. */

const TRATAMENTOS = [["CX. VIGOR E PRAGA","CHANCELLA (100ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["CX. VIGOR E PRAGA + ARV. + INOC.","CHANCELLA (100ML) MAXIN QT (30ML) CRUISER (115ML) ARVATICO (200ML) RADIFARM (120ML) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA DUO + ARV.","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) ARVATICO (200ML) RADIFARM (120ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA DUO INTACTA","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA DUO + VIC.","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) VICTRATO (60ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA DUO + VIC. + INOC.","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) VICTRATO (60ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML)"],["DERMACOR 100","DERMACOR (100ML) RADIFARM (120ML) MAXIN QT (30ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["DERMACOR 50 + NEMA","DERMACOR (50ML) RADIFARM (120ML) MAXIN QT (30ML) LUMIALZA (20ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["DERMACOR 50","DERMACOR (50ML) RADIFARM (120ML) MAXIN QT (30ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["DERMACOR 50 + IMIDA","DERMACOR (50ML) RADIFARM (120ML) MAXIN QT (30ML) SOMBREIRO (IMIDA) (100ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["DERMACOR 50 + INOC.","DERMACOR (50ML) RADIFARM (120ML) LUMITREO (30ML) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["DERMACOR 50 + IMIDA + INOC.","DERMACOR (50ML) RADIFARM (120ML) MAXIN QT (30ML) IMIDA (100ML) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["DERMACOR 50 COMPLETO","DERMACOR (50ML) RADIFARM (120ML) LUMITREO (30ML) IMIDA (100ML) LUMIALZA (20ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["DERMACOR 80 + NEMA","DERMACOR (80ML) RADIFARM (120ML) LUMITREO (30ML) LUMIALZA (20ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["CX. VIGOR E PRAGA + INOC.","CHANCELLA (100ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) POLIMERO (PRETO LABIFIX) (250ML) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA ELITE","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) AVICTA (100ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA DUO + INOC.","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) POLIMERO (PRETO LABIFIX) (250ML) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA DUO + ARV. + INOC.","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) ARVATICO (200ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML)"],["DERMACOR 50 + NEMA + INOC.","DERMACOR (50ML) RADIFARM (120ML) MAXIN QT (30ML) LUMIALZA (20ML) BIOFIX PREMIUM (250ML) PROTETOR ULTRA (70ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"],["FORTENZA DUO + VIC. + ARV.","FORTENZA (60ML) MAXIN QT (30ML) CRUISER (115ML) RADIFARM (120ML) VICTRATO (60ML) ARVATICO (200ML) POLIMERO (PRETO LABIFIX) (250ML) PÓ SECANTE / GRAFITE (F047) (250G)"]];

// Arquivo Excel padrão incorporado ao próprio index.html (Base64).
const $=id=>document.getElementById(id);
let byLot = new Map();
let excelLoaded = false;
function normalizeHeader(value){
 return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
}
function excelDate(value){
 if(value===null||value===undefined||value==='')return '';
 if(value instanceof Date && !Number.isNaN(value.getTime())){
   return [String(value.getDate()).padStart(2,'0'),String(value.getMonth()+1).padStart(2,'0'),value.getFullYear()].join('/');
 }
 if(typeof value==='number' && window.XLSX){
   const d=XLSX.SSF.parse_date_code(value);
   if(d)return [String(d.d).padStart(2,'0'),String(d.m).padStart(2,'0'),d.y].join('/');
 }
 return String(value).trim();
}
function getField(row, aliases){
 for(const key of Object.keys(row)){
   if(aliases.includes(normalizeHeader(key)))return row[key];
 }
 return '';
}
function rowsToLots(rows){
 const aliases={
   lote:['lote','numerodolote','lotedesementes'],
   cultivar:['cultivar','variedade'],
   categoria:['categoria','cat'],
   peneira:['peneira','tamanho'],
   peso:['peso','pesokg','pesoliquido'],
   data:['data','datadeemissao'],
   campo:['campo','ncampo','numerocampo','talhao','quadra']
 };
 const normalized=rows.map(row=>{
   const r={};
   for(const [field,names] of Object.entries(aliases))r[field]=getField(row,names);
   r.lote=String(r.lote??'').trim();
   r.cultivar=String(r.cultivar??'').trim();
   r.categoria=String(r.categoria??'').trim();
   r.campo=String(r.campo??'').trim();
   r.data=excelDate(r.data);
   return r;
 }).filter(r=>r.lote);
 const required=['lote','cultivar','categoria','peneira','peso','data','campo'];
 const missing=required.filter(k=>!rows.some(row=>Object.keys(row).some(h=>aliases[k].includes(normalizeHeader(h)))));
 if(missing.length)throw new Error('Colunas não encontradas: '+missing.join(', ')+'. Confira os cabeçalhos da primeira aba.');
 const map=new Map();
 for(const r of normalized)map.set(r.lote,r);
 return {map,count:normalized.length};
}
async function loadRows(rows, sourceName){
 const result=rowsToLots(rows);
 parent.postMessage({from:'folhetos',type:'lots-imported',value:[...result.map.values()]}, '*');
 byLot=result.map;
 excelLoaded=true;
 $('loteInput').value='';
 update();
 $('status').textContent=`${sourceName}: ${result.count} lotes disponíveis.`;
}

// Os lotes são carregados do Supabase pela página autenticada que contém este módulo.
function receiveSupabaseLots(rows) {
  const normalized = (Array.isArray(rows) ? rows : []).map(r => ({
    lote: String(r.lote ?? '').trim(),
    cultivar: String(r.cultivar ?? '').trim(),
    categoria: String(r.categoria ?? '').trim(),
    peneira: r.peneira ?? '',
    peso: r.peso ?? '',
    data: r.data_emissao ?? r.data ?? '',
    campo: r.campo ?? ''
  })).filter(r => r.lote);
  byLot = new Map(normalized.map(r => [r.lote, r]));
  excelLoaded = true;
  update();
  $('status').textContent = `Supabase: ${normalized.length} lotes disponíveis.`;
}
window.addEventListener('message', event => {
  const data = event.data || {};
  if (data.target === 'folhetos' && data.type === 'lots') receiveSupabaseLots(data.value);
});

// Uma planilha selecionada pelo usuário substitui os dados padrão somente se for válida.
$('excelInput').addEventListener('change',async(event)=>{
 const file=event.target.files&&event.target.files[0];
 if(!file)return;
 if(!window.XLSX){$('status').textContent='Não foi possível carregar o leitor Excel. Verifique sua conexão com a internet e recarregue a página.';event.target.value='';return;}
 $('status').textContent='Lendo a nova planilha Excel...';
 try{
   const buffer=await file.arrayBuffer();
   const workbook=XLSX.read(buffer,{type:'array',cellDates:true});
   const firstSheet=workbook.Sheets[workbook.SheetNames[0]];
   if(!firstSheet)throw new Error('A planilha não possui uma aba com dados.');
   const rows=XLSX.utils.sheet_to_json(firstSheet,{defval:'',raw:true});
   if(!rows.length)throw new Error('A primeira aba está vazia ou não possui cabeçalhos.');
   await loadRows(rows, `Nova planilha "${file.name}" carregada com sucesso`);
 }catch(error){
   $('status').textContent='Não foi possível atualizar. A planilha anterior foi mantida. Motivo: '+(error&&error.message?error.message:String(error));
 }finally{
   event.target.value='';
 }
});


TRATAMENTOS.forEach((t,i)=>{
 const opt=document.createElement('option');opt.value=String(i);opt.textContent=t[0];$('tratamentoSelect').appendChild(opt);
});
$('tratamentoSelect').value='0';
function put(id,value){$ (id).textContent=(value===null||value===undefined)?'':String(value);}
function brDate(value){
 if(value===null||value===undefined||value==='')return '';
 const s=String(value);
 if(/^\d{4}-\d{2}-\d{2}$/.test(s)){const [y,m,d]=s.split('-');return `${d}/${m}/${y}`;}
 return s;
}
function sieve(value){
 if(value===null||value===undefined||value==='')return '';
 const n=Number(value);return Number.isFinite(n)?(n/100).toFixed(2).replace('.',','):String(value);
}
function setTreatment(){
 const t=TRATAMENTOS[Number($('tratamentoSelect').value)]||TRATAMENTOS[0];
 put('tratamentoText',t[0]);
 const svg=$('receitaLinha1').ownerSVGElement;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 let font=8;
 const maxWidth=426;
 function wrap(text,size){
   ctx.font=`bold ${size}pt Arial`;
   const out=[''];const words=text.trim().split(/\s+/);
   for(const word of words){
     const current=out[out.length-1];
     const candidate=current?current+' '+word:word;
     if(ctx.measureText(candidate).width*72/96<=maxWidth||!current)out[out.length-1]=candidate;
     else out.push(word);
   }
   return out;
 }
 let lines=wrap(t[1],font);
 while(lines.length>2&&font>6){font-=0.25;lines=wrap(t[1],font);}
 if(lines.length>2){lines=[lines.slice(0,-1).join(' '),lines[lines.length-1]];}
 ['receitaLinha1','receitaLinha2'].forEach((id,i)=>{
   const el=$(id);el.textContent=lines[i]||'';el.setAttribute('font-size',String(font));
 });
}
function update(){
 const r=byLot.get($('loteInput').value.trim());
 if(!excelLoaded){$('status').textContent='Planilha padrão carregada automaticamente. Você pode pesquisar um lote ou selecionar outra planilha para atualizar os dados.';return false;}
 $('status').textContent=r?'Lote localizado. Todos os dados foram carregados.':'Lote não localizado na planilha.';
 if(!r){['cultivarText','loteText','peneiraText','pesoText','dataText','categoriaText','campoText'].forEach(id=>put(id,''));return false;}
 put('cultivarText',r.cultivar);put('loteText',r.lote);
 put('peneiraText',sieve(r.peneira));put('pesoText',String(r.peso??'')+'KG');
 put('dataText',brDate(r.data));put('categoriaText',r.categoria);put('campoText',r.campo);
 put('renasemText',$('renasemInput').value.trim());
 return true;
}
$('loteInput').addEventListener('input',update);
$('tratamentoSelect').addEventListener('change',setTreatment);
$('renasemInput').addEventListener('input',()=>put('renasemText',$('renasemInput').value.trim()));
$('printButton').addEventListener('click',()=>{
 if(!update()){alert('Selecione uma planilha Excel e digite um lote existente.');return;}
 setTreatment();
 const sheet=document.querySelector('.sheet');
 if(!sheet){alert('Não foi possível localizar a página do folheto.');return;}
 // Solicita à página principal que imprima somente este iframe.
 parent.postMessage({from:'folhetos',type:'printLeaflet',value:{lot:$('loteInput').value,treatment:$('tratamentoSelect').selectedOptions[0]?.textContent||''}}, '*');
});
$('clearButton').addEventListener('click',()=>{
 $('loteInput').value='';$('tratamentoSelect').value='0';$('renasemInput').value='GO-02876/2021';
 update();setTreatment();put('renasemText',$('renasemInput').value);
});
setTreatment();put('renasemText',$('renasemInput').value);



(() => {
  const send = (type, value) => parent.postMessage({from:'folhetos', type, value}, '*');
  const lot = document.getElementById('loteInput');
  const treatment = document.getElementById('tratamentoSelect');
  lot.addEventListener('input', () => send('lot', lot.value));
  treatment.addEventListener('change', () => {
    const opt=treatment.options[treatment.selectedIndex];
    send('treatmentName', opt ? opt.textContent : '');
  });
  window.addEventListener('message', e => {
    const d=e.data||{};
    if(d.target!=='folhetos') return;
    if(d.type==='lot' && lot.value!==String(d.value??'')) {
      lot.value=d.value??''; lot.dispatchEvent(new Event('input',{bubbles:true}));
    }
    if(d.type==='treatmentText') {
      const wanted=String(d.value??'').trim().toLocaleUpperCase('pt-BR');
      const options=[...treatment.options];
      const found=options.find(o=>o.textContent.trim().toLocaleUpperCase('pt-BR')===wanted);
      if(found && treatment.value!==found.value) {
        treatment.value=found.value; treatment.dispatchEvent(new Event('change',{bubbles:true}));
      }
    }
    if(d.type==='treatmentName') {
      const wanted=String(d.value??'').trim().toLocaleUpperCase('pt-BR');
      const options=[...treatment.options];
      const found=options.find(o=>o.textContent.trim().toLocaleUpperCase('pt-BR')===wanted);
      if(found && treatment.value!==found.value) {
        treatment.value=found.value; treatment.dispatchEvent(new Event('change',{bubbles:true}));
      }
    }
  });
})();