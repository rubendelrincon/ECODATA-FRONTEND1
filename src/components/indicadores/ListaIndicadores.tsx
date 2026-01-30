import { useState, useEffect } from 'react';
import { IndicadoresAPI, type Indicador } from '../../utils/api';

interface Props {
  onEdit: (indicador: Indicador) => void;
  onViewDetails: (indicador: Indicador) => void;
}

export default function ListaIndicadores({ onEdit, onViewDetails }: Props) {
  const [indicadores, setIndicadores] = useState<Indicador[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarIndicadores();
  }, []);

  const cargarIndicadores = async () => {
    setLoading(true);
    try {
      const data = await IndicadoresAPI.obtenerIndicadores({
        categoria: '',
        tipo: '',
        busqueda: '',
        ordenar_por: 'nombre',
        orden: 'asc'
      });
      setIndicadores(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="text-center py-5">
          <div className="spinner-border"></div>
          <p>Cargando...</p>
        </div>
      </div>
    );
  }

  if (indicadores.length === 0) {
    return (
      <div className="container-fluid">
        <div className="alert alert-info">
          <h4>Sin indicadores</h4>
          <p>No hay indicadores disponibles.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row">
        {indicadores.map((indicador) => (
          <div key={indicador.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card">
              <div className="card-header">
                <small>{indicador.categoria}</small>
              </div>
              <div className="card-body">
                <h5>{indicador.nombre}</h5>
                <p>{indicador.descripcion}</p>
                <p><strong>Valor:</strong> {indicador.valor || 'N/A'} {indicador.unidad}</p>
              </div>
              <div className="card-footer">
                <button 
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => onViewDetails(indicador)}
                >
                  Ver
                </button>
                <button 
                  className="btn btn-sm btn-warning"
                  onClick={() => onEdit(indicador)}
                >
                  Editar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}