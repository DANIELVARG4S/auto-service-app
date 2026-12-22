import React from 'react';

export const MantenimientoForm = ({
  form = {},
  onChange,
  tipoMantenimientos = [],
  vehiculos = [],
  isEditing = false,
}) => {
  const selectedTipo = tipoMantenimientos.find(
    (tipo) => String(tipo.id) === String(form.tipo_mantenimiento_id),
  );
  const selectedTipoExists = Boolean(selectedTipo);
  const selectedVehiculo = vehiculos.find(
    (vehiculo) => String(vehiculo.id) === String(form.vehiculo_id),
  );
  const selectedVehiculoLabel = form.vehiculoLabel
    || form.marca
    || [selectedVehiculo?.marca, selectedVehiculo?.modelo, selectedVehiculo?.placa]
      .filter(Boolean)
      .join(' - ')
    || (form.vehiculo_id ? `Vehículo #${form.vehiculo_id}` : '');

  return (
    <form className="mx-auto max-w-xl">
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        <label className="block text-sm font-medium text-gray-800">
          Vehículo
          {isEditing ? (
            <input
              type="text"
              value={selectedVehiculoLabel}
              readOnly
              className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 px-3.5 py-2 outline-none"
            />
          ) : (
            <select
              value={form.vehiculo_id ?? ''}
              onChange={onChange('vehiculo_id')}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
            >
              <option value="">Selecciona un vehículo</option>
              {form.vehiculo_id && !selectedVehiculo && (
                <option value={form.vehiculo_id}>{selectedVehiculoLabel}</option>
              )}
              {vehiculos.map((vehiculo) => (
                <option key={vehiculo.id} value={vehiculo.id}>
                  {[vehiculo.marca, vehiculo.modelo, vehiculo.placa ?? vehiculo.placas]
                    .filter(Boolean)
                    .join(' - ')}
                </option>
              ))}
            </select>
          )}
        </label>

        <label className="block text-sm font-medium text-gray-800">
          Tipo de mantenimiento
          <select
            value={form.tipo_mantenimiento_id ?? ''}
            onChange={onChange('tipo_mantenimiento_id')}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          >
            <option value="">Selecciona un tipo</option>
            {form.tipo_mantenimiento_id && !selectedTipoExists && (
              <option value={form.tipo_mantenimiento_id}>
                {form.tipo_mantenimiento_label || `Tipo ${form.tipo_mantenimiento_id}`}
              </option>
            )}
            {tipoMantenimientos
              .filter((tipo) =>
                Number(tipo.estatus) === 1
                || String(tipo.id) === String(form.tipo_mantenimiento_id)
              )
              .map((tipo) => (
                <option key={tipo.id} value={tipo.id}>
                  {tipo.nombre}
                </option>
              ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-gray-800">
          Fecha
          <input
            type="date"
            value={form.fecha ?? ''}
            onChange={onChange('fecha')}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          />
        </label>

        <label className="block text-sm font-medium text-gray-800">
          Kilometraje
          <input
            type="number"
            value={form.kilometraje ?? ''}
            onChange={onChange('kilometraje')}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          />
        </label>

        <label className="block text-sm font-medium text-gray-800 sm:col-span-2">
          Descripción
          <textarea
            value={form.descripcion ?? ''}
            onChange={onChange('descripcion')}
            rows="3"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          />
        </label>

        <label className="block text-sm font-medium text-gray-800 sm:col-span-2">
          Costo
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.costo ?? ''}
            onChange={onChange('costo')}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3.5 py-2 outline-none focus:border-indigo-600 focus:ring-indigo-600"
          />
        </label>
      </div>
    </form>
  );
};
