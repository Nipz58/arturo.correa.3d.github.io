// Todo el contenido editable de la web está aquí.
// Para añadir un trabajo, copia un bloque de TRABAJOS y cambia sus datos.
//   ancho: columnas que ocupa, de 1 a 12     proporcion: ancho / alto de la imagen
//   imagenes: si hay más de una, sale el botón para pasar de una a otra
//   foco: opcional, qué parte se ve si la imagen se recorta ("50% 25%" es más arriba del centro)
//   mosaico: true las enseña todas juntas, sin botón
//   credito: opcional, para el autor del concept
// El primer trabajo es el que abre la web. Las imágenes se cargan de ArtStation.
const A = "https://cdna.artstation.com/p/assets/";
const B = "https://cdnb.artstation.com/p/assets/";

const TRABAJOS = [
  {
    titulo: "70s kitchen", ancho: 12, proporcion: "2.4", artstation: "NqgX8z",
    imagenes: [
      { nombre: { en: "Day", es: "Día" }, src: A + "images/images/084/832/606/large/arturo-correa-correaarturo-day-kitchen-fullhd-pbh.jpg" },
      { nombre: { en: "Night", es: "Noche" }, src: A + "images/images/084/832/608/large/arturo-correa-correaarturo-night-kitchen-fullhd-pbh.jpg" },
      { nombre: { en: "Alien invasion", es: "Invasión alien" }, src: B + "images/images/084/832/607/large/arturo-correa-correaarturo-emotive-kitchen-fullhd-pbh.jpg" },
    ],
  },
  {
    titulo: "WEISS: A Study on Light and Machine", ancho: 12, proporcion: "16/9",
    video: "https://www.youtube.com/watch?v=xUb55Gthnhc", artstation: "5Wzg2A",
    imagenes: [
      { nombre: { en: "Black", es: "Negro" }, src: B + "images/images/094/581/125/large/arturo-correa-2222.webp" },
      { nombre: { en: "White", es: "Blanco" }, src: A + "images/images/094/581/128/large/arturo-correa-1111.webp" },
      { nombre: { en: "Orange", es: "Naranja" }, src: B + "images/images/094/581/127/large/arturo-correa-3333.webp" },
    ],
  },
  {
    titulo: "Pritt", ancho: 7, proporcion: "10/9",
    artstation: "rlJnVO",
    imagenes: [
      { nombre: { en: "Final render", es: "Render final" }, src: A + "images/images/084/359/428/large/arturo-correa-arturocorrea-prittglue-render.jpg" },
      { nombre: { en: "Wireframe", es: "Malla" }, src: B + "images/images/080/327/491/large/arturo-correa-wireframe.jpg" },
    ],
  },
  {
    titulo: "Grolsch", ancho: 5, proporcion: "7/9",
    artstation: "1x9AA3",
    imagenes: [{ src: B + "images/images/073/881/883/large/arturo-correa-sin-titulo-1.jpg" }],
  },
  {
    titulo: "Robot Repair", ancho: 6, proporcion: "8/9",
    credito: { en: "Concept by Daniel Troya", es: "Concept de Daniel Troya" },
    artstation: "NqB3qd",
    imagenes: [
      { nombre: { en: "Golden hour", es: "Atardecer" }, src: B + "images/images/087/131/577/large/arturo-correa-correaarturo-robotrepair-diorama-goldenhour-a4-pbh.jpg" },
      { nombre: { en: "Day", es: "Día" }, src: B + "images/images/087/131/581/large/arturo-correa-correaarturo-robotrepair-diorama-noon-a4-pbh.jpg" },
      { nombre: { en: "Night", es: "Noche" }, src: B + "images/images/087/131/575/large/arturo-correa-correaarturo-robotrepair-diorama-night-a4-pbh.jpg" },
    ],
  },
  {
    titulo: "Ariane 6", ancho: 6, proporcion: "8/9", foco: "50% 25%",
    credito: { en: "Original illustration by Sylvain Sarrailh", es: "Ilustración original de Sylvain Sarrailh" },
    artstation: "8Bxomm",
    imagenes: [{ src: B + "images/images/095/474/297/large/arturo-correa-ariane6-downscaled.webp" }],
  },
  {
    titulo: "F1 Spot Light Show", ancho: 12, proporcion: "16/9",
    video: "https://www.youtube.com/watch?v=UmhfxaTAzeQ", artstation: "P6w8D3",
    imagenes: [{ src: B + "videos/images/094/267/193/large/arturo-correa-maxresdefault.jpg" }],
  },
  {
    titulo: "Bubbles", ancho: 12, proporcion: "1/1", mosaico: true,
    artstation: "vb2zP3",
    imagenes: [
      { src: A + "video_clips/images/079/191/392/large/arturo-correa-thumb.jpg" },
      { src: B + "covers/images/079/258/953/large/arturo-correa-arturo-correa-mg-vortex-inflatedballs-02-1-0313.jpg" },
    ],
  },
  {
    titulo: "Espoir", ancho: 12, proporcion: "2/1",
    credito: { en: "Concept by Jonas Fornerod", es: "Concept de Jonas Fornerod" },
    artstation: "ZaKE11",
    imagenes: [
      { nombre: { en: "Final render", es: "Render final" }, src: B + "images/images/077/288/875/large/arturo-correa-espoir-pbh-halfres.jpg" },
      { nombre: { en: "Albedo", es: "Albedo" }, src: A + "images/images/077/288/896/large/arturo-correa-espoir-albedo.jpg" },
      { nombre: { en: "Ambient occlusion", es: "Oclusión ambiental" }, src: A + "images/images/077/288/906/large/arturo-correa-espoir-ao.jpg" },
    ],
  },
  {
    titulo: "Eco brutalist patio", ancho: 7, proporcion: "10/9",
    artstation: "29Br6Y",
    imagenes: [{ src: A + "images/images/061/538/348/large/arturo-correa-render.jpg" }],
  },
  {
    titulo: "Archviz", ancho: 5, proporcion: "7/9",
    artstation: "EzgGL8",
    imagenes: [
      { nombre: { en: "Day", es: "Día" }, src: B + "images/images/087/130/941/large/arturo-correa-correaarturo-daylight-archviz-vertical.jpg" },
      { nombre: { en: "Night", es: "Noche" }, src: A + "images/images/087/130/944/large/arturo-correa-correaarturo-night-archviz-vertical.jpg" },
    ],
  },
];

const EXPERIENCIA = [
  { fecha: { es: "Junio a diciembre de 2026", en: "June to December 2026" }, titulo: "Blit Studio",
    texto: { es: "Generalista 3D, de prácticas a junior a jornada completa. Experiencias de realidad virtual LBVR en Unity: montaje de escenas, materiales, animaciones, sonido e iluminación con bakes y lightmaps. También proyectos de mapping.", en: "3D generalist, from intern to full-time junior. Location-based VR experiences in Unity: scene assembly, materials, animations, sound, and baked lighting with lightmaps. Also projection mapping projects." } },
  { fecha: { es: "Abril a junio de 2025", en: "April to June 2025" }, titulo: "MStarFX",
    texto: { es: "Prácticas como generalista 3D. Sets virtuales para rodajes con pantalla verde de películas y series.", en: "3D generalist internship. Virtual sets for green-screen film and series shoots." } },
  { fecha: { es: "2022", en: "2022" }, titulo: "Quality Construcciones",
    texto: { es: "Proyecto freelance de archviz, dos meses.", en: "Freelance archviz project, two months." } },
  { fecha: { es: "2022 a 2026", en: "2022 to 2026" }, titulo: "L'IDEM Barcelona",
    texto: { es: "Grado universitario en Animación 2D/3D y Videojuegos.", en: "Bachelor's degree in 2D/3D Animation and Video Games." } },
  { fecha: { es: "Software", en: "Software" }, titulo: "Maya, Blender, Substance Painter, Unreal Engine, Unity, ZBrush, Photoshop, Premiere",
    texto: { es: "Render con Arnold, Cycles y Unreal Engine.", en: "Rendering with Arnold, Cycles and Unreal Engine." } },
];
