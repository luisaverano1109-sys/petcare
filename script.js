// ========================================
// DATOS DE PETCARE
// ========================================

const categories = [
  {
    name: "Veterinaria",
    icon: "✚",
    desc: "Consultas, vacunas y atención para la salud de tu mascota."
  },
  {
    name: "Peluquería y baño",
    icon: "✂",
    desc: "Higiene, baño y cuidado estético para perros y gatos."
  },
  {
    name: "Paseadores",
    icon: "♧",
    desc: "Paseos seguros y acompañamiento al aire libre."
  },
  {
    name: "Cuidado temporal",
    icon: "⌂",
    desc: "Alojamiento y cuidado cuando no puedes estar."
  },
  {
    name: "Adiestramiento",
    icon: "♡",
    desc: "Aprendizaje y hábitos positivos para tu mascota."
  }
];

const providers = [
  {
    id: 1,
    name: "Veterinaria Huellas",
    category: "Veterinaria",
    location: "Chapinero, Bogotá",
    description: "Atención integral para perros y gatos. Consulta general, vacunas y controles preventivos.",
    price: "Desde $45.000",
    emoji: "🩺",
    services: [
      "Consulta general",
      "Vacunación",
      "Control preventivo"
    ]
  },
  {
    id: 2,
    name: "Estética Patitas",
    category: "Peluquería y baño",
    location: "Teusaquillo, Bogotá",
    description: "Baño, corte y cuidado estético con productos adecuados para cada mascota.",
    price: "Desde $35.000",
    emoji: "🛁",
    services: [
      "Baño y secado",
      "Corte de pelo",
      "Limpieza básica"
    ]
  },
  {
    id: 3,
    name: "Paseos con Luna",
    category: "Paseadores",
    location: "Usaquén, Bogotá",
    description: "Paseos individuales y acompañamiento responsable para perros.",
    price: "Desde $25.000",
    emoji: "🐕",
    services: [
      "Paseo individual",
      "Paseo grupal",
      "Visita a domicilio"
    ]
  },
  {
    id: 4,
    name: "Hogar Patitas",
    category: "Cuidado temporal",
    location: "Suba, Bogotá",
    description: "Cuidado temporal en un ambiente familiar y acompañado.",
    price: "Desde $50.000",
    emoji: "🏡",
    services: [
      "Cuidado por día",
      "Alojamiento",
      "Visita de cuidado"
    ]
  },
  {
    id: 5,
    name: "Aprende con Toby",
    category: "Adiestramiento",
    location: "Engativá, Bogotá",
    description: "Sesiones de aprendizaje con refuerzo positivo y orientación para familias.",
    price: "Desde $60.000",
    emoji: "🎓",
    services: [
      "Obediencia básica",
      "Hábitos en casa",
      "Orientación familiar"
    ]
  }
];


// ========================================
// FUNCIONES GENERALES
// ========================================

const $ = selector => document.querySelector(selector);

const readRequests = () => {
  try {
    return JSON.parse(
      localStorage.getItem("petcare_requests") || "[]"
    );
  } catch (error) {
    return [];
  }
};

const saveRequests = data => {
  localStorage.setItem(
    "petcare_requests",
    JSON.stringify(data)
  );
};


// ========================================
// ENCABEZADO
// ========================================

function header() {
  const el = $("#site-header");

  if (!el) return;

  el.innerHTML = `
    <header class="site-header">
      <div class="container nav-wrap">

        <a class="brand" href="index.html">
          🐾 <span>Pet</span>Care
        </a>

        <button
          class="menu-toggle"
          id="menu-toggle"
          aria-label="Abrir menú"
        >
          ☰
        </button>

        <nav class="nav-links" id="nav-links">
          <a href="index.html">Inicio</a>
          <a href="categorias.html">Servicios</a>
          <a href="proveedores.html">Proveedores</a>
          <a href="mis-solicitudes.html">Mis solicitudes</a>
        </nav>

        <div class="nav-actions">
          <a class="text-link" href="login.html">
            Iniciar sesión
          </a>

          <a class="btn btn-outline" href="registro.html">
            Registrarse
          </a>
        </div>

      </div>
    </header>
  `;

  $("#menu-toggle").addEventListener("click", () => {
    $("#nav-links").classList.toggle("open");
  });
}


// ========================================
// PIE DE PÁGINA
// ========================================

function footer() {
  const el = $("#site-footer");

  if (!el) return;

  el.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-inner">

        <b>🐾 PetCare</b>

        <span>
          Conectando mascotas con el cuidado que merecen.
        </span>

        <span>
          Privacidad · Términos · © 2026 PetCare
        </span>

      </div>
    </footer>
  `;
}


// ========================================
// TARJETAS DE PROVEEDORES
// ========================================

function providerCard(provider) {
  return `
    <article class="provider-card">

      <div class="provider-top">

        <div class="avatar">
          ${provider.emoji}
        </div>

        <div>
          <h3>${provider.name}</h3>

          <p>
            ${provider.category} · ${provider.location}
          </p>

          <p>${provider.price}</p>
        </div>

      </div>

      <p>${provider.description}</p>

      <a
        class="btn btn-outline"
        href="perfil-proveedor.html?id=${provider.id}"
      >
        Ver perfil
      </a>

    </article>
  `;
}


// ========================================
// PÁGINA DE INICIO
// ========================================

function initHome() {
  const list = $("#featured-providers");

  if (list) {
    list.innerHTML = providers
      .slice(0, 3)
      .map(provider => providerCard(provider))
      .join("");
  }

  const button = $("#home-search");

  if (button) {
    button.addEventListener("click", () => {

      const category = $("#home-category").value;
      const locationText = $("#home-location").value;

      location.href =
        `proveedores.html?categoria=${encodeURIComponent(category)}&ubicacion=${encodeURIComponent(locationText)}`;

    });
  }
}


// ========================================
// PÁGINA DE CATEGORÍAS
// ========================================

function initCategories() {
  const el = $("#all-categories");

  if (!el) return;

  el.innerHTML = categories.map(category => `
    <a
      class="category-card"
      href="proveedores.html?categoria=${encodeURIComponent(category.name)}"
    >

      <span class="category-icon">
        ${category.icon}
      </span>

      <h3>${category.name}</h3>

      <p>${category.desc}</p>

      <span class="text-link">
        Ver servicios →
      </span>

    </a>
  `).join("");
}


// ========================================
// BÚSQUEDA Y FILTROS DE PROVEEDORES
// ========================================

function initProviders() {
  const results = $("#provider-results");

  if (!results) return;

  const params = new URLSearchParams(location.search);

  $("#provider-category").value =
    params.get("categoria") || "";

  $("#provider-location").value =
    params.get("ubicacion") || "";

  function render() {

    const query = $("#provider-search")
      .value.toLowerCase();

    const category = $("#provider-category").value;

    const locationText = $("#provider-location")
      .value.toLowerCase();

    const found = providers.filter(provider => {

      const matchesQuery =
        !query ||
        (
          provider.name +
          " " +
          provider.category +
          " " +
          provider.description
        ).toLowerCase().includes(query);

      const matchesCategory =
        !category ||
        provider.category === category;

      const matchesLocation =
        !locationText ||
        provider.location.toLowerCase().includes(locationText);

      return (
        matchesQuery &&
        matchesCategory &&
        matchesLocation
      );

    });

    $("#provider-count").textContent =
      `${found.length} proveedor(es) encontrados en el directorio de ejemplo.`;

    if (found.length > 0) {

      results.innerHTML = found
        .map(provider => providerCard(provider))
        .join("");

    } else {

      results.innerHTML = `
        <div class="result-empty">
          No encontramos proveedores con esos filtros.
          Prueba con otra categoría o ubicación.
        </div>
      `;

    }
  }

  $("#filter-providers").addEventListener("click", render);

  $("#clear-filters").addEventListener("click", () => {

    $("#provider-search").value = "";
    $("#provider-category").value = "";
    $("#provider-location").value = "";

    render();

  });

  render();
}


// ========================================
// PERFIL DEL PROVEEDOR
// ========================================

function initProfile() {
  const el = $("#provider-profile");

  if (!el) return;

  const params = new URLSearchParams(location.search);

  const id = Number(params.get("id")) || 1;

  const provider =
    providers.find(item => item.id === id) || providers[0];

  el.innerHTML = `

    <a class="btn btn-outline" href="proveedores.html">
      ← Regresar a proveedores
    </a>

    <div class="profile-layout">

      <section>

        <div class="panel profile-heading">

          <div class="avatar">
            ${provider.emoji}
          </div>

          <div>

            <span class="eyebrow">
              ${provider.category}
            </span>

            <h1>${provider.name}</h1>

            <p class="muted">
              ⌖ ${provider.location}
            </p>

            <p>${provider.description}</p>

          </div>

        </div>

        <div class="panel">

          <h2>Servicios disponibles</h2>

          ${provider.services.map((service, index) => `
            <div class="service-row">

              <span>
                <b>${service}</b><br>

                <small class="muted">
                  Servicio para el bienestar de tu mascota.
                </small>
              </span>

              <b>
                ${["$65.000", "$45.000", "$50.000"][index]}
              </b>

            </div>
          `).join("")}

        </div>

        <div class="panel">

          <h2>Información adicional</h2>

          <p class="muted">
            Consulta disponibilidad y detalles directamente
            con el proveedor al enviar tu solicitud.
          </p>

        </div>

      </section>

      <aside class="panel">

        <h2>Información de contacto</h2>

        <p>📍 ${provider.location}</p>

        <p>
          🕒 Lunes a sábado · 8:00 a. m. – 6:00 p. m.
        </p>

        <p class="muted small">
          Información demostrativa del prototipo.
        </p>

        <a
          class="btn btn-primary btn-full"
          href="solicitud.html?proveedor=${provider.id}"
        >
          Solicitar servicio
        </a>

      </aside>

    </div>
  `;
}


// ========================================
// REGISTRO DE USUARIO
// ========================================

function initRegister() {
  const form = $("#register-form");

  if (!form) return;

  form.addEventListener("submit", event => {

    event.preventDefault();

    const user = {
      name: $("#reg-name").value,
      email: $("#reg-email").value,
      role: $("#reg-role").value
    };

    localStorage.setItem(
      "petcare_user",
      JSON.stringify(user)
    );

    $("#register-message").textContent =
      "Cuenta de demostración creada. Ya puedes iniciar sesión.";

    form.reset();

  });
}


// ========================================
// INICIO DE SESIÓN
// ========================================

function initLogin() {
  const form = $("#login-form");

  if (!form) return;

  form.addEventListener("submit", event => {

    event.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("petcare_user") || "null"
    );

    const email = $("#login-email").value;

    if (user && user.email === email) {

      $("#login-message").textContent =
        `¡Bienvenido/a, ${user.name}! Sesión de demostración iniciada.`;

      setTimeout(() => {
        location.href = "index.html";
      }, 900);

    } else {

      $("#login-message").textContent =
        "No encontramos una cuenta de demostración con ese correo. Puedes registrarte primero.";

    }

  });
}


// ========================================
// FORMULARIO DE SOLICITUD
// ========================================

function initRequest() {
  const form = $("#request-form");

  if (!form) return;

  const params = new URLSearchParams(location.search);

  const id = params.get("proveedor");

  const provider = providers.find(
    item => item.id === Number(id)
  );

  if (provider) {

    const note = document.createElement("p");

    note.className = "muted";

    note.textContent =
      `Proveedor seleccionado: ${provider.name}`;

    form.prepend(note);

  }

  form.addEventListener("submit", event => {

    event.preventDefault();

    const data = readRequests();

    data.unshift({

      pet: $("#req-pet").value,

      service: $("#req-service").value,

      type: $("#req-type").value,

      date: $("#req-date").value,

      notes: $("#req-notes").value,

      status: "Pendiente",

      provider: provider
        ? provider.name
        : "Por asignar"

    });

    saveRequests(data);

    $("#request-message").textContent =
      "¡Solicitud guardada en este navegador! Puedes consultarla en Mis solicitudes.";

    form.reset();

  });
}


// ========================================
// MOSTRAR SOLICITUDES
// ========================================

function requestRows() {

  const data = readRequests();

  return data.map(request => `

    <tr>

      <td>${escapeHtml(request.pet)}</td>

      <td>${escapeHtml(request.service)}</td>

      <td>${escapeHtml(request.date)}</td>

      <td>
        <span class="status status-pending">
          ${escapeHtml(request.status)}
        </span>
      </td>

    </tr>

  `).join("");

}


// ========================================
// PROTEGER TEXTO MOSTRADO EN HTML
// ========================================

function escapeHtml(text) {

  return String(text).replace(/[&<>"']/g, character => ({

    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"

  })[character]);

}


// ========================================
// PÁGINA MIS SOLICITUDES
// ========================================

function initRequests() {

  const table = $("#requests-table");

  if (!table) return;

  const data = readRequests();

  table.innerHTML = requestRows();

  $("#requests-empty").style.display =
    data.length ? "none" : "block";

  $(".table-wrap").style.display =
    data.length ? "block" : "none";

}


// ========================================
// PANELES DE PROVEEDOR Y ADMINISTRADOR
// ========================================

function initDashboards() {

  const data = readRequests();

  const providerTable = $("#provider-requests");

  const adminCount = $("#admin-count");

  const newCount = $("#new-count");

  if (providerTable) {

    providerTable.innerHTML = data.length
      ? requestRows()
      : `
        <tr>
          <td colspan="4">
            Todavía no hay solicitudes registradas.
          </td>
        </tr>
      `;

    newCount.textContent = data.length;

  }

  if (adminCount) {

    adminCount.textContent = data.length;

  }

}


// ========================================
// INICIALIZAR TODAS LAS FUNCIONES
// ========================================

document.addEventListener("DOMContentLoaded", () => {

  header();

  footer();

  initHome();

  initCategories();

  initProviders();

  initProfile();

  initRegister();

  initLogin();

  initRequest();

  initRequests();

  initDashboards();

});