/*FORMULARIO*/

/*
  Destino del formulario.
  - Si FORM_ENDPOINT está vacío, al enviar se abre el correo del visitante
    con el mensaje ya escrito (funciona sin ninguna cuenta).
  - Si se rellena con la URL de un servicio (p. ej. Formspree:
    "https://formspree.io/f/XXXXXXXX"), el mensaje se envía directamente.
*/
const FORM_ENDPOINT = "";
const EMAIL_CONTACTO = "juliaglezpez@gmail.com";

const formulario = document.querySelector("#formulario-contacto");

function validarCampo(campo, error, valido, texto) {
  if (!valido) {
    error.textContent = texto;
    campo.classList.add("is-invalid");
    campo.classList.remove("is-valid");
    return false;
  }
  error.textContent = "";
  campo.classList.remove("is-invalid");
  campo.classList.add("is-valid");
  return true;
}

if (formulario) {
  formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const nombre = document.querySelector("#nombre");
    const email = document.querySelector("#email");
    const mensaje = document.querySelector("#mensaje");
    const estado = document.querySelector("#contacto-estado");
    const boton = formulario.querySelector("button[type='submit']");

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    const ok = [
      validarCampo(nombre, document.querySelector("#error-nombre"),
        nombre.value.trim() !== "", "El nombre es obligatorio."),
      validarCampo(email, document.querySelector("#error-email"),
        emailValido, "Introduce un email válido."),
      validarCampo(mensaje, document.querySelector("#error-mensaje"),
        mensaje.value.trim() !== "", "El mensaje es obligatorio."),
    ].every(Boolean);

    if (!ok) return;

    if (!FORM_ENDPOINT) {
      const asunto = encodeURIComponent("Contacto desde ARC_01 — " + nombre.value.trim());
      const cuerpo = encodeURIComponent(
        mensaje.value.trim() + "\n\n" + nombre.value.trim() + "\n" + email.value.trim()
      );
      window.location.href =
        "mailto:" + EMAIL_CONTACTO + "?subject=" + asunto + "&body=" + cuerpo;
      estado.textContent =
        "Se ha abierto tu correo con el mensaje. Si no se abre, escríbeme a " +
        EMAIL_CONTACTO + ".";
      return;
    }

    boton.disabled = true;
    estado.textContent = "Enviando…";

    try {
      const respuesta = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" },
      });
      if (!respuesta.ok) throw new Error(respuesta.status);
      formulario.reset();
      formulario.querySelectorAll(".is-valid").forEach(function (campo) {
        campo.classList.remove("is-valid");
      });
      estado.textContent = "Mensaje enviado. Te responderé lo antes posible.";
    } catch (e) {
      estado.textContent =
        "No se ha podido enviar. Escríbeme directamente a " + EMAIL_CONTACTO + ".";
    } finally {
      boton.disabled = false;
    }
  });
}

/*ANIMACIONES*/
function inicializarAnimacionScroll() {
  const observador = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(".animar-scroll").forEach(function (elemento) {
    observador.observe(elemento);
  });
}

inicializarAnimacionScroll();
