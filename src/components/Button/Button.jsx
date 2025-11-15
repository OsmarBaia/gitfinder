import React from 'react';
import './Button.css'; // Importe o arquivo CSS

function Button({ onClick }) {
  return (
    <button className="button-container" onClick={onClick}>
      Buscar
    </button>
  );
}

export default Button;