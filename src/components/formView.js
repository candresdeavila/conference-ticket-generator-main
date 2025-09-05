// src/components/FormView.js
import FileUpload from './fileUpload.js';

export default function FormView() {
  const mount = document.getElementById('form-view');
  if (!mount) return;

  mount.innerHTML = `
    <div class="max-w-md mx-auto space-y-6 w-82">
      <!-- Upload -->
      <div id="upload-container"></div>

      <!-- Form inputs -->
      <form id="ticket-form" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-white mb-1" for="name">Full Name</label>
          <input id="name" name="name" type="text" required class="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
        </div>

        <div>
          <label class="block text-sm font-medium text-white mb-1" for="email">Email</label>
          <input id="email" name="email" type="email" required class="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
        </div>

        <div>
          <label class="block text-sm font-medium text-white mb-1" for="github">GitHub Username</label>
          <input id="github" name="github" type="text" placeholder="@yourusername" class="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-white" />
        </div>

        <button type="submit" class="w-full py-3 rounded-lg bg-rose-400 text-black font-semibold">Generate My Ticket</button>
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
    // console.log('Avatar seleccionado:', avatarFile, avatarURL);
  });

  // Manejar submit del form (ejemplo básico)
  const form = mount.querySelector('#ticket-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const github = form.querySelector('#github').value.trim();

    // validación básica
    if (!name || !email) {
      alert('Por favor completa nombre y email.');
      return;
    }

    // aquí podrías enviar los datos al SuccessView o stateManager
    // por ahora solo lo mostramos en consola
    console.log({ name, email, github, avatarFile, avatarURL });

    // ejemplo: ocultar form y mostrar success (implementar SuccessView aparte)
    // document.getElementById('form-view').classList.add('hidden');
    // document.getElementById('success-view').classList.remove('hidden');
    // SuccessView({ name, email, github, avatarURL });
  });
}
