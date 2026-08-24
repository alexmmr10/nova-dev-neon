import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(80, "El nombre no puede superar los 80 caracteres.")
    .regex(/^[\p{L}\p{M}\s'.-]+$/u, "El nombre solo puede contener letras, espacios y guiones."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "El email es obligatorio.")
    .email("Introduce un email válido.")
    .max(120, "El email no puede superar los 120 caracteres."),
  message: z
    .string()
    .trim()
    .min(10, "El mensaje debe tener al menos 10 caracteres.")
    .max(2000, "El mensaje no puede superar los 2000 caracteres."),
  honeypot: z.string().max(0, "Campo reservado para verificación anti-spam."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const aiQuerySchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, "La consulta no puede estar vacía.")
    .max(1000, "La consulta no puede superar los 1000 caracteres."),
});

export type AiQueryValues = z.infer<typeof aiQuerySchema>;
