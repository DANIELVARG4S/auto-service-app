import React, { useState } from 'react';
import { TableTipoMantenimientos } from "../components/TableTipoMantenimientos";
import { useTipoMantenimientos } from "../hooks/useTipoMantenimientos";
import { TipoMantenimientoModal } from "../components/TipoMantenimientoModal";
import Swal from 'sweetalert2';

const initialForm = {
  nombre: '',
  descripcion: '',
  estatus: '',
};

export const TiposMantenimiento = () => {
  const {
    tipoMantenimientos,
    loading,
    error,
    createTipoMantenimiento,
    updateTipoMantenimiento,
  } = useTipoMantenimientos();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTipoMantenimiento, setSelectedTipoMantenimiento] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  const openCreateModal = () => {
    setSelectedTipoMantenimiento(null);
    setForm(initialForm);
    setMessage({ type: '', text: '' });
    setIsModalOpen(true);
  }


  const openEditModal = (tipoMantenimiento) => {
    setSelectedTipoMantenimiento(tipoMantenimiento);
    setForm({
      nombre: tipoMantenimiento.nombre,
      descripcion: tipoMantenimiento.descripcion,
      estatus: tipoMantenimiento.estatus
    });
    setMessage({ type: '', text: '' });
    setIsModalOpen(true);
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({
      ...prev,
      [field]: field === 'estatus' ? (value === '' ? '' : Number(value)) : value,
    }));
  };

  const handleConfirm = async () => {
    if (!form.nombre.trim() || !form.descripcion.trim() || form.estatus === '') {
      setMessage({ type: 'error', text: 'Nombre, descripción y estatus son obligatorios.' });
      return;
    }

    setSaving(true);
    const payload = {
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      estatus: Number(form.estatus),
    };

    try {
      if (selectedTipoMantenimiento?.id) {
        await updateTipoMantenimiento(selectedTipoMantenimiento.id, payload);
        Swal.fire({ icon: 'success', title: 'Actualizado', text: 'Tipo de mantenimiento actualizado correctamente.' });
      } else {
        await createTipoMantenimiento(payload);
        Swal.fire({ icon: 'success', title: 'Creado', text: 'Tipo de mantenimiento agregado correctamente.' });
      }
      setIsModalOpen(false);
      setMessage({ type: 'success', text: 'Operación realizada correctamente.' });
    } catch (requestError) {
      console.error('Error al guardar el tipo de mantenimiento:', requestError);
      const text = requestError.response?.data?.message || 'No se pudo guardar el tipo de mantenimiento.';
      setMessage({ type: 'error', text });
      Swal.fire({ icon: 'error', title: 'Error', text });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = async (tipoMantenimiento) => {
    const result = await Swal.fire({
      icon: 'warning',
      title: '¿Desactivar tipo?',
      text: `El tipo "${tipoMantenimiento.nombre}" quedará inactivo.`,
      showCancelButton: true,
      confirmButtonText: 'Sí, desactivar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#4f46e5',
    });

    if (!result.isConfirmed) return;

    try {
      await updateTipoMantenimiento(tipoMantenimiento.id, {
        nombre: tipoMantenimiento.nombre,
        descripcion: tipoMantenimiento.descripcion,
        estatus: 0,
      });
      await Swal.fire({
        icon: 'success',
        title: 'Tipo desactivado',
        text: 'El tipo de mantenimiento quedó inactivo.',
      });
    } catch (requestError) {
      console.error('Error al desactivar el tipo de mantenimiento:', requestError);
      const text = requestError.response?.data?.message || 'No se pudo desactivar el tipo de mantenimiento.';
      setMessage({ type: 'error', text });
      Swal.fire({ icon: 'error', title: 'Error', text });
    }
  };

  return (
    <div className="p-1 bg-gray-100 min-h-screen ">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-700">Tipos de Mantenimiento</h2>
            <button
              type="button"
              onClick={openCreateModal}
              className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            >
              Agregar  nuevo tipo de mantenimiento
            </button>
          </div>
        </div>

        {message.text && (
          <div className={`mx-4 mt-4 rounded-lg p-3 text-sm font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message.text}
          </div>
        )}

        {loading && (
          <div className="p-6 text-center text-gray-600">Cargando tipos de mantenimiento...</div>
        )}

        {error && !loading && (
          <div className="p-6 text-center text-red-600">No se pudieron cargar los tipos de mantenimiento.</div>
        )}

        {!loading && !error && (
          <TableTipoMantenimientos
            tipoMantenimientos={tipoMantenimientos}
            onEdit={openEditModal}
            onCancel={handleCancel}
          />
        )}
        
        
      </div>
      <TipoMantenimientoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedTipoMantenimiento={selectedTipoMantenimiento}
        onConfirm={handleConfirm}
        confirmLabel={selectedTipoMantenimiento ? 'Guardar cambios' : 'Agregar tipo'}
        isConfirming={saving}
        confirmDisabled={!form.nombre.trim() || !form.descripcion.trim() || form.estatus === ''}
        form={form}
        onChange={handleChange}
      />
    </div>
  )
}