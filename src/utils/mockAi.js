function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function pickDelay() {
  return 600 + Math.floor(Math.random() * 700);
}

function formatAnswer(mode) {
  if (mode === 'context') {
    return '[Prueba IA] Este es un contexto simulado para la rama lateral (horizontal).';
  }
  return '[Prueba IA] Esta es una respuesta simulada para la rama principal (vertical).';
}

export async function ask(question, options = {}) {
  const mode = options.mode === 'context' ? 'context' : 'main';
  await sleep(pickDelay());
  return formatAnswer(mode);
}

export default { ask };

