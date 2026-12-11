/* Los códigos que aparecen sueltos en un enunciado se acompañan de su denominación en la corrección.
   No se muestran en el propio enunciado porque en las preguntas «¿qué es el código X?» o «¿qué se clasifica en X?» darían la respuesta. */
(()=>{const T=/(?<![\w(/.])([A-Z]\d{2}(?:\.[0-9A-Z]+)?)(?![\w/]|\.\d)/g,D=window.CIE10||{};
 for(const q of Q){const m=[...new Set(String(q.q).match(T)||[])].filter(c=>D[c]);
  if(m.length)q.exp='Código'+(m.length>1?'s':'')+' del enunciado: '+m.map(c=>D[c]+' ('+c+')').join('; ')+'. '+(q.exp||'')}})();
