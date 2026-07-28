export interface Transaccion {
  id: number;
  concepto: string;
  monto: number;
  fecha: string;
}

export interface Usuario {
  id: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  correo: string;
  telefono: string;
  curp: string | null;
  rfc: string | null;
  direccion: string | null;
  fechaNacimiento: string | null;
  transacciones: Transaccion[];
}