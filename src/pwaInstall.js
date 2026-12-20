let installPrompt = null;
const installButtons = document.querySelectorAll("[data-pwa-install]");
const installStatuses = document.querySelectorAll("[data-pwa-install-status]");
const isStandalone =
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

function setStatus(message) {
  installStatuses.forEach((status) => {
    status.textContent = message;
  });
}

function markAsInstalled() {
  installButtons.forEach((button) => {
    button.textContent = "PWA installata";
    button.disabled = true;
  });
}

if (isStandalone) {
  markAsInstalled();
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  markAsInstalled();
  setStatus("App installata correttamente.");
});

installButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    if (isStandalone) {
      setStatus("Il sito è già installato come app.");
      return;
    }

    if (!installPrompt) {
      const isAppleMobile = /iPhone|iPad|iPod/i.test(window.navigator.userAgent);
      setStatus(
        isAppleMobile
          ? "Per installarla, tocca Condividi e poi Aggiungi alla schermata Home."
          : "L'installazione non è disponibile in questo browser. Apri il sito con un browser compatibile tramite HTTPS.",
      );
      return;
    }

    const prompt = installPrompt;
    installPrompt = null;

    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      setStatus(
        choice.outcome === "accepted"
          ? "Installazione avviata."
          : "Installazione annullata.",
      );
    } catch (error) {
      console.error("Impossibile avviare l'installazione della PWA.", error);
      setStatus("Non è stato possibile avviare l'installazione. Riprova dal menu del browser.");
    }
  });
});

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker
    .register(`${import.meta.env.BASE_URL}sw.js`, {
      scope: import.meta.env.BASE_URL,
    })
    .catch((error) => {
      console.error("Impossibile registrare il service worker della PWA.", error);
    });
}
