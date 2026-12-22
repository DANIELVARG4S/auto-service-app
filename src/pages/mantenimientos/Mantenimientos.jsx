import React, { useState } from 'react';
import { Table } from './components/Table';
import { MantenimientosModal } from './components/MantenimientosModal';
import { useMantenimientos } from './hooks/useMantenimientos';
import { useTipoMantenimientos } from './hooks/useTipoMantenimientos';
import { useVehiculos } from '../vehiculos/hooks/useVehiculos';
import { useCurrentUser } from '../../hooks/useCurrentUser';

const initialForm = {
  vehiculo_id: '',
  usuario_id: '',
  nombre: '',
  marca: '',
  vehiculoLabel: '',
  tipo_mantenimiento_id: '',
  fecha: '',
  kilometraje: '',
  descripcion: '',
  costo: '',
};

export const Mantenimientos = () => {
  const {
    mantenimientos,
    loading,
    error,
    addMantenimiento,
    editMantenimiento,
  } = useMantenimientos();
  const { tipoMantenimientos } = useTipoMantenimientos();
  const { data: vehiculos = [] } = useVehiculos();
  const { data: currentUser } = useCurrentUser();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMantenimiento, setSelectedMantenimiento] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const items = mantenimientos || [];
  const availableVehiculos = currentUser?.rol_id === 1
    ? vehiculos
    : vehiculos.filter((vehiculo) => vehiculo.usuario_id === currentUser?.id);

  const openCreateModal = () => {
    setSelectedMantenimiento(null);
    setForm(initialForm);
    setMessage({ type: '', text: '' });
    setIsModalOpen(true);
  };

// proximo_servicio_fecha: "2026-08-28T06:00:00.000Z"
//  proximo_servicio_km:1000
  const openEditModal = (mantenimiento) => {
    const vehiculoId = mantenimiento.vehiculo_id ?? mantenimiento.vehiculo?.id ?? '';
    const vehiculo = vehiculos.find((item) => Number(item.id) === Number(vehiculoId));
    const marca = mantenimiento.marca ?? mantenimiento.vehiculo?.marca ?? vehiculo?.marca ?? '';
    const modelo = mantenimiento.modelo ?? mantenimiento.vehiculo?.modelo ?? vehiculo?.modelo ?? '';
    const placa = mantenimiento.placa
      ?? mantenimiento.vehiculo?.placa
      ?? vehiculo?.placa
      ?? vehiculo?.placas
      ?? '';
    const tipoNombre = typeof mantenimiento.tipo_mantenimiento === 'string'
      ? mantenimiento.tipo_mantenimiento
      : mantenimiento.tipo_mantenimiento?.nombre ?? '';
    const tipo = tipoMantenimientos.find(
      (item) => item.nombre === tipoNombre,
    );
    const tipoId = mantenimiento.tipo_mantenimiento_id
      ?? mantenimiento.tipoMantenimiento?.id
      ?? mantenimiento.tipo_mantenimiento?.id
      ?? tipo?.id
      ?? '';

    setSelectedMantenimiento(mantenimiento);
    setForm({
      id: mantenimiento.id ?? '',
      vehiculo_id: vehiculoId,
      tipo_mantenimiento_id: tipoId === '' ? '' : Number(tipoId),
      tipo_mantenimiento_label: tipoNombre || tipo?.nombre || '',
      fecha: mantenimiento.fecha ? String(mantenimiento.fecha).split('T')[0] : '',
      kilometraje: mantenimiento.kilometraje ?? '',
      descripcion: mantenimiento.descripcion ?? '',
      costo: mantenimiento.costo ?? '',
      marca,
      vehiculoLabel: [marca, modelo, placa].filter(Boolean).join(' - '),
      nombre: mantenimiento.nombre ?? '',
    });
    setIsModalOpen(true);
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    if (field === 'vehiculo_id') {
      const selectedVehicle = availableVehiculos.find(
        (vehiculo) => Number(vehiculo.id) === Number(value),
      );
      setForm((prev) => ({
        ...prev,
        vehiculo_id: value === '' ? '' : Number(value),
        usuario_id: selectedVehicle?.usuario_id ?? '',
        nombre: selectedVehicle?.usuario?.nombre ?? '',
        marca: selectedVehicle?.marca ?? '',
        vehiculoLabel: selectedVehicle
          ? [selectedVehicle.marca, selectedVehicle.modelo, selectedVehicle.placa]
              .filter(Boolean)
              .join(' - ')
          : '',
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [field]: ['tipo_mantenimiento_id', 'kilometraje', 'costo'].includes(field)
        ? (value === '' ? '' : Number(value))
        : value,
    }));
  };

  const handleConfirm = async () => {
    if (
      !selectedMantenimiento &&
      (!form.vehiculo_id || !form.tipo_mantenimiento_id || !form.fecha || form.kilometraje === '')
    ) {
      setMessage({
        type: 'error',
        text: 'Selecciona un vehículo, un tipo de mantenimiento, una fecha y el kilometraje.',
      });
      return;
    }

    setSaving(true);

    try {
      if (selectedMantenimiento) {
        const existingTipoId = selectedMantenimiento.tipo_mantenimiento_id
          ?? selectedMantenimiento.tipoMantenimiento?.id
          ?? selectedMantenimiento.tipo_mantenimiento?.id;
        const existingFecha = selectedMantenimiento.fecha
          ? String(selectedMantenimiento.fecha).split('T')[0]
          : undefined;
        const updatePayload = {
          ...(form.tipo_mantenimiento_id !== ''
            ? { tipo_mantenimiento_id: Number(form.tipo_mantenimiento_id) }
            : existingTipoId != null
              ? { tipo_mantenimiento_id: Number(existingTipoId) }
              : {}),
          ...(form.fecha ? { fecha: form.fecha } : existingFecha ? { fecha: existingFecha } : {}),
          ...(form.kilometraje !== '' && form.kilometraje != null
            ? { kilometraje: Number(form.kilometraje) }
            : selectedMantenimiento.kilometraje != null
              ? { kilometraje: Number(selectedMantenimiento.kilometraje) }
              : {}),
          descripcion: form.descripcion ?? selectedMantenimiento.descripcion ?? '',
          costo: Number(form.costo ?? selectedMantenimiento.costo ?? 0),
        };
        await editMantenimiento(Number(selectedMantenimiento.id), {
          ...updatePayload,
        });
      } else {
        await addMantenimiento({
          vehiculo_id: Number(form.vehiculo_id),
          tipo_mantenimiento_id: Number(form.tipo_mantenimiento_id),
          fecha: form.fecha,
          kilometraje: Number(form.kilometraje),
          descripcion: form.descripcion.trim(),
          costo: Number(form.costo || 0),
        });
      }
      setIsModalOpen(false);
      setMessage({
        type: 'success',
        text: selectedMantenimiento
          ? 'Mantenimiento actualizado correctamente.'
          : 'Mantenimiento agregado correctamente.',
      });
    } catch (requestError) {
      console.error(
        selectedMantenimiento
          ? 'Error al actualizar el mantenimiento:'
          : 'Error al crear el mantenimiento:',
        requestError,
      );
      const apiMessage = requestError.response?.data?.message;
      setMessage({
        type: 'error',
        text: Array.isArray(apiMessage)
          ? apiMessage.join(' ')
          : apiMessage || (selectedMantenimiento
            ? 'No se pudo actualizar el mantenimiento.'
            : 'No se pudo crear el mantenimiento.'),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-gray-700">Mantenimientos</h2>
            <button
              type="button"
              onClick={openCreateModal}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              Agregar mantenimiento
            </button>
          </div>
        </div>

        {message.text && (
          <div className={`mx-4 mt-4 rounded-lg p-3 text-sm font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message.text}
          </div>
        )}

        {loading && (
          <div className="p-6 text-center text-gray-600">Cargando mantenimientos...</div>
        )}

        {error && !loading && (
          <div className="p-6 text-center text-red-600">No se pudieron cargar los mantenimientos.</div>
        )}

        {!loading && !error && (
          <Table
            mantenimientos={items}
            onEdit={openEditModal}
          />
        )}
      </div>

      <MantenimientosModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedUser={selectedMantenimiento}
        onConfirm={handleConfirm}
        confirmLabel={selectedMantenimiento ? 'Guardar cambios' : 'Agregar mantenimiento'}
        isConfirming={saving}
        confirmDisabled={
          !selectedMantenimiento &&
          (!form.vehiculo_id || !form.tipo_mantenimiento_id || !form.fecha || form.kilometraje === '')
        }
        form={form}
        onChange={handleChange}
        tipoMantenimientos={tipoMantenimientos}
        vehiculos={availableVehiculos}
      />
    </div>
  );
};
