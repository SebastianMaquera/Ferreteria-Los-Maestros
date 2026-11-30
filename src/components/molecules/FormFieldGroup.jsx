// Desarrollado por: Camilo Alarcón (src/components/molecules/FormFieldGroup.jsx)

import React from 'react';
import { Form } from 'react-bootstrap';
import { Input } from '../atoms/Input';

export function FormFieldGroup(props) {
  return (
    <Form.Group className="mb-3" controlId={props.controlId}>
      {props.label && <Form.Label className="fw-bold text-dark">{props.label}</Form.Label>}
      <Input
        type={props.type}
        name={props.name}
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
        maxLength={props.maxLength}
        as={props.as}
        rows={props.rows}
        required={props.required}
        disabled={props.disabled}
        className={props.className}
      />
      {props.helpText && <Form.Text className="text-muted d-block">{props.helpText}</Form.Text>}
      {props.errorText && <Form.Text className="text-danger d-block fw-semibold">{props.errorText}</Form.Text>}
    </Form.Group>
  );
}

export default FormFieldGroup;