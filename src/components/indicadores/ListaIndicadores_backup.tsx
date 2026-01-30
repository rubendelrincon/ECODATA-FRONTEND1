import React, { useState, useEffect } from 'react';
import { IndicadoresAPI, type Indicador, type FiltrosIndicador } from '../../utils/api';

interface Props {
  onEdit: (indicador: Indicador) => void;
  onViewDetails: (indicador: Indicador) => void;
}

export default function ListaIndicadores({ onEdit, onViewDetails }: Props) {
  const [indicadores, setIndicadores] = useState<Indicador[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState<FiltrosIndicador>({
    categoria: '',
    tipo: '',
    busqueda: '',
    ordenar_por: 'nombre',
    orden: 'asc'
  });

  useEffect(() => {
    cargarIndicadores();
  }, [filtros]);

  const cargarIndicadores = async () => {
    setLoading(true);
    try {
      const data = await IndicadoresAPI.obtenerIndicadores(filtros);
      setIndicadores(data);
    } catch (error) {
      console.error('Error cargando indicadores:', error);
    } finally {
      setLoading(false);
    }
  };

  const eliminarIndicador = async (id: number) => {
    if (confirm('¿Estás seguro de que deseas eliminar este indicador?')) {
      const success = await IndicadoresAPI.eliminarIndicador(id);
      if (success) {
        cargarIndicadores();
      } else {
        alert('Error al eliminar el indicador');
      }
    }
  };

  const handleFiltroChange = (campo: keyof FiltrosIndicador, valor: any) => {
    setFiltros(prev => ({ ...prev, [campo]: valor }));
  };

  const limpiarFiltros = () => {
    setFiltros({
      categoria: '',
      tipo: '',
      busqueda: '',
      ordenar_por: 'nombre',
      orden: 'asc'
    });
  };

  const obtenerColorCategoria = (categoria: string) => {
    return categoria === 'digitalizacion' ? 'info' : 'success';
  };

  const obtenerIconoCategoria = (categoria: string) => {
    return categoria === 'digitalizacion' ? 'bi-cpu' : 'bi-leaf';
  };

  return (
    <div className="container-fluid">
      {/* Filtros */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5>
                <i className="bi bi-funnel me-2"></i>
                Filtros
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-3">
                  <label htmlFor="filtro-categoria" className="form-label">Categoría</label>
                  <select 
                    id="filtro-categoria"
                    className="form-select"
                    value={filtros.categoria}
                    onChange={(e) => handleFiltroChange('categoria', e.target.value)}
                  >
                    <option value="">Todas</option>
                    <option value="digitalizacion">Digitalización</option>
                    <option value="sostenibilidad">Sostenibilidad</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label htmlFor="filtro-tipo" className="form-label">Tipo</label>
                  <select 
                    id="filtro-tipo"
                    className="form-select"
                    value={filtros.tipo}
                    onChange={(e) => handleFiltroChange('tipo', e.target.value)}
                  >
                    <option value="">Todos</option>
                    <option value="kpi">KPI</option>
                    <option value="metrica">Métrica</option>
                    <option value="indice">Índice</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label htmlFor="filtro-busqueda" className="form-label">Búsqueda</label>
                  <input 
                    type="text" 
                    id="filtro-busqueda"
                    className="form-control"
                    placeholder="Buscar por nombre o descripción..."
                    value={filtros.busqueda}
                    onChange={(e) => handleFiltroChange('busqueda', e.target.value)}
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label">&nbsp;</label>
                  <div className="d-grid">
                    <button 
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={limpiarFiltros}
                    >
                      <i className="bi bi-arrow-counterclockwise"></i> Limpiar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de indicadores */}
      <div className="row">
        <div className="col-12">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
              <p className="mt-2">Cargando indicadores...</p>
            </div>
          ) : indicadores.length === 0 ? (
            <div className="alert alert-info text-center">
              <i className="bi bi-info-circle fs-1"></i>
              <h4>No se encontraron indicadores</h4>
              <p>No hay indicadores que coincidan con los filtros seleccionados.</p>
              <button 
                type="button"
                className="btn btn-primary"
                onClick={limpiarFiltros}
              >
                Ver todos los indicadores
              </button>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {indicadores.map((indicador) => (
                <div key={indicador.id} className="col">
                  <div className="card h-100 shadow-sm">
                    <div className="card-header d-flex justify-content-between align-items-center">
                      <span className={`badge bg-${obtenerColorCategoria(indicador.categoria)}`}>
                        <i className={obtenerIconoCategoria(indicador.categoria)}></i>
                        <span> {indicador.categoria}</span>
                      </span>
                      <span className="badge bg-secondary">{indicador.tipo}</span>
                    </div>
                    <div className="card-body">
                      <h5 className="card-title">{indicador.nombre}</h5>
                      <p className="card-text">{indicador.descripcion}</p>
                      <div className="row text-center">
                        <div className="col-6">
                          <div className="border-end">
                            <h6 className="text-primary mb-1">{indicador.valorActual || 'N/A'}</h6>
                            <small className="text-muted">Valor Actual</small>
                          </div>
                        </div>
                        <div className="col-6">
                          <h6 className="text-secondary mb-1">{indicador.unidad}</h6>
                          <small className="text-muted">Unidad</small>
                        </div>
                      </div>
                    </div>
                    <div className="card-footer bg-transparent">
                      <div className="d-flex gap-2">
                        <button 
                          type="button"
                          className="btn btn-outline-primary btn-sm flex-fill"
                          onClick={() => onViewDetails(indicador)}
                        >
                          <i className="bi bi-eye"></i> Ver
                        </button>
                        <button 
                          type="button"
                          className="btn btn-outline-warning btn-sm flex-fill"
                          onClick={() => onEdit(indicador)}
                        >
                          <i className="bi bi-pencil"></i> Editar
                        </button>
                        <button 
                          type="button"
                          className="btn btn-outline-danger btn-sm flex-fill"
                          onClick={() => eliminarIndicador(indicador.id)}
                        >
                          <i className="bi bi-trash"></i> Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}