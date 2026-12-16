// Reemplazo de react-fontawesome: genera el mismo <span class="fa fa-NOMBRE">
import React from 'react';

export default function FontAwesome({ name, className = '', ...props }) {
  return <span aria-hidden="true" {...props} className={`fa fa-${name} ${className}`.trim()} />;
}
