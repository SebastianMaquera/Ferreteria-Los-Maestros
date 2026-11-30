// Desarrollado por: Jonathan Ulloa (src/components/atoms/ButtonSubmit.jsx)

import React from 'react';
import { Button } from 'react-bootstrap';

export function ButtonSubmit(props) {
  const variant = props.variant || 'primary';
  const className = props.className || '';
  const loading = Boolean(props.loading);

  return (
    <Button
      variant={variant}
      size={props.size}
      type="submit"
      className={`w-100 py-2 fw-bold ${className}`.trim()}
      disabled={loading}
    >
      {loading ? 'Cargando...' : props.text}
    </Button>
  );
}

export default ButtonSubmit;