/* Contenido de los 10 microcursos.
   Para cada lección: v = dirección "embed" del video (YouTube/Vimeo). Déjala vacía hasta tenerla.
   Ejemplo: v: "https://www.youtube.com/embed/ID_DEL_VIDEO"
   Cada pregunta: [enunciado, [opciones], índice de la correcta (0,1,2), explicación] */
window.CURSOS = [
{id:1,titulo:"Introducción al aprendizaje en línea",color:"var(--azul-ls)",
 intro:"Aprende a moverte con seguridad en un espacio virtual y a sacar provecho de cada sesión.",
 lecciones:[
  {t:"Qué es aprender en línea",min:"2:00",v:"",d:"Una mirada sencilla a cómo funciona un curso virtual y qué se espera de ti.",p:["Aprendes a tu propio ritmo","Necesitas conexión, no experiencia técnica","El material queda disponible para repasar"]},
  {t:"Conoce la plataforma",min:"2:30",v:"",d:"Recorrido por el menú, los cursos y los recursos descargables.",p:["Dónde encontrar tus cursos","Cómo volver siempre al inicio","Dónde descargar materiales"]},
  {t:"Prepara tu espacio",min:"2:00",v:"",d:"Pequeños ajustes en tu lugar y en tu equipo que mejoran la concentración.",p:["Un lugar tranquilo y con buena luz","Notificaciones silenciadas","Auriculares si hay ruido"]},
  {t:"Participa activamente",min:"2:00",v:"",d:"Cómo preguntar, tomar notas y aplicar lo aprendido desde el primer día.",p:["Anota una idea por lección","Haz preguntas al equipo","Aplica algo ese mismo día"]}],
 quiz:[
  ["¿Qué ventaja principal tiene el aprendizaje en línea?",["Debes conectarte siempre a la misma hora","Puedes avanzar a tu propio ritmo","No requiere ningún esfuerzo"],1,"Aprender a tu ritmo te permite pausar, repasar y organizar tu tiempo."],
  ["Si te pierdes dentro del sitio, ¿qué haces?",["Cierras todo y empiezas de nuevo","Haces clic en Inicio para volver a la página principal","Esperas a que se resuelva solo"],1,"El botón Inicio del menú te lleva a la página principal en cualquier momento."],
  ["¿Qué ayuda a concentrarte mejor?",["Mantener todas las notificaciones activas","Elegir un lugar tranquilo y silenciar avisos","Estudiar mientras ves televisión"],1,"Reducir distracciones mejora la atención y la memoria."],
  ["Una buena forma de participar es…",["Anotar una idea por lección y preguntar tus dudas","Solo ver los videos sin tomar notas","Esperar al final para empezar"],0,"Anotar y preguntar convierte el contenido en aprendizaje activo."],
  ["Después de terminar una lección conviene…",["Olvidarla hasta el próximo curso","Aplicar algo de lo aprendido ese mismo día","Borrar tus notas"],1,"Aplicar de inmediato consolida lo que aprendiste."]]},
{id:2,titulo:"Cómo estudiar con método",color:"var(--verde-lima)",
 intro:"Hábitos sencillos para organizar tu estudio semanal y recordar más.",
 lecciones:[
  {t:"Define tu objetivo",min:"2:00",v:"",d:"Estudiar con un propósito claro hace que cada sesión cuente.",p:["Un objetivo por semana","Que sea concreto y medible","Escríbelo donde lo veas"]},
  {t:"Organiza tu semana",min:"2:30",v:"",d:"Cómo repartir el tiempo en bloques cortos y realistas.",p:["Bloques de 25 a 40 minutos","Descansos de 5 minutos","Mismo horario cuando sea posible"]},
  {t:"Toma notas útiles",min:"2:00",v:"",d:"Resume con tus palabras en lugar de copiar todo.",p:["Ideas clave, no párrafos","Una pregunta por cada tema","Revisa tus notas al día siguiente"]},
  {t:"Repasa y evalúate",min:"2:00",v:"",d:"El repaso espaciado y los autotests ayudan a recordar a largo plazo.",p:["Repasa a las 24 horas","Explica el tema en voz alta","Responde preguntas sin mirar"]}],
 quiz:[
  ["¿Cómo debe ser un buen objetivo de estudio?",["Amplio y sin fecha","Concreto y medible","Secreto"],1,"Un objetivo concreto te dice cuándo lo lograste."],
  ["Una duración recomendada para un bloque de estudio es…",["De 25 a 40 minutos con descansos","5 horas sin parar","Solo 2 minutos"],0,"Bloques cortos con pausas sostienen mejor la atención."],
  ["Al tomar notas conviene…",["Copiar todo textualmente","Resumir con tus propias palabras","No escribir nada"],1,"Reformular obliga a comprender."],
  ["¿Cuándo es útil repasar por primera vez?",["Dentro de las primeras 24 horas","Un año después","Nunca"],0,"El repaso temprano frena el olvido."],
  ["Explicar un tema en voz alta sirve para…",["Descubrir qué todavía no entiendes","Perder tiempo","Memorizar sin comprender"],0,"Si no puedes explicarlo, aún necesitas repasarlo."]]},
{id:3,titulo:"Comunicar con claridad",color:"var(--verde-azulado)",
 intro:"Ideas para hablar y escribir de forma simple, directa y respetuosa.",
 lecciones:[
  {t:"Una idea a la vez",min:"2:00",v:"",d:"Los mensajes claros se centran en un solo propósito.",p:["Define qué quieres lograr","Empieza por lo más importante","Evita saturar con datos"]},
  {t:"Palabras sencillas",min:"2:00",v:"",d:"Elegir términos que tu audiencia realmente entienda.",p:["Frases cortas","Evita tecnicismos innecesarios","Explica los términos nuevos"]},
  {t:"Estructura tu mensaje",min:"2:30",v:"",d:"Inicio, desarrollo y cierre, también en un correo o en una reunión.",p:["Saludo y propósito","Detalles ordenados","Cierre con la acción esperada"]},
  {t:"Verifica que te entendieron",min:"2:00",v:"",d:"Comunicar es un camino de ida y vuelta.",p:["Pide que lo resuman","Invita a preguntar","Ajusta si hace falta"]}],
 quiz:[
  ["Un mensaje claro se centra en…",["Muchas ideas a la vez","Una idea principal","Ninguna idea"],1,"Una idea principal evita confundir a quien escucha."],
  ["¿Qué conviene hacer con un término técnico?",["Usarlo sin explicar","Explicarlo o reemplazarlo por uno sencillo","Esconderlo"],1,"El lenguaje sencillo incluye a más personas."],
  ["¿Cómo se estructura un buen mensaje?",["Con inicio, desarrollo y cierre","Sin orden","Solo con un cierre"],0,"La estructura ayuda a seguir y recordar."],
  ["Para comprobar que te entendieron puedes…",["Pedir que lo resuman con sus palabras","Hablar más rápido","Evitar preguntas"],0,"Escuchar su resumen revela si el mensaje llegó."],
  ["Las frases cortas…",["Facilitan la lectura","Confunden siempre","Son informales"],0,"Frases cortas reducen el esfuerzo de lectura."]]},
{id:4,titulo:"Liderazgo de servicio",color:"var(--dorado)",
 intro:"Principios básicos para guiar a otros con humildad y ejemplo.",
 lecciones:[
  {t:"Liderar es servir",min:"2:30",v:"",d:"El liderazgo de servicio pone primero las necesidades de las personas.",p:["Pregunta antes de decidir","Busca el bien del equipo","Reconoce lo que otros aportan"]},
  {t:"El ejemplo importa",min:"2:00",v:"",d:"Las personas siguen lo que ven más que lo que oyen.",p:["Coherencia entre palabras y acciones","Puntualidad y respeto","Reconocer errores"]},
  {t:"Escucha para guiar",min:"2:00",v:"",d:"La escucha atenta es la base de toda buena guía.",p:["Atención completa","Preguntas abiertas","Resumir lo escuchado"]},
  {t:"Desarrolla a otros",min:"2:30",v:"",d:"Un buen líder forma nuevos líderes.",p:["Delega con confianza","Acompaña sin controlar","Celebra el progreso"]}],
 quiz:[
  ["En el liderazgo de servicio, ¿qué va primero?",["Las necesidades de las personas","El prestigio del líder","La rapidez a cualquier costo"],0,"Servir significa poner primero a quienes guías."],
  ["¿Qué enseña más a un equipo?",["El ejemplo del líder","Los discursos largos","Las órdenes frecuentes"],0,"El ejemplo comunica con más fuerza que las palabras."],
  ["Una buena práctica de escucha es…",["Interrumpir con soluciones","Hacer preguntas abiertas","Mirar el teléfono"],1,"Las preguntas abiertas invitan a compartir más."],
  ["Delegar bien implica…",["Confiar y acompañar","Hacerlo todo uno mismo","Abandonar la tarea"],0,"Delegar con acompañamiento desarrolla a las personas."],
  ["Cuando cometes un error, lo mejor es…",["Reconocerlo con honestidad","Ocultarlo","Culpar a otro"],0,"Reconocer errores genera confianza."]]},
{id:5,titulo:"Trabajo en equipo",color:"var(--celeste)",
 intro:"Cómo coordinarte, repartir tareas y resolver tensiones.",
 lecciones:[
  {t:"Un objetivo compartido",min:"2:00",v:"",d:"Un equipo funciona cuando todos saben hacia dónde van.",p:["Meta común y clara","Roles definidos","Fechas acordadas"]},
  {t:"Reparte tareas con claridad",min:"2:30",v:"",d:"Quién hace qué y para cuándo.",p:["Un responsable por tarea","Plazos realistas","Lista visible para todos"]},
  {t:"Reuniones que sirven",min:"2:00",v:"",d:"Cómo evitar reuniones largas y sin resultados.",p:["Agenda previa","Tiempo limitado","Acuerdos por escrito"]},
  {t:"Resolver desacuerdos",min:"2:30",v:"",d:"Las diferencias, bien manejadas, mejoran las decisiones.",p:["Escucha primero","Habla de hechos","Busca acuerdos"]}],
 quiz:[
  ["Un equipo avanza mejor cuando…",["Todos conocen el objetivo común","Cada quien hace lo que quiere","Nadie se comunica"],0,"El objetivo compartido alinea el esfuerzo."],
  ["Para repartir tareas conviene asignar…",["Un responsable claro por tarea","Todas las tareas a todos","Ninguna fecha"],0,"La responsabilidad clara evita duplicar o dejar tareas sin hacer."],
  ["Una reunión efectiva tiene…",["Agenda y tiempo limitado","Temas improvisados","Duración indefinida"],0,"Agenda y tiempo mantienen el foco."],
  ["Ante un desacuerdo, primero…",["Escuchas a la otra persona","Alzas la voz","Evitas hablar"],0,"Escuchar baja la tensión y aclara el problema."],
  ["Después de una reunión es útil…",["Enviar los acuerdos por escrito","Olvidar lo hablado","Cambiar los acuerdos en privado"],0,"Dejar acuerdos escritos evita malentendidos."]]},
{id:6,titulo:"Planeación de una sesión",color:"var(--azul-ls)",
 intro:"Pasos para preparar una clase o reunión con propósito y buen ritmo.",
 lecciones:[
  {t:"Define el objetivo",min:"2:00",v:"",d:"¿Qué quieres que las personas sepan o puedan hacer al terminar?",p:["Un verbo observable","Un objetivo por sesión","Compartirlo al inicio"]},
  {t:"Diseña las actividades",min:"2:30",v:"",d:"Alterna explicación, práctica y diálogo.",p:["Inicio que capte atención","Práctica guiada","Cierre con síntesis"]},
  {t:"Prepara los materiales",min:"2:00",v:"",d:"Ten todo listo antes de empezar.",p:["Presentación breve","Hojas o plantillas","Prueba tu tecnología"]},
  {t:"Evalúa y mejora",min:"2:00",v:"",d:"Cada sesión te enseña cómo mejorar la siguiente.",p:["Pregunta qué se entendió","Anota lo que funcionó","Ajusta para la próxima"]}],
 quiz:[
  ["¿Por dónde empieza una buena planeación?",["Por el objetivo de aprendizaje","Por la decoración","Por el cierre"],0,"El objetivo orienta todas las decisiones siguientes."],
  ["Un objetivo bien formulado usa…",["Un verbo observable","Frases vagas","Varias metas distintas"],0,"Un verbo observable permite saber si se logró."],
  ["Para mantener el interés conviene…",["Alternar explicación y práctica","Hablar sin pausa","Eliminar la práctica"],0,"Variar actividades sostiene la atención."],
  ["Antes de empezar debes…",["Probar tu tecnología y materiales","Improvisarlo todo","Llegar sin preparación"],0,"Probar evita imprevistos."],
  ["Al terminar es útil…",["Recoger qué se entendió y qué mejorar","Cerrar sin preguntar","Cambiar el objetivo"],0,"Evaluar mejora tu siguiente sesión."]]},
{id:7,titulo:"Herramientas digitales básicas",color:"var(--verde-lima)",
 intro:"Correo, archivos en la nube y videollamadas, sin miedo y paso a paso.",
 lecciones:[
  {t:"Correo electrónico",min:"2:00",v:"",d:"Cómo escribir, responder y adjuntar archivos.",p:["Asunto claro","Mensaje breve","Revisa antes de enviar"]},
  {t:"Archivos en la nube",min:"2:30",v:"",d:"Guarda y comparte documentos desde cualquier lugar.",p:["Carpetas ordenadas","Permisos de acceso","Copias siempre disponibles"]},
  {t:"Videollamadas",min:"2:00",v:"",d:"Cómo unirte y participar con comodidad.",p:["Prueba audio y cámara","Silencia tu micrófono","Usa el chat para preguntar"]},
  {t:"Seguridad básica",min:"2:00",v:"",d:"Hábitos simples para proteger tu información.",p:["Contraseñas distintas y largas","No abras enlaces dudosos","Cierra sesión en equipos compartidos"]}],
 quiz:[
  ["Un buen asunto de correo debe…",["Ser claro y específico","Estar vacío","Ser muy largo"],0,"Un asunto claro ayuda a priorizar la lectura."],
  ["Los archivos en la nube permiten…",["Acceder desde varios dispositivos","Solo verlos en un equipo","Perderlos fácilmente"],0,"La nube sincroniza tus archivos."],
  ["En una videollamada, cuando no hablas conviene…",["Silenciar el micrófono","Dejarlo siempre abierto","Apagar el equipo"],0,"Silenciar reduce el ruido."],
  ["Una contraseña segura es…",["Larga y diferente en cada servicio","Tu fecha de nacimiento","La misma en todos lados"],0,"Una contraseña única limita el riesgo."],
  ["Ante un enlace sospechoso, debes…",["No abrirlo","Abrirlo de inmediato","Reenviarlo"],0,"Evitar enlaces dudosos previene fraudes."]]},
{id:8,titulo:"Escucha y acompañamiento",color:"var(--verde-azulado)",
 intro:"Habilidades para atender a una persona con empatía y respeto.",
 lecciones:[
  {t:"Presencia atenta",min:"2:00",v:"",d:"Estar completamente con quien te habla.",p:["Contacto visual","Sin interrupciones","Silencio cómodo"]},
  {t:"Preguntas que abren",min:"2:30",v:"",d:"Preguntas que invitan a compartir en lugar de cerrar.",p:["¿Cómo te sientes con esto?","¿Qué necesitas?","Evita juzgar"]},
  {t:"Empatía",min:"2:00",v:"",d:"Reconocer lo que la otra persona vive sin minimizarlo.",p:["Nombra lo que percibes","No des consejos apresurados","Valida su experiencia"]},
  {t:"Límites y confidencialidad",min:"2:00",v:"",d:"Acompañar cuidando a la persona y a ti.",p:["Guarda la confidencialidad","Conoce tus límites","Deriva cuando sea necesario"]}],
 quiz:[
  ["Escuchar con presencia implica…",["Atención plena sin interrumpir","Revisar el teléfono","Pensar en tu respuesta mientras habla"],0,"La atención plena comunica respeto."],
  ["Una pregunta abierta es…",["¿Cómo te has sentido?","¿Estás bien, sí o no?","Eso no es grave, ¿verdad?"],0,"Las preguntas abiertas invitan a explicar."],
  ["Mostrar empatía es…",["Reconocer lo que la persona vive","Quitarle importancia","Cambiar de tema"],0,"Validar su experiencia genera confianza."],
  ["La información personal que te comparten debe…",["Mantenerse en confidencialidad","Contarse a otros","Publicarse"],0,"La confidencialidad protege a la persona."],
  ["Cuando algo supera tus capacidades…",["Derivas a un profesional","Lo resuelves solo","Lo ignoras"],0,"Derivar a tiempo también es cuidar."]]},
{id:9,titulo:"Cómo dar retroalimentación",color:"var(--dorado)",
 intro:"Decir lo difícil de forma amable, clara y útil.",
 lecciones:[
  {t:"Para qué sirve",min:"2:00",v:"",d:"La retroalimentación busca ayudar a mejorar, no a juzgar.",p:["Orientada a la mejora","Basada en hechos","Con intención de apoyar"]},
  {t:"Un modelo sencillo",min:"2:30",v:"",d:"Situación, comportamiento e impacto.",p:["Describe la situación","Señala lo observado","Explica el efecto"]},
  {t:"Reconoce lo positivo",min:"2:00",v:"",d:"Resalta lo que funciona para fortalecerlo.",p:["Sé específico","Hazlo con sinceridad","Combina con sugerencias"]},
  {t:"Recibe retroalimentación",min:"2:00",v:"",d:"Aprender también es saber escuchar comentarios.",p:["Escucha sin defenderte","Pide ejemplos","Agradece y decide qué cambiar"]}],
 quiz:[
  ["La retroalimentación debe…",["Ayudar a mejorar","Humillar","Criticar a la persona"],0,"Su fin es el crecimiento."],
  ["Una frase basada en hechos es…",["«En la reunión llegaste 15 minutos tarde»","«Eres impuntual»","«Nunca haces nada bien»"],0,"Describir el hecho evita etiquetar a la persona."],
  ["El modelo sencillo incluye…",["Situación, comportamiento e impacto","Solo críticas","Solo elogios"],0,"Ordena el mensaje y lo hace claro."],
  ["Reconocer lo positivo sirve para…",["Fortalecer lo que funciona","Evitar hablar de mejoras","Llenar tiempo"],0,"Reforzar lo bueno motiva."],
  ["Al recibir comentarios, lo mejor es…",["Escuchar sin interrumpir","Defenderte de inmediato","Ignorarlos"],0,"Escuchar permite aprender."]]},
{id:10,titulo:"Gestión del tiempo",color:"var(--celeste)",
 intro:"Prioriza lo importante, reduce el agobio y avanza con calma.",
 lecciones:[
  {t:"Importante y urgente",min:"2:30",v:"",d:"Distingue lo que necesita atención ya de lo que construye a largo plazo.",p:["Urgente: tiene plazo cercano","Importante: aporta a tus metas","Planea lo importante antes de que sea urgente"]},
  {t:"Planifica tu día",min:"2:00",v:"",d:"Elige tres prioridades cada mañana.",p:["Tres tareas clave","Agrupa tareas parecidas","Deja espacio para imprevistos"]},
  {t:"Evita distracciones",min:"2:00",v:"",d:"Pequeñas decisiones que protegen tu atención.",p:["Una tarea a la vez","Silencia notificaciones","Define horarios para el correo"]},
  {t:"Descansa y revisa",min:"2:00",v:"",d:"El descanso también es productivo.",p:["Pausas breves","Sueño suficiente","Revisión semanal"]}],
 quiz:[
  ["Una tarea importante pero no urgente…",["Debe planearse con anticipación","Se ignora","Siempre se delega"],0,"Planearla evita que se vuelva una urgencia."],
  ["Una buena práctica diaria es…",["Elegir tres prioridades","Hacer todo a la vez","No planear"],0,"Tres prioridades hacen el día manejable."],
  ["Para concentrarte mejor conviene…",["Hacer una tarea a la vez","Hacer varias a la vez","Revisar redes cada minuto"],0,"Cambiar de tarea consume energía."],
  ["Las pausas breves…",["Ayudan a rendir mejor","Quitan tiempo","Son innecesarias"],0,"Descansar renueva la atención."],
  ["Una revisión semanal sirve para…",["Ajustar tu plan según lo ocurrido","Castigarte","Cambiar de metas cada día"],0,"Revisar permite corregir el rumbo."]]}
];
