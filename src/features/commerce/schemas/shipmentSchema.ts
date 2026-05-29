import { z } from 'zod';

export const shipmentSchema = z.object({
  recipientName: z.string().min(3, 'Nome é obrigatório'),
  phone: z.string().min(10, 'Telefone é obrigatório'),
  address: z.string().min(5, 'Endereço é obrigatório'),
  district: z.string().min(2, 'Bairro é obrigatório'),
  region: z.enum(['Centro', 'Bairro Novo', 'Zona Rural', 'Região Norte']),
  itemsDescription: z.string().min(3, 'Descrição é obrigatória'),
  estimatedWeight: z.number().positive('Peso deve ser maior que 0'),
  deliveryType: z.enum(['standard', 'express']),
});

export type ShipmentFormData = z.infer<typeof shipmentSchema>;
