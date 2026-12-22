import client from "../../../api/client";

export interface MantenimientoApi {
  id: number;
  usuario_id: number;
  vehiculo_id: number;
  tipo_mantenimiento_id: number;
  nombre: string;
  marca: string;
  tipo_mantenimiento: string;
  fecha: string;
  kilometraje: number;
  descripcion: string;
  costo: number;
  tipo_mantenimiento_descripcion: string;
}

export interface CreateMantenimientoPayload {
  vehiculo_id: number;
  tipo_mantenimiento_id: number;
  fecha: string;
  kilometraje: number;
  descripcion: string;
  costo: number;
}

export const getMantenimientos = async () => {
  const response = await client.get<MantenimientoApi[]>("/maintenance/");
  return response.data;
};

export const createMantenimiento = async (payload: CreateMantenimientoPayload) => {
  const response = await client.post<MantenimientoApi>("/maintenance/", payload);
  return response.data;
};
