/* Formato «término patológico (código CIE-10)» para las opciones tipo test, y «Capítulo N de 22: título (rango)» para los capítulos.
   cieFmt(texto, esCodif): con esCodif=true admite también texto mezclado, p. ej. «Principal B59, secundario B20» o «Solo D63.0». */
const cieFmt=(()=>{
 const T='M\\d{4}/\\d|[0-9][0-9A-Z]{6}|[A-Z]\\d{2}(?:\\.[0-9A-Z]+)?(?:\\.?-)?',R='[A-Z]\\d{2}[-–][A-Z]\\d{2}',
  pure=new RegExp('^\\s*(?:'+R+'|'+T+')(?:\\s*(?:\\+|,|;|/|\\sy\\s)\\s*(?:'+R+'|'+T+'))*\\s*$'),
  withDesc=new RegExp('^\\s*('+R+'|'+T+')\\s*\\(([^()]+)\\)\\s*$'),
  find=new RegExp('(?<![\\w(/.])('+R+'|'+T+')(?![\\w/]|\\.\\d)','g'),
  capRange=/^\s*Cap[íi]tulo\s+([IVXL]+|\d+|[A-Z])\s*\(\s*([A-Z]\d{2})\s*[-–]\s*([A-Z]\d[0-9A-Z])\s*\)(\.?)\s*$/,
  capTitle=/^\s*Cap[íi]tulo\s+(\d+)\s*:\s*(.+?)(\.?)\s*$/,
  roman=s=>{const v={I:1,V:5,X:10,L:50};let n=0;for(let i=0;i<s.length;i++){const a=v[s[i]],b=v[s[i+1]]||0;n+=a<b?-a:a}return n},
  norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(),
  term=c=>{const D=window.CIE10||{},k=c.replace(/[–]/,'-').replace(/\.?-$/,'');return D[k]},
  cap=s=>s.charAt(0).toUpperCase()+s.slice(1),
  one=c=>{const t=term(c);return t?t+' ('+c+')':c},
  fmtCap=(c,pt)=>'Capítulo '+c.n+' de '+(window.CIE10CAP||[]).length+': '+c.t+' ('+c.r+')'+pt;
 return(s,cod)=>{s=String(s);if(s.length>140)return s;
  const CAP=window.CIE10CAP||[];
  let m=s.match(capRange);
  if(m&&CAP.length){const c=CAP.find(x=>x.r===m[2]+'-'+m[3]);
   if(c&&(m[1]===String(c.n)||(/^[IVXL]+$/.test(m[1])&&roman(m[1])===c.n)||(/^[A-Z]$/.test(m[1])&&m[1]===c.r[0])))return fmtCap(c,m[4]);
   return s}
  m=s.match(capTitle);
  if(m&&CAP.length){const c=CAP.find(x=>x.n===+m[1]);
   if(c&&norm(c.t).split(' ').slice(0,2).join(' ')===norm(m[2]).split(' ').slice(0,2).join(' '))return fmtCap(c,m[3]);
   return s}
  const d=s.match(withDesc);if(d)return cap(d[2].trim())+' ('+d[1]+')';
  if(pure.test(s))return s.replace(find,(x,c)=>one(c));
  if(cod&&s.length<=100&&!/\(/.test(s)){const n=(s.match(find)||[]).length;return s.replace(find,(x,c)=>/[-–]/.test(c)&&(c.length>8&&true)&&(n>1||!new RegExp('^'+R+'$').test(c))?x:(new RegExp('^'+R+'$').test(c)&&n>1?x:one(c)))}
  return s}})();
