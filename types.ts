import type { Dispatch, SetStateAction } from 'react';

export type UserRole = 'admin' | 'colaborador';

export interface User {
  id: number;
  urm: string;
  name: string;
  email: string;
  license: string;
  permissions: UserRole[];
  status: 'Ativo' | 'Inativo';
  password?: string; // For login simulation
  role?: UserRole; // For login simulation
}

export interface Vehicle {
  id: number;
  plate: string;
  model: string;
  brand: string;
  year: number;
  color: string;
  fuel: string;
  capacity: number;
  mileage: number;
  status: 'Disponível' | 'Em Uso' | 'Em Manutenção' | 'Bloqueado' | 'Reservado';
  location: string;
  qrCode: string;
  imageUrl: string;
}

export interface Reservation {
  id: number;
  vehicleId: number;
  vehicle: string;
  user: string;
  start: string;
  end: string;
  destination: string;
  passengers: number;
  status: 'Pendente' | 'Confirmada' | 'Em Andamento' | 'Concluída' | 'Cancelada';
}

export interface Report {
  id: number;
  type: string;
  date: string;
  vehicle?: string;
  user?: string;
  status: 'Concluído' | 'Gerado';
}

export interface ReservationContextType {
  reservations: Reservation[];
  setReservations: Dispatch<SetStateAction<Reservation[]>>;
}

export interface FleetContextType {
  vehicles: Vehicle[];
  setVehicles: Dispatch<SetStateAction<Vehicle[]>>;
}

export interface ChecklistItems {
  lataria: boolean;
  pneus: boolean;
  combustivel: boolean;
  interior: boolean;
  seguranca: boolean;
}

export interface ChecklistPhotos {
    frontal: string | null;
    traseira: string | null;
    diagonal1: string | null;
    diagonal2: string | null;
}

export interface ChecklistData {
    vehiclePlate: string;
    checklistItems: ChecklistItems;
    photos: ChecklistPhotos;
    signature: string | null;
    type: 'saida' | 'retorno';
}
