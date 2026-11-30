// Desarrollado por: Sebastián Maquera (src/components/atoms/Input.jsx)

import React from 'react';
import { Form } from 'react-bootstrap';

export function Input(props) {
  const tipo = props.as ? undefined : (props.type || 'text');
  const clases = `border-secondary ${props.className || ''}`.trim();

  return (
    <Form.Control
      {...props}
      type={tipo}
      className={clases}
    />
  );
}

export default Input;