

// src/components/FileUpload.js
export default function FileUpload(mountId = 'upload-container') {
  const mount = document.getElementById(mountId);
  if (!mount) return;

  mount.innerHTML = `
    <div class="w-full max-w-xl mx-auto">
      <label class="block text-sm font-medium text-white mb-2">Upload Avatar</label>

      <div id="dropzone" 
        class="relative flex flex-col items-center justify-center h-36 border-2 border-dashed border-white/20 rounded-lg bg-white/5 text-white cursor-pointer overflow-hidden">
        
        <!-- Input real escondido -->
        <input id="avatar-input" type="file" accept="image/png, image/jpeg" class="hidden" />

        <!-- Contenido por defecto -->
        <div id="drop-content" class="text-center px-4">
          <div id="upload-icon" class="flex items-center justify-center w-11 h-11 bg-white/20 rounded-xl border border-white/30 mx-auto mb-2">
            <img src="./public/icon-upload.svg" alt="icon-upload" width="28" height="28" />
          </div>
          <p class="text-sm">Drag and drop or click to upload</p>
        </div>

        <!-- Preview -->
        <img id="avatar-preview" class="absolute w-12 h-12 object-cover rounded-xl hidden" alt="avatar preview" />
       
        <!-- Botones de acción -->
        <div id="upload-actions" class="hidden absolute bottom-3 flex gap-2">
          <button id="remove-btn" type="button" class="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 rounded-md text-white">Remove image</button>
          <button id="change-btn" type="button" class="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 rounded-md text-white">Change image</button>
        </div>
      
      </div>

      <!-- Error -->
      <p id="file-error" class="text-xs text-rose-400 mt-2 hidden"></p>
      <p class="text-xs text-white/60 mt-1">Upload your photo (JPG or PNG, max: 500KB)</p>
    </div>
  `;

  // Referencias
  const dropzone = mount.querySelector('#dropzone');
  const input = mount.querySelector('#avatar-input');
  const preview = mount.querySelector('#avatar-preview');
  const dropContent = mount.querySelector('#drop-content');
  const errorEl = mount.querySelector('#file-error');
  const actions = mount.querySelector('#upload-actions');
  const removeBtn = mount.querySelector('#remove-btn');
  const changeBtn = mount.querySelector('#change-btn');

  // ObjectURL control
  let currentObjectURL = null;
  function clearPreview() {
    if (currentObjectURL) {
      URL.revokeObjectURL(currentObjectURL);
      currentObjectURL = null;
    }
    preview.src = '';
    preview.classList.add('hidden');
    actions.classList.add('hidden');
    dropContent.classList.remove('hidden');
  }

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.remove('hidden');
    setTimeout(() => errorEl.classList.add('hidden'), 4000);
  }

  function handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showError('Only JPG or PNG images are allowed.');
      return;
    }
    const maxSize = 500 * 1024;
    if (file.size > maxSize) {
      showError('Image is too large. Max size is 500KB.');
      return;
    }

    clearPreview();
    currentObjectURL = URL.createObjectURL(file);
    preview.src = currentObjectURL;
    preview.classList.remove('hidden');
    dropContent.classList.add('hidden');
    actions.classList.remove('hidden');

    mount.dispatchEvent(new CustomEvent('avatar-selected', {
      detail: { file, url: currentObjectURL }
    }));
  }

  // Input change
  input.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    handleFile(f);
  });

  // Dropzone click abre input
  dropzone.addEventListener('click', () => input.click());

  // Drag & drop
  ['dragenter', 'dragover'].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('border-white');
    });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('border-white');
    });
  });
  dropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    if (dt && dt.files && dt.files.length) {
      handleFile(dt.files[0]);
    }
  });

  // Botones remove/change
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    clearPreview();
    input.value = '';
  });

  changeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    input.click();
  });

  // Limpiar objectURL al salir
  window.addEventListener('beforeunload', clearPreview);
}
