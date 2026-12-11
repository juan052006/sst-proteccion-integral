const intents = [
{
id:"emergencia",
keywords:[
"sangrado",
"hemorragia",
"electrocutado",
"descarga electrica",
"fractura",
"desmayo",
"no respira",
"incendio",
"emergencia"
],
response:
`🚨 EMERGENCIA

1. Llame inmediatamente al 123.

2. Active la brigada de emergencias.

3. Notifique a la ARL.

4. Siga el plan de emergencias de la empresa.

Norma: Ley 1562 de 2012`
},

{
id:"accidente",
keywords:[
"accidente",
"me cai",
"me lastime",
"lesion",
"golpe"
],
response:
`📋 ACCIDENTE DE TRABAJO

1. Informe al empleador.

2. Reporte el evento a la ARL.

3. Solicite atención médica.

Norma: Ley 1562 de 2012`
},

{
id:"incidente",
keywords:[
"incidente",
"casi accidente",
"por poco",
"casi me cae"
],
response:
`⚠️ INCIDENTE

Debe reportarse para prevenir futuros accidentes.

Norma: Resolución 1401 de 2007`
},

{
id:"copasst",
keywords:[
"copasst",
"comite",
"seguridad y salud"
],
response:
`👨‍💼 COPASST

El COPASST promueve y vigila las actividades SST.

Norma: Resolución 2013 de 1986`
},

{
id:"acoso",
keywords:[
"acoso",
"humillacion",
"persecucion",
"maltrato"
],
response:
`⚖️ ACOSO LABORAL

No escriba nombres ni datos sensibles.

1. Reúna evidencias.

2. Utilice el canal confidencial.

3. Acuda al Comité de Convivencia.

Norma: Ley 1010 de 2006`
},

{
id:"teletrabajo",
keywords:[
"teletrabajo",
"trabajo remoto",
"casa",
"home office"
],
response:
`💻 TELETRABAJO

Los accidentes durante la jornada laboral remota pueden constituir accidente laboral.

Norma: Ley 1562 de 2012`
}
];
