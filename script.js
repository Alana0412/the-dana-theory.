let puntos = 0;
let casoActual = 0;

const casos = [
    {
        titulo: "Caso #1: El misterio de Sheldon ☕",
        pregunta: "Sheldon Cooper llega histérico a urgencias alegando un 'infarto agudo al miocardio' por exceso de cafeína. Para calmarlo con embriología y anatomía, le explicas el origen del flujo sistémico: ¿De qué cavidad cardiaca emerge la arteria aorta ascendente, Dra. Dana?",
        imagen: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=500",
        opciones: [
            { texto: "A) Ventrículo Izquierdo", correcto: true },
            { texto: "B) Ventrículo Derecho", correcto: false },
            { texto: "C) Aurícula Izquierda", correcto: false }
        ],
        exito: "¡Positions! Ariana Grande estaría orgullosa de cómo manejaste ese ritmo cardíaco. ¡+100 Puntos UNAM! 🎤"
    },
    {
        titulo: "¡EMERGENCIA EN LA CALLE! 🐾",
        pregunta: "Un perrito callejero súper tierno cojea de su extremidad torácica (patita delantera). Al hacer la palpación profunda, notas dolor agudo en el hueso largo del esqueleto apendicular que se articula proximalmente con la cavidad glenoidea de la escápula. ¿De qué estructura ósea se trata?",
        imagen: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=500",
        opciones: [
            { texto: "A) Húmero", correcto: true },
            { texto: "B) Radio", correcto: false },
            { texto: "C) Cúbito (Ulna)", correcto: false }
        ],
        exito: "¡Snoopy feliz! Redujiste la fractura a la perfección y te llenó de lamidas la cara. ¡+100 Puntos! 🐾"
    },
    {
        titulo: "Caso #3: El concierto de Ariana 💋",
        pregunta: "Ariana Grande está ejecutando sus famosas notas altas ('whistle register'). Para lograr esta tensión extrema en los pliegues vocales e incrementar la frecuencia del sonido, ¿qué músculo intrínseco de la laringe (inervado por el nervio laríngeo externo) debe contraer principalmente?",
        imagen: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=500",
        opciones: [
            { texto: "A) Músculo Cricotiroideo", correcto: true },
            { texto: "B) Músculo Cricoaritenoideo Posterior", correcto: false },
            { texto: "C) Músculo Tiroaritenoideo", correcto: false }
        ],
        exito: "¡7 Rings para ti! Diagnóstico anatómico perfecto. Estás rozando el puntaje ideal para la UNAM. 👑"
    },
    {
        titulo: "Caso #4: El ataque de risa de Penny 🛋️",
        pregunta: "Penny se burla de una teoría de Sheldon. Al reírse, tracciona las comisuras labiales bilateralmente hacia arriba y hacia afuera. Amy te pregunta: 'Dana, ¿cuál es el músculo de la mímica facial que se origina en la cara lateral del hueso cigomático y se inserta en el ángulo de la boca para lograr esto?'",
        imagen: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=500",
        opciones: [
            { texto: "A) Músculo Cigomático Mayor", correcto: true },
            { texto: "B) Músculo Cigomático Menor", correcto: false },
            { texto: "C) Músculo Risorio", correcto: false }
        ],
        exito: "¡Bazinga! Así es, el Cigomático Mayor domina la sonrisa. ¡Excelente nivel científico! ¡+100 Puntos! 🔬"
    },
    {
        titulo: "Caso #5: Snoopy en el espacio 🚀",
        pregunta: "Snoopy regresa de una misión espacial de la NASA y presenta dismetría, ataxia y disdiadococinesia (pérdida de la coordinación de movimientos rápidos y equilibrio). ¿Qué estructura del encéfalo, ubicada en la fosa craneal posterior y debajo de la tienda del cerebro, está fallando?",
        imagen: "https://i.pinimg.com/736x/82/bf/4e/82bf4efa973ffbf4fb6735e5d32df132.jpg", 
        opciones: [
            { texto: "A) Cerebelo", correcto: true },
            { texto: "B) Bulbo Raquídeo (Médula oblongada)", correcto: false },
            { texto: "C) Mesencéfalo", correcto: false }
        ],
        exito: "¡Increíble, Dra. Dana! El cerebelo fue evaluado con éxito. ¡Snoopy doctor aprueba tu diagnóstico! 💃"
    },
    {
        titulo: "Caso #6: El dilema de Howard 🍤",
        pregunta: "Howard Wolowitz sufre un choque anafiláctico por comer cacahuates. Presenta un edema de glotis severo que obstruye su vía aérea superior. Para realizar una cricotiroidotomía de emergencia en el hospital de la UNAM, ¿qué membrana fibroelástica debes puncionar?",
        imagen: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=500",
        opciones: [
            { texto: "A) Membrana Cricotiroidea (cono elástico)", correcto: true },
            { texto: "B) Membrana Tirohioidea", correcto: false },
            { texto: "C) Membrana Cuadrangular", correcto: false }
        ],
        exito: "¡Salvaste a Howard! Una maniobra quirúrgica impecable. Eres una médica de alto nivel. ¡+100 Puntos! 🩺"
    },
    {
        titulo: "Caso #7: La coreografía de Ariana 💃",
        pregunta: "En su último video, Ariana Grande realiza una compleja flexión plantar del pie con elevación del talón. ¿Qué potente músculo de la región posterior de la pierna, compuesto por dos cabezas superficiales que forman el receso poplíteo inferior y que se inserta en el calcáneo, está bajo máxima tensión?",
        imagen: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=500",
        opciones: [
            { texto: "A) Músculo Gastrocnemio", correcto: true },
            { texto: "B) Músculo Sóleo", correcto: false },
            { texto: "C) Músculo Tibial Posterior", correcto: false }
        ],
        exito: "¡Break up with your boredom! El gastrocnemio es correcto. ¡Vas directo a C.U.! 💙"
    },
    {
        titulo: "Caso #8: Un perrito bajo el sol 🌡️",
        pregunta: "Encuentras a un perrito de la calle deshidratado y con hipertermia en un día caluroso. Sabes que el centro integrador superior encargado de controlar la pérdida de calor, la osmorregulación y el mecanismo de la sed se localiza en el diencéfalo. ¿Cuál es?",
        imagen: "https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=500",
        opciones: [
            { texto: "A) Hipotálamo", correcto: true },
            { texto: "B) Tálamo", correcto: false },
            { texto: "C) Epitálamo", correcto: false }
        ],
        exito: "¡Brillante! Regulaste su hipotálamo con hidratación. Ese perrito te amará por siempre. ¡+100 Puntos! 🐾"
    },
    {
        titulo: "Caso #9: El laboratorio de Amy 🧠",
        pregunta: "Amy Farrah Fowler te evalúa en su laboratorio de neurociencias: 'Dana, un paciente comprende lo que le dices perfectamente, pero es incapaz de articular palabras de forma fluida y coherente. ¿Qué área del lenguaje, ubicada en el giro frontal inferior del hemisferio dominante, está lesionada?'",
        imagen: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=500",
        opciones: [
            { texto: "A) Área de Broca (Áreas 44 y 45 de Brodmann)", correcto: true },
            { texto: "B) Área de Wernicke (Área 22 de Brodmann)", correcto: false },
            { texto: "C) Corteza Auditiva Primaria", correcto: false }
        ],
        exito: "¡Perfecto! Amy está asombrada. Afasia motora o de expresión diagnosticada correctamente. ¡+100 Puntos! 🎓"
    },
    {
        titulo: "Caso #10: Guardia en el Anfiteatro de la UNAM 🏛️",
        pregunta: "Durante tu examen práctico departamental de la UNAM, te piden identificar la localización anatómica exacta de los riñones. ¿Cuál de las siguientes opciones describe correctamente su situación en el espacio abdominopélvico?",
        imagen: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=500",
        opciones: [
            { texto: "A) Retroperitoneales, entre los niveles vertebrales T12 a L3", correcto: true },
            { texto: "B) Intraperitoneales, en las fosas ilíacas derecha e izquierda", correcto: false },
            { texto: "C) Retroperitoneales, fijos a la pared anterior del abdomen", correcto: false }
        ],
        exito: "¡Extraordinario! Anatomía renal dominada a nivel de competencia real UNAM. ¡+100 Puntos! 👑"
    },
    {
        titulo: "Caso #11: La cena de gala de Ariana 🥂",
        pregunta: "Ariana Grande toma una copa de cristal y realiza la oposición del pulgar contra los demás dedos. ¿Qué estructura nerviosa del plexo braquial pasa por el túnel carpiano e inerva a la mayoría de los músculos de la eminencia tenar implicados en este movimiento?",
        imagen: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=500",
        opciones: [
            { texto: "A) Nervio Mediano", correcto: true },
            { texto: "B) Nervio Cubital (Ulnar)", correcto: false },
            { texto: "C) Nervio Radial", correcto: false }
        ],
        exito: "¡God is a woman y tú eres una genio! El nervio mediano está intacto. ¡+100 Puntos avanzados! 🎶"
    },
    {
        titulo: "Caso #12: El gran examen final UNAM 🎓",
        pregunta: "Última pregunta para obtener tu plaza: ¿Cuál es el par craneal (nervio neumogástrico) que proporciona la inervación parasimpática preganglionar a las vísceras torácicas y a la mayor parte del tracto gastrointestinal?",
        imagen: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=500",
        opciones: [
            { texto: "A) Nervio Vago (NC X)", correcto: true },
            { texto: "B) Nervio Glosofaríngeo (NC IX)", correcto: false },
            { texto: "C) Nervio Hipogloso (NC XII)", correcto: false }
        ],
        exito: "¡¡PUNTAJE PERFECTO!! Eres oficialmente la doctora más brillante. ¡La UNAM te espera con los brazos abiertos! 👑💙"
    }
];

function iniciarJuego() {
    puntos = 0;
    casoActual = 0;
    document.getElementById("puntuacion").innerText = puntos;
    mostrarCaso(casoActual);
}

function mostrarCaso(indice) {
    const titulo = document.getElementById("titulo");
    const pregunta = document.getElementById("pregunta");
    const opciones = document.getElementById("opciones");
    const imgElement = document.getElementById("imagen-personaje");

    if (indice >= casos.length) {
        titulo.innerText = "¡Guardia Perfecta! 🎓";
        pregunta.innerText = `Dra. Dana, has terminado tu turno de alta especialidad con ${puntos} puntos. El universo de Big Bang Theory, Snoopy, los perritos de la calle y la UNAM te esperan. ¡Vas a ser una médica increíble, la más brillante, dedicada y encantadora!`;
        imgElement.src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=500"; // Doctora feliz celebrando
        opciones.innerHTML = `<button class="boton-inicio" onclick="iniciarJuego()">Repetir Guardia ✨</button>`;
        return;
    }

    const caso = casos[indice];
    titulo.innerText = caso.titulo;
    pregunta.innerText = caso.pregunta;
    imgElement.src = caso.imagen;
    
    opciones.innerHTML = "";
    caso.opciones.forEach(opcion => {
        opciones.innerHTML += `<button class="boton-opcion" onclick="verificar(${opcion.correcto})">${opcion.texto}</button>`;
    });
}

function verificar(esCorrecto) {
    if(esCorrecto) {
        puntos += 100;
        alert(casos[casoActual].exito);
    } else {
        alert("¡Oh no! Un pequeño tropiezo, Dra. Dana. ¡Pero un científico no se rinde, como diría Leonard! Analiza bien la terminología anatómica y vuelve a intentarlo. 🔬");
        return; 
    }
    document.getElementById("puntuacion").innerText = puntos;
    casoActual++;
    mostrarCaso(casoActual);
}