// Reemplazo de react-render-html (abandonado): misma firma, renderHTML(html) -> elementos de React
import parse from 'html-react-parser';

export default function renderHTML(html) {
  return parse(typeof html === 'string' ? html : '');
}
