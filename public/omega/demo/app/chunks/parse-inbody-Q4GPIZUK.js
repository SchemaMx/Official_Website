import{a as f}from"./chunk-77C2M7H7.js";import{a as b}from"./chunk-ZYTYL3J2.js";import{b as y,h as l,i as p}from"./chunk-FOBZUBCL.js";var A=y(m=>{p();var{isObserver:k}=f(),{APP_URL:S,SUPABASE_ANON_KEY:O}=b(),o={"Access-Control-Allow-Origin":S,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization"},N=`Extrae todos los valores de este reporte de composici\xF3n corporal InBody. Devuelve \xDANICAMENTE un objeto JSON v\xE1lido con estas claves exactas (usa null para valores no encontrados). Para scan_date usa formato ISO 8601. Los valores negativos en control_peso/control_grasa son v\xE1lidos.

{
  "scan_date": "YYYY-MM-DDTHH:MM:SS",
  "inbody_id": "ID o nombre del paciente en el reporte",
  "altura_medida": <n\xFAmero cm>,
  "score": <n\xFAmero 0-100>,
  "peso": <n\xFAmero kg>,
  "agua_corporal_total": <n\xFAmero L>,
  "proteinas": <n\xFAmero kg>,
  "minerales": <n\xFAmero kg>,
  "masa_grasa": <n\xFAmero kg>,
  "masa_musculoesqueletica": <n\xFAmero kg>,
  "masa_libre_grasa": <n\xFAmero kg>,
  "imc": <n\xFAmero>,
  "pct_grasa_corporal": <n\xFAmero %>,
  "tmb": <n\xFAmero kcal entero>,
  "relacion_cintura_cadera": <n\xFAmero>,
  "grasa_visceral": <n\xFAmero entero>,
  "mineral_oseo": <n\xFAmero kg>,
  "imme": <n\xFAmero kg/m2>,
  "calorias_recomendadas": <n\xFAmero kcal entero>,
  "magro_brazo_izq": <n\xFAmero kg>,
  "magro_brazo_der": <n\xFAmero kg>,
  "magro_tronco": <n\xFAmero kg>,
  "magro_pierna_izq": <n\xFAmero kg>,
  "magro_pierna_der": <n\xFAmero kg>,
  "grasa_brazo_izq": <n\xFAmero kg>,
  "grasa_brazo_der": <n\xFAmero kg>,
  "grasa_tronco": <n\xFAmero kg>,
  "grasa_pierna_izq": <n\xFAmero kg>,
  "grasa_pierna_der": <n\xFAmero kg>,
  "peso_objetivo": <n\xFAmero kg>,
  "control_peso": <n\xFAmero kg, puede ser negativo>,
  "control_grasa": <n\xFAmero kg, puede ser negativo>,
  "control_muscular": <n\xFAmero kg>
}

Reglas para no equivocarte con los n\xFAmeros:
- Lee los DECIMALES con cuidado; no recortes d\xEDgitos (p. ej. "51.7 %" NO es "7"). El % de grasa corporal suele estar entre 8 % y 65 % en estos pacientes.
- pct_grasa_corporal debe ser coherente con masa_grasa \xF7 peso \xD7 100. Antes de responder, verifica que cuadren; si no, relee el % en el reporte.
- masa_libre_grasa \u2248 peso \u2212 masa_grasa, e IMC \u2248 peso \xF7 (altura_m)\xB2. Usa estas relaciones para confirmar que le\xEDste bien.

Solo JSON puro, sin texto adicional ni bloques de c\xF3digo markdown.`;function g(e){let s=r=>r==null||r===""||isNaN(+r)?null:+r,a=s(e.peso),i=s(e.masa_grasa),c=s(e.masa_libre_grasa),d=s(e.pct_grasa_corporal),t=s(e.altura_medida),n=s(e.imc);if(a>0&&i!=null){let r=+(i/a*100).toFixed(1);r>=2&&r<=75&&(d==null||Math.abs(d-r)>5)&&(e.pct_grasa_corporal=r)}if(a>0&&i!=null&&(c==null||Math.abs(c-(a-i))>2)&&(e.masa_libre_grasa=+(a-i).toFixed(1)),a>0&&t>0){let r=+(a/Math.pow(t/100,2)).toFixed(1);(n==null||Math.abs(n-r)>1.5)&&(e.imc=r)}return e}m.reconcileInBody=g;m.handler=async e=>{if(e.httpMethod==="OPTIONS")return{statusCode:204,headers:o,body:""};if(e.httpMethod!=="POST")return{statusCode:405,headers:o,body:"Method Not Allowed"};let s=l.env.ANTHROPIC_API_KEY,a=l.env.SUPABASE_URL;if(!s||!a)return{statusCode:500,headers:o,body:JSON.stringify({error:"API key not configured"})};let c=(e.headers.authorization||e.headers.Authorization||"").replace(/^Bearer\s+/i,"");if(!c)return{statusCode:401,headers:o,body:JSON.stringify({error:"No autenticado"})};let d=await fetch(`${a}/auth/v1/user`,{headers:{apikey:O,Authorization:`Bearer ${c}`}});if(!d.ok)return{statusCode:401,headers:o,body:JSON.stringify({error:"Sesi\xF3n inv\xE1lida"})};if(k(await d.clone().json().catch(()=>null)))return{statusCode:403,headers:o,body:JSON.stringify({error:"Sin permiso"})};try{let{pdf:t}=JSON.parse(e.body);if(!t)return{statusCode:400,headers:o,body:JSON.stringify({error:"Falta campo pdf"})};let n=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":s,"anthropic-version":"2023-06-01","anthropic-beta":"pdfs-2024-09-25"},body:JSON.stringify({model:"claude-haiku-4-5-20251001",max_tokens:1500,messages:[{role:"user",content:[{type:"document",source:{type:"base64",media_type:"application/pdf",data:t}},{type:"text",text:N}]}]})});if(!n.ok){let h=await n.text();return{statusCode:n.status,headers:o,body:JSON.stringify({error:h})}}let u=((await n.json()).content?.[0]?.text||"").match(/\{[\s\S]*\}/);if(!u)return{statusCode:422,headers:o,body:JSON.stringify({error:"No se pudo extraer datos del PDF"})};let _=g(JSON.parse(u[0]));return{statusCode:200,headers:{...o,"Content-Type":"application/json"},body:JSON.stringify(_)}}catch(t){return{statusCode:500,headers:o,body:JSON.stringify({error:t.message})}}}});export default A();
