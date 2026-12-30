// Centros y unidades de FUENTES (A–D); disponibilidad contrastada con EN DÓNDE ESTÁ.
const CENTROS_CONTRATADOS = [
  {
    nombre: "Avante Complejo Hospitalario",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "3.ª calle Poniente #4920, colonia Escalón",
    punto: [13.7035807, -89.2467459],
    fuenteUbicacion: "https://maps.app.goo.gl/6ijPvXEbPkKUbDHM6",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización pediátrica", "camas"],
        ],
      },
      {
        categoria: "Cuidado crítico",
        items: [
          ["UCI adulto", "camas"],
          ["UCI intermedio adulto", "camas"],
          ["UCI pediátrica", "camas"],
          ["UCI intermedio pediátrica", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
          ["Resonancia (RMN)", "equipos"],
          ["Angiógrafo / hemodinamia", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Centro de Cirugía Farela",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "27 avenida Norte #1317",
    punto: [13.7121974, -89.2050484],
    fuenteUbicacion: "https://www.hospitalfarela.com.sv/#contacto",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización obstétrica", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
          ["Partos", "salas"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Centro de Emergencias (Pastrana)",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "Diagonal Dr. Luis Edmundo Vásquez #250 y avenida Dr. Max Bloch",
    punto: [13.7088327, -89.2015113],
    fuenteUbicacion: "https://www.openstreetmap.org/node/443212089",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización obstétrica", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
          ["Partos", "salas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
          ["Resonancia (RMN)", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital de Diagnóstico - Colonia Escalón",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "Paseo General Escalón y 99 avenida Norte, Plaza Villavicencio",
    punto: [13.7038218, -89.2471178],
    fuenteUbicacion: "https://hospitaldiagnostico.com/contacto",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cuidado crítico",
        items: [
          ["UCI adulto", "camas"],
          ["UCI intermedio adulto", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Centro especial: hemodiálisis", "sillas"],
          ["Quimioterapia", "sillas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
          ["Resonancia (RMN)", "equipos"],
          ["Angiógrafo / hemodinamia", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital de Diagnóstico - Colonia Médica",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "Diagonal Dr. Luis Edmundo Vásquez, colonia Médica",
    punto: [13.710257, -89.2025592],
    fuenteUbicacion: "https://hospitaldiagnostico.com/contacto",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización pediátrica", "camas"],
        ],
      },
      {
        categoria: "Cuidado crítico",
        items: [
          ["UCI adulto", "camas"],
          ["UCI intermedio adulto", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Centro especial: hemodiálisis", "sillas"],
          ["Quimioterapia", "sillas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
          ["Resonancia (RMN)", "equipos"],
          ["Angiógrafo / hemodinamia", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Paravida Centro",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "13 avenida Sur y calle Rubén Darío, edificio Ávila",
    punto: [13.6986645, -89.197806],
    fuenteUbicacion: "https://www.google.com/maps?cid=13688345500102115580",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Centro especial: hemodiálisis", "sillas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Paravida Escalón",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "79 avenida Sur #134, colonia Escalón",
    punto: [13.7016962, -89.2362907],
    fuenteUbicacion: "https://www.google.com/maps?cid=11954522014706481281",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Quimioterapia", "sillas"],
        ],
      },
    ],
  },
  {
    nombre: "Médica Escalón, Cirugía Ambulatoria (Centro Médico Escalón)",
    zona: "Central",
    localidad: "San Salvador",
    direccion: "Calle El Mirador #4623, entre 89 y 91 avenida Norte, colonia Escalón",
    punto: [13.7090889, -89.242543],
    fuenteUbicacion: "https://www.facebook.com/111770275591640",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización pediátrica", "camas"],
          ["Hospitalización obstétrica", "camas"],
        ],
      },
      {
        categoria: "Cuidado crítico",
        items: [
          ["UCI adulto", "camas"],
          ["UCI intermedio adulto", "camas"],
          ["UCI pediátrica", "camas"],
          ["UCI intermedio pediátrica", "camas"],
          ["UCI neonatal", "camas"],
          ["Cunas (cuidado básico neonatal)", "cunas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
          ["Partos", "salas"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Centro especial: hemodiálisis", "sillas"],
          ["Quimioterapia", "sillas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
          ["Resonancia (RMN)", "equipos"],
          ["Angiógrafo / hemodinamia", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital de Diagnóstico - Santa Elena",
    zona: "Central",
    localidad: "Antiguo Cuscatlán",
    direccion: "Bulevar Orden de Malta, polígono E #10, urbanización Santa Elena",
    punto: [13.661742, -89.257417],
    fuenteUbicacion: "https://maps.apple/p/hztBKNchM0NUe9",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización pediátrica", "camas"],
        ],
      },
      {
        categoria: "Cuidado crítico",
        items: [
          ["UCI adulto", "camas"],
          ["UCI intermedio adulto", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Centro especial: hemodiálisis", "sillas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
          ["Resonancia (RMN)", "equipos"],
          ["Angiógrafo / hemodinamia", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Lourdes",
    zona: "Central",
    localidad: "Colón (Lourdes)",
    direccion: "4.ª calle Oriente #2-3",
    punto: [13.723062, -89.367415],
    fuenteUbicacion: "https://hlourdes.com/contactus",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización obstétrica", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Partos", "salas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Santa Fe",
    zona: "Paracentral",
    localidad: "Nueva Concepción",
    direccion: "1.ª avenida Norte #216, barrio El Rosario",
    punto: [14.1302891, -89.2917175],
    fuenteUbicacion: "https://www.facebook.com/1808548082787834",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Centro Médico Sonsonate",
    zona: "Occidental",
    localidad: "Sonsonate",
    direccion: "5.ª avenida Norte #3-6, barrio El Pilar",
    punto: [13.7238374, -89.7291314],
    fuenteUbicacion: "https://www.openstreetmap.org/way/1152814592",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
          ["Partos", "salas"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Médico Quirúrgico de Sonsonate",
    zona: "Occidental",
    localidad: "Sonzacate, Sonsonate",
    direccion: "3.ª calle Oriente #37, bulevar Las Palmeras",
    punto: [13.73441, -89.7124],
    fuenteUbicacion: "https://mapcarta.com/es/W467678264",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
          ["Partos", "salas"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Médico Quirúrgico Santa Bárbara",
    zona: "Occidental",
    localidad: "Santa Ana",
    direccion: "Final 11 avenida Norte y calle Perú #119, colonia Los Pinos",
    punto: [13.9992952, -89.5514227],
    fuenteUbicacion: "https://www.openstreetmap.org/way/401267542",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cuidado crítico",
        items: [
          ["Cunas (cuidado básico neonatal)", "cunas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Partos", "salas"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital Clínica San Francisco",
    zona: "Oriental",
    localidad: "San Miguel",
    direccion: "Avenida Roosevelt Norte #408, barrio San Felipe",
    punto: [13.4843107, -88.1850913],
    fuenteUbicacion: "https://new.hospitalsanfrancisco.com.sv/",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
        ],
      },
      {
        categoria: "Cuidado crítico",
        items: [
          ["UCI adulto", "camas"],
          ["UCI intermedio adulto", "camas"],
          ["UCI neonatal", "camas"],
          ["UCI intermedio neonatal", "camas"],
          ["Cunas (cuidado básico neonatal)", "cunas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Sala de cirugía avanzada", "solo sí/no"],
          ["Partos", "salas"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Centro especial: hemodiálisis", "sillas"],
        ],
      },
      {
        categoria: "Imagen y equipos",
        items: [
          ["TAC", "equipos"],
          ["Resonancia (RMN)", "equipos"],
          ["Angiógrafo / hemodinamia", "equipos"],
        ],
      },
    ],
  },
  {
    nombre: "Hospital El Ángel",
    zona: "Oriental",
    localidad: "Santa Rosa de Lima",
    direccion: "Edificio Hospital El Ángel, bulevar Emanuel, barrio El Calvario",
    punto: [13.6272506, -87.891633],
    fuenteUbicacion: "https://www.facebook.com/103753307808063",
    servicios: [
      {
        categoria: "Consulta y urgencias",
        items: [
          ["Consulta externa", "consultorios"],
          ["Sala de procedimientos", "salas"],
          ["Urgencias", "consultorios de urgencias"],
          ["Sala de máximas urgencias", "salas"],
          ["Observación de urgencias", "camillas"],
        ],
      },
      {
        categoria: "Hospitalización",
        items: [
          ["Hospitalización (total)", "camas"],
          ["Hospitalización adultos", "camas"],
          ["Hospitalización obstétrica", "camas"],
        ],
      },
      {
        categoria: "Cirugía y partos",
        items: [
          ["Sala de cirugía básica", "quirófanos (total del hospital)"],
          ["Partos", "salas"],
        ],
      },
      {
        categoria: "Centros especiales",
        items: [
          ["Centro especial: hemodiálisis", "sillas"],
        ],
      },
    ],
  },
];
