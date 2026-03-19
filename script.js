const morseDict = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', 'Ñ': '--.--',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', ' ': '/'
};

const palabrasComunes = [
  "hola", "gracias", "adios", "amor", "familia", "paz", "peru", "piura", "sullana",
  "dios", "cruz", "vida", "sol", "luna", "estrella", "tierra", "mar", "rio", "montana",
  "cielo", "fuego", "agua", "viento", "hermano", "hermana", "madre", "padre", "amigo",
  "verdad", "si", "no", "porfavor", "futuro", "esperanza", "sueno", "realidad", "tiempo",
  "noche", "dia", "manana", "ayer", "hoy", "libro", "ciencia", "arte", "universo",
  "mundo", "lengua", "espanol", "clave", "morse", "comunicacion", "historia", "practica"
];

function textoAMorse(texto) {
  return texto.toUpperCase().split('').map(c => morseDict[c] || '?').join(' ').replace(/  +/g, ' / ');
}

function morseATexto(codigo) {
  return codigo.trim().split(' / ').map(palabra => 
    palabra.split(' ').map(m => Object.keys(morseDict).find(k => morseDict[k] === m) || '?').join('')
  ).join(' ');
}

function mostrarPagina(id) {
  document.querySelectorAll('.pagina').forEach(p => p.classList.remove('active'));
  document.getElementById('pagina-' + id).classList.add('active');
  
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.tab[onclick="mostrarPagina('${id}')"]`).classList.add('active');
}

function buscarPalabra() {
  const input = document.getElementById('buscar').value.trim();
  const res = document.getElementById('resultado-busqueda');
  if (!input) {
    res.innerHTML = '';
    return;
  }
  const morse = textoAMorse(input);
  res.innerHTML = `<strong>${input.toUpperCase()}</strong><br>${morse}`;
}

function cargarAbecedario() {
  const tbody = document.getElementById('tabla-abecedario');
  let html = '';

  for (let char of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÑ') {
    html += `<tr><td>${char}</td><td>${morseDict[char]}</td></tr>`;
  }

  for (let i = 0; i <= 9; i++) {
    html += `<tr><td>${i}</td><td>${morseDict[i.toString()]}</td></tr>`;
  }

  html += `<tr><td>.</td><td>${morseDict['.']}</td></tr>`;
  html += `<tr><td>,</td><td>${morseDict[',']}</td></tr>`;
  html += `<tr><td>?</td><td>${morseDict['?']}</td></tr>`;
  html += `<tr><td>Espacio (entre palabras)</td><td>/</td></tr>`;

  tbody.innerHTML = html;
}

function cargarDiccionario() {
  const grid = document.getElementById('lista-diccionario');
  grid.innerHTML = palabrasComunes.map(pal => {
    const m = textoAMorse(pal);
    return `<div class="item-dic"><strong>${pal.toUpperCase()}</strong><span>${m}</span></div>`;
  }).join('');
}

function detectarTipo(entrada) {
  const limpio = entrada.trim();
  if (!limpio) return null;
  
  const tieneLetras = /[A-ZÑ0-9]/.test(limpio.toUpperCase());
  const tieneMorse = /[.\-/]/.test(limpio);
  
  if (tieneLetras && !tieneMorse) return 'texto';
  if (!tieneLetras && tieneMorse) return 'morse';
  return 'mixto';
}

function traducirAutomatico() {
  const entrada = document.getElementById('texto-entrada').value.trim();
  const resultadoSpan = document.getElementById('texto-resultado');
  
  if (!entrada) {
    resultadoSpan.textContent = 'Escribe algo en la caja de arriba';
    return;
  }
  
  const tipo = detectarTipo(entrada);
  
  let salida = '';
  let etiqueta = '';
  
  if (tipo === 'texto') {
    salida = textoAMorse(entrada);
    etiqueta = 'Traducción a Morse:';
  } else if (tipo === 'morse') {
    salida = morseATexto(entrada);
    etiqueta = 'Traducción a texto:';
  } else {
    salida = 'Entrada mixta o inválida. Usa solo letras o solo código Morse (. - /)';
    etiqueta = 'Error:';
  }
  
  resultadoSpan.innerHTML = `<strong>${etiqueta}</strong><br>${salida}`;
}

// INICIO
window.onload = () => {
  cargarAbecedario();
  cargarDiccionario();
  mostrarPagina('introduccion');
};