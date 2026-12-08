/* Formato «término patológico (código CIE-10)» para las opciones tipo test.
   cieFmt(texto, esCodif): esCodif=true en preguntas de codificación (admite texto mezclado, p. ej. «Principal B59, secundario B20»). */
const cieFmt=(()=>{
 const T='M\\d{4}/\\d|[0-9][0-9A-Z]{6}|[A-Z]\\d{2}(?:\\.[0-9A-Z]+)?(?:\\.?-)?',R='[A-Z]\\d{2}[-–][A-Z]\\d{2}',
  tok=new RegExp('^(?:'+T+')$'),pure=new RegExp('^\\s*(?:'+R+'|'+T+')(?:\\s*(?:\\+|,|;|/|\\sy\\s)\\s*(?:'+R+'|'+T+'))*\\s*$'),
  withDesc=new RegExp('^\\s*('+R+'|'+T+')\\s*\\(([^()]+)\\)\\s*$'),
  find=new RegExp('(?<![\\w(/.])('+R+'|'+T+')(?![\\w/]|\\.\\d)','g'),
  term=c=>{const D=window.CIE10||{},k=c.replace(/[–]/,'-').replace(/\.?-$/,'');return D[k]},
  cap=s=>s.charAt(0).toUpperCase()+s.slice(1),
  one=c=>{const t=term(c);return t?t+' ('+c+')':c};
 return(s,cod)=>{s=String(s);if(s.length>140)return s;
  const d=s.match(withDesc);if(d)return cap(d[2].trim())+' ('+d[1]+')';
  if(pure.test(s))return s.replace(find,(m,c)=>one(c));
  if(cod&&s.length<=80&&!/\(/.test(s))return s.replace(find,(m,c)=>/[-–]/.test(c)&&c.length>8?m:one(c));
  return s}})();
