console.log("✅ FormView.js (versión validación con mensajes) cargado");


// src/components/FormView.js
import FileUpload from './fileUpload.js';

// Constantes de validación
const NAME_PATTERN = '^[A-Za-záéíóúñÁÉÍÓÚÑ\\s]+$';

export default function FormView() {
  const mount = document.getElementById('form-view');
  if (!mount) return;

  mount.innerHTML = `
    <div class="max-w-md mx-auto space-y-6 w-82">
      <!-- Upload -->
      <div id="upload-container"></div>

      <!-- Form inputs -->
      <form id="ticket-form" class="space-y-4" novalidate>
        <div>
          <label for="name" class="block text-sm font-medium text-white mb-1">Full Name</label>
          <input id="name" name="name" type="text" required maxlength="50" pattern="${NAME_PATTERN}"
            class="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
          <p id="error-name" class="text-xs text-rose-400 mt-1 hidden"></p>
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-white mb-1">Email</label>
          <input id="email" name="email" type="email" required
            class="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
          <p id="error-email" class="text-xs text-rose-400 mt-1 hidden"></p>
        </div>

        <div>
          <label for="github" class="block text-sm font-medium text-white mb-1">GitHub Username</label>
          <input id="github" name="github" type="text" maxlength="50" placeholder="@yourusername" required
            class="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
          <p id="error-github" class="text-xs text-rose-400 mt-1 hidden"></p>
        </div>

        <button type="submit"
          class="w-full py-3 rounded-lg bg-rose-400 text-black font-semibold">
          Generate My Ticket
        </button>
      </form>
    </div>
  `;

  // Montar el componente Upload dentro del div upload-container
  FileUpload('upload-container');

  // Estado simple local
  let avatarFile = null;
  let avatarURL = '';

  // Escuchar el evento custom que lanza FileUpload
  const uploadMount = document.getElementById('upload-container');
  uploadMount.addEventListener('avatar-selected', (e) => {
    avatarFile = e.detail.file;
    avatarURL = e.detail.url;
  });

  // Manejar submit del form con validaciones
  const form = mount.querySelector('#ticket-form');
  const name = form.querySelector('#name');
  const email = form.querySelector('#email');
  const github = form.querySelector('#github');








console.log("¿Encontró el form?", form);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log("Evento submit CAPTURADO");
  console.log("Valores capturados:", { 
  name: name.value, 
  email: email.value, 
  github: github.value, 
  avatarFile, 
  avatarURL 
});

  let isValid = true;

  // limpiar errores antes de validar
  mount.querySelectorAll('p[id^="error-"]').forEach(p => {
  console.log("Encontró errores para limpiar:", mount.querySelectorAll('p[id^="error-"]'));

    p.textContent = '';
    p.classList.add('hidden');
  });

  const fileError = document.getElementById('file-error');
  fileError.classList.add('hidden');


  console.log("Valor de name:", `"${name.value}"`);

  // Full Name
  const nameVal = name.value.trim();
  if (!nameVal) {
    const errorEl = document.getElementById('error-name');
    errorEl.textContent = 'Full name is required.';
    errorEl.classList.remove('hidden');
    isValid = false;
  } else if (!/^[A-Za-záéíóúñÁÉÍÓÚÑ\s]+$/.test(nameVal)) {
    const errorEl = document.getElementById('error-name');
    errorEl.textContent = 'Please use only letters (no numbers or special characters).';
    errorEl.classList.remove('hidden');
    isValid = false;
  }

  // Email
  const emailVal = email.value.trim();
  if (!emailVal) {
    const errorEl = document.getElementById('error-email');
    errorEl.textContent = 'Email is required.';
    errorEl.classList.remove('hidden');
    isValid = false;
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailVal)) {
    const errorEl = document.getElementById('error-email');
    errorEl.textContent = 'Please enter a valid email.';
    errorEl.classList.remove('hidden');
    isValid = false;
  }

  // GitHub
  const githubVal = github.value.trim();
  if (!githubVal) {
  const errorEl = document.getElementById('error-github');
  errorEl.textContent = 'GitHub username is required.';
  errorEl.classList.remove('hidden');
  isValid = false;
} else if (!/^@?[\w-]{1,39}$/.test(githubVal)) {
  const errorEl = document.getElementById('error-github');
  errorEl.textContent = 'Invalid GitHub username.';
  errorEl.classList.remove('hidden');
  isValid = false;
}


  // Upload obligatorio
  if (!avatarFile) {
    fileError.textContent = 'Please upload an image.';
    fileError.classList.remove('hidden');
    isValid = false;
  }

  if (!isValid) return;

  // si todo ok
  console.log({
    name: name.value,
    email: emailVal,
    github: githubVal,
    avatarFile,
    avatarURL
  });
});


//   console.log("¿Encontró el form?", form);
// form.addEventListener('submit', (e) => {
//   e.preventDefault();
//   console.log("Evento submit CAPTURADO");
// });
// console.log("Listener ENGANCHADO al form");


//   form.addEventListener('submit', (e) => {
    
//     e.preventDefault();
//     console.log("Evento submit CAPTURADO");
//     console.log("Valores capturados:", { name, email, github, avatarFile, avatarURL });

//     let isValid = true;

//     // limpiar errores antes de validar
//     mount.querySelectorAll('p[id^="error-"]').forEach(p => {
//       p.textContent = '';
//       p.classList.add('hidden');
//     });

//     const fileError = document.getElementById('file-error');
//     fileError.classList.add('hidden');

//     // Full Name
//     if (!name.value.trim()) {
//       const errorEl = document.getElementById('error-name');
//       errorEl.textContent = 'Full name is required.';
//       errorEl.classList.remove('hidden');
//       isValid = false;
//     }

//     // Email
//     const emailVal = email.value.trim();
//     if (!emailVal) {
//       const errorEl = document.getElementById('error-email');
//       errorEl.textContent = 'Email is required.';
//       errorEl.classList.remove('hidden');
//       isValid = false;
//     } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailVal)) {
//       const errorEl = document.getElementById('error-email');
//       errorEl.textContent = 'Please enter a valid email.';
//       errorEl.classList.remove('hidden');
//       isValid = false;
//     }

//     // GitHub (opcional pero con formato @username si se llena)
//     const githubVal = github.value.trim();
//     if (githubVal && !/^@?[\w-]{1,39}$/.test(githubVal)) {
//       const errorEl = document.getElementById('error-github');
//       errorEl.textContent = 'Invalid GitHub username.';
//       errorEl.classList.remove('hidden');
//       isValid = false;
//     }


//     // Upload obligatorio
//     if (!avatarFile) {
//       fileError.textContent = 'Please upload an image.';
//       fileError.classList.remove('hidden');
//       isValid = false;
//     }

//     if (!isValid) return;

//     // si todo ok, ya podrías pasar a SuccessView
//     console.log({
//       name: name.value,
//       email: emailVal,
//       github: githubVal,
//       avatarFile,
//       avatarURL
//     });
//   });
//   console.log("¿Encontró el form?", form);

}
