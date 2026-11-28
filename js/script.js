/* ==========================================================
   script.js - Todo el JavaScript de la página en un solo archivo.
   Partes:
     1. Datos (marcas y perfumes)
     2. Elementos de la página
     3. Catálogo (mostrar y filtrar perfumes)
     4. Formulario de contacto (validación)
     5. Inicio (conectar los eventos)
   ========================================================== */
'use strict';

/* ----------------------------------------------------------
   1. DATOS
   Cada marca tiene su nombre y una lista de perfumes.
   Cada perfume es una lista con este ORDEN:
   [nombre, año, para quién, familia, salida, corazón, fondo]
   Para agregar un perfume nuevo, copiá una línea y cambiá los datos.
   ---------------------------------------------------------- */
const MARCAS = [
  {
    nombre: "Chanel",
    perfumes: [
      ["N°5", 1921, "ella", "Floral aldehídico", "Aldehídos, Neroli", "Rosa, Jazmín", "Vainilla, Sándalo"],
      ["Coco Mademoiselle", 2001, "ella", "Oriental floral", "Naranja, Bergamota", "Rosa, Jazmín", "Pachulí, Vainilla"],
      ["Chance", 2002, "ella", "Floral fresco", "Pimienta rosa, Piña", "Jazmín, Jacinto", "Pachulí, Vainilla"],
      ["Bleu de Chanel", 2010, "él", "Aromático amaderado", "Pomelo, Menta", "Jengibre, Jazmín", "Incienso, Cedro"],
      ["Allure Homme Sport", 2004, "él", "Cítrico amaderado", "Naranja, Notas marinas", "Pimienta, Cedro", "Haba tonka, Vainilla"]
    ]
  },
  {
    nombre: "Dior",
    perfumes: [
      ["Sauvage", 2015, "él", "Aromático fresco", "Bergamota, Pimienta", "Lavanda, Geranio", "Ambroxan, Cedro"],
      ["J’adore", 1999, "ella", "Floral frutal", "Pera, Bergamota", "Jazmín, Rosa", "Almizcle, Vainilla"],
      ["Fahrenheit", 1988, "él", "Aromático cuero", "Lavanda, Mandarina", "Violeta, Nuez moscada", "Cuero, Vetiver"],
      ["Poison", 1985, "ella", "Oriental floral", "Ciruela, Cilantro", "Tuberosa, Jazmín", "Vainilla, Sándalo"],
      ["Miss Dior Blooming Bouquet", 2014, "ella", "Floral fresco", "Mandarina, Peonía", "Rosa de Damasco", "Almizcle blanco"]
    ]
  },
  {
    nombre: "Yves Saint Laurent",
    perfumes: [
      ["Libre", 2019, "ella", "Floral aromático", "Lavanda, Mandarina", "Azahar, Jazmín", "Vainilla, Almizcle"],
      ["Black Opium", 2014, "ella", "Dulce gourmand", "Pera, Pimienta rosa", "Café, Jazmín", "Vainilla, Pachulí"],
      ["Y", 2017, "él", "Aromático fresco", "Manzana, Jengibre", "Salvia, Geranio", "Haba tonka, Cedro"],
      ["Mon Paris", 2016, "ella", "Floral frutal", "Fresa, Frambuesa", "Peonía, Azahar", "Pachulí, Almizcle blanco"],
      ["La Nuit de L’Homme", 2009, "él", "Especiado aromático", "Cardamomo, Bergamota", "Lavanda, Cedro", "Vetiver"]
    ]
  },
  {
    nombre: "Giorgio Armani",
    perfumes: [
      ["Acqua di Giò", 1996, "él", "Acuático cítrico", "Bergamota, Lima", "Notas marinas, Jazmín", "Almizcle blanco, Pachulí"],
      ["Armani Code", 2004, "él", "Oriental amaderado", "Bergamota, Anís estrellado", "Azahar, Olivo", "Haba tonka, Cuero"],
      ["Sì", 2013, "ella", "Chipre frutal", "Grosella negra, Mandarina", "Fresia, Rosa", "Vainilla, Pachulí"],
      ["Stronger With You", 2017, "él", "Dulce especiado", "Cardamomo, Pimienta rosa", "Salvia, Canela", "Vainilla, Castaña"],
      ["My Way", 2020, "ella", "Floral blanco", "Bergamota, Azahar", "Tuberosa, Jazmín", "Vainilla, Almizcle blanco"]
    ]
  },
  {
    nombre: "Paco Rabanne",
    perfumes: [
      ["1 Million", 2008, "él", "Especiado dulce", "Mandarina, Menta", "Canela, Rosa", "Cuero, Ámbar"],
      ["Lady Million", 2010, "ella", "Floral dulce", "Frambuesa, Limón", "Jazmín, Gardenia", "Miel, Pachulí"],
      ["Invictus", 2013, "él", "Acuático amaderado", "Pomelo, Notas marinas", "Laurel, Jazmín", "Guayaco, Pachulí"],
      ["Olympéa", 2015, "ella", "Vainilla salada", "Mandarina verde, Jazmín de agua", "Vainilla", "Ámbar gris, Sándalo"],
      ["Paco Rabanne Pour Homme", 1973, "él", "Aromático fougère", "Lavanda, Bergamota", "Romero", "Musgo de roble, Ámbar"]
    ]
  },
  {
    nombre: "Carolina Herrera",
    perfumes: [
      ["Good Girl", 2016, "ella", "Dulce gourmand", "Almendra, Café", "Tuberosa, Jazmín", "Haba tonka, Cacao"],
      ["Bad Boy", 2019, "él", "Especiado amaderado", "Pimienta negra, Bergamota", "Salvia, Cedro", "Haba tonka, Cacao"],
      ["212 VIP Men", 2011, "él", "Fresco especiado", "Lima, Vodka", "Jengibre, Menta", "Ámbar, Haba tonka"],
      ["212 VIP Rosé", 2014, "ella", "Floral fresco", "Champagne, Pimienta rosa", "Peonía, Rosa", "Almizcle blanco"]
    ]
  },
  {
    nombre: "Calvin Klein",
    perfumes: [
      ["CK One", 1994, "unisex", "Cítrico fresco", "Bergamota, Cardamomo", "Té verde, Jazmín", "Almizcle, Ámbar"],
      ["Eternity", 1988, "ella", "Floral fresco", "Mandarina, Fresia", "Lirio de los valles, Narciso", "Sándalo, Almizcle"],
      ["Eternity for Men", 1989, "él", "Aromático fougère", "Lavanda, Mandarina", "Salvia, Albahaca", "Sándalo, Vetiver"],
      ["Euphoria", 2005, "ella", "Oriental floral", "Granada, Caqui", "Loto, Orquídea", "Caoba, Almizcle"],
      ["CK Be", 1996, "unisex", "Fresco amaderado", "Bergamota, Lavanda", "Magnolia, Jazmín", "Almizcle, Sándalo"]
    ]
  },
  {
    nombre: "Lancôme",
    perfumes: [
      ["La Vie Est Belle", 2012, "ella", "Gourmand floral", "Pera, Grosella negra", "Iris, Jazmín", "Praliné, Vainilla"],
      ["Trésor", 1990, "ella", "Floral frutal", "Durazno, Flor de albaricoque", "Rosa, Iris", "Sándalo, Almizcle"],
      ["Idôle", 2019, "ella", "Floral almizclado", "Pera, Bergamota", "Rosa, Jazmín", "Almizcle blanco, Vainilla"],
      ["La Nuit Trésor", 2014, "ella", "Dulce gourmand", "Lichi, Frambuesa", "Rosa, Jazmín", "Vainilla, Praliné"],
      ["Miracle", 2000, "ella", "Floral frutal", "Lichi", "Magnolia, Jengibre", "Almizcle"]
    ]
  },
  {
    nombre: "Jean Paul Gaultier",
    perfumes: [
      ["Le Male", 1995, "él", "Aromático dulce", "Lavanda, Menta", "Azahar, Canela", "Vainilla, Haba tonka"],
      ["Ultra Male", 2015, "él", "Dulce aromático", "Pera, Lavanda", "Canela, Menta", "Vainilla negra, Ámbar"],
      ["Scandal", 2017, "ella", "Dulce floral", "Naranja sanguina, Mandarina", "Miel, Gardenia", "Pachulí, Caramelo"],
      ["Le Beau", 2019, "él", "Dulce tropical", "Bergamota", "Coco", "Haba tonka, Sándalo"],
      ["La Belle", 2021, "ella", "Dulce gourmand", "Pera", "Azahar", "Vainilla"]
    ]
  },
  {
    nombre: "Tom Ford",
    perfumes: [
      ["Black Orchid", 2006, "unisex", "Oriental floral oscuro", "Trufa, Gardenia", "Orquídea negra, Especias", "Pachulí, Vainilla"],
      ["Tobacco Vanille", 2007, "unisex", "Tabaco dulce", "Hoja de tabaco, Especias", "Vainilla, Cacao", "Frutos secos, Maderas"],
      ["Oud Wood", 2007, "unisex", "Amaderado oriental", "Palo de rosa, Cardamomo", "Oud, Sándalo", "Haba tonka, Ámbar"],
      ["Neroli Portofino", 2011, "unisex", "Cítrico fresco", "Bergamota, Mandarina", "Neroli, Azahar", "Ámbar"],
      ["Ombré Leather", 2018, "unisex", "Cuero ámbar", "Cardamomo", "Cuero, Jazmín", "Ámbar, Pachulí"]
    ]
  }
];

/* Texto que se muestra según para quién es el perfume */
const TEXTO_PARA = { ella: 'Para ella', 'él': 'Para él', unisex: 'Unisex' };

/* ----------------------------------------------------------
   2. ELEMENTOS DE LA PÁGINA
   Guardamos en variables los elementos que vamos a usar.
   getElementById busca un elemento por su id del HTML.
   ---------------------------------------------------------- */
const campoBuscar = document.getElementById('buscar');
const selectMarca = document.getElementById('filtro-marca');
const selectPara = document.getElementById('filtro-para');
const contador = document.getElementById('contador');
const resultados = document.getElementById('resultados');

const formContacto = document.getElementById('form-contacto');
const campoNombre = document.getElementById('c-nombre');
const campoEmail = document.getElementById('c-email');
const campoMensaje = document.getElementById('c-mensaje');
const respuesta = document.getElementById('c-respuesta');

/* ----------------------------------------------------------
   3. CATÁLOGO
   ---------------------------------------------------------- */

/* Crea el HTML de la tarjeta de UN perfume.
   Es una función flecha: recibe la marca y el perfume y devuelve texto HTML.
   Las comillas invertidas ` ` permiten escribir ${variable} dentro del texto. */
const crearTarjeta = (marca, perfume) => {
  /* Separamos la lista del perfume en variables con nombre */
  const [nombre, anio, para, familia, salida, corazon, fondo] = perfume;

  return `<article class="tarjeta">
    <h4>${nombre}</h4>
    <p class="dato">${marca.nombre} · ${anio} · ${TEXTO_PARA[para]}</p>
    <p class="dato">Familia: ${familia}</p>
    <p><strong>Salida:</strong> ${salida}</p>
    <p><strong>Corazón:</strong> ${corazon}</p>
    <p><strong>Fondo:</strong> ${fondo}</p>
  </article>`;
};

/* Llena la lista desplegable con el nombre de cada marca */
function llenarSelectMarcas() {
  MARCAS.forEach((marca) => {
    const opcion = document.createElement('option'); /* crea <option> */
    opcion.value = marca.nombre;
    opcion.textContent = marca.nombre;
    selectMarca.appendChild(opcion);                 /* lo agrega al <select> */
  });
}

/* Muestra en la página los perfumes que cumplen los filtros elegidos */
function mostrarCatalogo() {
  /* Leemos lo que eligió la persona */
  const texto = campoBuscar.value.trim().toLowerCase();
  const marcaElegida = selectMarca.value;
  const paraElegido = selectPara.value;

  let html = '';     /* acá vamos armando el HTML */
  let cantidad = 0;  /* cuenta cuántos perfumes se muestran */

  /* Recorremos cada marca */
  MARCAS.forEach((marca) => {
    /* Si se eligió otra marca, saltamos esta */
    if (marcaElegida !== 'todas' && marca.nombre !== marcaElegida) return;

    /* filter() se queda solo con los perfumes que cumplen las condiciones */
    const lista = marca.perfumes.filter((perfume) => {
      const nombre = perfume[0]; /* posición 0: nombre */
      const para = perfume[2];   /* posición 2: para quién */
      const coincideTexto = (marca.nombre + ' ' + nombre).toLowerCase().includes(texto);
      const coincidePara = paraElegido === 'todos' || para === paraElegido;
      return coincideTexto && coincidePara;
    });

    /* Si no quedó ningún perfume de esta marca, no la mostramos */
    if (lista.length === 0) return;

    cantidad += lista.length;
    /* map() convierte cada perfume en su tarjeta; join() las une en un solo texto */
    html += `<h3>${marca.nombre}</h3>
      <div class="grilla">${lista.map((perfume) => crearTarjeta(marca, perfume)).join('')}</div>`;
  });

  /* Escribimos el resultado en la página */
  resultados.innerHTML = html || '<p>No encontramos perfumes con esos filtros.</p>';
  /* Si es 1 perfume, el texto va en singular */
  contador.textContent = cantidad === 1 ? 'Se muestra 1 perfume.' : `Se muestran ${cantidad} perfumes.`;
}

/* ----------------------------------------------------------
   4. FORMULARIO DE CONTACTO
   ---------------------------------------------------------- */

/* Muestra (o borra) el mensaje de error de un campo.
   Si el texto está vacío, el campo es válido. */
function mostrarError(campo, idError, texto) {
  document.getElementById(idError).textContent = texto;
  campo.classList.toggle('invalido', texto !== ''); /* borde rojo si hay error */
  campo.setAttribute('aria-invalid', texto !== '' ? 'true' : 'false');
}

/* Revisa los tres campos. Devuelve true si todo está bien */
function validarContacto() {
  /* El nombre debe tener al menos 3 letras */
  const nombreOk = campoNombre.value.trim().length >= 3;
  mostrarError(campoNombre, 'e-nombre', nombreOk ? '' : 'Escribí tu nombre (mínimo 3 letras).');

  /* El correo debe tener forma de email: algo@algo.algo */
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campoEmail.value.trim());
  mostrarError(campoEmail, 'e-email', emailOk ? '' : 'Escribí un correo válido, por ejemplo nombre@correo.com.');

  /* El mensaje debe tener al menos 10 caracteres */
  const mensajeOk = campoMensaje.value.trim().length >= 10;
  mostrarError(campoMensaje, 'e-mensaje', mensajeOk ? '' : 'El mensaje debe tener al menos 10 caracteres.');

  return nombreOk && emailOk && mensajeOk;
}

/* Se ejecuta cuando se envía el formulario */
function enviarContacto(evento) {
  evento.preventDefault(); /* evita que la página se recargue */

  if (!validarContacto()) {
    respuesta.textContent = 'Revisá los campos marcados.';
    return;
  }

  /* No hay servidor, así que solo mostramos un agradecimiento */
  respuesta.textContent = `¡Gracias, ${campoNombre.value.trim()}! Recibimos tu mensaje.`;
  formContacto.reset(); /* vacía el formulario */
}

/* ----------------------------------------------------------
   5. INICIO
   Se ejecuta cuando el HTML ya terminó de cargarse.
   addEventListener conecta un evento (escribir, elegir, enviar)
   con la función que debe ejecutarse.
   ---------------------------------------------------------- */
function iniciar() {
  llenarSelectMarcas();
  mostrarCatalogo(); /* muestra todos los perfumes al abrir la página */

  campoBuscar.addEventListener('input', mostrarCatalogo);   /* al escribir */
  selectMarca.addEventListener('change', mostrarCatalogo);  /* al elegir marca */
  selectPara.addEventListener('change', mostrarCatalogo);   /* al elegir para quién */
  formContacto.addEventListener('submit', enviarContacto);  /* al enviar el formulario */
}

document.addEventListener('DOMContentLoaded', iniciar);
