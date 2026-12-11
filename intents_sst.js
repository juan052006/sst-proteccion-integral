const intents = [

{
id:"emergencia",
keywords:[
"sangrado",
"hemorragia",
"electrocutado",
"descarga electrica",
"descarga",
"incendio",
"fractura",
"desmayo",
"no respira",
"emergencia"
],
response:`🚨 EMERGENCIA PRIORIDAD 0

1. Llame inmediatamente al 123.

2. Active la brigada de emergencias.

3. Notifique la situación a la ARL.

4. Siga el plan de emergencias de la empresa.

⚠️ Esta orientación no reemplaza la atención médica.

Norma: Ley 1562 de 2012`
},

{
id:"accidente_trabajo",
keywords:[
"accidente",
"accidente laboral",
"me cai",
"caida",
"me lastime",
"lastime",
"golpe",
"herida",
"lesion",
"accidentado"
],
response:`📋 PRESUNTO ACCIDENTE DE TRABAJO

1. Informe inmediatamente al empleador.

2. Reporte el accidente a la ARL.

3. Solicite atención médica.

4. Conserve evidencias del hecho.

Norma: Ley 1562 de 2012`
},

{
id:"incidente",
keywords:[
"incidente",
"casi accidente",
"por poco",
"casi me cae",
"casi ocurre",
"no me paso nada"
],
response:`⚠️ INCIDENTE DE TRABAJO

Los incidentes deben reportarse e investigarse para prevenir accidentes futuros.

Norma: Resolución 1401 de 2007`
},

{
id:"copasst",
keywords:[
"copasst",
"comite",
"comité",
"representante",
"seguridad y salud"
],
response:`👨‍💼 COPASST

El COPASST participa en:

✅ Promoción SST.
✅ Vigilancia del SG-SST.
✅ Propuestas de mejora.
✅ Participación en actividades preventivas.

Norma: Resolución 2013 de 1986`
},

{
id:"acoso",
keywords:[
"acoso",
"humillacion",
"humillación",
"maltrato",
"persecucion",
"persecución",
"hostigamiento",
"sobrecarga",
"bullying",
"jefe"
],
response:`⚖️ POSIBLE ACOSO LABORAL

⚠️ No escriba nombres ni datos sensibles.

1. Reúna evidencias objetivas.

2. Utilice el canal confidencial.

3. Radique el caso ante el Comité de Convivencia Laboral.

4. Espere el proceso de revisión reservada.

Norma: Ley 1010 de 2006 y Resolución 3461 de 2025`
},

{
id:"atel",
keywords:[
"atel",
"incapacidad",
"salario",
"quien me paga",
"quien paga",
"prestaciones",
"arl paga"
],
response:`💰 PRESTACIONES ATEL

Las prestaciones derivadas de accidentes y enfermedades laborales son asumidas por la ARL según corresponda.

Puede incluir:

✅ Atención médica.
✅ Incapacidad temporal.
✅ Rehabilitación.
✅ Prestaciones económicas.

Norma: Ley 1562 de 2012`
},

{
id:"teletrabajo",
keywords:[
"teletrabajo",
"trabajo remoto",
"trabajo en casa",
"home office",
"desde casa"
],
response:`💻 TELETRABAJO

Los accidentes ocurridos durante la ejecución de actividades laborales remotas pueden constituir accidente laboral.

Debe reportarse al empleador y a la ARL.

Norma: Ley 1562 de 2012`
},

{
id:"fatiga_visual",
keywords:[
"fatiga visual",
"ojos",
"vision",
"visión",
"dolor de ojos",
"pantalla",
"ardor ocular"
],
response:`👀 FATIGA VISUAL

Recomendaciones:

✅ Aplicar la regla 20-20-20.
✅ Ajustar brillo y contraste.
✅ Realizar pausas activas.
✅ Solicitar valoración ergonómica.

Norma: Decreto 1477 de 2014`
},

{
id:"tunel_carpiano",
keywords:[
"tunel carpiano",
"túnel carpiano",
"muñeca",
"muneca",
"hormigueo",
"dolor mano"
],
response:`✋ POSIBLE TÚNEL CARPIANO

Se recomienda:

✅ Valoración médica.
✅ Evaluación ergonómica.
✅ Ajuste de teclado y mouse.
✅ Realizar pausas activas.

Norma: Decreto 1477 de 2014`
},

{
id:"pausas",
keywords:[
"pausas",
"pausas activas",
"ergonomia",
"ergonomía",
"estiramientos",
"postura",
"silla"
],
response:`🧘 PAUSAS ACTIVAS

✅ Realice pausas activas cada hora.

✅ Cambie de postura frecuentemente.

✅ Mantenga la pantalla a la altura de los ojos.

✅ Aplique la regla 20-20-20.

Norma: Decreto 1072 de 2015`
},

{
id:"saludo",
keywords:[
"hola",
"buenas",
"buen dia",
"buen día",
"saludos"
],
response:`👋 Hola.

Soy el Asistente SST.

Puedo ayudarte con:

✅ Accidentes de trabajo
✅ Incidentes
✅ COPASST
✅ Acoso laboral
✅ Prestaciones ATEL
✅ Teletrabajo
✅ Fatiga visual
✅ Túnel carpiano
✅ Pausas activas`
}

];
