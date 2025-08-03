import { User, Vehicle, Reservation } from './types';

// Lista de usuários para simulação de login e gestão
export const SIMULATED_USERS: User[] = [
  { id: 1, urm: 'admin', name: 'Administrador Geral', email: 'admin@sebrae.com.br', license: 'AB', permissions: ['admin'], status: 'Ativo', password: 'sebrae123', role: 'admin' },
  { id: 2, urm: 'usuario001', name: 'Usuário Teste', email: 'usuario001@sebrae.com.br', license: 'B', permissions: ['colaborador'], status: 'Ativo', password: 'user123', role: 'colaborador' },
  { id: 3, urm: 'URM001', name: 'João Silva', email: 'joao.silva@sebrae.com.br', license: 'AB', permissions: ['colaborador'], status: 'Ativo' },
  { id: 4, urm: 'URM002', name: 'Maria Souza', email: 'maria.souza@sebrae.com.br', license: 'B', permissions: ['admin'], status: 'Ativo' },
  { id: 5, urm: 'URM003', name: 'Carlos Lima', email: 'carlos.lima@sebrae.com.br', license: 'C', permissions: ['colaborador'], status: 'Inativo' },
];

export const INITIAL_VEHICLES: Vehicle[] = [
    { id: 1, plate: 'ABC-1234', model: 'Fiat Cronos', brand: 'Fiat', year: 2022, color: 'Prata', fuel: 'Flex', capacity: 5, mileage: 15000, status: 'Disponível', location: 'Garagem A', qrCode: 'QR001', imageUrl: 'https://images.prd.kavak.io/eyJidWNrZXQiOiJrYXZhay1pbWFnZXMiLCJrZXkiOiJpbWFnZXMvMjQ5MzQ2L0VYVEVSSU9SLWZyb250U2lkZVBpbG90TmVhci0xNjgyNDU4ODYyMDQ4LmpwZWciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjU0MCwiaGVpZ2h0IjozODB9fX0=' },
    { id: 2, plate: 'DEF-5678', model: 'Renault Kwid', brand: 'Renault', year: 2021, color: 'Branco', fuel: 'Flex', capacity: 4, mileage: 22000, status: 'Disponível', location: 'Garagem B', qrCode: 'QR002', imageUrl: 'https://images.prd.kavak.io/eyJidWNrZXQiOiJrYXZhay1pbWFnZXMiLCJrZXkiOiJpbWFnZXMvMjc3MjI4L0VYVEVSSU9SLWZyb250U2lkZVBpbG90TmVhci0xNjkwMjMwNzkzNTk5LmpwZWciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjU0MCwiaGVpZ2h0IjozODB9fX0=' },
    { id: 3, plate: 'GHI-9012', model: 'Chevrolet Onix', brand: 'Chevrolet', year: 2023, color: 'Preto', fuel: 'Flex', capacity: 5, mileage: 5000, status: 'Em Manutenção', location: 'Oficina', qrCode: 'QR003', imageUrl: 'https://images.prd.kavak.io/eyJidWNrZXQiOiJrYXZhay1pbWFnZXMiLCJrZXkiOiJpbWFnZXMvMjgxNTc0L0VYVEVSSU9SLWZyb250U2lkZVBpbG90TmVhci0xNjkxNzgxNDU1OTU1LmpwZWciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjU0MCwiaGVpZ2h0IjozODB9fX0=' },
    { id: 4, plate: 'JKL-9012', model: 'Toyota Corolla', brand: 'Toyota', year: 2023, color: 'Vermelho', fuel: 'Flex', capacity: 5, mileage: 8000, status: 'Disponível', location: 'Garagem A', qrCode: 'QR004', imageUrl: 'https://images.prd.kavak.io/eyJidWNrZXQiOiJrYXZhay1pbWFnZXMiLCJrZXkiOiJpbWFnZXMvMjU0ODgwL0VYVEVSSU9SLWZyb250U2lkZVBpbG90TmVhci0xNjgzODQxODkxODExLmpwZWciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjU0MCwiaGVpZ2h0IjozODB9fX0=' },
];

export const INITIAL_RESERVATIONS: Reservation[] = [
    { id: 1, vehicleId: 1, vehicle: 'Fiat Cronos (ABC-1234)', user: 'João Silva', start: '2025-07-20T09:00', end: '2025-07-20T17:00', destination: 'São Paulo', status: 'Concluída', passengers: 1 },
    { id: 2, vehicleId: 2, vehicle: 'Renault Kwid (DEF-5678)', user: 'Maria Souza', start: '2025-08-01T10:00', end: '2025-08-01T14:00', destination: 'Rio de Janeiro', status: 'Confirmada', passengers: 2 },
    { id: 3, vehicleId: 3, vehicle: 'Chevrolet Onix (GHI-9012)', user: 'Carlos Lima', start: '2025-08-05T13:00', end: '2025-08-05T18:00', destination: 'Belo Horizonte', status: 'Pendente', passengers: 1 },
    { id: 4, vehicleId: 4, vehicle: 'Toyota Corolla (JKL-9012)', user: 'Usuário Teste', start: '2025-07-30T09:00', end: '2025-07-30T17:00', destination: 'Campinas', status: 'Confirmada', passengers: 4 },
];
