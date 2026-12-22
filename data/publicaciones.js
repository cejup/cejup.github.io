/* =========================================================
   PUBLICACIONES DEL CEJUP
   ---------------------------------------------------------
   Para agregar una publicación, copia la plantilla de abajo
   dentro de los corchetes [ ] y cambia sus datos.
   Si hay varias, sepáralas con una coma.

   id         Identificador único, sin espacios ni tildes
              (se usa en el enlace: publicacion.html?id=...)
   seccion    "articulos", "reformas-del-mes", "peru-mundo"
              o "periodismo"  (ver data/estructura.js)
   linea      Línea de investigación: "derecho-penal" (Parte General),
              "derecho-penal-parte-especial", "derecho-procesal-penal",
              "politica-criminal", "criminologia" o "compliance"
   titulo     Título completo
   autores    Lista de autores: ["Nombre Apellido", "..."]
   revision   (Opcional) Edición y revisión: ["Nombre Apellido"]
   edicion    (Opcional) Solo edición: ["Nombre Apellido"]
   fecha      Fecha de publicación en formato AAAA-MM-DD
   resumen    Uno o dos párrafos que resumen el trabajo
   etiquetas  Temas: ["Prueba", "Proceso penal"]
   pdf        Ruta del PDF dentro de docs/ (ej: "docs/mi-articulo.pdf").
              Déjalo "" si no hay PDF.
   contenido  (Opcional) Texto completo en HTML

   PLANTILLA:

  {
    id: "prueba-indiciaria-estandar-de-condena",
    seccion: "articulos",
    linea: "derecho-procesal-penal",
    titulo: "Prueba indiciaria y estándar de condena en el proceso penal peruano",
    autores: ["Nombre Apellido"],
    fecha: "2026-11-01",
    resumen: "Breve resumen del trabajo.",
    etiquetas: ["Prueba", "Estándar de prueba"],
    pdf: "docs/prueba-indiciaria.pdf"
  }
   ========================================================= */

window.CEJUP_PUBLICACIONES = [
  {
    id: "alcances-sobre-la-modificacion-de-la-legitima-defensa",
    seccion: "reformas-del-mes",
    linea: "derecho-penal",
    titulo: "Alcances sobre la modificación de la legítima defensa",
    autores: ["Adriana Naomi Vilchez Bances", "Ninel Ashley Cordero Salvatierra", "Cielo Jiomara Escobar Calderon"],
    edicion: ["Santos Voltaire Pantigoso Mamani"],
    fecha: "2026-12-22",
    resumen: "Las autoras analizan el Decreto Legislativo N.º 1743, publicado el 8 de noviembre de 2026, que presume la necesidad racional del medio empleado por quien se defiende y exige al fiscal pronunciarse sobre la legítima defensa, con la posibilidad de archivar el caso antes de formalizar la investigación. Repasan la evolución de la figura desde la Ley N.º 27936 hasta la Ley N.º 32026, explican cómo la presunción traslada al Ministerio Público la carga de probar una reacción irracional, a la luz de casos como el de Gastón Mansilla y el operativo de Huancavelica, y la comparan con las presunciones de Argentina y Florida. Concluyen que la reforma sigue la tendencia a ampliar la protección del agredido, pero que también puede invocarse en hechos ajenos a su fin, por lo que su efectividad dependerá de cada caso.",
    etiquetas: ["Legítima defensa", "Decreto Legislativo N.º 1743", "Causas de justificación", "Derecho comparado"],
    pdf: "docs/alcances-sobre-la-modificacion-de-la-legitima-defensa.pdf"
  },
  {
    id: "delincuencia-juvenil-el-nuevo-intento-de-italia",
    seccion: "peru-mundo",
    linea: "politica-criminal",
    titulo: "Delincuencia juvenil: el nuevo intento de Italia para combatir la criminalidad",
    autores: ["Nathaly Adriana Apaza Pacheco", "Kevin Samuel Pedraza Anampa", "Santos Voltaire Pantigoso Mamani"],
    edicion: ["Santos Voltaire Pantigoso Mamani"],
    fecha: "2026-11-02",
    resumen: "Ante el debate peruano sobre la responsabilidad penal de los adolescentes, los autores analizan el Decreto-ley n.º 190 de 2026, con el que Italia pasó a presumir la capacidad de entender y querer de los menores de 14 a 18 años, dejando atrás un modelo centrado en la reeducación. Comparan esta reforma con los endurecimientos de España y Suecia y con la experiencia peruana, en la que el Tribunal Constitucional declaró inconstitucional la Ley N.º 32330, y concluyen que lo decisivo son las garantías que acompañan la imputación, en especial la valoración individual de cada caso.",
    etiquetas: ["Derecho comparado", "Responsabilidad penal de adolescentes", "Imputabilidad", "Italia"],
    pdf: "docs/delincuencia-juvenil-el-nuevo-intento-de-italia.pdf"
  },
  {
    id: "entre-el-deber-de-reinsercion-y-el-de-sancionar",
    seccion: "periodismo",
    linea: "derecho-procesal-penal",
    titulo: "Entre el deber de reinserción y el de sancionar: Caso Liceo Naval y otros más",
    autores: ["Adriana Naomi Vilchez Bances", "Ninel Ashley Cordero Salvatierra"],
    revision: ["Santos Voltaire Pantigoso Mamani"],
    fecha: "2026-10-20",
    resumen: "A partir del caso Liceo Naval, las autoras explican en qué se diferencia el proceso que enfrentan los adolescentes infractores del proceso penal de adultos: su finalidad de reinserción, el equipo interdisciplinario, los plazos y las medidas socioeducativas. Analizan además el papel de los medios frente a la presunción de inocencia y la protección de la identidad de los menores, y lo contrastan con un caso similar ocurrido en Nueva Jersey.",
    etiquetas: ["Adolescentes infractores", "Presunción de inocencia", "Medios de comunicación", "Caso Liceo Naval"],
    pdf: "docs/entre-el-deber-de-reinsercion-y-el-de-sancionar.pdf"
  }
];
