import { z } from 'zod';

export const deliverySchema = z.object({
  productType: z.string().min(2, 'Tipo de produto é obrigatório'),
  pickupAddress: z.string().min(5, 'Endereço de coleta é obrigatório'),
  deliveryAddress: z.string().min(5, 'Endereço de entrega é obrigatório'),
  region: z.enum(['Centro', 'Bairro Novo', 'Zona Rural', 'Região Norte']),
  estimatedWeight: z.number().positive('Peso deve ser maior que 0'),
  urgent: z.boolean(),
});

export type DeliveryFormData = z.infer<typeof deliverySchema>;
