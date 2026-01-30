import React from 'react';
import { type Indicador, formatearFecha, obtenerColorCategoria, obtenerIconoCategoria } from '../../utils/api';

interface Props {
  indicador: Indicador | null;
  show: boolean;
  onClose: () => void;
}

export default function ModalDetallesIndicador({ indicador, show, onClose }: Props) {
  if (!indicador) return null;

  const porcentajeProgreso = Math.min((indicador.valor / indicador.meta) * 100, 100);
  const diferenciaMeta = indicador.valor - indicador.meta;

  return (
    <div className={`modal fade ${show ? 'show d-block' : ''}`} tabIndex={-1} style={{backgroundColor: show ? 'rgba(0,0,0,0.5)' : 'transparent'}}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content modal-eco">
          <div className="modal-header">
            <h5 className="modal-title d-flex align-items-center">
              <i className={`${obtenerIconoCategoria(indicador.categoria)} me-2`}></i>
              {indicador.nombre}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          
          <div className="modal-body">
            <div className="row g-4">
              {/* Información básica */}
              <div className="col-12">
                <div className="card bg-light border-0">
                  <div className="card-body">
                    <h6 className="card-title text-muted mb-2">Descripción</h6>
                    <p className="card-text">{indicador.descripcion}</p>
                  </div>
                </div>
              </div>

              {/* Métricas principales */}
              <div className="col-md-6">
                <div className="text-center p-4 border rounded">
                  <i className="bi bi-graph-up text-primary" style={{fontSize: '2.5rem'}}></i>
                  <h3 className="text-primary fw-bold mt-2 mb-0">
                    {indicador.valor}{indicador.unidad}
                  </h3>
                  <p className="text-muted mb-0">Valor Actual</p>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="text-center p-4 border rounded">
                  <i className="bi bi-target text-success" style={{fontSize: '2.5rem'}}></i>
                  <h3 className="text-success fw-bold mt-2 mb-0">
                    {indicador.meta}{indicador.unidad}
                  </h3>
                  <p className="text-muted mb-0">Meta Objetivo</p>
                </div>
              </div>

              {/* Progreso hacia la meta */}
              <div className="col-12">
                <div className="card border-0">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6 className="mb-0">Progreso hacia la meta</h6>
                      <span className="badge bg-primary">{porcentajeProgreso.toFixed(1)}%</span>
                    </div>
                    <div className="progress mb-3" style={{height: '15px'}}>
                      <div
                        className={`progress-bar ${porcentajeProgreso >= 100 ? 'bg-success' : 'bg-primary'}`}
                        style={{width: `${Math.min(porcentajeProgreso, 100)}%`}}
                      ></div>
                    </div>
                    {diferenciaMeta >= 0 ? (
                      <div className="alert alert-success d-flex align-items-center">
                        <i className="bi bi-check-circle-fill me-2"></i>
                        <strong>¡Meta alcanzada!</strong> Superada por {Math.abs(diferenciaMeta)}{indicador.unidad}
                      </div>
                    ) : (
                      <div className="alert alert-info d-flex align-items-center">
                        <i className="bi bi-info-circle-fill me-2"></i>
                        Faltan <strong>{Math.abs(diferenciaMeta)}{indicador.unidad}</strong> para alcanzar la meta
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Información adicional */}
              <div className="col-md-6">
                <div className="card h-100 border-0 bg-light">
                  <div className="card-body">
                    <h6 className="card-title text-muted mb-3">
                      <i className="bi bi-info-circle me-2"></i>Información General
                    </h6>
                    <div className="mb-2">
                      <strong>Categoría:</strong>
                      <span className={`badge badge-${obtenerColorCategoria(indicador.categoria)} ms-2`}>
                        <i className={`${obtenerIconoCategoria(indicador.categoria)} me-1`}></i>
                        {indicador.categoria}
                      </span>
                    </div>
                    <div className="mb-2">
                      <strong>Estado:</strong>
                      {indicador.activo ? (
                        <span className="badge bg-success ms-2">
                          <i className="bi bi-check-circle me-1"></i>Activo
                        </span>
                      ) : (
                        <span className="badge bg-danger ms-2">
                          <i className="bi bi-x-circle me-1"></i>Inactivo
                        </span>
                      )}
                    </div>
                    <div className="mb-2">
                      <strong>Unidad:</strong> <span className="text-muted">{indicador.unidad}</span>
                    </div>
                    <div>
                      <strong>ID:</strong> <span className="text-muted">#{indicador.id}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card h-100 border-0 bg-light">
                  <div className="card-body">
                    <h6 className="card-title text-muted mb-3">
                      <i className="bi bi-calendar me-2"></i>Fechas y Origen
                    </h6>
                    <div className="mb-2">
                      <strong>Creado:</strong>
                      <br />
                      <small className="text-muted">{formatearFecha(indicador.fecha_creacion)}</small>
                    </div>
                    <div className="mb-3">
                      <strong>Última actualización:</strong>
                      <br />
                      <small className="text-muted">{formatearFecha(indicador.fecha_actualizacion)}</small>
                    </div>
                    <div>
                      <strong>Origen de datos:</strong>
                      <br />
                      <small className="text-muted">{indicador.origen_datos}</small>
                    </div>
                  </div>
                </div>
              </div>

              {/* Análisis del rendimiento */}
              <div className="col-12">
                <div className="card border-0">
                  <div className="card-body">
                    <h6 className="card-title text-muted mb-3">
                      <i className="bi bi-bar-chart me-2"></i>Análisis del Rendimiento
                    </h6>
                    <div className="row text-center">
                      <div className="col-md-4">
                        <div className="border rounded p-3">
                          <h6 className="text-muted">Clasificación</h6>
                          {porcentajeProgreso >= 90 ? (
                            <span className="badge bg-success fs-6">Excelente</span>
                          ) : porcentajeProgreso >= 70 ? (
                            <span className="badge bg-warning fs-6">Bueno</span>
                          ) : porcentajeProgreso >= 50 ? (
                            <span className="badge bg-info fs-6">Regular</span>
                          ) : (
                            <span className="badge bg-danger fs-6">Necesita mejora</span>
                          )}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="border rounded p-3">
                          <h6 className="text-muted">Tendencia</h6>
                          <i className="bi bi-trending-up text-success" style={{fontSize: '1.5rem'}}></i>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="border rounded p-3">
                          <h6 className="text-muted">Importancia</h6>
                          <div>
                            {[1,2,3,4,5].map(star => (
                              <i key={star} className="bi bi-star-fill text-warning"></i>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cerrar
            </button>
            <a href={`/indicadores/editar/${indicador.id}`} className="btn btn-eco-primary">
              <i className="bi bi-pencil me-2"></i>Editar Indicador
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}