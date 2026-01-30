import React, { useState, useEffect } from 'react';
import { IndicadoresAPI, validarIndicador, type Indicador } from '../../utils/api';

interface Props {
  indicadorId: number;
}

export default function FormularioEdicionIndicador({ indicadorId }: Props) {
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

  const [indicadorOriginal, setIndicadorOriginal] = useState<Indicador | null>(null);
  const [cargando, setCargando] = useState(true);
  const [errores, setErrores] = useState<string[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState<{tipo: 'success' | 'error', texto: string} | null>(null);

  useEffect(() => {
    cargarIndicador();
  }, [indicadorId]);

  const cargarIndicador = async () => {
    try {
      const indicador = await IndicadoresAPI.obtenerIndicadorPorId(indicadorId);
      if (indicador) {
        setIndicadorOriginal(indicador);
        setFormData({
          nombre: indicador.nombre,
          descripcion: indicador.descripcion,
          valor: indicador.valor.toString(),
          unidad: indicador.unidad,
          categoria: indicador.categoria,
          activo: indicador.activo ?? true,
          meta: indicador.meta?.toString() ?? '',
          origen_datos: indicador.origen_datos ?? ''
        });
      } else {
        setMensaje({
          tipo: 'error',
          texto: 'No se encontró el indicador especificado'
        });
      }
    } catch (error) {
      setMensaje({
        tipo: 'error',
        texto: 'Error al cargar el indicador'
      });
    } finally {
      setCargando(false);
    }
  };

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
      meta: parseFloat(formData.meta)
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
      await IndicadoresAPI.actualizarIndicador(indicadorId, indicadorParaValidar);
      setMensaje({
        tipo: 'success',
        texto: 'Indicador actualizado exitosamente'
      });

      // Redirigir después de 2 segundos
      setTimeout(() => {
        window.location.href = '/indicadores';
      }, 2000);

    } catch (error) {
      setMensaje({
        tipo: 'error',
        texto: 'Error al actualizar el indicador. Por favor, intenta de nuevo.'
      });
    } finally {
      setEnviando(false);
    }
  };

  const hasChanges = () => {
    if (!indicadorOriginal) return false;
    
    return (
      formData.nombre !== indicadorOriginal.nombre ||
      formData.descripcion !== indicadorOriginal.descripcion ||
      parseFloat(formData.valor) !== indicadorOriginal.valor ||
      formData.unidad !== indicadorOriginal.unidad ||
      formData.categoria !== indicadorOriginal.categoria ||
      formData.activo !== (indicadorOriginal.activo ?? true) ||
      parseFloat(formData.meta) !== (indicadorOriginal.meta ?? 0) ||
      formData.origen_datos !== (indicadorOriginal.origen_datos ?? '')
    );
  };

  if (cargando) {
    return (
      <div className="text-center py-5">
        <div className="spinner-eco mx-auto"></div>
        <p className="mt-3 text-muted">Cargando indicador...</p>
      </div>
    );
  }

  if (!indicadorOriginal) {
    return (
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Indicador no encontrado</h4>
        <p>El indicador solicitado no existe o no se pudo cargar.</p>
        <hr />
        <a href="/indicadores" className="btn btn-outline-danger">
          <i className="bi bi-arrow-left me-2"></i>Volver a Indicadores
        </a>
      </div>
    );
  }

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

      {hasChanges() && (
        <div className="alert alert-warning d-flex align-items-center" role="alert">
          <i className="bi bi-info-circle-fill me-2"></i>
          Tienes cambios sin guardar en este indicador
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-4">
          {/* Información del indicador original */}
          <div className="col-12">
            <div className="card bg-light border-0">
              <div className="card-body">
                <h6 className="text-muted mb-2">Editando indicador</h6>
                <div className="d-flex align-items-center">
                  <div className="flex-grow-1">
                    <strong>#{indicadorOriginal.id} - {indicadorOriginal.nombre}</strong>
                    <br />
                    <small className="text-muted">
                      {indicadorOriginal.fecha_creacion && `Creado: ${new Date(indicadorOriginal.fecha_creacion).toLocaleDateString('es-ES')}`}
                      {indicadorOriginal.fecha_creacion && indicadorOriginal.fecha_actualizacion && ' | '}
                      {indicadorOriginal.fecha_actualizacion && `Última actualización: ${new Date(indicadorOriginal.fecha_actualizacion).toLocaleDateString('es-ES')}`}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>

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
                      <option value="digitalizacion">📱 Digitalización</option>
                      <option value="sostenibilidad">🌱 Sostenibilidad</option>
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
                    {indicadorOriginal && parseFloat(formData.valor) !== indicadorOriginal.valor && (
                      <small className="text-info">
                        Valor anterior: {indicadorOriginal.valor}{indicadorOriginal.unidad}
                      </small>
                    )}
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="meta" className="form-label">
                      Meta Objetivo <span className="text-danger">*</span>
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
                      required
                    />
                    {indicadorOriginal && parseFloat(formData.meta) !== (indicadorOriginal.meta ?? 0) && (
                      <small className="text-info">
                        Meta anterior: {indicadorOriginal.meta ?? 0}{indicadorOriginal.unidad}
                      </small>
                    )}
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
                </div>
                {formData.valor && formData.meta && (
                  <div className="row mt-3">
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
                  </div>
                )}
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
                        <i className={`bi bi-toggle-${formData.activo ? 'on text-success' : 'off text-danger'} me-1`}></i>
                        Indicador {formData.activo ? 'activo' : 'inactivo'}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="col-12">
            <div className="d-flex gap-3 justify-content-between">
              <a href="/indicadores" className="btn btn-outline-secondary">
                <i className="bi bi-arrow-left me-2"></i>Volver sin guardar
              </a>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => window.location.reload()}
                >
                  <i className="bi bi-arrow-clockwise me-2"></i>Deshacer cambios
                </button>
                <button
                  type="submit"
                  className="btn btn-eco-primary"
                  disabled={enviando || !hasChanges()}
                >
                  {enviando ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Actualizando...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle me-2"></i>
                      Actualizar Indicador
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}