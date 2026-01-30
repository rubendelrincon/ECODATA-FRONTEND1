import React, { useState } from 'react';
import { type Indicador } from '../../utils/api';
import ListaIndicadores from './ListaIndicadores';
import ModalDetallesIndicador from './ModalDetallesIndicador';

export default function GestorIndicadores() {
  const [indicadorSeleccionado, setIndicadorSeleccionado] = useState<Indicador | null>(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  const handleEdit = (indicador: Indicador) => {
    window.location.href = `/indicadores/editar/${indicador.id}`;
  };

  const handleViewDetails = (indicador: Indicador) => {
    setIndicadorSeleccionado(indicador);
    setMostrarModal(true);
  };

  const handleCloseModal = () => {
    setMostrarModal(false);
    setIndicadorSeleccionado(null);
  };

  return (
    <>
      <ListaIndicadores onEdit={handleEdit} onViewDetails={handleViewDetails} />
      <ModalDetallesIndicador
        indicador={indicadorSeleccionado}
        show={mostrarModal}
        onClose={handleCloseModal}
      />
    </>
  );
}