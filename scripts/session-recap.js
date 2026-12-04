// Session-Rückblick: Kopier-Button für die Vorlage.
// Ein Klick auf ein Element mit der Klasse „sr-kopieren“ kopiert vorlage.txt in die Zwischenablage.
// Dabei werden {{kampagne}} durch den Weltnamen und {{spieler}} durch die Namen der Spieler-Accounts ersetzt.

const MODULE_ID = "session-recap";
let vorlage = null;

async function ladeVorlage() {
  if (vorlage !== null) return vorlage;
  const response = await fetch(foundry.utils.getRoute(`modules/${MODULE_ID}/vorlage.txt`), { cache: "no-cache" });
  if (!response.ok) throw new Error(`vorlage.txt nicht gefunden (HTTP ${response.status})`);
  vorlage = (await response.text()).trimEnd();
  return vorlage;
}

function fuelleVorlage(text) {
  const spieler = game.users.filter(user => !user.isGM).map(user => user.name).sort((a, b) => a.localeCompare(b, "de"));
  return text
    .replaceAll("{{kampagne}}", game.world.title)
    .replaceAll("{{spieler}}", spieler.length ? spieler.join(", ") : "keine in Foundry hinterlegt");
}

Hooks.once("ready", () => {
  ladeVorlage().catch(err => console.error(`${MODULE_ID} |`, err));
});

document.addEventListener("click", async event => {
  const knopf = event.target instanceof Element ? event.target.closest(".sr-kopieren") : null;
  if (!knopf || knopf.closest(".ProseMirror")) return; // Im Editor nicht auslösen.
  event.preventDefault();
  try {
    const text = fuelleVorlage(await ladeVorlage());
    await game.clipboard.copyPlainText(text);
    ui.notifications.info("Vorlage kopiert. Bei Claude oder ChatGPT einfügen und deine Notizen dahinter setzen.");
  } catch (err) {
    console.error(`${MODULE_ID} |`, err);
    ui.notifications.error("Vorlage konnte nicht kopiert werden. Details in der Konsole (F12).");
  }
});
