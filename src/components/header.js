// src/components/Header.js
export default function header() {
  const header = document.getElementById('header-container');
  if (!header) return;

  header.innerHTML = `
    <div class="max-w-3xl mx-auto px-4 text-center text-white mb-6">
      <!-- badge / marca -->
      <div class="inline-flex items-center gap-2 px-3 py-1 mb-2">
        <img src="./public/logo-mark.svg" alt="logo-mark" class="h-4 w-4">
        <span class="text-base font-black tracking-widest">Coding Conf</span>
      </div>

      <!-- título -->
      <h1 class="mt-4 text-3xl md:text-5xl font-extrabold leading-tight">
        Your Journey to Coding Conf 2025 Starts here!
      </h1>

      <!-- subtítulo -->
      <p class="mt-3 md:mt-4 text-sm md:text-base text-white/80">
        Secure your spot at next year's biggest coding conference.
      </p>
    </div>
  `;
}
