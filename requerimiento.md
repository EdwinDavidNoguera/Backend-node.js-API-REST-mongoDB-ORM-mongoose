# Especificación de Requisitos de Software (SRS)
**Proyecto:** Sistema de Gestión Odontológica
**Versión:** 1.0
**Estado:** En Desarrollo

---

## 1. Introducción
Este sistema web permite la gestión integral de un consultorio odontológico, facilitando el agendamiento de citas, la administración de historias clínicas y la gestión de servicios.

### Alcance
- **Dominio** Catálogo de Servicios: Visualización pública de tratamientos (ej: Ortodoncia, Limpieza) con botones de acción directa ("Call to Action") para iniciar el agendamiento inmediato.
Gestión de Citas: Flujo completo de reserva validando disponibilidad.
--
Portal del Paciente: Área privada donde el usuario visualiza su historial y el estado de sus procesos odontológicos activos.
Gestión Administrativa: CRUD de pacientes, servicios y odontólogos.


Excluye (Out-Scope):


Módulo Financiero: No se mostrarán costos, deudas, facturas ni balances de cuenta en ninguna interfaz.

Pagos en Línea: No habrá integración con pasarelas de pago (PSE, Tarjetas) ni transacciones monetarias dentro de la plataforma.

- **Backend:** Node.js (con ORM Sequelize).
- **Frontend:** React.js.
- **Base de Datos:** Relacional (SQL).

---

## 2. Requisitos Funcionales (RF)

| ID | Requisito | Criterio de Validación (QA) | Prioridad | Estado |
|:---|:---|:---|:---|:---|
| **RF-001** | El sistema debe permitir al administrador y odontólogos gestionar (CRUD) la información de los pacientes. | Registro exitoso / Mensajes de error con inputs incorrectos. | Alta | ❌ Pendiente |
| **RF-002** | El sistema debe permitir el inicio de sesión validando credenciales contra la base de datos. | Login exitoso redirige al home / Error si credenciales fallan. | Alta | ❌ Pendiente |
| **RF-003** | El paciente podrá agendar una cita seleccionando fecha, servicio y odontólogo disponible. | Cita aparece registrada en DB y bloquea el horario. | Alta | ❌ Pendiente |
| **RF-004** | El sistema debe verificar si el paciente está registrado antes de permitir una cita. | Si no existe usuario → Redirige a formulario de registro. | Media | ❌ Pendiente |
| **RF-005** | El sistema debe permitir al paciente visualizar y descargar su historial clínico en PDF. | Archivo .pdf se descarga y es legible. | Alta | ❌ Pendiente |
| **RF-006** | El administrador podrá consultar reportes de citas mensuales. | Reporte generado con datos correctos del mes. | Baja | ❌ Pendiente |
| **RF-007** | El sistema debe permitir gestionar (CRUD) servicios odontológicos (ej: Limpieza, Ortodoncia). | Cambios reflejados en la lista de servicios + Mensaje flotante de éxito. | Media | ❌ Pendiente |
| **RF-008** | Dashboard Administrador: Estadísticas (número de clientes, consultas, servicios). | Los contadores coinciden con los registros de la BD. | Baja | ❌ Pendiente |
| **RF-009** | Dashboard Odontólogo: Citas del día y gestión rápida de pacientes. | Muestra solo las citas de la fecha actual del odontólogo logueado. | Media | ❌ Pendiente |


---

## 3. Requisitos No Funcionales (RNF)

| ID | Requisito | Categoría | Criterio |
|:---|:---|:---|:---|
| **RNF-001** | El sistema debe responder en menos de **5 segundos** durante el agendamiento. | Rendimiento | Cronómetro en Network Tab < 5000ms. |
| **RNF-002** | Interfaz desarrollada en React.js. | Tecnología | Código fuente en JSX/TSX. |
| **RNF-003** | Backend en Node.js con ORM (Sequelize/TypeORM). | Tecnología | Package.json incluye dependencias. |
| **RNF-004** | Garantizar integridad de datos (Transacciones ACID). | Seguridad | No permite citas huérfanas o duplicadas. |
| **RNF-005** | Disponibilidad del 95%. | Disponibilidad | Uptime monitoring. |
| **RNF-006** | Cumplimiento de Habeas Data (Protección de datos). | Legal | Checkbox de "Acepto términos" en registro. |
| **RNF-007** | Interfaz accesible para adultos mayores (Fuentes grandes, contraste). | Accesibilidad | Validación WCAG básica. |
| **RNF-008** | Diseño Responsivo (Móvil, Tablet, PC). | Usabilidad | Se ajusta sin romper el layout en 375px (Móvil). |

---

## 4. Matriz de Trazabilidad (Validación)

Controla aquí el avance de tu desarrollo:

- [ ] **RF-001 (Registro Paciente)**
    - *Archivo:* `controllers/pacienteController.js`
    - *Test:* `tests/paciente.test.js` (TC-001)
- [ ] **RF-002 (Login)**
    - *Archivo:* `auth/login.js`
    - *Test:* `tests/auth.test.js` (TC-002)
- [ ] **RF-003 (Agendar Cita)**
    - *Archivo:* `controllers/citaController.js`
    - *Test:* `tests/citas.test.js` (TC-003)