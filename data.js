/* Contenido de la web de inglés · Juan Felipe Olivar
   Todo el contenido está aquí. La pronunciación va «a la española»:
   la sílaba con tilde es la fuerte · j = h inglesa suave · z = th · u delante de vocal = w */
window.DATOS = {

  /* ── 100 verbos más usados ──
     [verbo, pronunciación, español, emoji, pasado, pron. pasado, participio, pron. participio]
     Los regulares solo llevan los 4 primeros datos: el pasado se forma solo (+ed). */
  VERBOS: [
    ['be', 'bi', 'ser / estar', '🧍', 'was / were', 'uós / uér', 'been', 'bíin'],
    ['have', 'jav', 'tener / haber', '🤲', 'had', 'jad', 'had', 'jad'],
    ['do', 'du', 'hacer', '🛠️', 'did', 'did', 'done', 'dan'],
    ['say', 'séi', 'decir', '💬', 'said', 'sed', 'said', 'sed'],
    ['go', 'góu', 'ir', '🚶', 'went', 'uént', 'gone', 'gon'],
    ['get', 'get', 'conseguir / llegar', '🛬', 'got', 'got', 'got / gotten', 'got / góten'],
    ['make', 'méik', 'hacer / crear', '🧱', 'made', 'méid', 'made', 'méid'],
    ['know', 'nóu', 'saber / conocer', '🤓', 'knew', 'niú', 'known', 'nóun'],
    ['think', 'zink', 'pensar / creer', '🤔', 'thought', 'zot', 'thought', 'zot'],
    ['take', 'téik', 'coger / llevar', '✋', 'took', 'tuk', 'taken', 'téiken'],
    ['see', 'síi', 'ver', '👀', 'saw', 'so', 'seen', 'síin'],
    ['come', 'kam', 'venir', '🏃', 'came', 'kéim', 'come', 'kam'],
    ['want', 'uónt', 'querer', '💭'],
    ['look', 'luk', 'mirar', '🔍'],
    ['use', 'iús', 'usar', '🔧'],
    ['find', 'fáind', 'encontrar', '🔦', 'found', 'fáund', 'found', 'fáund'],
    ['give', 'giv', 'dar', '🎁', 'gave', 'guéiv', 'given', 'guíven'],
    ['tell', 'tel', 'decir / contar', '🗣️', 'told', 'tóuld', 'told', 'tóuld'],
    ['work', 'uérk', 'trabajar', '💼'],
    ['call', 'kol', 'llamar', '📞'],

    ['try', 'trái', 'intentar / probar', '💪'],
    ['ask', 'ask', 'preguntar / pedir', '❓'],
    ['need', 'níid', 'necesitar', '🆘'],
    ['feel', 'fíil', 'sentir', '❤️', 'felt', 'felt', 'felt', 'felt'],
    ['become', 'bikám', 'convertirse en', '🦋', 'became', 'bikéim', 'become', 'bikám'],
    ['leave', 'líiv', 'irse / dejar', '🚪', 'left', 'left', 'left', 'left'],
    ['put', 'put', 'poner', '📥', 'put', 'put', 'put', 'put'],
    ['mean', 'míin', 'significar', '🔤', 'meant', 'ment', 'meant', 'ment'],
    ['keep', 'kíip', 'guardar / seguir', '🗄️', 'kept', 'kept', 'kept', 'kept'],
    ['let', 'let', 'dejar / permitir', '🆗', 'let', 'let', 'let', 'let'],
    ['begin', 'biguín', 'empezar', '🏁', 'began', 'bigán', 'begun', 'bigán'],
    ['seem', 'síim', 'parecer', '🪞'],
    ['help', 'jelp', 'ayudar', '🙋'],
    ['talk', 'tok', 'hablar', '🗨️'],
    ['turn', 'tern', 'girar', '🔄'],
    ['start', 'start', 'empezar', '▶️'],
    ['show', 'shóu', 'mostrar', '👁️', 'showed', 'shóud', 'shown', 'shóun'],
    ['hear', 'jíer', 'oír', '👂', 'heard', 'jerd', 'heard', 'jerd'],
    ['play', 'pléi', 'jugar / tocar', '🎮'],
    ['run', 'ran', 'correr', '🏃‍♂️', 'ran', 'ran', 'run', 'ran'],

    ['move', 'múuv', 'mover / mudarse', '🚚'],
    ['like', 'láik', 'gustar', '👍'],
    ['live', 'liv', 'vivir', '🏡'],
    ['believe', 'bilíiv', 'creer', '🙏'],
    ['hold', 'jóuld', 'sostener', '🫴', 'held', 'jeld', 'held', 'jeld'],
    ['bring', 'bring', 'traer', '🧺', 'brought', 'brot', 'brought', 'brot'],
    ['happen', 'jápen', 'pasar / ocurrir', '❗'],
    ['write', 'ráit', 'escribir', '✍️', 'wrote', 'róut', 'written', 'ríten'],
    ['provide', 'prováid', 'proporcionar', '📦'],
    ['sit', 'sit', 'sentarse', '🪑', 'sat', 'sat', 'sat', 'sat'],
    ['stand', 'stand', 'estar de pie', '🧍‍♂️', 'stood', 'stud', 'stood', 'stud'],
    ['lose', 'lúus', 'perder', '😕', 'lost', 'lost', 'lost', 'lost'],
    ['pay', 'péi', 'pagar', '💳', 'paid', 'péid', 'paid', 'péid'],
    ['meet', 'míit', 'conocer / quedar', '🤝', 'met', 'met', 'met', 'met'],
    ['include', 'inklúud', 'incluir', '📎'],
    ['continue', 'kontíniu', 'continuar', '⏩'],
    ['set', 'set', 'poner / fijar', '⚙️', 'set', 'set', 'set', 'set'],
    ['learn', 'lern', 'aprender', '📚', 'learned / learnt', 'lernd / lernt', 'learned / learnt', 'lernd / lernt'],
    ['change', 'chéinch', 'cambiar', '🔁'],
    ['lead', 'líid', 'dirigir / guiar', '🧭', 'led', 'led', 'led', 'led'],

    ['understand', 'anderstánd', 'entender', '🧩', 'understood', 'anderstúd', 'understood', 'anderstúd'],
    ['watch', 'uóch', 'ver / mirar', '📺'],
    ['follow', 'fólou', 'seguir', '👣'],
    ['stop', 'stop', 'parar', '🛑'],
    ['create', 'kriéit', 'crear', '🎨'],
    ['speak', 'spíik', 'hablar (un idioma)', '🎙️', 'spoke', 'spóuk', 'spoken', 'spóuken'],
    ['read', 'ríid', 'leer', '📖', 'read', 'red', 'read', 'red'],
    ['allow', 'aláu', 'permitir', '✅'],
    ['add', 'ad', 'añadir', '➕'],
    ['spend', 'spend', 'gastar / pasar tiempo', '💸', 'spent', 'spent', 'spent', 'spent'],
    ['grow', 'gróu', 'crecer / cultivar', '🌱', 'grew', 'grúu', 'grown', 'gróun'],
    ['open', 'óupen', 'abrir', '🔓'],
    ['walk', 'uók', 'caminar', '👟'],
    ['win', 'uín', 'ganar', '🏆', 'won', 'uán', 'won', 'uán'],
    ['offer', 'ófer', 'ofrecer', '💝'],
    ['remember', 'rimémber', 'recordar', '🧠'],
    ['love', 'lav', 'querer / encantar', '💕'],
    ['consider', 'konsíder', 'considerar', '⚖️'],
    ['appear', 'apíer', 'aparecer', '✨'],
    ['buy', 'bái', 'comprar', '🛒', 'bought', 'bot', 'bought', 'bot'],

    ['wait', 'uéit', 'esperar', '⏳'],
    ['serve', 'serv', 'servir', '🍽️'],
    ['die', 'dái', 'morir', '🥀'],
    ['send', 'send', 'enviar', '📤', 'sent', 'sent', 'sent', 'sent'],
    ['expect', 'ekspékt', 'esperar (que pase)', '🔮'],
    ['build', 'bild', 'construir', '🏗️', 'built', 'bilt', 'built', 'bilt'],
    ['stay', 'stéi', 'quedarse', '🏨'],
    ['fall', 'fol', 'caer', '🍂', 'fell', 'fel', 'fallen', 'fólen'],
    ['cut', 'kat', 'cortar', '✂️', 'cut', 'kat', 'cut', 'kat'],
    ['reach', 'ríich', 'alcanzar / llegar a', '🎯'],
    ['carry', 'kári', 'llevar / cargar', '🎒'],
    ['remain', 'riméin', 'permanecer', '🧘'],
    ['suggest', 'sachést', 'sugerir', '💡'],
    ['raise', 'réis', 'subir / levantar', '⬆️'],
    ['pass', 'pas', 'pasar / aprobar', '➡️'],
    ['sell', 'sel', 'vender', '🏷️', 'sold', 'sóuld', 'sold', 'sóuld'],
    ['require', 'rikuáier', 'requerir', '📋'],
    ['report', 'ripórt', 'informar', '📰'],
    ['decide', 'disáid', 'decidir', '🔀'],
    ['pull', 'pul', 'tirar de', '🪢']
  ],

  /* Los 30 irregulares de tu hoja (en este orden) */
  IRREGULARES: ['be', 'have', 'do', 'say', 'go', 'get', 'make', 'know', 'think', 'take', 'see', 'come', 'give', 'find', 'tell',
    'feel', 'leave', 'put', 'mean', 'keep', 'let', 'begin', 'bring', 'write', 'sit', 'stand', 'pay', 'meet', 'run', 'buy'],

  /* ── Auxiliares ── */
  AUX: [
    { v: 'BE', es: 'ser / estar', formas: [['I', 'am', 'am', 'soy / estoy'], ['You', 'are', 'ar', 'eres / estás'], ['He / She', 'is', 'is', 'es / está'], ['It', 'is', 'is', 'es / está'], ['We', 'are', 'ar', 'somos / estamos'], ['They', 'are', 'ar', 'son / están']],
      neg: [['I am not', 'yo no soy / no estoy'], ['he isn\'t', 'él no es / no está'], ['they aren\'t', 'ellos no son / no están']],
      preg: [['Are you…?', '¿Eres…? / ¿Estás…?'], ['Is she…?', '¿Es ella…? / ¿Está ella…?']] },
    { v: 'DO', es: 'hacer / auxiliar', formas: [['I', 'do', 'du', 'hago'], ['You', 'do', 'du', 'haces'], ['He / She', 'does', 'das', 'hace'], ['It', 'does', 'das', 'hace'], ['We', 'do', 'du', 'hacemos'], ['They', 'do', 'du', 'hacen']],
      neg: [['I don\'t', 'yo no (+ verbo)'], ['she doesn\'t', 'ella no (+ verbo)']],
      preg: [['Do you…?', '¿Tú…? (pregunta)'], ['Does he…?', '¿Él…? (pregunta)']] },
    { v: 'HAVE', es: 'tener / haber', formas: [['I', 'have', 'jav', 'tengo / he'], ['You', 'have', 'jav', 'tienes / has'], ['He / She', 'has', 'jas', 'tiene / ha'], ['It', 'has', 'jas', 'tiene / ha'], ['We', 'have', 'jav', 'tenemos / hemos'], ['They', 'have', 'jav', 'tienen / han']],
      neg: [['I haven\'t', 'yo no he / no tengo'], ['she hasn\'t', 'ella no ha / no tiene']],
      preg: [['Have you…?', '¿Has…? / ¿Tienes…?'], ['Has he…?', '¿Ha…? / ¿Tiene…?']] }
  ],

  /* ── 12 tiempos ── [clave, nombre, nombre en español, cuándo se usa, estructura] */
  TIEMPOS: [
    ['pres', 'Present simple', 'Presente simple', 'Lo que haces normalmente', 'verbo (he/she/it + s)'],
    ['presc', 'Present continuous', 'Presente continuo', 'Lo que estás haciendo ahora', 'am / is / are + -ing'],
    ['presp', 'Present perfect', 'Pretérito perfecto', 'Lo que has hecho (hasta hoy)', 'have / has + participio'],
    ['prespc', 'Present perfect continuous', 'Llevar + gerundio', 'Lo que llevas tiempo haciendo', 'have been + -ing'],
    ['past', 'Past simple', 'Pasado simple', 'Lo que hiciste (ayer, en 2020)', 'pasado (-ed o irregular)'],
    ['pastc', 'Past continuous', 'Pasado continuo', 'Lo que estabas haciendo', 'was / were + -ing'],
    ['pastp', 'Past perfect', 'Pluscuamperfecto', 'Lo que habías hecho antes', 'had + participio'],
    ['pastpc', 'Past perfect continuous', 'Había estado + gerundio', 'Lo que habías estado haciendo', 'had been + -ing'],
    ['fut', 'Future simple', 'Futuro simple', 'Lo que harás', 'will + verbo'],
    ['futc', 'Future continuous', 'Futuro continuo', 'Lo que estarás haciendo', 'will be + -ing'],
    ['futp', 'Future perfect', 'Futuro perfecto', 'Lo que habrás hecho', 'will have + participio'],
    ['futpc', 'Future perfect continuous', 'Habré estado + gerundio', 'Lo que habrás estado haciendo', 'will have been + -ing']
  ],

  /* ── Question words ── [palabra, pron., español, para qué, ejemplo, ejemplo en español] */
  PREGUNTAS: [
    ['who', 'ju', 'quién', 'Personas', 'Who is your boss?', '¿Quién es tu jefe?'],
    ['what', 'uát', 'qué', 'Información', 'What is your name?', '¿Cómo te llamas?'],
    ['when', 'uén', 'cuándo', 'Tiempo', 'When does the flight leave?', '¿Cuándo sale el vuelo?'],
    ['where', 'uéer', 'dónde', 'Lugar', 'Where do you live?', '¿Dónde vives?'],
    ['why', 'uái', 'por qué', 'Razón', 'Why are you late?', '¿Por qué llegas tarde?'],
    ['which', 'uích', 'cuál', 'Elegir entre opciones', 'Which room do you prefer?', '¿Qué habitación prefieres?'],
    ['whose', 'jus', 'de quién', 'Posesión', 'Whose phone is this?', '¿De quién es este móvil?'],
    ['how', 'jáu', 'cómo', 'Manera o proceso', 'How was your weekend?', '¿Qué tal tu fin de semana?']
  ],

  /* ── Modales ── [modal, pron., español, uso, ejemplo, ejemplo en español, negativa] */
  MODALES: [
    ['can', 'kan', 'poder', 'Habilidad o posibilidad', 'I can drive.', 'Sé conducir.', 'can\'t (kant)'],
    ['could', 'kud', 'podría / podía', 'Habilidad pasada o petición educada', 'Could you help me, please?', '¿Podría ayudarme, por favor?', 'couldn\'t (kúdent)'],
    ['may', 'méi', 'puede que / poder (permiso)', 'Permiso formal o posibilidad', 'May I come in?', '¿Puedo pasar?', 'may not (méi not)'],
    ['might', 'máit', 'quizás / podría', 'Posibilidad más baja', 'It might rain later.', 'Quizás llueva luego.', 'might not (máit not)'],
    ['should', 'shud', 'debería', 'Consejo o recomendación', 'You should rest.', 'Deberías descansar.', 'shouldn\'t (shúdent)'],
    ['must', 'mast', 'deber / tener que', 'Obligación fuerte o necesidad', 'You must wear a seat belt.', 'Tienes que ponerte el cinturón.', 'mustn\'t (másent)']
  ],

  /* ── Phrasal verbs ── [inglés, pron., español] */
  PHRASAL: [
    ['get up', 'get ap', 'levantarse'], ['wake up', 'uéik ap', 'despertarse'], ['get on', 'get on', 'subirse'],
    ['get off', 'get of', 'bajarse'], ['get back', 'get bak', 'regresar'], ['get along', 'get alóng', 'llevarse bien'],
    ['give up', 'giv ap', 'rendirse'], ['find out', 'fáind áut', 'averiguar'], ['figure out', 'fíguer áut', 'resolver / entender'],
    ['look for', 'luk for', 'buscar'], ['look after', 'luk áfter', 'cuidar'], ['look forward to', 'luk fóruard tu', 'tener ganas de'],
    ['turn on', 'tern on', 'encender'], ['turn off', 'tern of', 'apagar'], ['turn down', 'tern dáun', 'rechazar / bajar'],
    ['pick up', 'pik ap', 'recoger'], ['put on', 'put on', 'ponerse (ropa)'], ['take off', 'téik of', 'quitarse / despegar'],
    ['try on', 'trái on', 'probarse'], ['come back', 'kam bak', 'volver'], ['go out', 'góu áut', 'salir'],
    ['hang out', 'jang áut', 'pasar el rato'], ['show up', 'shóu ap', 'aparecer / presentarse'], ['break up', 'bréik ap', 'romper (una relación)'],
    ['run out of', 'ran áut ov', 'quedarse sin'], ['set up', 'set ap', 'organizar / montar'], ['work out', 'uérk áut', 'hacer ejercicio'],
    ['calm down', 'kalm dáun', 'calmarse'], ['hurry up', 'jári ap', 'darse prisa'], ['sit down', 'sit dáun', 'sentarse']
  ],

  /* ── In · On · At ── */
  INONAT: [
    { p: 'IN', pr: 'in', es: 'en / dentro de', tiempo: 'Meses, años, estaciones y partes del día', te: [['in July', 'en julio'], ['in 2026', 'en 2026'], ['in summer', 'en verano'], ['in the morning', 'por la mañana']], lugar: 'Ciudades, países y espacios cerrados', le: [['in Madrid', 'en Madrid'], ['in Spain', 'en España'], ['in the car', 'en el coche'], ['in the kitchen', 'en la cocina']] },
    { p: 'ON', pr: 'on', es: 'en / sobre', tiempo: 'Días y fechas', te: [['on Monday', 'el lunes'], ['on 20 July', 'el 20 de julio'], ['on my birthday', 'en mi cumpleaños'], ['on the weekend', 'el fin de semana']], lugar: 'Superficies, calles y transporte público', le: [['on the table', 'en la mesa'], ['on Main Street', 'en la calle Mayor'], ['on the bus', 'en el autobús'], ['on the wall', 'en la pared']] },
    { p: 'AT', pr: 'at', es: 'en / a', tiempo: 'Horas exactas y momentos', te: [['at 7 pm', 'a las 7 de la tarde'], ['at night', 'por la noche'], ['at noon', 'a mediodía'], ['at lunchtime', 'a la hora de comer']], lugar: 'Puntos concretos', le: [['at home', 'en casa'], ['at work', 'en el trabajo'], ['at the door', 'en la puerta'], ['at the airport', 'en el aeropuerto']] }
  ],
  /* Ejercicio in/on/at: [frase con hueco, correcta] */
  INONAT_EJ: [
    ['I was born ___ July.', 'in', 'Nací en julio.'], ['See you ___ Monday.', 'on', 'Nos vemos el lunes.'], ['The meeting is ___ 10 o\'clock.', 'at', 'La reunión es a las 10.'],
    ['I live ___ Spain.', 'in', 'Vivo en España.'], ['The keys are ___ the table.', 'on', 'Las llaves están en la mesa.'], ['I am ___ home.', 'at', 'Estoy en casa.'],
    ['We go to the beach ___ summer.', 'in', 'Vamos a la playa en verano.'], ['I work ___ the morning.', 'in', 'Trabajo por la mañana.'], ['She is ___ the bus.', 'on', 'Ella está en el autobús.'],
    ['I\'ll pick you up ___ the airport.', 'at', 'Te recojo en el aeropuerto.'], ['My birthday is ___ 3 May.', 'on', 'Mi cumpleaños es el 3 de mayo.'], ['I don\'t work ___ night.', 'at', 'No trabajo por la noche.'],
    ['The milk is ___ the fridge.', 'in', 'La leche está en la nevera.'], ['The picture is ___ the wall.', 'on', 'El cuadro está en la pared.'], ['I was ___ work all day.', 'at', 'Estuve en el trabajo todo el día.'],
    ['It happened ___ 2019.', 'in', 'Pasó en 2019.']
  ],

  /* ── Adiós «very» ── [en vez de, mejor di, pron., español, emoji] */
  VERY: [
    ['very good', 'excellent', 'ékselent', 'excelente', '🌟'], ['very bad', 'awful', 'óful', 'horrible', '🤢'],
    ['very big', 'huge', 'jiúch', 'enorme', '🐘'], ['very small', 'tiny', 'táini', 'diminuto', '🐜'],
    ['very happy', 'thrilled', 'zríld', 'encantado', '🤩'], ['very sad', 'miserable', 'mízerabol', 'fatal / desgraciado', '😭'],
    ['very tired', 'exhausted', 'igsósted', 'agotado', '😩'], ['very hungry', 'starving', 'stárvin', 'muerto de hambre', '🍔'],
    ['very cold', 'freezing', 'fríisin', 'helado', '🥶'], ['very hot', 'boiling', 'bóilin', 'ardiendo', '🥵'],
    ['very scared', 'terrified', 'térifaid', 'aterrado', '😱'], ['very angry', 'furious', 'fiúrios', 'furioso', '😡'],
    ['very pretty', 'gorgeous', 'górchos', 'precioso', '😍'], ['very funny', 'hilarious', 'jiléarios', 'para partirse', '😂'],
    ['very important', 'essential', 'esénshal', 'imprescindible', '⭐'], ['very surprised', 'amazed', 'améisd', 'alucinado', '😮']
  ],

  /* ── Make vs Do ── [expresión, español] */
  MAKE: [['make a mistake', 'cometer un error'], ['make money', 'ganar dinero'], ['make a decision', 'tomar una decisión'], ['make plans', 'hacer planes'],
    ['make friends', 'hacer amigos'], ['make dinner', 'hacer la cena'], ['make noise', 'hacer ruido'], ['make a call', 'hacer una llamada'],
    ['make an effort', 'hacer un esfuerzo'], ['make sense', 'tener sentido']],
  DO: [['do homework', 'hacer los deberes'], ['do exercise', 'hacer ejercicio'], ['do the dishes', 'fregar los platos'], ['do business', 'hacer negocios'],
    ['do a favour', 'hacer un favor'], ['do your best', 'hacer lo mejor que puedas'], ['do the laundry', 'hacer la colada'], ['do research', 'investigar'],
    ['do nothing', 'no hacer nada'], ['do a good job', 'hacer un buen trabajo']],

  /* ── Pronombres ── cada fila: [palabra, pron.] en orden sujeto · objeto · posesivo adj. · posesivo · reflexivo */
  PRONOMBRES: [
    [['I', 'ái', 'yo'], ['me', 'mi', 'me / mí'], ['my', 'mái', 'mi'], ['mine', 'máin', 'mío'], ['myself', 'maisélf', 'yo mismo']],
    [['you', 'iú', 'tú'], ['you', 'iú', 'te / ti'], ['your', 'iór', 'tu'], ['yours', 'iórs', 'tuyo'], ['yourself', 'iorsélf', 'tú mismo']],
    [['he', 'ji', 'él'], ['him', 'jim', 'lo / le'], ['his', 'jis', 'su (de él)'], ['his', 'jis', 'suyo'], ['himself', 'jimsélf', 'él mismo']],
    [['she', 'shi', 'ella'], ['her', 'jer', 'la / le'], ['her', 'jer', 'su (de ella)'], ['hers', 'jers', 'suyo'], ['herself', 'jersélf', 'ella misma']],
    [['it', 'it', 'ello / eso'], ['it', 'it', 'lo'], ['its', 'its', 'su (de una cosa)'], ['—', '', ''], ['itself', 'itsélf', 'sí mismo']],
    [['we', 'uí', 'nosotros'], ['us', 'as', 'nos'], ['our', 'áuer', 'nuestro'], ['ours', 'áuers', 'nuestro'], ['ourselves', 'auersélvs', 'nosotros mismos']],
    [['they', 'déi', 'ellos'], ['them', 'dem', 'los / les'], ['their', 'déer', 'su (de ellos)'], ['theirs', 'déers', 'suyo'], ['themselves', 'demsélvs', 'ellos mismos']]
  ],
  PRONOMBRES_EJ: [
    ['___ love my dog.', 'I', ['I', 'Me', 'My'], 'Quiero a mi perro.'], ['My dog loves ___.', 'me', ['I', 'me', 'mine'], 'Mi perro me quiere.'],
    ['This is ___ car.', 'my', ['my', 'mine', 'me'], 'Este es mi coche.'], ['The car is ___.', 'mine', ['my', 'mine', 'myself'], 'El coche es mío.'],
    ['I did it ___.', 'myself', ['me', 'mine', 'myself'], 'Lo hice yo mismo.'], ['Call ___ tonight. (a ella)', 'her', ['she', 'her', 'hers'], 'Llámala esta noche.'],
    ['___ house is big. (de ellos)', 'Their', ['They', 'Them', 'Their'], 'Su casa es grande.'], ['Is this bag ___? (tuya)', 'yours', ['your', 'yours', 'you'], '¿Es tuya esta bolsa?'],
    ['The dog wags ___ tail.', 'its', ['it\'s', 'its', 'it'], 'El perro mueve su cola.'], ['We did it ___.', 'ourselves', ['us', 'ours', 'ourselves'], 'Lo hicimos nosotros mismos.'],
    ['Tell ___ the truth. (a él)', 'him', ['he', 'him', 'his'], 'Dile la verdad.'], ['That idea was ___. (suya, de ella)', 'hers', ['her', 'hers', 'she'], 'Esa idea era suya.']
  ],

  /* ── Ejercicios con hueco: [frase, correcta, opciones] ── */
  PREGUNTAS_EJ: [
    ['___ is your favourite actor? (quién)', 'Who', '¿Quién es tu actor favorito?'], ['___ time is it? (qué)', 'What', '¿Qué hora es?'], ['___ do you finish work? (cuándo)', 'When', '¿Cuándo terminas de trabajar?'],
    ['___ is the hotel? (dónde)', 'Where', '¿Dónde está el hotel?'], ['___ are you sad? (por qué)', 'Why', '¿Por qué estás triste?'], ['___ colour do you prefer, red or blue? (cuál)', 'Which', '¿Qué color prefieres, rojo o azul?'],
    ['___ keys are these? (de quién)', 'Whose', '¿De quién son estas llaves?'], ['___ do you go to work? (cómo)', 'How', '¿Cómo vas al trabajo?'], ['___ did you call? (a quién)', 'Who', '¿A quién llamaste?'],
    ['___ do you do? (a qué te dedicas)', 'What', '¿A qué te dedicas?'], ['___ is the meeting? (cuándo)', 'When', '¿Cuándo es la reunión?'], ['___ much is it? (cuánto)', 'How', '¿Cuánto cuesta?']
  ],
  MODALES_EJ: [
    ['I ___ swim. (sé nadar)', 'can', 'Sé nadar.'], ['___ you open the window, please? (educado)', 'Could', '¿Podrías abrir la ventana, por favor?'], ['You ___ see a doctor. (consejo)', 'should', 'Deberías ir al médico.'],
    ['You ___ wear a helmet. (obligatorio)', 'must', 'Tienes que llevar casco.'], ['It ___ rain later. (quizás)', 'might', 'Quizás llueva luego.'], ['___ I come in? (permiso formal)', 'May', '¿Puedo pasar?'],
    ['When I was young, I ___ run fast. (podía)', 'could', 'Cuando era joven, podía correr rápido.'], ['You ___ smoke here. (prohibido)', 'mustn\'t', 'No puedes fumar aquí.'], ['You ___ eat so much sugar. (consejo)', 'shouldn\'t', 'No deberías comer tanto azúcar.'],
    ['I ___ speak Chinese. (no sé)', 'can\'t', 'No sé hablar chino.']
  ],

  /* ── Linking words: cambia la palabra básica por estas ── [palabra básica, español, [[palabra, pron., español]…]] */
  LINKING: [
    ['AND', 'y', [['moreover', 'moróuver', 'además'], ['furthermore', 'férzermor', 'además'], ['in addition', 'in adíshon', 'además'], ['not to mention', 'not tu ménshon', 'por no hablar de'], ['what\'s more', 'uáts mor', 'es más'], ['additionally', 'adíshonali', 'adicionalmente']]],
    ['BUT', 'pero', [['however', 'jauéver', 'sin embargo'], ['nevertheless', 'neverdelés', 'no obstante'], ['nonetheless', 'nandelés', 'aun así'], ['on the contrary', 'on de kóntrari', 'al contrario'], ['that being said', 'dat bíin sed', 'dicho esto'], ['even so', 'íiven sóu', 'aun así']]],
    ['BECAUSE', 'porque', [['due to', 'diú tu', 'debido a'], ['owing to', 'óuin tu', 'a causa de'], ['as a result of', 'as a risált ov', 'como resultado de'], ['given that', 'guíven dat', 'dado que'], ['since', 'sins', 'ya que'], ['in light of', 'in láit ov', 'a la luz de']]],
    ['SO', 'así que', [['therefore', 'déerfor', 'por lo tanto'], ['consequently', 'kónsekuentli', 'en consecuencia'], ['as a result', 'as a risált', 'como resultado'], ['thus', 'das', 'así'], ['for this reason', 'for dis ríisen', 'por esta razón'], ['hence', 'jens', 'de ahí que']]],
    ['EXAMPLE', 'por ejemplo', [['for instance', 'for ínstans', 'por ejemplo'], ['such as', 'sach as', 'como'], ['to illustrate', 'tu ílastreit', 'para ilustrar'], ['namely', 'néimli', 'en concreto'], ['as an example', 'as an igsámpol', 'como ejemplo'], ['let\'s say', 'lets séi', 'digamos']]],
    ['ALSO', 'también', [['likewise', 'láikuais', 'igualmente'], ['similarly', 'símilarli', 'de forma parecida'], ['equally', 'íikuali', 'igualmente'], ['correspondingly', 'korespóndinli', 'de igual modo'], ['in the same way', 'in de séim uéi', 'del mismo modo'], ['along with', 'alóng uíz', 'junto con']]],
    ['BEFORE', 'antes', [['prior to', 'práier tu', 'antes de'], ['in advance of', 'in adváns ov', 'con antelación a'], ['preceding', 'prisíidin', 'anterior a'], ['earlier than', 'érlier dan', 'antes que'], ['ahead of time', 'ajéd ov táim', 'con tiempo'], ['formerly', 'fórmerli', 'anteriormente']]],
    ['AFTER', 'después', [['subsequent to', 'sábsekuent tu', 'posterior a'], ['thereafter', 'deeráfter', 'a partir de entonces'], ['later on', 'léiter on', 'más tarde'], ['in the aftermath', 'in di áftermaz', 'tras (algo malo)'], ['following that', 'fólouin dat', 'después de eso'], ['at a later point', 'at a léiter póint', 'más adelante']]],
    ['LASTLY', 'por último', [['to sum up', 'tu sam ap', 'en resumen'], ['to wrap up', 'tu rap ap', 'para terminar'], ['ultimately', 'áltimetli', 'en definitiva'], ['to put it briefly', 'tu put it bríifli', 'en pocas palabras'], ['all in all', 'ol in ol', 'en general'], ['in summary', 'in sámari', 'en resumen']]]
  ],

  /* ── Conectores por función ── [función, español, [[conector, pron., español]…]] */
  CONECTORES: [
    ['Opinion', 'opinión', [['I think', 'ái zink', 'creo'], ['I believe', 'ái bilíiv', 'creo'], ['I feel', 'ái fíil', 'siento que'], ['in my opinion', 'in mái opínion', 'en mi opinión'], ['in my view', 'in mái viú', 'a mi parecer'], ['as far as I know', 'as far as ái nóu', 'que yo sepa'], ['it seems that', 'it síims dat', 'parece que']]],
    ['Conclusion', 'conclusión', [['to conclude', 'tu konklúud', 'para concluir'], ['in conclusion', 'in konklúshon', 'en conclusión'], ['finally', 'fáinali', 'finalmente'], ['ultimately', 'áltimetli', 'en definitiva'], ['on the whole', 'on de jóul', 'en conjunto'], ['overall', 'ouverról', 'en general'], ['in summary', 'in sámari', 'en resumen'], ['to sum up', 'tu sam ap', 'en resumen']]],
    ['Sequence', 'secuencia', [['firstly', 'férstli', 'en primer lugar'], ['secondly', 'sékondli', 'en segundo lugar'], ['then', 'den', 'luego'], ['next', 'nekst', 'a continuación'], ['after that', 'áfter dat', 'después de eso'], ['afterwards', 'áfteruards', 'después'], ['finally', 'fáinali', 'finalmente'], ['eventually', 'ivénchuali', 'al final']]],
    ['Comparison', 'comparación', [['equally', 'íikuali', 'igualmente'], ['likewise', 'láikuais', 'igualmente'], ['similarly', 'símilarli', 'de forma parecida'], ['in the same way', 'in de séim uéi', 'del mismo modo'], ['as with', 'as uíz', 'como con'], ['like', 'láik', 'como'], ['just as', 'chast as', 'igual que']]],
    ['Addition', 'adición', [['and', 'and', 'y'], ['also', 'ólsou', 'también'], ['in addition', 'in adíshon', 'además'], ['furthermore', 'férzermor', 'además'], ['moreover', 'moróuver', 'además'], ['as well as', 'as uél as', 'así como'], ['besides', 'bisáids', 'aparte de']]],
    ['Illustration', 'ejemplos', [['for example', 'for igsámpol', 'por ejemplo'], ['such as', 'sach as', 'como'], ['for instance', 'for ínstans', 'por ejemplo'], ['namely', 'néimli', 'en concreto'], ['in other words', 'in áder uérds', 'en otras palabras'], ['to illustrate', 'tu ílastreit', 'para ilustrar'], ['as shown by', 'as shóun bái', 'como muestra']]],
    ['Emphasis', 'énfasis', [['above all', 'abáv ol', 'sobre todo'], ['especially', 'espéshali', 'especialmente'], ['more importantly', 'mor impórtantli', 'lo más importante'], ['indeed', 'indíid', 'de hecho'], ['significantly', 'signífikantli', 'notablemente'], ['particularly', 'partíkiularli', 'en particular'], ['notably', 'nóutabli', 'en especial']]],
    ['Contrast', 'contraste', [['however', 'jauéver', 'sin embargo'], ['nevertheless', 'neverdelés', 'no obstante'], ['on the contrary', 'on de kóntrari', 'al contrario'], ['alternatively', 'oltérnativli', 'si no / como alternativa'], ['despite this', 'dispáit dis', 'a pesar de esto'], ['whereas', 'ueerás', 'mientras que'], ['although', 'oldóu', 'aunque']]],
    ['Cause & effect', 'causa y efecto', [['because', 'bikós', 'porque'], ['since', 'sins', 'ya que'], ['so', 'sóu', 'así que'], ['consequently', 'kónsekuentli', 'en consecuencia'], ['therefore', 'déerfor', 'por lo tanto'], ['thus', 'das', 'así'], ['hence', 'jens', 'de ahí que'], ['as a result', 'as a risált', 'como resultado']]]
  ]
};

/* ── Traducción al español de los 100 verbos ──
   inf: infinitivo · p: presente (yo, tú, él, nosotros, ellos) si es irregular · y: solo «yo» irregular
   sc: cambio de raíz en presente (ie / ue / i) · pt: pretérito (yo, tú, él) · g: gerundio · pp: participio
   f: raíz del futuro · s: subjuntivo (yo) · ext: palabras que siguen al verbo · r: reflexivo (me/te/se) · gu: como «gustar» */
window.DATOS.ES = {
  be: { inf: 'ser', p: ['soy', 'eres', 'es', 'somos', 'son'], pt: ['fui', 'fuiste', 'fue'], g: 'siendo', pp: 'sido', s: 'sea' },
  have: { inf: 'tener', p: ['tengo', 'tienes', 'tiene', 'tenemos', 'tienen'], pt: ['tuve', 'tuviste', 'tuvo'], f: 'tendr', s: 'tenga' },
  do: { inf: 'hacer', p: ['hago', 'haces', 'hace', 'hacemos', 'hacen'], pt: ['hice', 'hiciste', 'hizo'], pp: 'hecho', f: 'har', s: 'haga' },
  say: { inf: 'decir', p: ['digo', 'dices', 'dice', 'decimos', 'dicen'], pt: ['dije', 'dijiste', 'dijo'], g: 'diciendo', pp: 'dicho', f: 'dir', s: 'diga' },
  go: { inf: 'ir', p: ['voy', 'vas', 'va', 'vamos', 'van'], pt: ['fui', 'fuiste', 'fue'], g: 'yendo', pp: 'ido', s: 'vaya' },
  get: { inf: 'conseguir', p: ['consigo', 'consigues', 'consigue', 'conseguimos', 'consiguen'], pt: ['conseguí', 'conseguiste', 'consiguió'], g: 'consiguiendo', s: 'consiga' },
  make: { inf: 'hacer', p: ['hago', 'haces', 'hace', 'hacemos', 'hacen'], pt: ['hice', 'hiciste', 'hizo'], pp: 'hecho', f: 'har', s: 'haga' },
  know: { inf: 'saber', p: ['sé', 'sabes', 'sabe', 'sabemos', 'saben'], pt: ['supe', 'supiste', 'supo'], f: 'sabr', s: 'sepa' },
  think: { inf: 'pensar', sc: 'ie' },
  take: { inf: 'coger', y: 'cojo', s: 'coja' },
  see: { inf: 'ver', p: ['veo', 'ves', 've', 'vemos', 'ven'], pt: ['vi', 'viste', 'vio'], pp: 'visto', s: 'vea' },
  come: { inf: 'venir', p: ['vengo', 'vienes', 'viene', 'venimos', 'vienen'], pt: ['vine', 'viniste', 'vino'], g: 'viniendo', f: 'vendr', s: 'venga' },
  want: { inf: 'querer', sc: 'ie', pt: ['quise', 'quisiste', 'quiso'], f: 'querr', s: 'quiera' },
  look: { inf: 'mirar' },
  use: { inf: 'usar' },
  find: { inf: 'encontrar', sc: 'ue' },
  give: { inf: 'dar', p: ['doy', 'das', 'da', 'damos', 'dan'], pt: ['di', 'diste', 'dio'], s: 'dé' },
  tell: { inf: 'contar', sc: 'ue' },
  work: { inf: 'trabajar' },
  call: { inf: 'llamar' },
  try: { inf: 'intentar' },
  ask: { inf: 'preguntar' },
  need: { inf: 'necesitar' },
  feel: { inf: 'sentir', sc: 'ie', pt: ['sentí', 'sentiste', 'sintió'], g: 'sintiendo', s: 'sienta' },
  become: { inf: 'llegar', ext: 'a ser', pt: ['llegué', 'llegaste', 'llegó'], s: 'llegue' },
  leave: { inf: 'ir', r: true, p: ['voy', 'vas', 'va', 'vamos', 'van'], pt: ['fui', 'fuiste', 'fue'], g: 'yendo', pp: 'ido', s: 'vaya' },
  put: { inf: 'poner', p: ['pongo', 'pones', 'pone', 'ponemos', 'ponen'], pt: ['puse', 'pusiste', 'puso'], pp: 'puesto', f: 'pondr', s: 'ponga' },
  mean: { inf: 'significar', pt: ['signifiqué', 'significaste', 'significó'], s: 'signifique' },
  keep: { inf: 'guardar' },
  let: { inf: 'dejar' },
  begin: { inf: 'empezar', sc: 'ie', pt: ['empecé', 'empezaste', 'empezó'], s: 'empiece' },
  seem: { inf: 'parecer', y: 'parezco', s: 'parezca' },
  help: { inf: 'ayudar' },
  talk: { inf: 'hablar' },
  turn: { inf: 'girar' },
  start: { inf: 'comenzar', sc: 'ie', pt: ['comencé', 'comenzaste', 'comenzó'], s: 'comience' },
  show: { inf: 'mostrar', sc: 'ue' },
  hear: { inf: 'oír', p: ['oigo', 'oyes', 'oye', 'oímos', 'oyen'], pt: ['oí', 'oíste', 'oyó'], g: 'oyendo', pp: 'oído', f: 'oir', s: 'oiga' },
  play: { inf: 'jugar', p: ['juego', 'juegas', 'juega', 'jugamos', 'juegan'], pt: ['jugué', 'jugaste', 'jugó'], s: 'juegue' },
  run: { inf: 'correr' },
  move: { inf: 'mover', sc: 'ue' },
  like: { inf: 'gustar', gu: true },
  live: { inf: 'vivir' },
  believe: { inf: 'creer', pt: ['creí', 'creíste', 'creyó'], g: 'creyendo', pp: 'creído' },
  hold: { inf: 'sostener', p: ['sostengo', 'sostienes', 'sostiene', 'sostenemos', 'sostienen'], pt: ['sostuve', 'sostuviste', 'sostuvo'], f: 'sostendr', s: 'sostenga' },
  bring: { inf: 'traer', p: ['traigo', 'traes', 'trae', 'traemos', 'traen'], pt: ['traje', 'trajiste', 'trajo'], g: 'trayendo', pp: 'traído', s: 'traiga' },
  happen: { inf: 'pasar' },
  write: { inf: 'escribir', pp: 'escrito' },
  provide: { inf: 'proporcionar' },
  sit: { inf: 'sentar', r: true, sc: 'ie', s: 'siente' },
  stand: { inf: 'estar', ext: 'de pie', p: ['estoy', 'estás', 'está', 'estamos', 'están'], pt: ['estuve', 'estuviste', 'estuvo'], g: '', s: 'esté' },
  lose: { inf: 'perder', sc: 'ie' },
  pay: { inf: 'pagar', pt: ['pagué', 'pagaste', 'pagó'], s: 'pague' },
  meet: { inf: 'conocer', y: 'conozco', s: 'conozca' },
  include: { inf: 'incluir', p: ['incluyo', 'incluyes', 'incluye', 'incluimos', 'incluyen'], pt: ['incluí', 'incluiste', 'incluyó'], g: 'incluyendo', s: 'incluya' },
  continue: { inf: 'continuar', p: ['continúo', 'continúas', 'continúa', 'continuamos', 'continúan'], s: 'continúe' },
  set: { inf: 'fijar' },
  learn: { inf: 'aprender' },
  change: { inf: 'cambiar' },
  lead: { inf: 'dirigir', y: 'dirijo', s: 'dirija' },
  understand: { inf: 'entender', sc: 'ie' },
  watch: { inf: 'ver', p: ['veo', 'ves', 've', 'vemos', 'ven'], pt: ['vi', 'viste', 'vio'], pp: 'visto', s: 'vea' },
  follow: { inf: 'seguir', p: ['sigo', 'sigues', 'sigue', 'seguimos', 'siguen'], pt: ['seguí', 'seguiste', 'siguió'], g: 'siguiendo', s: 'siga' },
  stop: { inf: 'parar' },
  create: { inf: 'crear' },
  speak: { inf: 'hablar' },
  read: { inf: 'leer', pt: ['leí', 'leíste', 'leyó'], g: 'leyendo', pp: 'leído' },
  allow: { inf: 'permitir' },
  add: { inf: 'añadir' },
  spend: { inf: 'gastar' },
  grow: { inf: 'crecer', y: 'crezco', s: 'crezca' },
  open: { inf: 'abrir', pp: 'abierto' },
  walk: { inf: 'caminar' },
  win: { inf: 'ganar' },
  offer: { inf: 'ofrecer', y: 'ofrezco', s: 'ofrezca' },
  remember: { inf: 'recordar', sc: 'ue' },
  love: { inf: 'amar' },
  consider: { inf: 'considerar' },
  appear: { inf: 'aparecer', y: 'aparezco', s: 'aparezca' },
  buy: { inf: 'comprar' },
  wait: { inf: 'esperar' },
  serve: { inf: 'servir', sc: 'i', pt: ['serví', 'serviste', 'sirvió'], g: 'sirviendo', s: 'sirva' },
  die: { inf: 'morir', sc: 'ue', pt: ['morí', 'moriste', 'murió'], g: 'muriendo', pp: 'muerto', s: 'muera' },
  send: { inf: 'enviar', p: ['envío', 'envías', 'envía', 'enviamos', 'envían'], s: 'envíe' },
  expect: { inf: 'esperar' },
  build: { inf: 'construir', p: ['construyo', 'construyes', 'construye', 'construimos', 'construyen'], pt: ['construí', 'construiste', 'construyó'], g: 'construyendo', s: 'construya' },
  stay: { inf: 'quedar', r: true },
  fall: { inf: 'caer', p: ['caigo', 'caes', 'cae', 'caemos', 'caen'], pt: ['caí', 'caíste', 'cayó'], g: 'cayendo', pp: 'caído', s: 'caiga' },
  cut: { inf: 'cortar' },
  reach: { inf: 'alcanzar', pt: ['alcancé', 'alcanzaste', 'alcanzó'], s: 'alcance' },
  carry: { inf: 'llevar' },
  remain: { inf: 'permanecer', y: 'permanezco', s: 'permanezca' },
  suggest: { inf: 'sugerir', sc: 'ie', pt: ['sugerí', 'sugeriste', 'sugirió'], g: 'sugiriendo', s: 'sugiera' },
  raise: { inf: 'subir' },
  pass: { inf: 'pasar' },
  sell: { inf: 'vender' },
  require: { inf: 'requerir', sc: 'ie', pt: ['requerí', 'requeriste', 'requirió'], g: 'requiriendo', s: 'requiera' },
  report: { inf: 'informar' },
  decide: { inf: 'decidir' },
  pull: { inf: 'tirar' }
};

/* ── Números ── [número, inglés, pronunciación, español] */
window.DATOS.NUMEROS = [
  [0, 'zero', 'zíirou', 'cero'], [1, 'one', 'uán', 'uno'], [2, 'two', 'tu', 'dos'], [3, 'three', 'zrí', 'tres'], [4, 'four', 'for', 'cuatro'],
  [5, 'five', 'fáiv', 'cinco'], [6, 'six', 'siks', 'seis'], [7, 'seven', 'séven', 'siete'], [8, 'eight', 'éit', 'ocho'], [9, 'nine', 'náin', 'nueve'],
  [10, 'ten', 'ten', 'diez'], [11, 'eleven', 'iléven', 'once'], [12, 'twelve', 'tuélv', 'doce'], [13, 'thirteen', 'zertíin', 'trece'], [14, 'fourteen', 'fortíin', 'catorce'],
  [15, 'fifteen', 'fiftíin', 'quince'], [16, 'sixteen', 'sikstíin', 'dieciséis'], [17, 'seventeen', 'seventíin', 'diecisiete'], [18, 'eighteen', 'eitíin', 'dieciocho'], [19, 'nineteen', 'naintíin', 'diecinueve'],
  [20, 'twenty', 'tuénti', 'veinte'], [30, 'thirty', 'zérti', 'treinta'], [40, 'forty', 'fórti', 'cuarenta'], [50, 'fifty', 'fífti', 'cincuenta'], [60, 'sixty', 'síksti', 'sesenta'],
  [70, 'seventy', 'séventi', 'setenta'], [80, 'eighty', 'éiti', 'ochenta'], [90, 'ninety', 'náinti', 'noventa'], [100, 'one hundred', 'uán jándred', 'cien'],
  [1000, 'one thousand', 'uán záusand', 'mil'], [1000000, 'one million', 'uán mílion', 'un millón']
];
/* Ejemplos de números largos y años: [cifra, inglés, español] */
window.DATOS.NUMEROS_EJ = [
  ['21', 'twenty-one', 'veintiuno'], ['345', 'three hundred and forty-five', 'trescientos cuarenta y cinco'], ['1,250', 'one thousand two hundred and fifty', 'mil doscientos cincuenta'],
  ['1995 (año)', 'nineteen ninety-five', 'mil novecientos noventa y cinco'], ['2026 (año)', 'twenty twenty-six', 'dos mil veintiséis'], ['0.5', 'zero point five', 'cero coma cinco'],
  ['1st', 'first', 'primero'], ['2nd', 'second', 'segundo'], ['3rd', 'third', 'tercero']
];

/* ── La hora ── [inglés, español] */
window.DATOS.HORA = [
  ['What time is it?', '¿Qué hora es?'], ['It\'s seven o\'clock.', 'Son las siete en punto.'], ['It\'s quarter past seven.', 'Son las siete y cuarto.'],
  ['It\'s half past seven.', 'Son las siete y media.'], ['It\'s quarter to eight.', 'Son las ocho menos cuarto.'], ['It\'s ten past seven.', 'Son las siete y diez.'],
  ['It\'s twenty to eight.', 'Son las ocho menos veinte.'], ['It\'s seven forty-five.', 'Son las siete cuarenta y cinco.'], ['at 9 am', 'a las 9 de la mañana'], ['at 9 pm', 'a las 9 de la noche']
];

/* ── Dinero ── [inglés, español] */
window.DATOS.DINERO = [
  ['How much is it?', '¿Cuánto cuesta?'], ['How much are they?', '¿Cuánto cuestan?'], ['It costs ten euros.', 'Cuesta diez euros.'],
  ['It\'s three euros fifty.', 'Son tres euros con cincuenta.'], ['Can I pay by card?', '¿Puedo pagar con tarjeta?'], ['Do you take cash?', '¿Aceptan efectivo?'],
  ['Keep the change.', 'Quédese con el cambio.'], ['That\'s too expensive.', 'Eso es demasiado caro.'], ['Is there a discount?', '¿Hay descuento?'], ['Can I have the bill, please?', '¿Me trae la cuenta, por favor?']
];
window.DATOS.MONEDAS = [
  ['€', 'euro', 'iúrou', 'euro', 'cent', 'sent', 'céntimo'],
  ['£', 'pound', 'páund', 'libra', 'pence', 'pens', 'penique'],
  ['$', 'dollar', 'dólar', 'dólar', 'cent', 'sent', 'centavo']
];

/* ── Wish ── [estructura, cuándo, inglés, español] */
window.DATOS.WISH = [
  ['wish + past simple', 'Algo del presente que te gustaría que fuera distinto', 'I wish I had more time.', 'Ojalá tuviera más tiempo.'],
  ['wish + were', 'Con be se usa were para todos', 'I wish I were taller.', 'Ojalá fuera más alto.'],
  ['wish + could', 'Una habilidad que te gustaría tener', 'I wish I could speak English well.', 'Ojalá pudiera hablar bien inglés.'],
  ['wish + past perfect', 'Algo del pasado que lamentas', 'I wish I had studied more.', 'Ojalá hubiera estudiado más.'],
  ['wish + would', 'Algo que te molesta y quieres que otro cambie', 'I wish you would stop shouting.', 'Ojalá dejaras de gritar.'],
  ['If only…', 'Igual que wish, pero más fuerte', 'If only I knew the answer!', '¡Si al menos supiera la respuesta!']
];
window.DATOS.WISH_EJ = [
  ['I wish I ___ more money. (tener, ahora)', 'had', ['have', 'would have'], 'Ojalá tuviera más dinero.'],
  ['I wish I ___ taller. (ser)', 'were', ['am', 'be'], 'Ojalá fuera más alto.'],
  ['I wish I ___ speak French. (poder)', 'could', ['can', 'would'], 'Ojalá pudiera hablar francés.'],
  ['I wish I ___ the exam last year. (aprobar, pasado)', 'had passed', ['passed', 'would pass'], 'Ojalá hubiera aprobado el examen el año pasado.'],
  ['I wish you ___ smoking. (dejar, me molesta)', 'would stop', ['stop', 'stopped'], 'Ojalá dejaras de fumar.'],
  ['I wish it ___ sunny today.', 'were', ['is', 'will be'], 'Ojalá hiciera sol hoy.'],
  ['I wish I ___ to the party yesterday.', 'had gone', ['went', 'go'], 'Ojalá hubiera ido a la fiesta ayer.'],
  ['If only I ___ her number!', 'knew', ['know', 'had know'], '¡Si al menos supiera su número!'],
  ['I wish I ___ so much last night.', 'hadn\'t eaten', ['didn\'t eat', 'don\'t eat'], 'Ojalá no hubiera comido tanto anoche.'],
  ['I wish my neighbours ___ so much noise.', 'wouldn\'t make', ['don\'t make', 'haven\'t made'], 'Ojalá mis vecinos no hicieran tanto ruido.'],
  ['I wish I ___ in London.', 'lived', ['live', 'will live'], 'Ojalá viviera en Londres.'],
  ['I wish I ___ that.', 'hadn\'t said', ['didn\'t say', 'won\'t say'], 'Ojalá no hubiera dicho eso.']
];

/* ── Condicionales ── [tipo, nombre, cuándo, estructura, inglés, español] */
window.DATOS.COND = [
  ['0', 'Zero conditional', 'Verdades generales y hechos', 'If + presente, presente', 'If you heat water, it boils.', 'Si calientas agua, hierve.'],
  ['1', 'First conditional', 'Algo posible en el futuro', 'If + presente, will + verbo', 'If it rains, I will stay at home.', 'Si llueve, me quedaré en casa.'],
  ['2', 'Second conditional', 'Algo imaginario o poco probable ahora', 'If + pasado, would + verbo', 'If I had more money, I would travel more.', 'Si tuviera más dinero, viajaría más.'],
  ['3', 'Third conditional', 'Algo imaginario en el pasado (ya no se puede cambiar)', 'If + had + participio, would have + participio', 'If I had studied, I would have passed.', 'Si hubiera estudiado, habría aprobado.'],
  ['M', 'Mixed conditional', 'Un pasado distinto con efecto en el presente', 'If + had + participio, would + verbo', 'If I had taken that job, I would be rich now.', 'Si hubiera aceptado ese trabajo, ahora sería rico.']
];
window.DATOS.COND_EXTRA = [
  ['unless', 'anléss', 'a menos que', 'I won\'t go unless you come.', 'No iré a menos que vengas.'],
  ['as long as', 'as long as', 'siempre que', 'You can stay as long as you are quiet.', 'Puedes quedarte siempre que estés callado.'],
  ['in case', 'in kéis', 'por si', 'Take an umbrella in case it rains.', 'Coge un paraguas por si llueve.']
];
window.DATOS.COND_EJ = [
  ['If you ___ ice, it melts.', 'heat', ['will heat', 'heated'], 'Si calientas hielo, se derrite.', '0'],
  ['If it rains tomorrow, I ___ at home.', 'will stay', ['stay', 'would stay'], 'Si llueve mañana, me quedaré en casa.', '1'],
  ['If I ___ rich, I would buy a boat.', 'were', ['am', 'will be'], 'Si fuera rico, me compraría un barco.', '2'],
  ['If I had known, I ___ you.', 'would have told', ['would tell', 'will tell'], 'Si lo hubiera sabido, te lo habría dicho.', '3'],
  ['If you ___ hard, you will pass.', 'study', ['studied', 'would study'], 'Si estudias mucho, aprobarás.', '1'],
  ['If I ___ you, I would accept the job.', 'were', ['am', 'had been'], 'Yo que tú, aceptaría el trabajo.', '2'],
  ['If she ___ the bus, she wouldn\'t have been late.', 'hadn\'t missed', ['didn\'t miss', 'doesn\'t miss'], 'Si no hubiera perdido el autobús, no habría llegado tarde.', '3'],
  ['If I had slept more, I ___ tired now.', 'wouldn\'t be', ['won\'t be', 'wouldn\'t have been'], 'Si hubiera dormido más, ahora no estaría cansado.', 'M'],
  ['If you mix red and blue, you ___ purple.', 'get', ['will got', 'would get'], 'Si mezclas rojo y azul, sale morado.', '0'],
  ['What ___ you do if you won the lottery?', 'would', ['will', 'do'], '¿Qué harías si ganaras la lotería?', '2'],
  ['I will call you if I ___ time.', 'have', ['will have', 'had'], 'Te llamaré si tengo tiempo.', '1'],
  ['We ___ the flight if we had left earlier.', 'wouldn\'t have missed', ['wouldn\'t miss', 'won\'t miss'], 'No habríamos perdido el vuelo si hubiéramos salido antes.', '3']
];

/* ── Comparativos y superlativos ── [adjetivo, pron., español, comparativo, pron., superlativo, pron.] */
window.DATOS.ADJ = [
  ['tall', 'tol', 'alto', 'taller', 'tóler', 'the tallest', 'de tólest'],
  ['short', 'short', 'bajo / corto', 'shorter', 'shórter', 'the shortest', 'de shórtest'],
  ['old', 'óuld', 'viejo', 'older', 'óulder', 'the oldest', 'di óuldest'],
  ['young', 'iang', 'joven', 'younger', 'iánguer', 'the youngest', 'de iánguest'],
  ['cheap', 'chíip', 'barato', 'cheaper', 'chíiper', 'the cheapest', 'de chíipest'],
  ['nice', 'náis', 'agradable / bonito', 'nicer', 'náiser', 'the nicest', 'de náisest'],
  ['big', 'big', 'grande', 'bigger', 'bíguer', 'the biggest', 'de bíguest'],
  ['hot', 'jot', 'caliente', 'hotter', 'jóter', 'the hottest', 'de jótest'],
  ['happy', 'jápi', 'feliz', 'happier', 'jápier', 'the happiest', 'de jápiest'],
  ['easy', 'íisi', 'fácil', 'easier', 'íisier', 'the easiest', 'di íisiest'],
  ['busy', 'bísi', 'ocupado', 'busier', 'bísier', 'the busiest', 'de bísiest'],
  ['expensive', 'ekspénsiv', 'caro', 'more expensive', 'mor ekspénsiv', 'the most expensive', 'de móust ekspénsiv'],
  ['beautiful', 'biútiful', 'precioso', 'more beautiful', 'mor biútiful', 'the most beautiful', 'de móust biútiful'],
  ['interesting', 'íntrestin', 'interesante', 'more interesting', 'mor íntrestin', 'the most interesting', 'de móust íntrestin'],
  ['difficult', 'dífikalt', 'difícil', 'more difficult', 'mor dífikalt', 'the most difficult', 'de móust dífikalt'],
  ['good', 'gud', 'bueno', 'better', 'béter', 'the best', 'de best'],
  ['bad', 'bad', 'malo', 'worse', 'uérs', 'the worst', 'de uérst'],
  ['far', 'far', 'lejos', 'further', 'férder', 'the furthest', 'de férdest']
];
window.DATOS.ADJ_REGLAS = [
  ['1 sílaba', '+er / +est', 'tall → taller → the tallest'],
  ['Acaba en -e', '+r / +st', 'nice → nicer → the nicest'],
  ['Consonante + vocal + consonante', 'dobla la última', 'big → bigger → the biggest'],
  ['Acaba en -y', 'y → ier / iest', 'happy → happier → the happiest'],
  ['2 sílabas o más', 'more / the most', 'expensive → more expensive → the most expensive'],
  ['Irregulares', 'se aprenden de memoria', 'good → better → the best']
];
window.DATOS.COMP_EJ = [
  ['Madrid is ___ than Valencia. (big)', 'bigger', ['biggest', 'more big'], 'Madrid es más grande que Valencia.'],
  ['This is ___ day of my life. (good)', 'the best', ['the better', 'the most good'], 'Este es el mejor día de mi vida.'],
  ['London is ___ than Madrid. (expensive)', 'more expensive', ['expensiver', 'most expensive'], 'Londres es más cara que Madrid.'],
  ['My brother is ___ than me. (young)', 'younger', ['youngest', 'more young'], 'Mi hermano es más joven que yo.'],
  ['Today is ___ day of the year. (hot)', 'the hottest', ['the hotest', 'the most hot'], 'Hoy es el día más caluroso del año.'],
  ['English is ___ than Chinese. (easy)', 'easier', ['easyer', 'more easy'], 'El inglés es más fácil que el chino.'],
  ['The weather is ___ than yesterday. (bad)', 'worse', ['badder', 'worst'], 'Hace peor tiempo que ayer.'],
  ['She is as tall ___ her sister.', 'as', ['than', 'that'], 'Ella es tan alta como su hermana.'],
  ['It\'s ___ city I have ever visited. (beautiful)', 'the most beautiful', ['the beautifullest', 'more beautiful'], 'Es la ciudad más bonita que he visitado.'],
  ['The train is ___ than the plane. (cheap)', 'cheaper', ['cheapest', 'more cheap'], 'El tren es más barato que el avión.'],
  ['This hotel is ___ from the beach. (far)', 'the furthest', ['the farest', 'the most far'], 'Este hotel es el más lejano de la playa.'],
  ['Monday is ___ day of the week. (busy)', 'the busiest', ['the busyest', 'the most busy'], 'El lunes es el día con más trabajo de la semana.']
];

/* ── Describir una imagen ── [inglés, español] */
window.DATOS.DESCRIBIR = [
  ['In this picture I can see…', 'En esta imagen veo…'], ['There is a…', 'Hay un / una… (uno)'], ['There are two…', 'Hay dos… (varios)'],
  ['In the middle', 'En el centro'], ['On the left', 'A la izquierda'], ['On the right', 'A la derecha'],
  ['At the top', 'Arriba'], ['In the foreground', 'En primer plano'], ['In the background', 'Al fondo'],
  ['It looks like…', 'Parece…'], ['He seems happy.', 'Él parece contento.'], ['They are probably on holiday.', 'Probablemente están de vacaciones.'],
  ['I think it is summer.', 'Creo que es verano.'], ['The man is reading a book.', 'El hombre está leyendo un libro.']
];
/* Escenas: cada hueco es [emoji, inglés, español] */
window.DATOS.ESCENAS = [
  { t: 'At the beach', es: 'En la playa', top: ['☁️', 'a cloud', 'una nube'], left: ['🌴', 'a palm tree', 'una palmera'], middle: ['🏖️', 'an umbrella', 'una sombrilla'], right: ['⛵', 'a boat', 'un barco'], bottom: ['🦀', 'a crab', 'un cangrejo'] },
  { t: 'In the city', es: 'En la ciudad', top: ['✈️', 'a plane', 'un avión'], left: ['🏢', 'a building', 'un edificio'], middle: ['🚌', 'a bus', 'un autobús'], right: ['🚲', 'a bike', 'una bici'], bottom: ['🐕', 'a dog', 'un perro'] },
  { t: 'In the living room', es: 'En el salón', top: ['🖼️', 'a picture', 'un cuadro'], left: ['🛋️', 'a sofa', 'un sofá'], middle: ['📺', 'a TV', 'una tele'], right: ['🪴', 'a plant', 'una planta'], bottom: ['🐈', 'a cat', 'un gato'] },
  { t: 'At the office', es: 'En la oficina', top: ['🕰️', 'a clock', 'un reloj'], left: ['🗄️', 'a filing cabinet', 'un archivador'], middle: ['💻', 'a laptop', 'un portátil'], right: ['☕', 'a cup of coffee', 'una taza de café'], bottom: ['🗺️', 'a map', 'un mapa'] },
  { t: 'At the airport', es: 'En el aeropuerto', top: ['🛫', 'a plane', 'un avión'], left: ['🧳', 'a suitcase', 'una maleta'], middle: ['🛂', 'passport control', 'el control de pasaportes'], right: ['🎫', 'a boarding pass', 'una tarjeta de embarque'], bottom: ['🛒', 'a trolley', 'un carrito'] }
];
window.DATOS.POSICIONES = [
  ['top', 'At the top', 'Arriba'], ['left', 'On the left', 'A la izquierda'], ['middle', 'In the middle', 'En el centro'],
  ['right', 'On the right', 'A la derecha'], ['bottom', 'In the foreground', 'En primer plano']
];

/* ── Pronunciación de palabras sueltas (para cualquier frase) ── */
window.DATOS.DICC = {
  i: 'ái', you: 'iú', he: 'ji', she: 'shi', it: 'it', we: 'uí', they: 'déi', me: 'mi', him: 'jim', her: 'jer', us: 'as', them: 'dem',
  my: 'mái', your: 'iór', his: 'jis', its: 'its', our: 'áuer', their: 'déer', mine: 'máin', yours: 'iórs', hers: 'jers', ours: 'áuers', theirs: 'déers',
  myself: 'maisélf', yourself: 'iorsélf', himself: 'jimsélf', herself: 'jersélf', itself: 'itsélf', ourselves: 'auersélvs', themselves: 'demsélvs',
  am: 'am', is: 'is', are: 'ar', was: 'uós', were: 'uér', been: 'bíin', being: 'bíin', do: 'du', does: 'das', did: 'did', done: 'dan',
  have: 'jav', has: 'jas', had: 'jad', will: 'uíl', would: 'uud', not: 'not', "don't": 'dóunt', "doesn't": 'dásent', "didn't": 'dídent',
  "isn't": 'ísent', "aren't": 'árent', "haven't": 'jávent', "hasn't": 'jásent', "hadn't": 'jádent', "won't": 'uóunt', "wouldn't": 'úudent',
  can: 'kan', could: 'kud', may: 'méi', might: 'máit', should: 'shud', must: 'mast', "can't": 'kant', "couldn't": 'kúdent', "shouldn't": 'shúdent', "mustn't": 'másent',
  "i'm": 'áim', "it's": 'its', "that's": 'dats', "what's": 'uáts', "let's": 'lets', "i'll": 'áil', "you're": 'iór', "he's": 'jis', "she's": 'shis', "they're": 'déer',
  a: 'a', an: 'an', the: 'de', to: 'tu', of: 'ov', in: 'in', on: 'on', at: 'at', for: 'for', from: 'from', with: 'uíz', by: 'bái', and: 'and', or: 'or', but: 'bat',
  if: 'if', than: 'dan', as: 'as', so: 'sóu', too: 'tu', very: 'véri', more: 'mor', most: 'móust', this: 'dis', that: 'dat', these: 'díis', those: 'dóus',
  there: 'déer', here: 'jíer', now: 'náu', then: 'den', only: 'óunli', all: 'ol', every: 'évri', some: 'sam', much: 'mach', many: 'méni', one: 'uán', two: 'tu',
  who: 'ju', what: 'uát', when: 'uén', where: 'uéer', why: 'uái', which: 'uích', whose: 'jus', how: 'jáu', time: 'táim', day: 'déi', turn: 'tern',
  yes: 'iés', no: 'nóu', please: 'plíis', thank: 'zank', thanks: 'zanks', o: 'ou', "o'clock": 'oklók', half: 'jaf', past: 'past', quarter: 'kuórter', pm: 'pi em', point: 'póint', first: 'ferst', second: 'sékond', third: 'zerd', hundred: 'jándred', thousand: 'záusand', million: 'mílion',
  euro: 'iúrou', euros: 'iúrous', cent: 'sent', cents: 'sents', pound: 'páund', pounds: 'páunds', pence: 'pens', dollar: 'dólar', dollars: 'dólars',
  boss: 'bos', name: 'néim', flight: 'fláit', late: 'léit', room: 'rum', prefer: 'prifér', phone: 'fóun', weekend: 'uíikend', drive: 'dráiv',
  rain: 'réin', later: 'léiter', rest: 'rest', wear: 'uéar', seat: 'síit', belt: 'belt', helmet: 'jélmet', swim: 'suím', window: 'uíndou',
  doctor: 'dóktor', young: 'iang', fast: 'fast', smoke: 'smóuk', eat: 'íit', sugar: 'shúguer', speak: 'spíik', chinese: 'chainíis', french: 'french',
  favourite: 'féivrit', actor: 'áktor', finish: 'fínish', hotel: 'joutél', sad: 'sad', colour: 'kálor', red: 'red', blue: 'blu', keys: 'kíis', key: 'kíi',
  meeting: 'míitin', born: 'born', july: 'chulái', monday: 'mándei', spain: 'spéin', table: 'téibol', home: 'jóum', beach: 'bíich', summer: 'sámer',
  morning: 'mórnin', bus: 'bas', pick: 'pik', up: 'ap', airport: 'éerport', birthday: 'bérzdei', night: 'náit', milk: 'milk', fridge: 'frich',
  picture: 'píkcher', wall: 'uól', work: 'uérk', happened: 'jápend', noon: 'nun', lunchtime: 'lánchtaim', madrid: 'madríd', car: 'kar', kitchen: 'kíchen',
  main: 'méin', street: 'stríit', door: 'dor', love: 'lav', loves: 'lavs', dog: 'dog', bag: 'bag', tail: 'téil', wags: 'uags', truth: 'truz', idea: 'aidía',
  house: 'jáus', big: 'big', call: 'kol', tonight: 'tunáit', mistake: 'mistéik', money: 'máni', decision: 'disíshon', plans: 'plans', friends: 'frends',
  dinner: 'díner', noise: 'nóis', effort: 'éfort', sense: 'sens', homework: 'jóumuerk', exercise: 'éksersais', dishes: 'díshis', business: 'bísnes',
  favour: 'féivor', best: 'best', laundry: 'lóndri', research: 'risérch', nothing: 'názin', good: 'gud', job: 'chob', bad: 'bad', small: 'smol',
  happy: 'jápi', tired: 'táierd', hungry: 'jángri', cold: 'kóuld', hot: 'jot', scared: 'skéerd', angry: 'ángri', pretty: 'príti', funny: 'fáni',
  important: 'impórtant', surprised: 'sorpráisd', excellent: 'ékselent', awful: 'óful', huge: 'jiúch', tiny: 'táini', thrilled: 'zríld', miserable: 'mízerabol',
  exhausted: 'igsósted', starving: 'stárvin', freezing: 'fríisin', boiling: 'bóilin', terrified: 'térifaid', furious: 'fiúrios', gorgeous: 'górchos',
  hilarious: 'jiléarios', essential: 'esénshal', amazed: 'améisd', wish: 'uish', taller: 'tóler', studied: 'stádid', shouting: 'sháutin',
  knew: 'niú', answer: 'ánser', english: 'ínglish', well: 'uél', stop: 'stop', water: 'uóter', boils: 'bóils', heat: 'jíit', stay: 'stéi',
  travel: 'trável', passed: 'past', taken: 'téiken', rich: 'rich', unless: 'anlés', come: 'kam', long: 'long', quiet: 'kuáiet', take: 'téik',
  umbrella: 'ambréla', case: 'kéis', rains: 'réins', ice: 'áis', melts: 'melts', tomorrow: 'tumórou', boat: 'bóut', known: 'nóun', told: 'tóuld',
  hard: 'jard', pass: 'pas', accept: 'aksépt', missed: 'mist', slept: 'slept', mix: 'miks', purple: 'pérpol', won: 'uán', lottery: 'lóteri',
  earlier: 'érlier', left: 'left', right: 'ráit', middle: 'mídol', top: 'top', foreground: 'fórgraund', background: 'bákgraund', see: 'síi',
  looks: 'luks', like: 'láik', seems: 'síims', probably: 'próbabli', holiday: 'jólidei', think: 'zink', man: 'man', reading: 'ríidin', book: 'buk',
  cloud: 'kláud', palm: 'pam', tree: 'tríi', crab: 'krab', plane: 'pléin', building: 'bíldin', bike: 'báik', sofa: 'sóufa',
  tv: 'ti vi', plant: 'plant', cat: 'kat', clock: 'klok', filing: 'fáilin', cabinet: 'kábinet', laptop: 'láptop', cup: 'kap', coffee: 'kófi', map: 'map',
  suitcase: 'sútkeis', passport: 'páspoort', control: 'kontróul', boarding: 'bórdin', trolley: 'tróli', city: 'síti', living: 'lívin',
  office: 'ófis', cost: 'kost', costs: 'kosts', card: 'kard', cash: 'kash', change: 'chéinch', expensive: 'ekspénsiv', discount: 'dískaunt', bill: 'bil', twenty: 'tuénti', valencia: 'valénsia', london: 'lándon', brother: 'bráder', life: 'láif', year: 'íer', today: 'tudéi', weather: 'uéder',
  yesterday: 'iésterdei', sister: 'síster', ever: 'éver', visited: 'vísitid', train: 'tréin', week: 'uíik', better: 'béter', worse: 'uérs', bigger: 'bíguer',
  younger: 'iánguer', hottest: 'jótest', easier: 'íisier', cheaper: 'chíiper', furthest: 'férdest', busiest: 'bísiest', beautiful: 'biútiful',
  everything: 'évrizin', neighbours: 'néibors', eaten: 'íiten', said: 'sed', lived: 'livd', gone: 'gon', party: 'párti', number: 'námber', sunny: 'sáni',
  exam: 'igsám',
  before: 'bifór', after: 'áfter', because: 'bikós', also: 'ólsou', example: 'igsámpol', lastly: 'lástli', last: 'last', cause: 'kos', effect: 'iféct',
  opinion: 'opínion', conclusion: 'konklúshon', sequence: 'síikuens', comparison: 'kompárison', addition: 'adíshon', illustration: 'ilastréishon',
  emphasis: 'émfasis', contrast: 'kóntrast', conditional: 'kondíshonal', mixed: 'mikst', present: 'présent', future: 'fiúcher', simple: 'símpol',
  continuous: 'kontíniuos', perfect: 'pérfekt', study: 'stádi', smoking: 'smóukin', live: 'liv'
};

/* ── Mi trabajo: agencia de viajes ── [inglés, pronunciación, español, emoji] */
window.DATOS.TURISMO = [
  ['travel agency', 'trável éichensi', 'agencia de viajes', '🏢'], ['customer', 'kástomer', 'cliente', '🧑‍💼'], ['booking', 'búkin', 'reserva', '🧾'],
  ['package holiday', 'pákich jólidei', 'viaje combinado', '📦'], ['flight', 'fláit', 'vuelo', '✈️'], ['return ticket', 'ritérn tíket', 'billete de ida y vuelta', '🎟️'],
  ['one-way ticket', 'uán uéi tíket', 'billete de ida', '➡️'], ['departure', 'dipárcher', 'salida', '🛫'], ['arrival', 'aráival', 'llegada', '🛬'],
  ['delay', 'diléi', 'retraso', '⏰'], ['layover', 'léiouver', 'escala', '🔁'], ['luggage', 'lágich', 'equipaje', '🧳'],
  ['hand luggage', 'jand lágich', 'equipaje de mano', '👜'], ['boarding pass', 'bórdin pas', 'tarjeta de embarque', '🎫'], ['passport', 'páspoort', 'pasaporte', '🛂'],
  ['visa', 'víisa', 'visado', '📄'], ['travel insurance', 'trável inshúrans', 'seguro de viaje', '🛡️'], ['accommodation', 'akomodéishon', 'alojamiento', '🏨'],
  ['double room', 'dábol rum', 'habitación doble', '🛏️'], ['half board', 'jaf bord', 'media pensión', '🍽️'], ['full board', 'ful bord', 'pensión completa', '🍱'],
  ['all-inclusive', 'ol inklúsiv', 'todo incluido', '🍹'], ['check-in', 'chek in', 'entrada / facturación', '🛎️'], ['check-out', 'chek áut', 'salida del hotel', '🚪'],
  ['deposit', 'dipósit', 'señal / depósito', '💳'], ['refund', 'ríifand', 'reembolso', '💸'], ['cancellation', 'kanseléishon', 'cancelación', '❌'],
  ['availability', 'aveilabíliti', 'disponibilidad', '📅'], ['itinerary', 'aitínerari', 'itinerario', '🗒️'], ['guided tour', 'gáidid tur', 'visita guiada', '🧭'],
  ['sightseeing', 'sáitsiin', 'hacer turismo', '📸'], ['destination', 'destinéishon', 'destino', '📍'], ['high season', 'jái síison', 'temporada alta', '☀️'],
  ['low season', 'lóu síison', 'temporada baja', '🍂'], ['car hire', 'kar jáier', 'alquiler de coche', '🚗'], ['cruise', 'krus', 'crucero', '🚢']
];
window.DATOS.TURISMO_FRASES = [
  ['How can I help you?', '¿En qué puedo ayudarle?'], ['Where would you like to go?', '¿Adónde le gustaría ir?'],
  ['When would you like to travel?', '¿Cuándo le gustaría viajar?'], ['How many people are travelling?', '¿Cuántas personas viajan?'],
  ['What is your budget?', '¿Cuál es su presupuesto?'], ['I can offer you a package holiday.', 'Le puedo ofrecer un viaje combinado.'],
  ['The price includes flights and hotel.', 'El precio incluye vuelos y hotel.'], ['Breakfast is included.', 'El desayuno está incluido.'],
  ['Your booking is confirmed.', 'Su reserva está confirmada.'], ['I will send you the itinerary by email.', 'Le enviaré el itinerario por correo.'],
  ['You need a valid passport.', 'Necesita un pasaporte válido.'], ['I recommend travel insurance.', 'Le recomiendo un seguro de viaje.'],
  ['There is a two-hour layover in London.', 'Hay una escala de dos horas en Londres.'], ['Unfortunately, the flight is fully booked.', 'Lamentablemente, el vuelo está completo.'],
  ['Would you like a refund or a new date?', '¿Prefiere un reembolso o una nueva fecha?'], ['Have a nice trip!', '¡Buen viaje!']
];

/* ── Mi trabajo: territorio y medio ambiente ── [inglés, pronunciación, español, emoji] */
window.DATOS.TERRITORIO = [
  ['environment', 'enváironment', 'medio ambiente', '🌍'], ['land use', 'land iús', 'uso del suelo', '🗺️'], ['land planning', 'land plánin', 'ordenación del territorio', '📐'],
  ['urban planning', 'érban plánin', 'planeamiento urbanístico', '🏙️'], ['zoning', 'zóunin', 'zonificación', '🧩'], ['rural area', 'rúral éria', 'zona rural', '🌾'],
  ['protected area', 'protékted éria', 'espacio protegido', '🛡️'], ['landscape', 'lándskeip', 'paisaje', '🏞️'], ['river basin', 'ríver béisin', 'cuenca hidrográfica', '💧'],
  ['flood risk', 'flad risk', 'riesgo de inundación', '🌊'], ['wildfire', 'uáildfaier', 'incendio forestal', '🔥'], ['drought', 'dráut', 'sequía', '🏜️'],
  ['biodiversity', 'baiodaivérsiti', 'biodiversidad', '🦋'], ['habitat', 'jábitat', 'hábitat', '🪺'], ['wetland', 'uétland', 'humedal', '🦆'],
  ['forest', 'fórest', 'bosque', '🌲'], ['soil', 'sóil', 'suelo (tierra)', '🟫'], ['water resources', 'uóter risórsis', 'recursos hídricos', '🚰'],
  ['climate change', 'kláimet chéinch', 'cambio climático', '🌡️'], ['emissions', 'imíshons', 'emisiones', '🏭'], ['renewable energy', 'rinúabol énerchi', 'energía renovable', '🔋'],
  ['sustainability', 'sosteinabíliti', 'sostenibilidad', '🌱'], ['waste', 'uéist', 'residuos', '🗑️'], ['recycling', 'risáiklin', 'reciclaje', '♻️'],
  ['environmental impact assessment', 'enváironmental ímpakt asésment', 'evaluación de impacto ambiental', '📋'], ['report', 'ripórt', 'informe', '📄'],
  ['map', 'map', 'mapa', '🧭'], ['layer', 'léier', 'capa (SIG)', '🗂️'], ['GIS', 'chi ai es', 'SIG (sistema de información geográfica)', '💻'],
  ['survey', 'sérvei', 'estudio / trabajo de campo', '📏'], ['stakeholder', 'stéikjoulder', 'parte interesada', '🧑‍🤝‍🧑'], ['public consultation', 'páblik konsaltéishon', 'consulta pública', '📢'],
  ['permit', 'pérmit', 'licencia / permiso', '🪪'], ['regulation', 'reguléishon', 'normativa', '⚖️'], ['deadline', 'dédlain', 'plazo', '📆'],
  ['infrastructure', 'ínfrastrakcher', 'infraestructura', '🛣️']
];
window.DATOS.TERRITORIO_FRASES = [
  ['I work as a land planning consultant.', 'Trabajo como consultor de ordenación del territorio.'], ['This area is environmentally protected.', 'Esta zona está protegida ambientalmente.'],
  ['We need an environmental impact assessment.', 'Necesitamos una evaluación de impacto ambiental.'], ['The project affects a protected area.', 'El proyecto afecta a un espacio protegido.'],
  ['There is a high flood risk near the river.', 'Hay un riesgo alto de inundación cerca del río.'], ['Let me show you the map.', 'Déjame enseñarte el mapa.'],
  ['I am adding a new layer in GIS.', 'Estoy añadiendo una capa nueva en el SIG.'], ['The report is due on Friday.', 'El informe se entrega el viernes.'],
  ['We have to follow the regulations.', 'Tenemos que cumplir la normativa.'], ['The public consultation starts next month.', 'La consulta pública empieza el mes que viene.'],
  ['Land use must be sustainable.', 'El uso del suelo debe ser sostenible.'], ['Climate change increases the risk of wildfires.', 'El cambio climático aumenta el riesgo de incendios.']
];
Object.assign(window.DATOS.DICC, {
  travelling: 'trávelin', budget: 'báchet', offer: 'ófer', package: 'pákich', includes: 'inklúuds', flights: 'fláits', breakfast: 'brékfast',
  included: 'inklúudid', confirmed: 'konférmd', send: 'send', email: 'íimeil', need: 'níid', valid: 'válid', recommend: 'rekoménd', insurance: 'inshúrans',
  unfortunately: 'anfórchunetli', fully: 'fúli', booked: 'bukt', new: 'niú', date: 'déit', nice: 'náis', trip: 'trip', help: 'jelp', go: 'góu',
  people: 'pípol', price: 'práis', hotel: 'joutél', consultant: 'konsáltant', environmentally: 'enviranméntali', protected: 'protékted', project: 'próchekt',
  affects: 'aféktz', area: 'éria', high: 'jái', near: 'níer', river: 'ríver', show: 'shóu', adding: 'ádin', due: 'diú', friday: 'fráidei', follow: 'fólou',
  regulations: 'reguléishons', next: 'nekst', month: 'manz', land: 'land', use: 'iús', sustainable: 'sostéinabol', increases: 'inkríisis', wildfires: 'uáildfaiers',
  hour: 'áuer', risk: 'risk', flood: 'flad', layer: 'léier', gis: 'chi ai es', public: 'páblik', consultation: 'konsaltéishon', starts: 'starts', climate: 'kláimet'
});

/* ── Photo Speaking Lab: plantilla universal para describir fotos ── */
window.DATOS.FOTO_PASOS = [
  { t: 'Introduction', es: 'Presenta la foto', clave: ['in this picture', 'in this photo', 'this photograph', 'i can see', 'the picture'], frases: [
    ['In this picture, I can see…', 'En esta imagen veo…'], ['This photograph shows…', 'Esta fotografía muestra…'],
    ['In this photo, there is…', 'En esta foto hay…'], ['The picture was taken in…', 'La foto se hizo en…']] },
  { t: 'People and objects', es: 'Personas y cosas', clave: ['there is', 'there are', 'wearing', 'i can also see', 'main objects'], frases: [
    ['There is a man and a woman.', 'Hay un hombre y una mujer.'], ['There are several people.', 'Hay varias personas.'],
    ['They are wearing…', 'Llevan puesto…'], ['I can also see…', 'También veo…'], ['The main objects are…', 'Los objetos principales son…']] },
  { t: 'Location', es: 'El lugar', clave: ['countryside', 'beach', 'city', 'on holiday', 'place'], frases: [
    ['They are in the countryside.', 'Están en el campo.'], ['They are at the beach.', 'Están en la playa.'], ['They are in a city.', 'Están en una ciudad.'],
    ['They seem to be on holiday.', 'Parece que están de vacaciones.'], ['It looks like a beautiful place.', 'Parece un sitio precioso.']] },
  { t: 'Position', es: 'Dónde está cada cosa', clave: ['foreground', 'background', 'on the left', 'on the right', 'in the middle', 'at the top', 'at the bottom'], frases: [
    ['In the foreground…', 'En primer plano…'], ['In the background…', 'Al fondo…'], ['On the left…', 'A la izquierda…'], ['On the right…', 'A la derecha…'],
    ['In the middle…', 'En el centro…'], ['At the top…', 'Arriba…'], ['At the bottom…', 'Abajo…']] },
  { t: 'Actions', es: 'Qué está pasando', clave: ['walking', 'sitting', 'talking', 'enjoying', 'looking at', 'having'], frases: [
    ['They are walking…', 'Están caminando…'], ['They are sitting…', 'Están sentados…'], ['They are talking…', 'Están hablando…'],
    ['They are enjoying…', 'Están disfrutando…'], ['They are looking at…', 'Están mirando…'], ['They seem to be having fun.', 'Parece que se lo están pasando bien.']] },
  { t: 'Details and atmosphere', es: 'Detalles y ambiente', clave: ['weather', 'looks', 'peaceful', 'atmosphere', 'landscape', 'colourful'], frases: [
    ['The weather looks sunny.', 'Parece que hace sol.'], ['The place looks peaceful.', 'El lugar parece tranquilo.'], ['There are beautiful mountains.', 'Hay montañas preciosas.'],
    ['The atmosphere seems relaxing.', 'El ambiente parece relajante.'], ['The landscape is amazing.', 'El paisaje es impresionante.'], ['Everything looks very colourful.', 'Todo parece muy colorido.']] },
  { t: 'Opinion and hypothesis', es: 'Opinión e hipótesis', clave: ['i think', 'maybe', 'might', 'i imagine', 'in my opinion', 'probably'], frases: [
    ['I think they are happy.', 'Creo que están contentos.'], ['Maybe they are travelling.', 'Quizás están viajando.'], ['They might be on holiday.', 'Puede que estén de vacaciones.'],
    ['I imagine they are enjoying the moment.', 'Me imagino que están disfrutando del momento.'], ['In my opinion, it is a beautiful place.', 'En mi opinión, es un sitio precioso.']] },
  { t: 'Conclusion', es: 'Conclusión', clave: ['overall', 'i really like', 'i would love', 'reminds me', 'wonderful'], frases: [
    ['Overall, it is a beautiful photograph.', 'En general, es una fotografía preciosa.'], ['I really like this picture because…', 'Me gusta mucho esta imagen porque…'],
    ['I would love to visit this place.', 'Me encantaría visitar este sitio.'], ['It reminds me of…', 'Me recuerda a…'], ['I think it is a wonderful experience.', 'Creo que es una experiencia maravillosa.']] }
];
/* Cinco modelos: cada uno es una lista de frases [inglés, español] */
window.DATOS.FOTO_MODELOS = [
  { t: 'Travel', em: '🚙', frases: [['In this picture, I can see two people travelling.', 'En esta imagen veo a dos personas viajando.'], ['They are sitting in a jeep.', 'Están sentados en un todoterreno.'],
    ['In the background, there are beautiful mountains and green trees.', 'Al fondo hay montañas preciosas y árboles verdes.'], ['The weather looks cloudy.', 'Parece que está nublado.'],
    ['I think they are enjoying their holidays.', 'Creo que están disfrutando de sus vacaciones.'], ['It looks like an amazing experience.', 'Parece una experiencia increíble.']] },
  { t: 'City', em: '🏙️', frases: [['In this picture, I can see a beautiful city.', 'En esta imagen veo una ciudad preciosa.'], ['There are several people walking in the street.', 'Hay varias personas caminando por la calle.'],
    ['On the left, there is a café.', 'A la izquierda hay una cafetería.'], ['In the background, I can see some old buildings.', 'Al fondo veo algunos edificios antiguos.'],
    ['The weather looks nice.', 'Parece que hace buen tiempo.'], ['I would love to visit this place.', 'Me encantaría visitar este sitio.']] },
  { t: 'Food', em: '🍽️', frases: [['In this picture, I can see a table with different dishes.', 'En esta imagen veo una mesa con platos distintos.'], ['There is a lot of food.', 'Hay mucha comida.'],
    ['The dishes look delicious.', 'Los platos tienen una pinta deliciosa.'], ['Maybe the people are having lunch together.', 'Quizás la gente está comiendo junta.'], ['I think it is a nice restaurant.', 'Creo que es un restaurante agradable.']] },
  { t: 'Nature', em: '🏞️', frases: [['In this picture, I can see a beautiful landscape.', 'En esta imagen veo un paisaje precioso.'], ['There are mountains, trees and a lake.', 'Hay montañas, árboles y un lago.'],
    ['In the background, there are some clouds.', 'Al fondo hay algunas nubes.'], ['The place looks peaceful and relaxing.', 'El lugar parece tranquilo y relajante.'], ['I would like to visit this place.', 'Me gustaría visitar este sitio.']] },
  { t: 'People', em: '👫', frases: [['In this picture, I can see some friends spending time together.', 'En esta imagen veo a unos amigos pasando tiempo juntos.'], ['They are talking and laughing.', 'Están hablando y riendo.'],
    ['They look very happy.', 'Parecen muy contentos.'], ['Maybe they are celebrating something.', 'Quizás están celebrando algo.'], ['I think they are having a great time.', 'Creo que se lo están pasando genial.']] }
];
window.DATOS.FOTO_CONECTORES = [['and', 'y'], ['but', 'pero'], ['because', 'porque'], ['also', 'también'], ['so', 'así que'], ['however', 'sin embargo'],
  ['although', 'aunque'], ['maybe', 'quizás'], ['for example', 'por ejemplo'], ['overall', 'en general']];
window.DATOS.FOTO_VOCAB = [
  ['People', 'Personas', [['man', 'hombre'], ['woman', 'mujer'], ['child', 'niño'], ['couple', 'pareja'], ['friends', 'amigos'], ['family', 'familia']]],
  ['Places', 'Lugares', [['city', 'ciudad'], ['countryside', 'campo'], ['beach', 'playa'], ['mountain', 'montaña'], ['restaurant', 'restaurante'], ['street', 'calle']]],
  ['Nature', 'Naturaleza', [['trees', 'árboles'], ['clouds', 'nubes'], ['sky', 'cielo'], ['river', 'río'], ['lake', 'lago'], ['forest', 'bosque']]],
  ['Actions', 'Acciones', [['walking', 'caminando'], ['sitting', 'sentado'], ['talking', 'hablando'], ['smiling', 'sonriendo'], ['travelling', 'viajando']]],
  ['Feelings', 'Sentimientos', [['happy', 'contento'], ['excited', 'emocionado'], ['relaxed', 'relajado'], ['surprised', 'sorprendido'], ['tired', 'cansado']]],
  ['Weather', 'Tiempo', [['sunny', 'soleado'], ['cloudy', 'nublado'], ['rainy', 'lluvioso'], ['windy', 'ventoso'], ['foggy', 'con niebla']]],
  ['Adjectives', 'Adjetivos', [['beautiful', 'precioso'], ['amazing', 'increíble'], ['peaceful', 'tranquilo'], ['crowded', 'abarrotado'], ['colourful', 'colorido']]]
];
window.DATOS.FOTO_NIVELES = [
  ['A2', 'Descripción básica', 'Frases sencillas, present simple y continuous, there is / there are, posiciones y acciones. Objetivo: describir lo que se ve.'],
  ['B1', 'Descripción desarrollada', 'Conectar ideas, describir ambientes, dar tu opinión, hipótesis sencillas y comparaciones. Objetivo: una descripción coherente y natural.'],
  ['B2', 'Descripción avanzada', 'Detalles, especulación, comparaciones complejas, interpretar situaciones y emociones. Objetivo: hablar 1–2 minutos con fluidez.']
];
Object.assign(window.DATOS.DICC, {
  photograph: 'fóutograf', photo: 'fóutou', shows: 'shóus', taken: 'téiken', woman: 'úuman', several: 'séveral', wearing: 'uéarin', also: 'ólsou', objects: 'óbchekts',
  countryside: 'kántrisaid', seem: 'síim', beautiful: 'biútiful', place: 'pléis', bottom: 'bótom', walking: 'uókin', sitting: 'sítin', talking: 'tókin',
  enjoying: 'enchóiin', looking: 'lúkin', having: 'jávin', fun: 'fan', sunny: 'sáni', peaceful: 'píisful', mountains: 'máuntens', atmosphere: 'átmosfier',
  relaxing: 'riláksin', landscape: 'lándskeip', amazing: 'améisin', everything: 'évrizin', colourful: 'kálorful', happy: 'jápi', travelling: 'trávelin',
  imagine: 'imáchin', moment: 'móument', opinion: 'opínion', overall: 'ouverról', really: 'ríili', visit: 'vísit', reminds: 'rimáinds', wonderful: 'uánderful',
  experience: 'ekspíriens', people: 'pípol', jeep: 'chíip', green: 'gríin', trees: 'tríis', cloudy: 'kláudi', holidays: 'jólideis', café: 'kaféi',
  some: 'sam', buildings: 'bíldins', nice: 'náis', different: 'díferent', dishes: 'díshis', lot: 'lot', food: 'fúud', delicious: 'dilíshos', lunch: 'lanch',
  together: 'tuguéder', restaurant: 'réstorant', lake: 'léik', clouds: 'kláuds', spending: 'spéndin', laughing: 'láfin', celebrating: 'sélebreitin',
  something: 'sámzin', great: 'gréit', although: 'oldóu', however: 'jauéver', maybe: 'méibi', child: 'cháild', couple: 'kápol', family: 'fámili',
  mountain: 'máunten', sky: 'skái', smiling: 'smáilin', excited: 'iksáitid', relaxed: 'rilákst', rainy: 'réini', windy: 'uíndi', foggy: 'fógui',
  crowded: 'kráudid', introduction: 'introdákshon', actions: 'ákshons', details: 'díteils', location: 'loukéishon', position: 'posíshon', hypothesis: 'jaipózesis',
  feelings: 'fíilins', places: 'pléisis', nature: 'néicher', adjectives: 'áchektivs'
});

/* ── Verb families: un verbo + muchas partículas ──
   Cada combinación: [inglés, español, ejemplo, ejemplo en español]
   En el ejemplo, {verbo} marca el verbo y [partícula] la partícula (para los ejercicios). */
window.DATOS.FAMILIAS = [
  { v: 'get', es: 'conseguir · llegar · ponerse', c: [
    ['get up', 'levantarse', 'I {get} [up] at seven.', 'Me levanto a las siete.'],
    ['get on', 'subirse (bus, tren)', '{Get} [on] the bus here.', 'Súbete al autobús aquí.'],
    ['get off', 'bajarse', 'We {get} [off] at the next stop.', 'Nos bajamos en la próxima parada.'],
    ['get in', 'subirse (a un coche)', '{Get} [in] the car, please.', 'Sube al coche, por favor.'],
    ['get out', 'salir', '{Get} [out] of the water!', '¡Sal del agua!'],
    ['get back', 'volver', 'I {get} [back] home at six.', 'Vuelvo a casa a las seis.'],
    ['get along', 'llevarse bien', 'I {get} [along] with my boss.', 'Me llevo bien con mi jefe.'],
    ['get over', 'superar', 'She {got} [over] the flu.', 'Ella superó la gripe.'],
    ['get rid of', 'deshacerse de', 'I want to {get} rid of this sofa.', 'Quiero deshacerme de este sofá.'],
    ['get tired', 'cansarse', 'I {get} tired easily.', 'Me canso fácilmente.'],
    ['get lost', 'perderse', 'We {got} lost in London.', 'Nos perdimos en Londres.'],
    ['get married', 'casarse', 'They {got} married in May.', 'Se casaron en mayo.'],
    ['get better', 'mejorar', 'The weather is {getting} better.', 'El tiempo está mejorando.']] },
  { v: 'let', es: 'dejar · permitir', c: [
    ['let me know', 'avísame', '{Let} me know when you arrive.', 'Avísame cuando llegues.'],
    ['let go', 'soltar', '{Let} go of my hand.', 'Suelta mi mano.'],
    ['let in', 'dejar entrar', 'Please {let} the dog [in].', 'Por favor, deja entrar al perro.'],
    ['let out', 'dejar salir', '{Let} the cat [out].', 'Deja salir al gato.'],
    ['let down', 'decepcionar', 'Don\'t {let} me [down].', 'No me decepciones.'],
    ['let\'s', 'vamos a…', 'Let\'s go to the beach!', '¡Vamos a la playa!']] },
  { v: 'take', es: 'coger · llevar', c: [
    ['take off', 'quitarse / despegar', '{Take} [off] your shoes.', 'Quítate los zapatos.'],
    ['take out', 'sacar', '{Take} [out] the rubbish.', 'Saca la basura.'],
    ['take care of', 'cuidar de', 'I {take} care of my mother.', 'Cuido de mi madre.'],
    ['take place', 'tener lugar', 'The meeting {takes} place on Monday.', 'La reunión es el lunes.'],
    ['take a photo', 'hacer una foto', 'Can you {take} a photo of us?', '¿Nos haces una foto?'],
    ['take time', 'llevar tiempo', 'Learning English {takes} time.', 'Aprender inglés lleva tiempo.'],
    ['take part in', 'participar en', 'I {took} part in the project.', 'Participé en el proyecto.']] },
  { v: 'put', es: 'poner', c: [
    ['put on', 'ponerse (ropa)', '{Put} [on] your coat.', 'Ponte el abrigo.'],
    ['put off', 'aplazar', 'We {put} [off] the meeting.', 'Aplazamos la reunión.'],
    ['put away', 'guardar', '{Put} [away] your phone.', 'Guarda el móvil.'],
    ['put up with', 'aguantar', 'I can\'t {put} up with the noise.', 'No aguanto el ruido.'],
    ['put down', 'dejar (sobre algo)', '{Put} [down] the box.', 'Deja la caja.']] },
  { v: 'look', es: 'mirar', c: [
    ['look for', 'buscar', 'I am {looking} [for] my keys.', 'Estoy buscando mis llaves.'],
    ['look after', 'cuidar', 'Can you {look} [after] my dog?', '¿Puedes cuidar de mi perro?'],
    ['look up', 'buscar (información)', '{Look} [up] the word online.', 'Busca la palabra en internet.'],
    ['look out', '¡cuidado!', '{Look} [out]! A car!', '¡Cuidado! ¡Un coche!'],
    ['look forward to', 'tener ganas de', 'I {look} forward to the trip.', 'Tengo ganas del viaje.'],
    ['look like', 'parecerse a', 'You {look} [like] your father.', 'Te pareces a tu padre.']] },
  { v: 'go', es: 'ir', c: [
    ['go out', 'salir', 'Let\'s {go} [out] tonight.', 'Salgamos esta noche.'],
    ['go back', 'volver', 'I want to {go} [back] to Italy.', 'Quiero volver a Italia.'],
    ['go on', 'continuar', '{Go} [on], please.', 'Continúa, por favor.'],
    ['go away', 'irse / marcharse', 'Please {go} [away].', 'Vete, por favor.'],
    ['go ahead', 'adelante', 'Can I sit here? {Go} [ahead].', '¿Me puedo sentar? Adelante.']] },
  { v: 'come', es: 'venir', c: [
    ['come back', 'volver', '{Come} [back] soon!', '¡Vuelve pronto!'],
    ['come in', 'entrar / pasar', '{Come} [in], please.', 'Pasa, por favor.'],
    ['come on', '¡venga!', '{Come} [on], we are late!', '¡Venga, que llegamos tarde!'],
    ['come up with', 'ocurrírsele (una idea)', 'She {came} up with a great idea.', 'Se le ocurrió una idea genial.'],
    ['come across', 'encontrarse con', 'I {came} [across] an old photo.', 'Me encontré una foto antigua.']] },
  { v: 'turn', es: 'girar', c: [
    ['turn on', 'encender', '{Turn} [on] the light.', 'Enciende la luz.'],
    ['turn off', 'apagar', '{Turn} [off] your phone.', 'Apaga el móvil.'],
    ['turn up', 'subir (el volumen)', '{Turn} [up] the music.', 'Sube la música.'],
    ['turn down', 'rechazar / bajar', 'He {turned} [down] the job.', 'Rechazó el trabajo.'],
    ['turn into', 'convertirse en', 'The rain {turned} [into] snow.', 'La lluvia se convirtió en nieve.']] },
  { v: 'give', es: 'dar', c: [
    ['give up', 'rendirse / dejar', 'Don\'t {give} [up]!', '¡No te rindas!'],
    ['give back', 'devolver', '{Give} me [back] my pen.', 'Devuélveme el boli.'],
    ['give away', 'regalar', 'I {gave} [away] my old clothes.', 'Regalé mi ropa vieja.']] },
  { v: 'bring', es: 'traer', c: [
    ['bring up', 'criar / sacar un tema', 'She {brought} [up] three children.', 'Crió a tres hijos.'],
    ['bring back', 'devolver / traer de vuelta', 'Please {bring} [back] my book.', 'Por favor, devuélveme el libro.']] }
];
/* Qué suele añadir cada partícula */
window.DATOS.PARTICULAS = [
  ['up', 'completar, subir o aparecer', ['get up', 'give up', 'pick up', 'look up', 'turn up', 'grow up', 'hurry up', 'wake up', 'show up', 'set up']],
  ['off', 'quitar, apagar o salir', ['take off', 'turn off', 'get off', 'put off']],
  ['on', 'encender, poner o seguir', ['turn on', 'put on', 'get on', 'go on', 'come on']],
  ['out', 'hacia fuera', ['get out', 'take out', 'go out', 'look out', 'let out', 'find out']],
  ['back', 'volver o devolver', ['get back', 'go back', 'come back', 'give back', 'bring back']],
  ['down', 'bajar o rechazar', ['turn down', 'put down', 'sit down', 'let down', 'calm down']],
  ['in', 'hacia dentro', ['get in', 'come in', 'let in']],
  ['away', 'alejarse o quitar de en medio', ['go away', 'put away', 'give away']]
];
Object.assign(window.DATOS.DICC, {
  stop: 'stop', water: 'uóter', along: 'alóng', over: 'óuver', rid: 'rid', flu: 'flu', easily: 'íisili', lost: 'lost', married: 'márid', getting: 'guétin',
  arrive: 'aráiv', hand: 'jand', down: 'dáun', out: 'áut', back: 'bak', away: 'auéi', ahead: 'ajéd', across: 'akrós', into: 'íntu', off: 'of',
  shoes: 'shúus', rubbish: 'rábish', care: 'kéar', mother: 'máder', takes: 'téiks', took: 'tuk', part: 'part', coat: 'kóut', noise: 'nóis', box: 'boks',
  word: 'uérd', online: 'onláin', forward: 'fóruard', father: 'fáder', tonight: 'tunáit', italy: 'ítali', sit: 'sit', soon: 'sun', late: 'léit', came: 'kéim',
  idea: 'aidía', old: 'óuld', light: 'láit', music: 'miúsik', turned: 'ternd', snow: 'snóu', pen: 'pen', gave: 'guéiv', clothes: 'klóuds',
  brought: 'brot', children: 'chíldren', book: 'buk', grow: 'gróu', hurry: 'jári', wake: 'uéik', set: 'set', find: 'fáind', calm: 'kalm', cat: 'kat'
});

/* ── Direcciones ── */
window.DATOS.DIR_VOCAB = [
  ['turn left', 'gira a la izquierda', '⬅️'], ['turn right', 'gira a la derecha', '➡️'], ['go straight on', 'sigue recto', '⬆️'],
  ['go back', 'vuelve atrás', '↩️'], ['cross the street', 'cruza la calle', '🚶'], ['at the corner', 'en la esquina', '📐'],
  ['traffic lights', 'semáforo', '🚦'], ['roundabout', 'rotonda', '🔄'], ['crossroads', 'cruce', '➕'],
  ['the first street', 'la primera calle', '1️⃣'], ['the second street', 'la segunda calle', '2️⃣'], ['at the end of the street', 'al final de la calle', '🔚'],
  ['next to', 'al lado de', '↔️'], ['opposite', 'enfrente de', '🔃'], ['between', 'entre', '⏸️'],
  ['behind', 'detrás de', '🔙'], ['in front of', 'delante de', '🔜'], ['near', 'cerca', '📍'], ['far', 'lejos', '🗺️'], ['on foot', 'a pie', '👣']
];
window.DATOS.DIR_PREGUNTAR = [
  ['Excuse me, how can I get to the station?', 'Perdone, ¿cómo llego a la estación?'], ['Where is the nearest pharmacy?', '¿Dónde está la farmacia más cercana?'],
  ['Is it far from here?', '¿Está lejos de aquí?'], ['How long does it take on foot?', '¿Cuánto se tarda a pie?'],
  ['Could you show me on the map?', '¿Me lo podría enseñar en el mapa?'], ['Sorry, I am lost.', 'Perdone, me he perdido.'], ['Is there a bank near here?', '¿Hay un banco cerca de aquí?']
];
window.DATOS.DIR_DAR = [
  ['Go straight on.', 'Siga recto.'], ['Turn left at the traffic lights.', 'Gire a la izquierda en el semáforo.'],
  ['Take the second street on the right.', 'Coja la segunda calle a la derecha.'], ['Cross the street.', 'Cruce la calle.'],
  ['At the roundabout, take the first exit.', 'En la rotonda, coja la primera salida.'], ['It is on your left.', 'Está a su izquierda.'],
  ['It is next to the bank.', 'Está al lado del banco.'], ['It is opposite the church.', 'Está enfrente de la iglesia.'],
  ['It is about five minutes on foot.', 'Está a unos cinco minutos a pie.'], ['You can\'t miss it.', 'No tiene pérdida.']
];
/* Mapa: dos filas de edificios con la calle en medio. [emoji, inglés, español con artículo] */
window.DATOS.DIR_MAPA = {
  arriba: [['🏦', 'the bank', 'el banco'], ['☕', 'the café', 'la cafetería'], ['⛪', 'the church', 'la iglesia']],
  abajo: [['💊', 'the pharmacy', 'la farmacia'], ['🏨', 'the hotel', 'el hotel'], ['🚉', 'the station', 'la estación']]
};
Object.assign(window.DATOS.DICC, {
  straight: 'stréit', cross: 'kros', corner: 'kórner', traffic: 'tráfik', lights: 'láits', roundabout: 'ráundabaut', crossroads: 'krósrouds',
  end: 'end', opposite: 'óposit', between: 'bitwíin', behind: 'bijáind', front: 'frant', near: 'níer', far: 'far', foot: 'fut', excuse: 'ikskiús',
  station: 'stéishon', nearest: 'níerest', pharmacy: 'fármasi', take: 'téik', long: 'long', does: 'das', could: 'kud', show: 'shóu',
  sorry: 'sóri', bank: 'bank', church: 'cherch', exit: 'éksit', minutes: 'mínits', about: 'abáut', five: 'fáiv', miss: 'mis', street: 'stríit',
  left: 'left', right: 'ráit', turn: 'tern', café: 'kaféi', hotel: 'joutél', where: 'uéer', how: 'jáu', here: 'jíer', your: 'iór'
});

/* ════════ Rediseño: emojis para que cada carta tenga su dibujo ════════ */
window.DATOS.EM = {
  qw: { who: '🧑', what: '❓', when: '📅', where: '📍', why: '🤔', which: '👆', whose: '🔑', how: '🛠️' },
  modal: { can: '💪', could: '🙏', may: '🚪', might: '🌦️', should: '💡', must: '⛔' },
  phrasal: { 'get up': '🛏️', 'wake up': '⏰', 'get on': '🚌', 'get off': '🚏', 'get back': '↩️', 'get along': '🤝', 'give up': '🏳️', 'find out': '🔍',
    'figure out': '🧠', 'look for': '🔦', 'look after': '👶', 'look forward to': '🤩', 'turn on': '💡', 'turn off': '🌑', 'turn down': '🙅', 'pick up': '🚗',
    'put on': '🧥', 'take off': '🛫', 'try on': '👗', 'come back': '🔙', 'go out': '🎉', 'hang out': '🍻', 'show up': '🙋', 'break up': '💔',
    'run out of': '🪫', 'set up': '🛠️', 'work out': '🏋️', 'calm down': '🧘', 'hurry up': '🏃', 'sit down': '🪑',
    'get in': '🚗', 'get out': '🚪', 'get over': '💪', 'get rid of': '🗑️', 'get tired': '😩', 'get lost': '🧭', 'get married': '💍', 'get better': '📈',
    'let me know': '📲', 'let go': '🎈', 'let in': '🚪', 'let out': '🐈', 'let down': '😞', 'let\'s': '👉', 'take out': '🗑️', 'take care of': '🤲',
    'take place': '📍', 'take a photo': '📸', 'take time': '⏳', 'take part in': '🙋', 'put off': '📆', 'put away': '🗄️', 'put up with': '😤', 'put down': '📦',
    'look up': '🔎', 'look out': '⚠️', 'look like': '👨‍👦', 'go back': '🔙', 'go on': '▶️', 'go away': '👋', 'go ahead': '✅', 'come in': '🚪', 'come on': '📣',
    'come up with': '💡', 'come across': '🖼️', 'turn up': '🔊', 'turn into': '🦋', 'give back': '🔁', 'give away': '🎁', 'bring up': '👶', 'bring back': '📚' },
  makedo: { mistake: '❌', money: '💰', decision: '⚖️', plans: '📅', friends: '👫', dinner: '🍝', noise: '📢', call: '📞', effort: '💪', sense: '💡',
    homework: '📚', exercise: '🏋️', dishes: '🍽️', business: '💼', favour: '🙏', best: '🏅', laundry: '🧺', research: '🔬', nothing: '😴', job: '👍' },
  prep: { 'in July': '📅', 'in 2026': '🗓️', 'in summer': '☀️', 'in the morning': '🌅', 'in Madrid': '🏙️', 'in Spain': '🗺️', 'in the car': '🚗', 'in the kitchen': '🍳',
    'on Monday': '📅', 'on 20 July': '🗓️', 'on my birthday': '🎂', 'on the weekend': '🎉', 'on the table': '🍽️', 'on Main Street': '🛣️', 'on the bus': '🚌', 'on the wall': '🖼️',
    'at 7 pm': '🕖', 'at night': '🌙', 'at noon': '🕛', 'at lunchtime': '🥪', 'at home': '🏠', 'at work': '💼', 'at the door': '🚪', 'at the airport': '✈️' },
  adj: { tall: '🦒', short: '📏', old: '👴', young: '👶', cheap: '🏷️', nice: '😊', big: '🐘', hot: '🔥', happy: '😄', easy: '✅', busy: '📅', expensive: '💎',
    beautiful: '🌸', interesting: '🤓', difficult: '🧗', good: '👍', bad: '👎', far: '🗺️' },
  foto: { man: '👨', woman: '👩', child: '🧒', couple: '💑', friends: '👫', family: '👨‍👩‍👧', city: '🏙️', countryside: '🌾', beach: '🏖️', mountain: '⛰️',
    restaurant: '🍽️', street: '🛣️', trees: '🌳', clouds: '☁️', sky: '🌌', river: '🏞️', lake: '🛶', forest: '🌲', walking: '🚶', sitting: '🪑', talking: '🗣️',
    smiling: '😊', travelling: '🧳', happy: '😄', excited: '🤩', relaxed: '😌', surprised: '😮', tired: '😴', sunny: '☀️', cloudy: '☁️', rainy: '🌧️', windy: '💨',
    foggy: '🌫️', beautiful: '🌸', amazing: '🤩', peaceful: '🕊️', crowded: '👥', colourful: '🌈' },
  dirDar: ['⬆️', '🚦', '2️⃣', '🚶', '🔄', '⬅️', '↔️', '🔃', '👣', '🎯']
};

/* Vocabulario de la hora: [inglés, español, emoji] */
window.DATOS.HORA_VOC = [
  ['What time is it?', '¿Qué hora es?', '❓'], ['o\'clock', 'en punto', '🕖'], ['quarter past', 'y cuarto', '🕖'], ['half past', 'y media', '🕢'],
  ['quarter to', 'menos cuarto', '🕖'], ['past', 'y (minutos)', '➕'], ['to', 'menos (minutos)', '➖'], ['am', 'de la mañana (0–12 h)', '🌅'],
  ['pm', 'de la tarde o noche (12–24 h)', '🌙'], ['noon', 'mediodía', '🕛'], ['midnight', 'medianoche', '🌌'], ['minute', 'minuto', '⏱️'], ['hour', 'hora', '⌛']
];

/* Modales: ¿cuánto de seguro? y ¿cuánto de obligatorio? [modal, %, qué expresa, ejemplo, español] */
window.DATOS.MODAL_ESCALA = {
  seguridad: [
    ['must', 95, 'Casi seguro que sí (deducción)', 'He must be tired.', 'Seguro que está cansado.'],
    ['should', 75, 'Lo normal es que sí', 'The bus should arrive soon.', 'El autobús debería llegar pronto.'],
    ['may', 50, 'Puede que sí, puede que no', 'It may rain later.', 'Puede que llueva luego.'],
    ['might', 35, 'Quizás, no muy probable', 'I might go to the party.', 'Quizás vaya a la fiesta.'],
    ['could', 30, 'Es posible', 'It could be dangerous.', 'Podría ser peligroso.'],
    ['can\'t', 0, 'Seguro que no', 'That can\'t be true.', 'Eso no puede ser verdad.']],
  obligacion: [
    ['must', 100, 'Obligación fuerte (la pones tú)', 'I must call my mother.', 'Tengo que llamar a mi madre.'],
    ['have to', 90, 'Obligación externa (normas, trabajo)', 'I have to work on Saturday.', 'Tengo que trabajar el sábado.'],
    ['should', 60, 'Consejo o recomendación', 'You should see a doctor.', 'Deberías ir al médico.'],
    ['can / may', 40, 'Permiso', 'Can I sit here?', '¿Me puedo sentar aquí?'],
    ['don\'t have to', 10, 'No hace falta', 'You don\'t have to pay.', 'No hace falta que pagues.'],
    ['mustn\'t', 0, 'Prohibido', 'You mustn\'t smoke here.', 'Aquí no se puede fumar.']]
};

/* Condicionales: ¿cuánto de real? (para la barra) */
window.DATOS.COND_REAL = { '0': [100, 'Siempre pasa'], '1': [70, 'Puede pasar'], '2': [20, 'Imaginario ahora'], '3': [0, 'Ya no puede pasar'], 'M': [10, 'Pasado distinto → presente distinto'] };

/* Wish: explicación ampliada (estilo Cambridge). [estructura, cuándo, ejemplos [inglés, español], cuidado] */
window.DATOS.WISH_GRAM = [
  ['wish + past simple', 'Un deseo sobre el PRESENTE que no es real. El verbo «retrocede» al pasado aunque hables de ahora.',
    [['I wish I had more free time.', 'Ojalá tuviera más tiempo libre.'], ['I wish I lived near the beach.', 'Ojalá viviera cerca de la playa.']], 'Hablas de ahora, pero usas pasado: I wish I have ✘ → I wish I had ✔'],
  ['wish + were', 'Con el verbo be se usa were para todas las personas, sobre todo en inglés formal y en exámenes.',
    [['I wish I were taller.', 'Ojalá fuera más alto.'], ['I wish it were Friday.', 'Ojalá fuera viernes.']], 'En la calle también se oye «I wish I was…», pero en un examen usa were.'],
  ['wish + past continuous', 'Un deseo sobre algo que está pasando ahora mismo.',
    [['I wish it wasn\'t raining.', 'Ojalá no estuviera lloviendo.'], ['I wish I was lying on a beach.', 'Ojalá estuviera tumbado en una playa.']], ''],
  ['wish + could', 'Una habilidad o posibilidad que no tienes.',
    [['I wish I could speak English fluently.', 'Ojalá pudiera hablar inglés con fluidez.'], ['I wish we could stay longer.', 'Ojalá pudiéramos quedarnos más tiempo.']], ''],
  ['wish + past perfect', 'Lamentar algo del PASADO que ya no se puede cambiar.',
    [['I wish I had studied more.', 'Ojalá hubiera estudiado más.'], ['I wish I hadn\'t said that.', 'Ojalá no hubiera dicho eso.']], 'Para el pasado: had + participio (had studied, hadn\'t said).'],
  ['wish + would', 'Algo que te molesta y quieres que OTRA persona (o el tiempo) cambie.',
    [['I wish you would listen to me.', 'Ojalá me escucharas.'], ['I wish it would stop raining.', 'Ojalá dejara de llover.']], 'No se usa con I sobre ti mismo: I wish I would ✘ → I wish I could ✔'],
  ['if only…', 'Igual que wish, pero más fuerte y emocional. Sigue las mismas reglas.',
    [['If only I knew the answer!', '¡Si al menos supiera la respuesta!'], ['If only I hadn\'t missed the bus!', '¡Si no hubiera perdido el autobús!']], ''],
  ['wish + to / wish + someone', 'Usos formales: wish to = want to; y desear algo a alguien.',
    [['I wish to speak to the manager.', 'Deseo hablar con el encargado.'], ['We wish you a happy new year.', 'Os deseamos un feliz año nuevo.']], 'Aquí wish no es «ojalá»: es «desear» con su significado normal.']
];

/* Turismo: secuencia de trabajo con un cliente */
window.DATOS.TURISMO_PASOS = [
  { t: 'Saludar', em: '👋', es: 'Recibe al cliente', f: [['Good morning, how can I help you?', 'Buenos días, ¿en qué puedo ayudarle?'], ['Please, take a seat.', 'Siéntese, por favor.']] },
  { t: 'Necesidades', em: '❓', es: 'Pregunta qué busca', f: [['Where would you like to go?', '¿Adónde le gustaría ir?'], ['When would you like to travel?', '¿Cuándo le gustaría viajar?'], ['How many people are travelling?', '¿Cuántas personas viajan?'], ['What is your budget?', '¿Cuál es su presupuesto?']] },
  { t: 'Propuesta', em: '💡', es: 'Ofrece opciones', f: [['I can offer you a package holiday.', 'Le puedo ofrecer un viaje combinado.'], ['The price includes flights and hotel.', 'El precio incluye vuelos y hotel.'], ['Breakfast is included.', 'El desayuno está incluido.'], ['There is a two-hour layover in London.', 'Hay una escala de dos horas en Londres.']] },
  { t: 'Reserva y pago', em: '💳', es: 'Cierra la venta', f: [['Your booking is confirmed.', 'Su reserva está confirmada.'], ['You need to pay a deposit today.', 'Tiene que pagar una señal hoy.'], ['Can I have your passport, please?', '¿Me deja su pasaporte, por favor?']] },
  { t: 'Documentación', em: '📄', es: 'Lo que debe llevar', f: [['You need a valid passport.', 'Necesita un pasaporte válido.'], ['I recommend travel insurance.', 'Le recomiendo un seguro de viaje.'], ['I will send you the itinerary by email.', 'Le enviaré el itinerario por correo.']] },
  { t: 'Problemas', em: '⚠️', es: 'Cambios y cancelaciones', f: [['Unfortunately, the flight is fully booked.', 'Lamentablemente, el vuelo está completo.'], ['Would you like a refund or a new date?', '¿Prefiere un reembolso o una nueva fecha?']] },
  { t: 'Despedida', em: '✈️', es: 'Termina con una sonrisa', f: [['Have a nice trip!', '¡Buen viaje!'], ['Thank you for choosing us.', 'Gracias por elegirnos.']] }
];
/* Territorio: secuencia de un proyecto */
window.DATOS.TERRITORIO_PASOS = [
  { t: 'Presentarte', em: '🤝', es: 'Quién eres y qué haces', f: [['I work as a land planning consultant.', 'Trabajo como consultor de ordenación del territorio.'], ['Let me show you the map.', 'Déjame enseñarte el mapa.']] },
  { t: 'Analizar el territorio', em: '🗺️', es: 'Estudio y SIG', f: [['We did a field survey last week.', 'Hicimos un trabajo de campo la semana pasada.'], ['I am adding a new layer in GIS.', 'Estoy añadiendo una capa nueva en el SIG.']] },
  { t: 'Medio ambiente y riesgos', em: '🌍', es: 'Qué hay que proteger', f: [['This area is environmentally protected.', 'Esta zona está protegida ambientalmente.'], ['There is a high flood risk near the river.', 'Hay un riesgo alto de inundación cerca del río.'], ['Climate change increases the risk of wildfires.', 'El cambio climático aumenta el riesgo de incendios.']] },
  { t: 'Evaluación de impacto', em: '📋', es: 'Cómo afecta el proyecto', f: [['We need an environmental impact assessment.', 'Necesitamos una evaluación de impacto ambiental.'], ['The project affects a protected area.', 'El proyecto afecta a un espacio protegido.']] },
  { t: 'Normativa y permisos', em: '⚖️', es: 'Cumplir la ley', f: [['We have to follow the regulations.', 'Tenemos que cumplir la normativa.'], ['Land use must be sustainable.', 'El uso del suelo debe ser sostenible.']] },
  { t: 'Consulta pública', em: '📢', es: 'Contar con la gente', f: [['The public consultation starts next month.', 'La consulta pública empieza el mes que viene.']] },
  { t: 'Informe y plazos', em: '📄', es: 'Entregar a tiempo', f: [['The report is due on Friday.', 'El informe se entrega el viernes.'], ['The deadline is next Monday.', 'El plazo acaba el lunes que viene.']] }
];
Object.assign(window.DATOS.DICC, {
  seat: 'síit', choosing: 'chúusin', deposit: 'dipósit', field: 'fíild', week: 'uíik', last: 'last', monday: 'mándei', saturday: 'sáterdei',
  arrive: 'aráiv', dangerous: 'déinchoros', true: 'tru', manager: 'mánacher', merry: 'méri', lying: 'láiin', fluently: 'flúentli', longer: 'lónguer',
  listen: 'lísen', raining: 'réinin', knew: 'niú', midnight: 'mídnait', minute: 'mínit', thank: 'zank', party: 'párti', snow: 'snóu', tired: 'táierd',
  free: 'fríi', lived: 'livd', taller: 'tóler', studied: 'stádid', hadn: 'jádent', stop: 'stop', missed: 'mist', speak: 'spíik', wish: 'uish',
  receipt: 'risíit', sea: 'síi', tip: 'tip', had: 'jad', would: 'uud', could: 'kud', smoke: 'smóuk', work: 'uérk', pay: 'péi', call: 'kol', mother: 'máder', sit: 'sit', rain: 'réin'
});
Object.assign(window.DATOS.DICC, {
  agree: 'agríi', alone: 'alóun', always: 'ólueis', anna: 'ána', b: 'bi', c: 'si', barcelona: 'barselóuna', bilbao: 'bilbáo', bone: 'bóun', buses: 'básis',
  cities: 'sítis', colosseum: 'kolosíam', driving: 'dráivin', eiffel: 'áifel', elephant: 'élefant', everyone: 'évriuan', film: 'film', formentera: 'formentéra',
  friend: 'frend', hostel: 'jóstel', humid: 'jiúmid', husband: 'jásband', japan: 'chapán', laughed: 'laft', liberty: 'líberti', mirror: 'mírer', palace: 'páles',
  paperwork: 'péiperuerk', personally: 'pérsonali', pollution: 'polúshon', portugal: 'pórchugal', protect: 'protékt', rained: 'réind', reduces: 'ridiúsis',
  road: 'róud', sara: 'sára', series: 'síiris', seville: 'sevíl', share: 'shéer', sometimes: 'sámtaims', statue: 'stáchu', storm: 'storm', sundays: 'sándeis',
  toledo: 'toléidou', tom: 'tom', tower: 'táuer', towns: 'táuns', transport: 'tránsport', travelled: 'tráveld', tuesday: 'tiúsdei', "wasn't": 'uósent',
  wednesday: 'uénsdei', wife: 'uáif', equals: 'íkuals', divided: 'diváidid'
});
Object.assign(window.DATOS.DICC, { baby: 'béibi', equation: 'ikuéishon', ferrari: 'ferári', fixed: 'fikst', grandpa: 'gránpa', zaragoza: 'saragósa' });
