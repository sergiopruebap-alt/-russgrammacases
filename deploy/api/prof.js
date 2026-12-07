/* Única función de la app: perfiles y guardado del avance. La lógica está en lib/core.js, fuera de api/,
   porque Vercel convierte en una función cada archivo de esa carpeta. */
import { handle } from '../lib/core.js';

export default { fetch: handle };
export const config = { maxDuration: 15 };
