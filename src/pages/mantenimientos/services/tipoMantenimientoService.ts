import client from "../../../api/client";

export interface TipoMantenimientoApi {
  id: number;
  nombre: string;
  descripcion: string;
  estatus: number;
}

export type TipoMantenimientoPayload = Omit<TipoMantenimientoApi, "id">;

export const getTipoMantenimientos = async () => {
  const response = await client.get<TipoMantenimientoApi[]>("/maintenance-types/");
  return response.data;
};

export const createTipoMantenimiento = async (payload: TipoMantenimientoPayload) => {
  const response = await client.post<TipoMantenimientoApi>("/maintenance-types/", payload);
  return response.data;
};

export const updateTipoMantenimiento = async (
  id: number,
  payload: TipoMantenimientoPayload,
) => {
  const response = await client.patch<TipoMantenimientoApi>(`/maintenance-types/${id}`, payload);
  return response.data;
};
