/* docx.js - builds a real .docx (zip, no library needed) */
function crc32(b){const t=crc32.t||(crc32.t=[...Array(256)].map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;return c>>>0}));let r=-1;for(const x of b)r=t[(r^x)&255]^(r>>>8);return(r^-1)>>>0;}
function zipStore(files){const E=new TextEncoder(),parts=[],cen=[];let off=0;const ks=Object.keys(files);
 for(const n of ks){const nb=E.encode(n),d=E.encode(files[n]),crc=crc32(d),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nb.length,true);parts.push(h,nb,d);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nb.length,true);c.setUint32(42,off,true);cen.push(c,nb);off+=30+nb.length+d.length;}
 const cs=cen.reduce((a,x)=>a+x.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,ks.length,true);e.setUint16(10,ks.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,e],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});}
const xe=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function makeDocx(items){const run=(t,rp)=>`<w:r><w:rPr>${rp||''}</w:rPr><w:t xml:space="preserve">${xe(t)}</w:t></w:r>`;
 const P=items.map(([k,t])=>k==='t'?`<w:p><w:pPr><w:jc w:val="center"/></w:pPr>${run(t,'<w:b/><w:sz w:val="40"/>')}</w:p>`
  :k==='c'?`<w:p><w:pPr><w:jc w:val="center"/></w:pPr>${run(t,'<w:sz w:val="20"/>')}</w:p>`
  :k==='h'?`<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="7B8FF5"/></w:pBdr><w:spacing w:before="240"/></w:pPr>${run(t,'<w:b/><w:sz w:val="26"/>')}</w:p>`
  :k==='b'?`<w:p><w:pPr><w:ind w:left="360" w:hanging="220"/></w:pPr>${run('• '+t)}</w:p>`
  :k==='m'?`<w:p>${run(t,'<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:sz w:val="20"/>')}</w:p>`:`<w:p>${run(t)}</w:p>`).join('');
 return zipStore({'[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
 '_rels/.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 'word/document.xml':'<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+P+'<w:sectPr><w:pgMar w:top="900" w:right="1000" w:bottom="900" w:left="1000"/></w:sectPr></w:body></w:document>'});}
function saveDocx(name,items){const a=document.createElement('a');a.href=URL.createObjectURL(makeDocx(items));a.download=name;a.click();}
function textToDoc(t){return t.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map((x,i)=>i===0?['t',x]:i<3?['c',x]:HEAD.test(x)?['h',x]:['p',x]);}
