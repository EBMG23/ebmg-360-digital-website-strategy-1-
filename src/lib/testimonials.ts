import { db } from "@/db";
import { testimonials, type Testimonial } from "@/db/schema";

export const FALLBACK_TESTIMONIALS = [
  {
    name: "María Lárez",
    role: "Dueña · Restaurante La Sazón",
    quote:
      "Pedí la landing page un martes y el lunes siguiente ya estaba recibiendo pedidos por WhatsApp. Se duplicaron mis mensajes de clientes y ahora tengo un menú digital que actualizo yo misma.",
    rating: 5,
    service: "web",
  },
  {
    name: "Carlos Rondón",
    role: "Abogado · Marca personal",
    quote:
      "Me armaron la identidad visual completa y las plantillas para redes. Ahora se ve profesional y la gente me escribe diciendo que mi marca 'da confianza'. Mejor inversión del año.",
    rating: 5,
    service: "diseno",
  },
  {
    name: "Andrea Pérez",
    role: "Estudiante de Ingeniería · UNERG",
    quote:
      "Mi tesis estaba atascada y en 3 semanas teníamos metodología, APA perfecto y una presentación de defensa impresionante. Saqué 19/20 y entendí mi propio proyecto de verdad.",
    rating: 5,
    service: "academico",
  },
  {
    name: "Jesús Márquez",
    role: "Emprendedor · Tienda de repuestos",
    quote:
      "El curso de IA me cambió la forma de trabajar: ahora genero mis flyers y descripciones de productos en minutos. Y el sistema de inventario que me hicieron lo manejo desde el teléfono.",
    rating: 5,
    service: "ia",
  },
] as const;

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const rows = await db.select().from(testimonials).limit(8);
    if (rows.length > 0) return rows;
    await db.insert(testimonials).values(
      FALLBACK_TESTIMONIALS.map((item) => ({
        name: item.name,
        role: item.role,
        quote: item.quote,
        rating: item.rating,
        service: item.service,
        featured: true,
      })),
    );
    return await db.select().from(testimonials).limit(8);
  } catch {
    // Base de datos no disponible: mostramos contenido estático para no romper la web.
    return FALLBACK_TESTIMONIALS.map((item, index) => ({
      id: index + 1,
      name: item.name,
      role: item.role,
      quote: item.quote,
      rating: item.rating,
      service: item.service,
      featured: true,
      createdAt: new Date(),
    }));
  }
}
