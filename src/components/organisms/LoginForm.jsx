import React, { useState } from 'react';
import { Card, Form, Alert } from 'react-bootstrap';
import { FormFieldGroup } from '../molecules/FormFieldGroup';
import { ButtonSubmit } from '../atoms/ButtonSubmit';
import { validarCorreo } from '../../utils/validaciones';

export function LoginForm(props) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({ correo: '', password: '' });
  const [errorGeneral, setErrorGeneral] = useState('');

  function irARegistro(evento) {
    evento.preventDefault();
    if (props.onNavegar) {
      props.onNavegar('/registro');
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorGeneral('');

    const nuevosErrores = {
      correo: validarCorreo(correo),
      password: password.trim() ? '' : 'La contraseña es obligatoria.'
    };
    setErrores(nuevosErrores);

    if (nuevosErrores.correo || nuevosErrores.password) {
      return;
    }

    const resultado = props.onLogin({ correo, password });
    if (!resultado.exito) {
      setErrorGeneral(resultado.mensaje);
    }
  };

  return (
    <Card className="shadow-sm border-0 overflow-hidden">
      <Card.Header className="bg-dark text-white text-center py-3 border-bottom border-warning border-3">
        <h4 className="fw-bold text-warning mb-1">🛠️ Ferretería Los Maestros</h4>
        <p className="small text-secondary mb-0">Inicio de Sesión - Sistema de Gestión</p>
      </Card.Header>

      <Card.Body className="p-4 bg-white">
        {errorGeneral && (
          <Alert variant="danger" className="py-2 small text-center">
            {errorGeneral}
          </Alert>
        )}

        <Form onSubmit={handleSubmit} noValidate>
          <FormFieldGroup
            controlId="login-correo"
            label="Correo Electrónico"
            type="email"
            placeholder="ejemplo@duoc.cl"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            errorText={errores.correo}
          />

          <FormFieldGroup
            controlId="login-password"
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            errorText={errores.password}
          />

          <div className="mt-4">
            <ButtonSubmit text="Iniciar Sesión" variant="warning" />
          </div>
        </Form>

        <div className="text-center mt-4 pt-3 border-top">
          <span className="small text-muted">¿No tienes cuenta? </span>
          <a
            href="/registro"
            onClick={irARegistro}
            className="small fw-bold text-dark text-decoration-none"
          >
            Regístrate aquí
          </a>
        </div>
      </Card.Body>
    </Card>
  );
}

export default LoginForm;
