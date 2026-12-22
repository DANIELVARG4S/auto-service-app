import React from 'react';

export const TipoMantenimientoForm = ({ form = {}, onChange }) => {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <div className="grid grid-cols-1 gap-5">
        <label className="block text-sm font-medium text-gray-800">
          Nombre
          <input
            type="text"
            value={form.nombre ?? ''}
            onChange={onChange('nombre')}
            placeholder="Ej. Cambio de aceite"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          />
        </label>

        <label className="block text-sm font-medium text-gray-800">
          Descripción
          <textarea
            value={form.descripcion ?? ''}
            onChange={onChange('descripcion')}
            placeholder="Describe el tipo de mantenimiento"
            rows="3"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          />
        </label>

        <label className="block text-sm font-medium text-gray-800">
          Estatus
          <select
            value={form.estatus ?? ''}
            onChange={onChange('estatus')}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          >
            <option value="">Selecciona un estatus</option>
            <option value="1">Activo</option>
            <option value="0">Inactivo</option>
          </select>
        </label>
      </div>
    </form>
  );
};
