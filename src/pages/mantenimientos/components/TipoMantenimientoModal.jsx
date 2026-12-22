import React from 'react';
import { Modal } from '../../../components/Modal';
import { TipoMantenimientoForm } from './TipoMantenimientoForm';

export const TipoMantenimientoModal = ({
  isOpen,
  onClose,
  selectedTipoMantenimiento,
  onConfirm,
  confirmLabel,
  isConfirming,
  confirmDisabled,
  form,
  onChange,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={selectedTipoMantenimiento ? 'Editar tipo de mantenimiento' : 'Agregar tipo de mantenimiento'}
      description={
        selectedTipoMantenimiento
          ? 'Revisa y modifica los datos del tipo de mantenimiento.'
          : 'Completa los datos para crear un nuevo tipo de mantenimiento.'
      }
      onConfirm={onConfirm}
      confirmLabel={confirmLabel}
      isConfirming={isConfirming}
      confirmDisabled={confirmDisabled}
    >
      <TipoMantenimientoForm form={form} onChange={onChange} />
    </Modal>
  );
};
