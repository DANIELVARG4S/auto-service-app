import React from 'react'

export const TableTipoMantenimientos = ({ tipoMantenimientos = [], onEdit, onCancel }) => {
    let i = 1;  
    return (
        <div className="overflow-x-auto p-4">
            <table className="min-w-full text-sm text-left">
                <thead className="bg-gray-800 text-white sticky top-0">
                    <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Nombre</th>
                    <th className="px-4 py-3">Descripción</th>
                    <th className="px-4 py-3">Estatus</th>
                    <th className="px-4 py-3">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {tipoMantenimientos.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                            No hay tipos de mantenimiento disponibles.
                            </td>
                        </tr>
                    ) : (
                    tipoMantenimientos.map((tipo) => (
                        <tr className="border-b border-gray-200 hover:bg-gray-50" key={tipo.id}>
                            <td className="px-4 py-3">{i++}</td>
                            <td className="px-4 py-3">{tipo.nombre}</td>
                            <td className="px-4 py-3">{tipo.descripcion}</td>
                            <td className="px-4 py-3">
                                {Number(tipo.estatus) === 1 ? 'Activo' : 'Inactivo'}
                            </td>
                                <td className="px-4 py-3">  
                                    <button
                                    type="button"
                                    onClick={() => onCancel?.(tipo)}
                                    disabled={Number(tipo.estatus) === 0}
                                    className="mr-2 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-gray-400"
                                    > Desactivar</button>
                                    <button
                                    type="button"
                                    onClick={() => onEdit?.(tipo)}
                                    className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-500"
                                    > Editar</button>
                                </td>
                        </tr>
                    ))
                    )}
                </tbody>
            </table>
        </div>
    )
}
