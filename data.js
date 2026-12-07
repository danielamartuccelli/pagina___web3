// Datos de los 13 proyectos (fuente: certificado de trabajo de ClioDinámica).
// Solo cliente, país, periodo y rol: no se publican resultados ni datos de clientes.
const PROJECTS = [
  { t: "Evaluación Intermedia del Proyecto Regional «Integración sostenible de los jóvenes en el nuevo contexto del mercado laboral»", c: "Cooperación Alemana, CAPLAB, Plan International y Funsepa", p: "Perú, Guatemala y El Salvador", d: "Abr – Ago 2025", r: "Analista y supervisora de campo cuantitativo", tags: ["eval", "genero"] },
  { t: "Evaluación Rápida de Género del Uso del Tiempo en cuatro territorios (Quibdó, Cumbal, Villavicencio, Cauca)", c: "ONU Mujeres y Gobierno de Canadá", p: "Colombia", d: "May – Jul 2026", r: "Procesadora y analista de datos", tags: ["genero", "datos"] },
  { t: "Encuesta Anual sobre la Mejora del Servicio Educativo en Universidades Públicas (ESEUP 2024)", c: "PMESUT – MINEDU", p: "Perú (Ucayali, Huánuco, Pasco)", d: "Abr – Ago 2025", r: "Monitora de campo", tags: ["politica", "datos"] },
  { t: "Estudio de factores de riesgo y protección frente a la explotación sexual de NNA", c: "Plan International", p: "República Dominicana", d: "Jun 2025 – Feb 2026", r: "Analista (mixta)", tags: ["genero"] },
  { t: "Línea de Base «Nuevas Reglas: por una menstruación digna y segura»", c: "Plan International Perú y Kotex", p: "Perú (Lima y Piura)", d: "Jul – Dic 2025", r: "Analista, expositora y supervisión de campo", tags: ["eval", "genero"] },
  { t: "Aplicación de Encuestas de Victimización de Empresas", c: "BID y Alianza del Pacífico", p: "Chile, Colombia, México y Perú", d: "Ago 2025 – Ago 2026", r: "Analista líder", tags: ["datos"] },
  { t: "Evaluación Intermedia «Familias Sin Fronteras: Niñez Migrante Protegida»", c: "Save the Children", p: "Perú (Lima y Piura)", d: "Sep – Nov 2025", r: "Analista líder", tags: ["eval", "genero"] },
  { t: "Evaluación final del programa de construcción de paz ante conflictividad agraria en el Valle del Polochic", c: "FAO y OACNUDH", p: "Guatemala", d: "Jun – Sep 2026", r: "Analista líder y supervisora de campo", tags: ["eval", "rural"] },
  { t: "Línea de base de programa financiero en el Corredor Seco", c: "PNUD y FAO", p: "Honduras", d: "Jun – Sep 2026", r: "Analista; lideró la producción cuantitativa", tags: ["eval", "rural", "datos"] },
  { t: "Sistematización de consultas del Mapeo de Derechos Humanos y Ambientales del sistema Fairtrade", c: "CLAC", p: "Latinoamérica", d: "May – Jun 2026", r: "Analista líder", tags: ["rural"] },
  { t: "Línea de Base del Programa Horizontes Amazonía", c: "UNESCO", p: "Perú (Amazonas, Loreto, Madre de Dios, Ucayali)", d: "May – Sep 2026", r: "Analista y supervisora de campo", tags: ["eval", "datos"] },
  { t: "Estudio de percepción de calor en Neiva y Sincelejo", c: "Cruz Roja", p: "Colombia", d: "Mar – Ago 2026", r: "Analista", tags: ["eval"] },
  { t: "Evaluación de la implementación de políticas públicas en salud sexual y derechos reproductivos, autonomía económica e igualdad de género", c: "Plan International", p: "Perú (Piura y Loreto)", d: "Jun – Sep 2026", r: "Analista", tags: ["politica", "genero"] }
];

// Traducciones
const EP=[["Mid-term evaluation of the regional project on sustainable youth integration into the new labour market", "German Cooperation, CAPLAB, Plan International and Funsepa", "Peru, Guatemala and El Salvador", "Apr – Aug 2025", "Analyst and quantitative field supervisor"], ["Rapid gender assessment of time use in four territories (Quibdó, Cumbal, Villavicencio, Cauca)", "UN Women and Government of Canada", "Colombia", "May – Jul 2026", "Data processor and analyst"], ["Annual survey on service improvement in public universities (ESEUP 2024)", "PMESUT – MINEDU", "Peru (Ucayali, Huánuco, Pasco)", "Apr – Aug 2025", "Field monitor"], ["Study on risk and protective factors regarding sexual exploitation of children and adolescents", "Plan International", "Dominican Republic", "Jun 2025 – Feb 2026", "Analyst (mixed methods)"], ["Baseline study “New Rules: for a dignified and safe menstruation”", "Plan International Peru and Kotex", "Peru (Lima and Piura)", "Jul – Dec 2025", "Analyst, speaker and field supervision"], ["Business victimisation surveys", "IDB and Pacific Alliance", "Chile, Colombia, Mexico and Peru", "Aug 2025 – Aug 2026", "Lead analyst"], ["Mid-term evaluation “Families Without Borders: Protected Migrant Children”", "Save the Children", "Peru (Lima and Piura)", "Sep – Nov 2025", "Lead analyst"], ["Final evaluation of a peacebuilding programme on agrarian conflict in the Polochic Valley", "FAO and OHCHR", "Guatemala", "Jun – Sep 2026", "Lead analyst and field supervisor"], ["Baseline study of a financial programme in the Dry Corridor", "UNDP and FAO", "Honduras", "Jun – Sep 2026", "Analyst; led the quantitative production"], ["Synthesis of consultations for Fairtrade's human rights and environmental mapping", "CLAC", "Latin America", "May – Jun 2026", "Lead analyst"], ["Baseline study of the Amazon Horizons Programme", "UNESCO", "Peru (Amazonas, Loreto, Madre de Dios, Ucayali)", "May – Sep 2026", "Analyst and field supervisor"], ["Study on heat perception in Neiva and Sincelejo", "Red Cross", "Colombia", "Mar – Aug 2026", "Analyst"], ["Evaluation of public policy implementation on sexual and reproductive health, economic autonomy and gender equality", "Plan International", "Peru (Piura and Loreto)", "Jun – Sep 2026", "Analyst"]];
PROJECTS.forEach((p,i)=>p.en=EP[i]);

// Países de cada proyecto (nombres como en vendor/geo.js). El proyecto 10 es regional.
const GEO_OF=[["Peru","Guatemala","El Salvador"],["Colombia"],["Peru"],["Dominican Rep."],["Peru"],["Chile","Colombia","Mexico","Peru"],["Peru"],["Guatemala"],["Honduras"],[],["Peru"],["Colombia"],["Peru"]];
PROJECTS.forEach((p,i)=>p.geo=GEO_OF[i]);

/* ===== Datos añadidos para el zine. Formato de textos: [español, inglés] ===== */

// Nombre corto, inicio y fin (año-mes) de cada consultoría, en el mismo orden que PROJECTS.
const SHORT=[["Empleo juvenil","Youth employment"],["Uso del tiempo","Time use"],["ESEUP universidades","ESEUP universities"],["Protección de NNA","Child protection"],["Nuevas Reglas","New Rules"],["Victimización de empresas","Business victimisation"],["Familias Sin Fronteras","Families Without Borders"],["Valle del Polochic","Polochic Valley"],["Corredor Seco","Dry Corridor"],["Fairtrade · CLAC","Fairtrade · CLAC"],["Horizontes Amazonía","Amazon Horizons"],["Percepción de calor","Heat perception"],["Políticas Piura–Loreto","Piura–Loreto policy"]];
const SPAN=[["2025-04","2025-08"],["2026-05","2026-07"],["2025-04","2025-08"],["2025-06","2026-02"],["2025-07","2025-12"],["2025-08","2026-08"],["2025-09","2025-11"],["2026-06","2026-09"],["2026-06","2026-09"],["2026-05","2026-06"],["2026-05","2026-09"],["2026-03","2026-08"],["2026-06","2026-09"]];
const LEAD=[5,6,7,9]; // analista líder según certificado
PROJECTS.forEach((p,i)=>{p.s=SHORT[i];p.span=SPAN[i];p.lead=LEAD.includes(i);
  // Modalidad. "presencial": consta en el certificado. "confirmar": rol de campo sin modalidad registrada.
  p.mode = i===4 ? "presencial" : [0,2,7,10].includes(i) ? "confirmar" : "remoto";});

// Puntos del mapa donde hubo rol de campo y falta confirmar modalidad: [lat, lon, índice, lugar]
const ASK_PTS=[[-8.38,-74.55,2,"Ucayali"],[-9.93,-76.24,2,"Huánuco"],[-10.68,-76.26,2,"Pasco"],[-6.23,-77.87,10,"Amazonas"],[-3.75,-73.25,10,"Loreto"],[-12.59,-69.19,10,"Madre de Dios"],[15.35,-89.65,7,"Valle del Polochic"],[13.7,-89.2,0,"El Salvador"]];

const FILTERS=[["all","Todos","All"],["eval","Evaluación y líneas de base","Evaluation and baselines"],["rural","Desarrollo rural","Rural development"],["genero","Género, niñez y juventud","Gender, children and youth"],["politica","Políticas públicas","Public policy"],["datos","Datos y encuestas","Data and surveys"]];
const MODES=[["all",["Toda modalidad","All formats"]],["presencial",["Presencial","In person"]],["remoto",["Remoto","Remote"]],["confirmar",["Por confirmar","To confirm"]]];

const MARQUEE=[["evaluación","datos","khipus","Blender","debate","canto","stand-up","salsa","teatro","cuentos"],["evaluation","data","khipus","Blender","debate","singing","stand-up","salsa","theatre","short stories"]];

const NUMS=[
 {n:"13",l:["consultorías en 9 países","consultancies in 9 countries"],d:["Para FAO, PNUD, UNESCO, ONU Mujeres, BID, Plan International, Save the Children y otros.","For FAO, UNDP, UNESCO, UN Women, IDB, Plan International, Save the Children and others."]},
 {n:"26",flag:["confirmar","confirm"],l:["khipus modelados en 3D","khipus modelled in 3D"],d:["Con Python y Blender, en la Universidad del Pacífico.","With Python and Blender, at Universidad del Pacífico."]},
 {n:"18.2",l:["promedio ponderado PUCP","PUCP weighted GPA"],d:["Primer puesto de Sociología. Premio de la Excelencia.","First in Sociology. Excellence Award."]},
 {n:"15+",l:["torneos de debate","debate tournaments"],d:["Organizados o adjudicados en 7 países.","Organised or adjudicated in 7 countries."]},
 {n:"35",l:["entrevistas en mi tesis","interviews for my thesis"],d:["Más grupos focales y observación participante.","Plus focus groups and participant observation."]}];

const FAO=[
 [["Emergencias","Emergencies"],["Sistematizo experiencias de FAO, en el mundo y en el Perú, para atender emergencias.","I review FAO experience, worldwide and in Peru, in emergency response."]],
 [["Replicabilidad","Replicability"],["Trabajo un criterio y un índice de replicabilidad para el Perú: qué experiencias conviene priorizar.","I work on a replicability criterion and index for Peru: which experiences to prioritise."]],
 [["Eventos y alianzas","Events and partnerships"],["Apoyo presentaciones de la Representante y preparo documentos de alianzas con organizaciones con y sin fines de lucro.","I support the Representative's presentations and prepare partnership documents with for-profit and non-profit organisations."]],
 [["Inversión y bioeconomía","Investment and bioeconomy"],["El área trabaja bioeconomía, inversión de impacto y la Iniciativa Mano de la Mano.","The area works on bioeconomy, impact investment and the Hand-in-Hand Initiative."]]];

// Ciclo de proyecto: i = índice en PROJECTS; o = experiencia fuera de las 13 consultorías.
const CYCLE=[
 {k:["Diseño","Design"],items:[{o:["WCS · 2023","WCS · 2023"],d:["Planes de monitoreo e indicadores.","Monitoring plans and indicators."]},{o:["Tu voz para el mundo","Tu voz para el mundo"],d:["Proyecto propio: diseño y dirección.","My own project: design and lead."]},{o:["Santa Rosa de Chontay aprende","Santa Rosa de Chontay aprende"],d:["Proyecto propio, 2014.","My own project, 2014."]}]},
 {k:["Línea de base","Baseline"],items:[{i:4},{i:8},{i:10}]},
 {k:["Monitoreo","Monitoring"],items:[{o:["FAO Perú · hoy","FAO Peru · today"],d:["Seguimiento de la cartera de proyectos.","Follow-up of the project portfolio."]},{i:2,d:["Monitora de campo de una encuesta anual.","Field monitor of an annual survey."]},{o:["WCS · 2023","WCS · 2023"],d:["Herramientas de medición y seguimiento.","Measurement and follow-up tools."]}]},
 {k:["Evaluación","Evaluation"],items:[{i:0},{i:6},{i:7},{i:12}]}];

// Mapa de la tesis
const CONCEPTS=[
 {k:["Memoria colectiva","Collective memory"],d:["Es el eje: qué efecto tiene, a mediano plazo, la memoria del conflicto sobre la vida cívica. La trabajé con entrevistas y grupos focales.","The core: the medium-term effect of the memory of the conflict on civic life. I worked it through interviews and focus groups."]},
 {k:["Tejido cívico","Civic fabric"],d:["Es lo que observo: cómo se organiza y participa la población después del conflicto. Observación participante y visitas a instituciones locales y regionales.","What I look at: how people organise and take part after the conflict. Participant observation and visits to local and regional institutions."]},
 {k:["Conflicto minero","Mining conflict"],d:["Es el punto de partida, no el objeto: el conflicto del distrito terminó hace más de veinte años y estudio lo que vino después.","The starting point rather than the object: the conflict in the district ended over twenty years ago and I study what came after."],x:["En junio de 2002, una consulta vecinal registró 93 % en contra del proyecto minero.","In June 2002 a local referendum recorded 93% against the mining project."]},
 {k:["Resistencia","Resistance"],d:["Tambogrande es un caso emblemático de oposición a la minería en el Perú. Sigo qué queda de esa experiencia en la población.","Tambogrande is an emblematic case of opposition to mining in Peru. I follow what remains of that experience among people."],todo:["Completar: con qué autores definiste «resistencia».","To complete: which authors you used to define «resistance»."]},
 {k:["Tiempo","Time"],d:["Al armar una línea de tiempo en grupo focal, los participantes no ubicaban lo ocurrido entre el fin del conflicto y un nuevo proyecto minero. El tiempo aparecía como un malestar que continúa, más que como años.","While building a timeline in a focus group, participants could not place what happened between the end of the conflict and a new mining project. Time came up as an ongoing unease rather than as years."]}];

// Pregunta de investigación en tres versiones (BORRADOR: reemplazar por el texto oficial de la tesis)
const QUESTION=[
 ["<p class='v0'>¿Qué hace la memoria de un conflicto minero con la vida cívica de un pueblo, años después?</p>","<p class='v0'>What does the memory of a mining conflict do to a town's civic life, years later?</p>"],
 ["<p>El conflicto minero de Tambogrande (Piura) terminó hace más de veinte años. Mi tesis pregunta cómo la memoria colectiva de ese proceso influye, a mediano plazo, en el tejido cívico del distrito: cómo se recuerda, quién participa y qué se sostiene.</p>","<p>The Tambogrande (Piura) mining conflict ended over twenty years ago. My thesis asks how the collective memory of that process shapes the district's civic fabric in the medium term: how it is remembered, who takes part and what lasts.</p>"],
 ["<p>La tesis estudia el impacto de la memoria colectiva en el tejido cívico de Tambogrande tras el conflicto minero. Usa una estrategia cualitativa: 35 entrevistas, grupos focales, observación participante y visitas a instituciones locales y regionales. Entre los hallazgos, el tiempo posterior al conflicto no se recuerda como una secuencia de fechas, sino como la continuación de un malestar: el conflicto sigue presente aunque no esté activo.</p>","<p>The thesis studies the impact of collective memory on the civic fabric of Tambogrande after the mining conflict. It uses a qualitative strategy: 35 interviews, focus groups, participant observation and visits to local and regional institutions. Among the findings, the post-conflict years are not remembered as a sequence of dates but as an ongoing unease: the conflict remains present although it is not active.</p>"]];

// Rueda de métodos
const METHODS=[
 {i:"🎙️",k:["Entrevistas","Interviews"],t:["Tesis sobre Tambogrande","Tambogrande thesis"],d:["35 entrevistas sobre memoria colectiva y tejido cívico.","35 interviews on collective memory and civic fabric."]},
 {i:"👥",k:["Grupos focales","Focus groups"],t:["Tesis sobre Tambogrande","Tambogrande thesis"],d:["Los participantes armaron una línea de tiempo del distrito; de ahí salió el hallazgo sobre el tiempo.","Participants built a timeline of the district, which led to the finding about time."]},
 {i:"👀",k:["Observación","Observation"],t:["Etnografía móvil en Londres","Mobile ethnography in London"],d:["Etnografía móvil con una migrante en una tienda de lujo; el artículo salió en Anthropia (2024). En la tesis usé observación participante.","Mobile ethnography with a migrant woman in a luxury store; the article appeared in Anthropia (2024). I used participant observation in the thesis."]},
 {i:"📋",k:["Encuestas","Surveys"],t:["Práctica de campo en Ayacucho","Fieldwork practicum in Ayacucho"],d:["Más de 60 encuestas y 20 entrevistas a docentes de Huanta y Huamanga sobre violencia escolar y de género. En CliO fui analista líder de encuestas de victimización a empresas (BID).","Over 60 surveys and 20 interviews with teachers in Huanta and Huamanga on school and gender violence. At CliO I was lead analyst for business victimisation surveys (IDB)."]},
 {i:"🕸️",k:["Redes","Networks"],t:["Análisis de Redes Sociales","Social Network Analysis"],d:["Curso de la Escuela de Posgrado PUCP (2025), con nota 20.","PUCP Graduate School course (2025), grade 20/20."],todo:["Falta un caso aplicado: ¿en qué trabajo usaste análisis de redes?","Applied case missing: where did you use network analysis?"]}];

// Publicaciones y ponencias
const PUBS=[
 {y:"2026",k:["Ponencia","Paper"],t:["Autora y ponente en ICOMTA 2026 (Proyecto Khipus).","Author and speaker at ICOMTA 2026 (Khipus Project)."],todo:["Título, y si el proyecto permite mencionarlo.","Title, and whether the project allows mentioning it."]},
 {y:"2026",k:["Artículo y capítulo","Article and chapter"],t:["Apoyé la redacción de un artículo aceptado en Springer y escribí el capítulo de modelos digitales del libro del proyecto (Editorial Pacífico y MALI).","I supported the writing of an article accepted by Springer and wrote the digital models chapter of the project's book (Editorial Pacífico and MALI)."],todo:["Autorización de la UP para anunciarlo antes de que salga, y títulos.","University permission to announce before release, and titles."]},
 {y:"2025",k:["Ponencia","Paper"],t:["«Identidades y memorias», Seminario de Jóvenes Investigadores.","«Identities and memories», Young Researchers Seminar."]},
 {y:"2024",k:["Artículo","Article"],t:["«Otredad dentro del capitalismo: Etnografía móvil con una migrante en una tienda de lujo de Londres en 2023». <i>Anthropia</i>.","«Otredad dentro del capitalismo: Etnografía móvil con una migrante en una tienda de lujo de Londres en 2023». <i>Anthropia</i>."]},
 {y:"2024",k:["Ponencias","Papers"],t:["Congreso Nacional de Estudiantes de Sociología (Cajamarca) y Congreso de Estudiantes de Sociología PUCP («Memoria, resistencia y globalización»).","National Congress of Sociology Students (Cajamarca) and PUCP Sociology Students Congress («Memory, resistance and globalisation»)."]},
 {y:"2022",k:["Artículo y ponencia","Article and paper"],t:["«Construyendo hacia arriba»: vivienda y pobreza urbana en Lima y El Cairo. <i>Anales CIUR</i>. La investigación fue reconocida entre los 200 proyectos del Bicentenario.","«Construyendo hacia arriba»: housing and urban poverty in Lima and Cairo. <i>Anales CIUR</i>. The research was named one of the 200 Bicentennial projects."]}];

// Espacios para fotos. Pon la ruta (por ejemplo "img/clase.jpg") y el marcador se reemplaza solo.
const SLOTS=[
 {src:"",i:"🏫",k:["Clase dictada","Class I taught"]},
 {src:"",i:"🧵",k:["Taller · Semana Khipus","Workshop · Khipus Week"]},
 {src:"",i:"🎤",k:["Presentaciones y ponencias","Talks and papers"]}];

// Galería low poly. Para sumar un proyecto, agrega una línea; las dos galerías se actualizan.
const GALLERY=[
 {e:"🐘",k:["Elefante","Elephant"],img:"img/3d-elefante.jpg",d:["Low poly: pocas caras, silueta clara.","Low poly: few faces, clear silhouette."]},
 {e:"☕",k:["Taza de Klein","Klein mug"],img:"img/3d-taza.jpg",d:["Taza basada en la botella de Klein.","A mug based on the Klein bottle."]},
 {e:"🚶‍♀️",k:["Caminata","Walk cycle"],img:"img/caminata.jpg",video:"img/caminata.mp4",d:["Ciclo de caminata animado en Blender.","Walk cycle animated in Blender."]},
 {e:"✨",k:["Lo que sigue","Next one"],d:["Espacio para el próximo modelo.","Slot for the next model."]}];

// Lado B: cada clic suma un dato.
const FACTS=[
 ["Subcampeona mundial universitaria de debate en español y de discursos (Madrid, 2022).","World university runner-up in Spanish-language debate and in speeches (Madrid, 2022)."],
 ["Campeona nacional de discursos (2022).","National speech champion (2022)."],
 ["Más de 15 torneos organizados o adjudicados en 7 países.","More than 15 tournaments organised or adjudicated in 7 countries."],
 ["Jefa de adjudicación de discursos en el mundial de Medellín: más de 100 discursistas de más de 10 países.","Chief adjudicator for speeches at the Medellín worlds: over 100 speakers from more than 10 countries."],
 ["Traductora inglés–español del equipo técnico de Coldplay en Lima (2022).","English–Spanish interpreter for Coldplay's technical crew in Lima (2022)."],
 ["Dramaturga de «El círculo de la niña bonita» (Teatro La Histriónica, 2019).","Playwright of «El círculo de la niña bonita» (Teatro La Histriónica, 2019)."],
 ["Dirigí la revista estudiantil La Colmena (PUCP).","I directed La Colmena, a PUCP student journal."],
 ["Canto, hago stand-up y bailo salsa.","I sing, do stand-up and dance salsa."]];

const ALBUM=[
 ["hoy-discurso",["Discursos","Speeches"],"40% 20%"],["hoy-canto",["Canto","Singing"],"50% 8%"],["hoy-estatua",["Monumento","Monument"],"50% 55%"],["nina-estrella",["La estrella","The star"],"55% 50%"],
 ["nina-mundo",["Mundo en mano","World in hand"],"50% 25%"],["nina-brazos",["Brazos abiertos","Arms open"]],["hoy-campo",["Campo","Fieldwork"]],["hoy-standup",["Stand-up","Stand-up"]]];
