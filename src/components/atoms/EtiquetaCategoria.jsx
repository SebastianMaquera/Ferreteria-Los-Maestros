// Desarrollado por: Camilo Alarcón (src/components/atoms/EtiquetaCategoria.jsx)

import React from 'react';
import { Badge } from 'react-bootstrap';

export function EtiquetaCategoria(props) {
  return <Badge bg={props.bg || 'secondary'}>{props.texto}</Badge>;
}

export default EtiquetaCategoria;