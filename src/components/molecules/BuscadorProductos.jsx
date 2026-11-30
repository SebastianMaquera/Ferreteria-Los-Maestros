// Desarrollado por: Sebastián Maquera (src/components/molecules/BuscadorProductos.jsx)

import React from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';

export function BuscadorProductos(props) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (props.onBuscar) {
      props.onBuscar();
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Buscar productos por nombre, marca o categoría..."
          value={props.valor}
          onChange={props.onChange}
          className="border-secondary"
        />
        {props.valor && (
          <Button
            variant="outline-secondary"
            onClick={() => props.onChange({ target: { value: '' } })}
          >
            ✕
          </Button>
        )}
        <Button variant="warning" type="submit" className="fw-bold text-dark px-4">
          🔍 Buscar
        </Button>
      </InputGroup>
    </Form>
  );
}

export default BuscadorProductos;