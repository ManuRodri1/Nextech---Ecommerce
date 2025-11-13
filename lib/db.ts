// Este archivo reemplaza la conexión a la base de datos con datos estáticos
// No se requiere ninguna configuración adicional

export const db = {
  // Funciones simuladas para operaciones de base de datos
  connect: () => console.log("Conexión simulada a la base de datos"),
  disconnect: () => console.log("Desconexión simulada de la base de datos"),
}

export default db
