
document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "5493424051137";

  function abrirWhatsApp(msg) {
    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
  }

  // Año footer
  const y = document.getElementById("y");
  if (y) y.textContent = new Date().getFullYear();

  // =====================
  // NAV: cards clickeables + flash
  // =====================
  function irASeccion(id) {
    const sec = document.getElementById(id);
    if (!sec) return;

    sec.scrollIntoView({ behavior: "smooth", block: "start" });

    // ajuste por header
    setTimeout(() => window.scrollBy({ top: -12, left: 0, behavior: "smooth" }), 250);

    // flash notorio
    sec.classList.remove("sectionFlash");
    void sec.offsetWidth;
    sec.classList.add("sectionFlash");
    setTimeout(() => sec.classList.remove("sectionFlash"), 1300);

    // foco útil
    if (id === "consulta") document.getElementById("materia")?.focus();
    if (id === "tramites") document.getElementById("tramite2")?.focus();
    if (id === "consultaDatos") document.getElementById("datosSelect")?.focus();
  }

  document.querySelectorAll(".specCard[data-target]").forEach((card) => {
    const target = card.dataset.target;
    card.addEventListener("click", () => irASeccion(target));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        irASeccion(target);
      }
    });
  });

  // =====================
  // MODAL (se usa SOLO para TRÁMITES)
  // =====================
  const reqModal = document.getElementById("reqModal");
  const reqClose = document.getElementById("reqClose");
  const reqTitle = document.getElementById("reqTitle");
  const reqSubtitle = document.getElementById("reqSubtitle");
  const reqContent = document.getElementById("reqContent");
  const reqPrint = document.getElementById("reqPrint");
  const reqContinue = document.getElementById("reqContinue");

  function abrirModalTramites({ title, subtitle, items }) {
    if (!reqModal) return;

    if (reqTitle) reqTitle.textContent = title || "Requisitos";
    if (reqSubtitle) reqSubtitle.textContent = subtitle || "";
    if (reqContent) {
      reqContent.innerHTML = `
  <ul class="reqList">
    ${items.map((line) => {
      const idx = line.indexOf(":");
      if (idx > -1) {
        const titulo = line.slice(0, idx).trim();
        const texto  = line.slice(idx + 1).trim();
        return `<li><span class="reqTitle">${titulo}</span>: ${texto}</li>`;
      }
      return `<li>${line}</li>`;
    }).join("")}
  </ul>
`;
  }

    reqModal.classList.remove("modalHidden");
    reqModal.classList.add("modalShow");
  }

  function cerrarModal() {
    if (!reqModal) return;
    reqModal.classList.add("modalHidden");
    reqModal.classList.remove("modalShow");
  }

  if (reqClose) reqClose.addEventListener("click", cerrarModal);
  if (reqModal) {
    reqModal.addEventListener("click", (e) => {
      if (e.target === reqModal) cerrarModal();
    });
  }
  if (reqContinue) reqContinue.addEventListener("click", cerrarModal);

  if (reqPrint) {
    reqPrint.addEventListener("click", () => {
      const printWin = window.open("", "", "width=800,height=600");
      if (!printWin) return;

      printWin.document.write(`
        <html>
          <head>
            <title>Requisitos</title>
            <style>
              body{ font-family: Arial; padding: 20px; }
              h2{ margin:0 0 10px; }
              ul{ padding-left:18px; }
              li{ margin:10px 0; }
            </style>
          </head>
          <body>
            <h2>${reqTitle?.textContent || "Requisitos"}</h2>
            <div>${reqContent?.innerHTML || ""}</div>
            <p style="margin-top:18px;color:#444;">Fecha: ${new Date().toLocaleString("es-AR")}</p>
          </body>
        </html>
      `);

      printWin.document.close();
      printWin.focus();
      printWin.print();
      printWin.close();
    });
  }

  // =====================
  // 1) CONSULTA (Materia)
  // =====================
  const MATERIAS = [
    { id: "familia", label: "Familia", hint: "Ej: alimentos, cuidado personal, régimen de comunicación, etc." },
    { id: "laboral", label: "Laboral", hint: "Ej: despidos, diferencias salariales, ART, etc." },
    { id: "transito", label: "Tránsito", hint: "Ej: choque, daños, seguros, lesiones, etc." },
    { id: "sucesorio", label: "Sucesorio", hint: "Ej: sucesión, declaratoria, bienes, etc." },
    { id: "consumo", label: "Consumo", hint: "Ej: reclamos, servicios, garantías, etc." },
    { id: "otros", label: "Otros", hint: "Describí el caso en pocas líneas." },
  ];

  const materiaSelect = document.getElementById("materia");
  const form = document.getElementById("form");
  const hintMateria = document.getElementById("hintMateria");
  const ok = document.getElementById("ok");

  const nombre = document.getElementById("nombre");
  const dni = document.getElementById("dni");
  const telefono = document.getElementById("telefono");
  const mail = document.getElementById("mail");
  const usuario = document.getElementById("usuario");
  const desc = document.getElementById("desc");
  const btnEnviar = document.getElementById("enviar");

  if (materiaSelect && form && hintMateria && ok && nombre && dni && telefono && mail && usuario && desc && btnEnviar) {
    materiaSelect.innerHTML =
      `<option value="">Seleccionar…</option>` +
      MATERIAS.map(m => `<option value="${m.id}">${m.label}</option>`).join("");

    materiaSelect.addEventListener("change", () => {
      const val = materiaSelect.value;

      if (!val) {
        form.classList.add("formHidden");
        hintMateria.textContent = "";
        return;
      }

      const mat = MATERIAS.find(m => m.id === val);
      hintMateria.textContent = mat ? `💡 ${mat.hint}` : "";
      form.classList.remove("formHidden");
    });

    btnEnviar.addEventListener("click", () => {
      const materia = materiaSelect.value;
      if (!materia) return alert("Elegí una materia.");
      if (!nombre.value.trim()) return alert("Completá tu nombre y apellido.");
      if (!dni.value.trim()) return alert("Completá tu DNI.");
      if (!telefono.value.trim()) return alert("Completá tu teléfono.");
      if (!desc.value.trim()) return alert("Escribí una descripción breve.");

      const mat = MATERIAS.find(m => m.id === materia);
      const materiaLabel = mat ? mat.label : materia;
      const fecha = new Date().toLocaleString("es-AR");

      const msg =
`📌 *Solicitud de consulta*
🧾 Materia: *${materiaLabel}*
👤 Nombre: ${nombre.value.trim()}
🆔 DNI: ${dni.value.trim()}
📱 Teléfono: ${telefono.value.trim()}
✉️ Mail: ${mail.value.trim() || "-"}
🆔 Usuario: ${usuario.value.trim() || "-"}
📝 Descripción: ${desc.value.trim()}
🕒 Fecha/Hora: ${fecha}`;

      ok.style.display = "block";
      setTimeout(() => ok.style.display = "none", 2500);
      abrirWhatsApp(msg);
    });
  }

  // =====================
  // 2) TRÁMITES (AHORA CON POPUP, SIN INLINE)
  // =====================
  const TRAMITES_LISTA = [
    { id: "juicio", label: "Juicio de alimentos", hint: "Reuní la documentación básica y contanos tu situación.",
      req: [
        "DATOS DEL SOLICITANTE: copia de D.N.I. y del instrumento que acredite el vínculo con el beneficiario de los alimentos a solicitar.",
        "DATOS DEL ALIMENTADO: copia de D.N.I. y de partida de nacimiento o instrumento que acredite el vínculo con el alimentante.",
        "DATOS DEL ALIMENTANTE: nombre, apellido, DNI, domicilio, estado civil, recibo de sueldo, bienes a su nombre o actividad laboral o fuente de ingresos conocida (empleado, autónomo, comerciante, profesional, etc.).",
        "Información sobre las necesidades del alimentado: gastos habituales de manutención (alimentación, vivienda, educación, salud, vestimenta, transporte, actividades recreativas), comprobantes disponibles (recibos, facturas, presupuestos, constancias escolares o médicas).",
        "Aclaración importante: los requisitos indicados son de carácter general y orientativo. Cada situación particular puede requerir documentación adicional y un análisis jurídico específico previo al inicio del juicio.",
      ] },

    { id: "accidente", label: "Accidente de tránsito", hint: "Traé la info del hecho y de los involucrados.",
      req: [
        "DATOS DEL SOLICITANTE: D.N.I., carnet de conducir (si corresponde), cédula de identificación del vehículo (si corresponde), presupuesto de reparación (si corresponde), seguro obligatorio, constancia de atención médica (si corresponde), fotografías de los daños y/o lesiones.",
        "DATOS DEL HECHO: Día, hora y lugar, detalle de cómo ocurrió, certificación policial, fotografías, datos de testigos (nombre, domicilio y relación con los hechos).",
        "DATOS DEL RESPONSABLE: Nombre, apellido, domicilio y D.N.I., dominio y compañía de seguro del vehículo.",
        "Aclaración importante: los requisitos indicados son de carácter general y orientativo. Cada situación particular puede requerir documentación adicional y un análisis jurídico específico previo al inicio del juicio.",
        ] },

    { id: "divorcio", label: "Divorcio", hint: "Vamos a necesitar datos y propuesta de convenio.",
      req: [
        "DATOS DEL SOLICITANTE: Nombre y apellido, D.N.I., domicilio real, acta o partida de matrimonio.",
        "DATOS DEL OTRO CÓNYUGE: Nombre y apellido, D.N.I., domicilio real o último domicilio conocido.",
        "DATOS PARA EL CONVENIO REGULADOR: El divorcio debe presentarse con una propuesta de convenio regulador que va a regir las relaciones entre las partes en lo referido a la responsabilidad parental (si existen hijos menores o en edad alimentaria) y en lo referido a los bienes comunes de los cónyuges, como así cualquier otro elemento que las partes quieran incluir (alimentos posteriores al divorcio, atribución del hogar conyugal, etc.).",
        "Aclaración importante: los requisitos indicados son de carácter general y orientativo. Cada situación particular puede requerir documentación adicional y un análisis jurídico específico previo al inicio del juicio.",
        ] },

    { id: "sucesorio", label: "Declaratoria de herederos / sucesorio", hint: "Documentación del causante, herederos y bienes.",
      req: [
        "Documentación del causante: Acta o partida de defunción, D.N.I., último domicilio real del causante, nombre y apellido de los padres, nombre y apellido del cónyuge y datos del matrimonio o divorcio (de corresponder).",
        "Información sobre los herederos: D.N.I. de cada heredero, datos personales completos (nombre y apellido, estado civil, domicilio real), indicación del vínculo con el causante y constancia que lo acredite.",
        "Bienes del causante: nmuebles, muebles registrables, cuentas bancarias, etc. (datos de ubicación, escritura o antecedentes dominiales, título.",
        "Aclaración importante: los requisitos indicados son de carácter general y orientativo. Cada sucesión presenta particularidades que pueden requerir documentación adicional y un análisis jurídico específico previo al inicio del trámite.",
        ] },

    { id: "concurso", label: "Concurso / quiebra", hint: "Prepará un detalle de deudas e ingresos.",
      req: [
        "Documentación del solicitante: Nombre y apellido, D.N.I., constancia de CUIT, domicilio real, información laboral, constancia de ingresos, detalle de la situación económica y financiera (deudas: fecha, titulo, monto y acreedores).",
        "Aclaración importante: los requisitos indicados son de carácter general y orientativo. Cada situación particular puede requerir documentación adicional y un análisis jurídico específico previo al inicio del juicio.",
      ] },
  ];

  const tramite2 = document.getElementById("tramite2");
  const hintTramite2 = document.getElementById("hintTramite2");
  const formTramites = document.getElementById("formTramites");
  const enviar2 = document.getElementById("enviar2");
  const ok2 = document.getElementById("ok2");

  const nombre2 = document.getElementById("nombre2");
  const dni2 = document.getElementById("dni2");
  const tel2 = document.getElementById("tel2");
  const mail2 = document.getElementById("mail2");
  const detalle2 = document.getElementById("detalle2");

  // 🔥 APAGAMOS INLINE (para que no aparezca debajo del select)
  const reqInline = document.getElementById("reqInline");
  if (reqInline) {
    reqInline.style.display = "none";
    reqInline.innerHTML = "";
  }

  if (tramite2 && hintTramite2 && formTramites && enviar2 && ok2 && nombre2 && dni2 && tel2 && mail2 && detalle2) {
    tramite2.innerHTML =
      `<option value="">Seleccionar…</option>` +
      TRAMITES_LISTA.map(t => `<option value="${t.id}">${t.label}</option>`).join("");

    tramite2.addEventListener("change", () => {
      const v = tramite2.value;
      const t = TRAMITES_LISTA.find(x => x.id === v);

      if (!v) {
        formTramites.classList.add("formHidden");
        hintTramite2.textContent = "";
        return;
      }

      hintTramite2.textContent = t ? `💡 ${t.hint}` : "";
      formTramites.classList.remove("formHidden");

      // ✅ POPUP SOLO TRÁMITES
      if (t) {
        abrirModalTramites({
          title: `Requisitos: ${t.label}`,
          subtitle: "Podés presentar virtual o en papel.",
          items: t.req,
        });
      }
    });

    enviar2.addEventListener("click", () => {
      const v = tramite2.value;
      if (!v) return alert("Elegí un trámite.");
      if (!nombre2.value.trim()) return alert("Completá tu nombre.");
      if (!dni2.value.trim()) return alert("Completá tu DNI.");
      if (!tel2.value.trim()) return alert("Completá tu teléfono.");
      if (!detalle2.value.trim()) return alert("Escribí una descripción breve.");

      const t = TRAMITES_LISTA.find(x => x.id === v);
      const tramiteLabel = t ? t.label : v;
      const fecha = new Date().toLocaleString("es-AR");

      const msg =
`📌 *Trámite web*
📄 Trámite: *${tramiteLabel}*
👤 Nombre: ${nombre2.value.trim()}
🆔 DNI: ${dni2.value.trim()}
📱 Teléfono: ${tel2.value.trim()}
✉️ Mail: ${mail2.value.trim() || "-"}
📝 Descripción: ${detalle2.value.trim()}
🕒 Fecha/Hora: ${fecha}`;

      ok2.style.display = "block";
      setTimeout(() => ok2.style.display = "none", 2500);
      abrirWhatsApp(msg);
    });
  }

  // =====================
  // 3) DATOS (SIN POPUP, NADA DE REQUISITOS)
  // =====================
  const DATOS_LISTA = [
    { id: "estado", label: "Estado de consulta", hint: "Consultá el estado o seguimiento." },
    { id: "requisitos", label: "Requisitos", hint: "Te informamos requisitos y documentación." },
    { id: "costos", label: "Costos / honorarios", hint: "Consultá costos, formas de pago, etc." },
    { id: "otro", label: "Otra consulta", hint: "Describí tu consulta brevemente." },
  ];

  const datosSelect = document.getElementById("datosSelect");
  const hintDatos = document.getElementById("hintDatos");
  const formDatos = document.getElementById("formDatos");
  const enviarDatos = document.getElementById("enviarDatos");
  const okDatos = document.getElementById("okDatos");

  const nombreDatos = document.getElementById("nombreDatos");
  const dniDatos = document.getElementById("dniDatos");
  const telDatos = document.getElementById("telDatos");
  const mailDatos = document.getElementById("mailDatos");
  const detalleDatos = document.getElementById("detalleDatos");

  if (datosSelect && hintDatos && formDatos && enviarDatos && okDatos && nombreDatos && dniDatos && telDatos && mailDatos && detalleDatos) {
    datosSelect.innerHTML =
      `<option value="">Seleccionar…</option>` +
      DATOS_LISTA.map(d => `<option value="${d.id}">${d.label}</option>`).join("");

    datosSelect.addEventListener("change", () => {
      const v = datosSelect.value;
      const d = DATOS_LISTA.find(x => x.id === v);

      if (!v) {
        formDatos.classList.add("formHidden");
        hintDatos.textContent = "";
        return;
      }

      hintDatos.textContent = d ? `💡 ${d.hint}` : "";
      formDatos.classList.remove("formHidden");

      // 🚫 NO POPUP EN DATOS (aunque elijan "requisitos")
      // (no hacer nada acá)
    });

    enviarDatos.addEventListener("click", () => {
      const v = datosSelect.value;
      if (!v) return alert("Elegí una opción en Datos.");

      const aceptoDatos = document.getElementById("aceptoDatos");
      const errDatos = document.getElementById("errDatos");

      if (!aceptoDatos || !aceptoDatos.checked) {
        if (errDatos) errDatos.style.display = "block";
        return alert("Tenés que aceptar los términos para continuar.");
      } else {
        if (errDatos) errDatos.style.display = "none";
      }

      if (!nombreDatos.value.trim()) return alert("Completá tu nombre.");
      if (!dniDatos.value.trim()) return alert("Completá tu DNI.");
      if (!telDatos.value.trim()) return alert("Completá tu teléfono.");
      if (!detalleDatos.value.trim()) return alert("Escribí una descripción breve.");

      const d = DATOS_LISTA.find(x => x.id === v);
      const tipoLabel = d ? d.label : v;
      const fecha = new Date().toLocaleString("es-AR");

      const msg =
`📌 *Consulta (Datos)*
🧾 Tipo: *${tipoLabel}*
👤 Nombre: ${nombreDatos.value.trim()}
🆔 DNI: ${dniDatos.value.trim()}
📱 Teléfono: ${telDatos.value.trim()}
✉️ Mail: ${mailDatos.value.trim() || "-"}
📝 Descripción: ${detalleDatos.value.trim()}
🕒 Fecha/Hora: ${fecha}`;

      okDatos.style.display = "block";
      setTimeout(() => okDatos.style.display = "none", 2500);
      abrirWhatsApp(msg);
    });
  }
});
