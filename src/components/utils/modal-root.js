// React 18: ReactDOM.render dejó de ser la forma recomendada; reutilizamos un root por contenedor
import { createRoot } from 'react-dom/client';

const roots = new Map();

export function modalRoot(id) {
  if (!roots.has(id)) roots.set(id, createRoot(document.getElementById(id)));
  return roots.get(id);
}
