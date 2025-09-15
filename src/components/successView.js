export function renderSuccessView({ name, email, github, avatarURL }) {
  return `
    <section class="text-center max-w-lg mx-auto p-6">
      <h1 class="text-3xl md:text-4xl font-bold text-white mb-4">
        Congrats, <span class="text-rose-400">${name}</span>! <br />
        Your ticket is ready.
      </h1>
      <p class="text-gray-300 mb-8">
        We've emailed your ticket to 
        <span class="text-rose-400">${email}</span> 
        and will send updates in the run up to the event.
      </p>

      <div class="ticket-shape bg-white/5 rounded-2xl p-6 max-w-md mx-auto">
         <div class="flex items-center gap-4 mb-4">
             <img src="${avatarURL}" alt="${name}" class="w-16 h-16 rounded-full object-cover border border-white/20" />
             <div class="text-left">
               <h2 class="text-white font-semibold text-lg">${name}</h2>
               <p class="text-gray-400">@${github.replace('@', '')}</p>
            </div>
         </div>
         <div class="text-gray-300 text-sm">
          <p><strong>Coding Conf</strong></p>
          <p>Jan 31, 2025 / Austin, TX</p>
         </div>
      </div>
    </section>
  `;
}
