// src/components/FileUpload.js
export default function FileUpload(mountId = 'upload-container') {
  // 1) Obtén el contenedor donde se montará el upload
  const mount = document.getElementById(mountId);
  if (!mount) return; // si no existe, abortamos (seguro en dev)

  // 2) Insertamos el HTML del dropzone + preview + mensaje de error
  mount.innerHTML = `
    <div class="w-full max-w-xl mx-auto">
      <label class="block text-sm font-medium text-white mb-2">Upload Avatar</label>

      <div id="dropzone" 
        class="relative flex items-center justify-center h-36 border-2 border-dashed border-white/20 rounded-lg bg-white/3 text-white cursor-pointer overflow-hidden">
        
        <!-- Input real escondido -->
        <input id="avatar-input" type="file" accept="image/png, image/jpeg" class="hidden" />

        <!-- Contenido por defecto cuando no hay preview -->
        <div id="drop-content" class="text-center px-4">
          <!-- icono simple inline -->
          <div id="upload-icon" class="flex items-center justify-center w-11 h-11 bg-white/20 rounded-xl border border-white/30 mx-auto mb-2">
             <img src="./public/icon-upload.svg" alt="icon-upload" class="mx-auto mb-2" width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          </div>

          <!-- Botones de acción (inicialmente ocultos) -->
            <div id="upload-actions" class="hidden flex gap-2 mt-2">
               <button id="remove-btn" class="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 rounded-md text-white">Remove image</button>
               <button id="change-btn" class="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 rounded-md text-white">Change image</button>
            </div>

          <p class="text-sm">Drag and drop or click to upload</p>
          
        </div>
          
        
          <!-- Preview (oculto por defecto) -->
        <img id="avatar-preview" class="absolute inset-0 w-full h-full object-cover hidden" alt="avatar preview" />
      </div>

      <p class="text-xs text-white/60 mt-1">Upload your photo (JPG or PNG, max: 500KB)</p>

      <!-- error pequeño -->
      <p id="file-error" class="text-xs text-rose-400 mt-2 hidden"></p>
    </div>
  `;


  // 3) Referencias a elementos internos
  const dropzone = mount.querySelector('#dropzone');
  const input = mount.querySelector('#avatar-input');
  const preview = mount.querySelector('#avatar-preview');
  const dropContent = mount.querySelector('#drop-content');
  const errorEl = mount.querySelector('#file-error');

  // 4) manejo de objectURL para limpiar memoria
  let currentObjectURL = null;
  function clearPreview() {
    if (currentObjectURL) {
      URL.revokeObjectURL(currentObjectURL);
      currentObjectURL = null;
    }
    preview.src = '';
    preview.classList.add('hidden');
    dropContent.classList.remove('hidden');
  }

  // 5) mostrar error pequeño y ocultarlo luego
  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.remove('hidden');
    // opcional: ocultar después de 4s
    setTimeout(() => errorEl.classList.add('hidden'), 4000);
  }

  // 6) validaciones y mostrar preview
  function handleFile(file) {
    if (!file) return;
    // validar tipo
    if (!file.type.startsWith('image/')) {
      showError('Solo se permiten imágenes (JPG/PNG).');
      return;
    }
    // validar tamaño (500 KB)
    const maxSize = 500 * 1024;
    if (file.size > maxSize) {
      showError('La imagen es demasiado grande. Máx 500 KB.');
      return;
    }

    // todo ok: limpiar preview anterior y crear nuevo URL
    clearPreview();
    currentObjectURL = URL.createObjectURL(file);
    preview.src = currentObjectURL;
    preview.classList.remove('hidden');
    dropContent.classList.add('hidden');

    // 7) despachamos evento personalizado con file y url
    //    El FormView escuchará 'avatar-selected' en el mismo mount.
    mount.dispatchEvent(new CustomEvent('avatar-selected', {
      detail: { file, url: currentObjectURL }
    }));
  }

  // 8) listeners: input change y click para abrir selector
  input.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    handleFile(f);
  });
  dropzone.addEventListener('click', () => input.click());

  // 9) listeners drag & drop (previene comportamiento por defecto)
  ['dragenter', 'dragover'].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('border-white'); // indicador visual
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

  // 10) limpiar objectURL si la página se descarga o si reinician el componente
  window.addEventListener('beforeunload', clearPreview);
}
