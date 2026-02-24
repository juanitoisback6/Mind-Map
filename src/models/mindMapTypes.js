// Estructuras de datos para el mapa mental.
// No usamos TypeScript; solo comentarios para documentar la forma.

// Un nodo del mapa mental:
// {
//   id: string,
//   text: string,
//   level: number,   // profundidad vertical (0, 1, 2, ...)
//   branch: number   // rama horizontal (0 = historia principal, >0 = paréntesis/contexto)
// }

// Una conexión entre nodos:
// {
//   id: string,
//   fromId: string,
//   toId: string,
//   type: 'vertical' | 'horizontal'
// }

export const NODE_TYPES = {
  VERTICAL: 'vertical',
  HORIZONTAL: 'horizontal',
};

