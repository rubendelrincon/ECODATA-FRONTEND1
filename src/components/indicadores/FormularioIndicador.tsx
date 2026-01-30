import React, { useState } from 'react';
import { IndicadoresAPI, validarIndicador, type Indicador } from '../../utils/api';

export default function FormularioIndicador() {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    valor: '',
    unidad: '',
    categoria: 'digitalizacion' as 'digitalizacion' | 'sostenibilidad',
    activo: true,
    meta: '',
    origen_datos: ''
  });

  const [errores, setErrores] = useState<string[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState<{tipo: 'success' | 'error', texto: string} | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    // Limpiar errores cuando el usuario empiece a escribir
    if (errores.length > 0) {
      setErrores([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Preparar datos para validación
    const indicadorParaValidar = {
      ...formData,
      valor: parseFloat(formData.valor),
      meta: formData.meta ? parseFloat(formData.meta) : undefined
    };

    // Validar datos
    const erroresValidacion = validarIndicador(indicadorParaValidar);
    if (erroresValidacion.length > 0) {
      setErrores(erroresValidacion);
      return;
    }

    setEnviando(true);
    setMensaje(null);

    try {
      const nuevoIndicador = await IndicadoresAPI.crearIndicador(indicadorParaValidar);
      setMensaje({
        tipo: 'success',
        texto: `Indicador creado exitosamente con ID: ${nuevoIndicador.id}`
      });
      
      // Limpiar formulario
      setFormData({
        nombre: '',
        descripcion: '',
        valor: '',
        unidad: '',
        categoria: 'digitalizacion',
        activo: true,
        meta: '',
        origen_datos: ''
      });

      // Redirigir después de 2 segundos
      setTimeout(() => {
        window.location.href = '/indicadores';
      }, 2000);

    } catch (error) {
      console.error('Error creando indicador:', error);
      setMensaje({
        tipo: 'error',
        texto: error instanceof Error ? 
          `Error al crear el indicador: ${error.message}` : 
          'Error al crear el indicador. Por favor, intenta de nuevo.'
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="fade-in">
      {mensaje && (
        <div className={`alert alert-${mensaje.tipo === 'success' ? 'success' : 'danger'} d-flex align-items-center`} role="alert">
          <i className={`bi bi-${mensaje.tipo === 'success' ? 'check-circle' : 'exclamation-triangle'}-fill me-2`}></i>
          {mensaje.texto}
        </div>
      )}

      {errores.length > 0 && (
        <div className="alert alert-danger" role="alert">
          <h6><i className="bi bi-exclamation-triangle-fill me-2"></i>Errores de validación:</h6>
          <ul className="mb-0">
            {errores.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-4">
          {/* Información básica */}
          <div className="col-12">
            <div className="card card-eco">
              <div className="card-header">
                <h5 className="mb-0">
                  <i className="bi bi-info-circle me-2"></i>Información Básica
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-8">
                    <label htmlFor="nombre" className="form-label">
                      Nombre del Indicador <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej: Digitalización de Procesos"
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="categoria" className="form-label">
                      Categoría <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select"
                      id="categoria"
                      name="categoria"
                      value={formData.categoria}
                      onChange={handleChange}
                      required
                    >
                      <option value="digitalizacion">
                        📱 Digitalización
                      </option>
                      <option value="sostenibilidad">
                        🌱 Sostenibilidad
                      </option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label htmlFor="descripcion" className="form-label">
                      Descripción <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control"
                      id="descripcion"
                      name="descripcion"
                      rows={3}
                      value={formData.descripcion}
                      onChange={handleChange}
                      placeholder="Describe qué mide este indicador y su importancia..."
                      required
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Métricas */}
          <div className="col-12">
            <div className="card card-eco">
              <div className="card-header">
                <h5 className="mb-0">
                  <i className="bi bi-calculator me-2"></i>Métricas y Valores
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-4">
                    <label htmlFor="valor" className="form-label">
                      Valor Actual <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      id="valor"
                      name="valor"
                      value={formData.valor}
                      onChange={handleChange}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="meta" className="form-label">
                      Meta Objetivo <small className="text-muted">(opcional)</small>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      id="meta"
                      name="meta"
                      value={formData.meta}
                      onChange={handleChange}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="unidad" className="form-label">
                      Unidad <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="unidad"
                      name="unidad"
                      value={formData.unidad}
                      onChange={handleChange}
                      placeholder="%, kg, horas, etc."
                      required
                    />
                  </div>
                  {formData.valor && formData.meta && parseFloat(formData.meta) > 0 && (
                    <div className="col-12">
                      <div className="alert alert-info d-flex align-items-center">
                        <i className="bi bi-graph-up me-2"></i>
                        <div>
                          <strong>Progreso actual:</strong> {' '}
                          {((parseFloat(formData.valor) / parseFloat(formData.meta)) * 100).toFixed(1)}% 
                          de la meta alcanzado
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Configuración */}
          <div className="col-12">
            <div className="card card-eco">
              <div className="card-header">
                <h5 className="mb-0">
                  <i className="bi bi-gear me-2"></i>Configuración Adicional
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-8">
                    <label htmlFor="origen_datos" className="form-label">
                      Origen de Datos
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="origen_datos"
                      name="origen_datos"
                      value={formData.origen_datos}
                      onChange={handleChange}
                      placeholder="Ej: Sistema de gestión empresarial, Sensores IoT, etc."
                    />
                  </div>
                  <div className="col-md-4 d-flex align-items-end">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="activo"
                        name="activo"
                        checked={formData.activo}
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="activo">
                        <i className="bi bi-toggle-on text-success me-1"></i>
                        Indicador activo
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vista previa */}
          {(formData.nombre || formData.valor) && (
            <div className="col-12">
              <div className="card card-eco border-primary">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">
                    <i className="bi bi-eye me-2"></i>Vista Previa
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <h6 className="mb-1">{formData.nombre || 'Nombre del indicador'}</h6>
                      <p className="text-muted small mb-2">
                        {formData.descripcion || 'Descripción del indicador'}
                      </p>
                      <span className={`badge badge-${formData.categoria === 'digitalizacion' ? 'info' : 'success'}`}>
                        <i className={`${formData.categoria === 'digitalizacion' ? 'bi-cpu' : 'bi-leaf'} me-1`}></i>
                        {formData.categoria}
                      </span>
                    </div>
                    <div className="col-md-4 text-center">
                      <h4 className="text-primary mb-0">
                        {formData.valor || '0'}{formData.unidad}
                      </h4>
                      <small className="text-muted">
                        Meta: {formData.meta || '0'}{formData.unidad}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Botones de acción */}
          <div className="col-12">
            <div className="d-flex gap-3 justify-content-end">
              <a href="/indicadores" className="btn btn-outline-secondary">
                <i className="bi bi-arrow-left me-2"></i>Cancelar
              </a>
              <button
                type="submit"
                className="btn btn-eco-primary"
                disabled={enviando}
              >
                {enviando ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Creando...
                  </>
                ) : (
                  <>
                    <i className="bi bi-plus-circle me-2"></i>
                    Crear Indicador
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}