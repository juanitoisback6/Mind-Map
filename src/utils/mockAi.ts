function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function pickDelay(): number {
  return 600 + Math.floor(Math.random() * 700);
}

export type AiMode = 'main' | 'context';

export interface AskOptions {
  mode?: AiMode;
}

function formatAnswer(question: string, mode: AiMode): string {
  if (mode === 'context') {
    return `[Contexto] Paréntesis explicativo relacionado con «${question.slice(0, 40)}${question.length > 40 ? '…' : ''}». Definición breve o aclaración lateral simulada por la IA.`;
  }
  return `[Historia principal] Desarrollo del hilo conductor sobre «${question.slice(0, 40)}${question.length > 40 ? '…' : ''}». Respuesta simulada que profundiza en la dirección vertical del mapa mental.`;
}

export async function ask(question: string, options: AskOptions = {}): Promise<string> {
  const mode = options.mode === 'context' ? 'context' : 'main';
  await sleep(pickDelay());
  return formatAnswer(question, mode);
}

export default { ask };
