import React from 'react';
import { Step } from 'react-joyride';

export type TourId =
  | 'dashboard'
  | 'clientes'
  | 'planes'
  | 'pagos'
  | 'productos'
  | 'ventas'
  | 'usuarios'
  | 'configuracion';

// Helper component for tour content with consistent styling
const TourContent: React.FC<{
  title: string;
  description: string;
  action?: string;
  items?: string[];
}> = ({ title, description, action, items }) => (
  <div className="space-y-3">
    <div>
      <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-700 leading-relaxed">{description}</p>
    </div>
    {items && items.length > 0 && (
      <ul className="list-disc list-inside space-y-1.5 ml-2">
        {items.map((item, idx) => (
          <li key={idx} className="text-sm text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    )}
    {action && (
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-sm font-medium text-gray-900">
          <span className="text-yellow-600">💡 Acción:</span> {action}
        </p>
      </div>
    )}
  </div>
);

export const tours: Record<TourId, Step[]> = {
  dashboard: [
    {
      target: '[data-tour="dashboard-alerts"]',
      content: (
        <TourContent
          title="📊 Panel de Alertas"
          description="Esta sección muestra alertas importantes en tiempo real. Verás productos con stock bajo, membresías próximas a vencer y pagos pendientes."
          action="Haz clic en cualquier alerta para ver más detalles y gestionarla."
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="dashboard-payments"]',
      content: (
        <TourContent
          title="💰 Pagos Pendientes"
          description="Aquí puedes ver rápidamente los pagos pendientes del último mes."
          action='Haz clic en el botón "Ver más" o en cualquier pago para gestionarlo directamente.'
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
    {
      target: '[data-tour="dashboard-recent"]',
      content: (
        <TourContent
          title="✅ Check-ins Recientes"
          description="Esta tabla muestra los check-ins de las últimas 2 horas. Puedes ver el estado de cada membresía (activa/expirada) y si hay pagos pendientes."
          action="Revisa el estado de cada cliente para identificar quién necesita atención."
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
  clientes: [
    {
      target: '[data-tour="clientes-search"]',
      content: (
        <TourContent
          title="🔍 Búsqueda de Clientes"
          description="Busca clientes por nombre, apellido, email, teléfono o número de identificación."
          action="Escribe en el campo de búsqueda y los resultados se filtrarán automáticamente. También puedes usar el filtro de estado (activo/inactivo/todos) en la parte superior."
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="clientes-register"]',
      content: (
        <TourContent
          title="➕ Registrar Nuevo Cliente"
          description="Haz clic aquí para agregar un nuevo cliente al sistema."
          action="Completa el formulario con la información personal del cliente y opcionalmente crea su membresía inicial. También podrás registrar su reconocimiento facial después de crear el cliente."
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="clientes-table"]',
      content: (
        <TourContent
          title="📋 Tabla de Clientes"
          description="Aquí verás todos tus clientes con su información principal."
          items={[
            'Ver detalles: Haz clic en el ícono de ojo para ver el perfil completo',
            'Renovar membresía: Haz clic en el ícono de calendario para renovar o crear una nueva membresía',
            'Registro facial: Haz clic en el ícono de cámara para registrar el reconocimiento facial',
            'Editar: Haz clic en el ícono de lápiz para modificar información',
            'Eliminar: Haz clic en el ícono de basura para eliminar (solo si no tiene registros asociados)',
          ]}
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
  planes: [
    {
      target: '[data-tour="planes-create"]',
      content: (
        <TourContent
          title="➕ Crear Plan de Membresía"
          description="Crea nuevos planes de membresía según tus necesidades."
          items={[
            'Mensual/Quincenal/Trimestral: Planes por tiempo',
            'Anual: Plan de largo plazo',
            'Diario: Plan de un día',
            'Por visitas: Plan basado en cantidad de visitas',
          ]}
          action='Haz clic en "Crear Plan" y completa el formulario con nombre, precio, duración y tipo.'
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="planes-table"]',
      content: (
        <TourContent
          title="📋 Gestión de Planes"
          description="Aquí puedes ver todos tus planes de membresía creados."
          items={[
            'Editar: Haz clic en el botón "Editar" de un plan para modificar precio, duración o nombre',
            'Eliminar: Haz clic en "Eliminar" para borrar un plan (solo si no está asignado a clientes)',
            'Ver detalles: Cada tarjeta muestra el precio, duración y tipo de plan claramente',
          ]}
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
  pagos: [
    {
      target: '[data-tour="pagos-stats"]',
      content: (
        <TourContent
          title="📊 Estadísticas de Pagos"
          description="Estas tarjetas te dan un resumen rápido del estado de los pagos."
          items={[
            'Total de pagos registrados',
            'Pagos pendientes o parciales',
            'Pagos completados',
            'Monto total pendiente',
          ]}
          action="Usa esta información para identificar rápidamente qué clientes necesitan atención."
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="pagos-table"]',
      content: (
        <TourContent
          title="💰 Historial de Pagos"
          description="Esta tabla muestra todos los pagos registrados en el sistema."
          items={[
            'Ver detalles: Haz clic en cualquier pago para ver información completa del cliente, monto, método de pago y fecha',
            'Filtrar: Usa la búsqueda para encontrar pagos específicos',
            'Registrar nuevo pago: Haz clic en el botón "Nuevo Pago" en la parte superior para registrar un pago manual',
          ]}
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
  productos: [
    {
      target: '[data-tour="productos-create"]',
      content: (
        <TourContent
          title="➕ Agregar Producto"
          description="Agrega nuevos productos a tu inventario."
          items={[
            'Nombre del producto',
            'Descripción (opcional)',
            'Precio en USD',
            'Stock inicial',
            'Nivel de alerta de stock bajo',
          ]}
          action='Haz clic en "Agregar Producto" y completa el formulario. El sistema te alertará automáticamente cuando el stock esté bajo.'
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="productos-table"]',
      content: (
        <TourContent
          title="📦 Gestión de Inventario"
          description="Aquí puedes ver y gestionar todos tus productos."
          items={[
            'Editar: Haz clic en el botón "Editar" para modificar precio, stock o información',
            'Ajustar stock: Modifica el stock manualmente cuando recibas mercancía o hagas inventario',
            'Eliminar: Elimina productos que ya no vendes',
            'Alertas visuales: Los productos con stock bajo se destacan automáticamente en color naranja o rojo',
          ]}
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
  ventas: [
    {
      target: '[data-tour="ventas-create"]',
      content: (
        <TourContent
          title="🛒 Registrar Venta"
          description="Crea una nueva venta seleccionando productos de tu inventario."
          items={[
            'Haz clic en "Nueva Venta"',
            'Busca y agrega productos al carrito',
            'Selecciona el método de pago (Efectivo, Tarjeta, Transferencia, etc.)',
            'Opcionalmente asocia la venta a un cliente',
            'Confirma la venta',
          ]}
          action="El stock se actualizará automáticamente después de la venta."
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="ventas-table"]',
      content: (
        <TourContent
          title="📊 Historial de Ventas"
          description="Visualiza todas las ventas realizadas."
          items={[
            'Fecha y hora de la venta',
            'Productos vendidos y cantidades',
            'Método de pago utilizado',
            'Cliente asociado (si aplica)',
            'Total de la venta',
          ]}
          action="Haz clic en cualquier venta para ver los detalles completos, incluyendo todos los productos vendidos."
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
  usuarios: [
    {
      target: '[data-tour="usuarios-create"]',
      content: (
        <TourContent
          title="👤 Crear Usuario"
          description="Agrega nuevos usuarios al sistema con diferentes niveles de acceso."
          items={[
            'Admin: Acceso completo a todas las funciones',
            'Manager: Puede gestionar operaciones pero no configuraciones críticas',
            'Staff: Acceso básico para operaciones diarias',
          ]}
          action='Haz clic en "Crear Usuario" y completa el formulario con nombre, email, username y contraseña. Asigna el rol apropiado según las responsabilidades del usuario.'
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="usuarios-table"]',
      content: (
        <TourContent
          title="👥 Gestión de Usuarios"
          description="Administra todos los usuarios del sistema."
          items={[
            'Editar: Modifica información del usuario (nombre, email, rol)',
            'Cambiar contraseña: Restablece la contraseña de un usuario',
            'Activar/Desactivar: Controla el acceso del usuario al sistema',
            'Eliminar: Elimina usuarios que ya no necesitan acceso',
          ]}
          action="Haz clic en los botones de acción de cada usuario para realizar estas operaciones."
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
  configuracion: [
    {
      target: '[data-tour="config-tabs"]',
      content: (
        <TourContent
          title="⚙️ Pestañas de Configuración"
          description="Navega entre las diferentes secciones usando estas pestañas."
          items={[
            'Perfil: Tu información personal',
            'Seguridad: Cambio de contraseña',
            'Notificaciones: Configuración de alertas',
            'Dispositivo: Configuración del reconocimiento facial (solo desktop)',
            'Sistema: Información del sistema y sincronización',
            'Encuestas: Gestión de preguntas de salud',
          ]}
          action="Haz clic en cada pestaña para acceder a su configuración."
        />
      ),
      placement: 'bottom',
      disableBeacon: true,
    },
    {
      target: '[data-tour="config-profile"]',
      content: (
        <TourContent
          title="👤 Perfil Personal"
          description="Actualiza tu información personal aquí."
          items={['Nombre completo', 'Email', 'Teléfono']}
          action="Modifica los campos que necesites y haz clic en 'Guardar' para actualizar tu información. Estos datos se usan para notificaciones y comunicación."
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
    {
      target: '[data-tour="config-security"]',
      content: (
        <TourContent
          title="🔒 Seguridad"
          description="Cambia tu contraseña para mantener tu cuenta segura."
          items={[
            'Mínimo 8 caracteres',
            'Se recomienda usar mayúsculas, minúsculas, números y símbolos',
          ]}
          action="Ingresa tu contraseña actual y la nueva contraseña dos veces para confirmar, luego haz clic en 'Cambiar Contraseña'."
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
    {
      target: '[data-tour="config-device"]',
      content: (
        <TourContent
          title="📷 Dispositivo de Reconocimiento Facial (Solo Desktop)"
          description="Configura tu dispositivo Hikvision para reconocimiento facial."
          items={[
            'Dirección IP del dispositivo',
            'Usuario del dispositivo',
            'Contraseña del dispositivo',
          ]}
          action='Completa los campos y haz clic en "Probar Conexión" antes de guardar. Una vez configurado, podrás registrar clientes y recibir eventos de reconocimiento automáticamente.'
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
    {
      target: '[data-tour="config-system"]',
      content: (
        <TourContent
          title="💻 Información del Sistema"
          description="Aquí puedes ver detalles técnicos de tu instalación."
          items={[
            'Versión de la aplicación',
            'Tipo y tamaño de base de datos',
            'Última copia de seguridad',
            'Estado de sincronización con la nube',
            'Región de almacenamiento',
          ]}
          action='Usa el botón "Sincronizar Ahora" para forzar una sincronización manual con la nube si es necesario.'
        />
      ),
      placement: 'top',
      disableBeacon: true,
    },
  ],
};

// Map routes to tour IDs
export const getTourIdFromPath = (pathname: string): TourId | null => {
  if (pathname === '/' || pathname === '/dashboard') return 'dashboard';
  if (pathname.startsWith('/clientes')) return 'clientes';
  if (pathname.startsWith('/planes')) return 'planes';
  if (pathname.startsWith('/pagos')) return 'pagos';
  if (pathname.startsWith('/productos')) return 'productos';
  if (pathname.startsWith('/ventas')) return 'ventas';
  if (pathname.startsWith('/usuarios')) return 'usuarios';
  if (pathname.startsWith('/configuracion')) return 'configuracion';
  return null;
};
