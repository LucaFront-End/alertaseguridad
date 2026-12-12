import type { JobVacancy } from '../types/cms';

export const CAREERS_VACANCIES: JobVacancy[] = [
  {
    id: 'vac-guardia-intramuros',
    code: 'VAC-01',
    title: 'Guardia de Seguridad Intramuros (Uniforme Táctico)',
    area: 'Operaciones',
    city: 'Monterrey',
    shift: 'Turnos 12x12 y 24x24 · Rotativos / Fijos',
    attire: 'Uniforme táctico completo sin costo',
    compensation: 'Sueldo semanal competitivo + Prestaciones de Ley + IMSS 100%',
    excerpt:
      'Control de accesos peatonales y vehiculares, registro de bitácoras y rondines preventivos en plantas industriales y parques logísticos.',
    requirements: [
      'Edad de 22 a 52 años con documentación oficial vigente.',
      'Actitud de servicio, puntualidad y apego estricto a consignas.',
      'Carta de antecedentes no penales (trámite apoyado por empresa).',
      'Experiencia deseable en caseta o planta (capacitación pagada).',
    ],
    benefits: [
      'Alta en IMSS desde el primer día y cotización al 100%.',
      'Uniformes nuevos completos sin descuento y bonos de puntualidad.',
      'Oportunidad real de ascenso a Jefe de Turno o Supervisor Móvil.',
    ],
    active: true,
  },
  {
    id: 'vac-especialista-traje',
    code: 'VAC-02',
    title: 'Especialista de Seguridad Corporativa (Traje Ejecutivo)',
    area: 'Corporativo',
    city: 'San Pedro Garza García',
    shift: 'Lunes a Sábado / Turnos 12x12',
    attire: 'Traje ejecutivo sastre proporcionado',
    compensation: 'Sueldo quincenal atractivo + Bonos por excelencia + IMSS',
    excerpt:
      'Anfitrionía, recepción ejecutiva y control de torniquetes en torres corporativas, banca patrimonial y lobbies empresariales.',
    requirements: [
      'Presentación ejecutiva impecable y excelente trato al cliente.',
      'Preparatoria terminada o trunca; manejo básico de tablet/registro.',
      'Experiencia previa en corporativos, hoteles o banca deseable.',
    ],
    benefits: [
      'Traje ejecutivo a la medida y capacitación en protocolo VIP.',
      'Bono mensual de asistencia y entorno laboral climatizado.',
      'Prestaciones de ley completas y estabilidad laboral.',
    ],
    active: true,
  },
  {
    id: 'vac-guardia-pesqueria',
    code: 'VAC-03',
    title: 'Oficial de Caseta y Báscula Industrial',
    area: 'Operaciones',
    city: 'Pesquería',
    shift: 'Turnos 12x12 y 24x24',
    attire: 'Uniforme táctico y equipo de protección',
    compensation: 'Pago puntual semanal + Bono de transporte + IMSS',
    excerpt:
      'Inspección de sellos de carga, control de proveedores y vigilancia perimetral en corredor industrial y automotriz de Pesquería.',
    requirements: [
      'Residencia cercana a Pesquería, Apodaca o Guadalupe.',
      'Facilidad para llenado de bitácoras y control de transporte.',
      'Estabilidad laboral comprobable.',
    ],
    benefits: [
      'Ayuda económica de transporte o rutas cercanas al parque.',
      'Vales de despensa, aguinaldo y caja de ahorro opcional.',
      'Capacitación continua certificada.',
    ],
    active: true,
  },
  {
    id: 'vac-guardia-escolar',
    code: 'VAC-04',
    title: 'Guardia de Resguardo Escolar y Vialidad',
    area: 'Operaciones',
    city: 'Allende',
    shift: 'Turno diurno 12 hrs · Descanso fijo',
    attire: 'Uniforme institucional corporativo',
    compensation: 'Pago semanal garantizado + Prestaciones superiores',
    excerpt:
      'Filtro amable de padres de familia y visitas, control de ascenso y descenso escolar y vigilancia preventiva en planteles del sur.',
    requirements: [
      'Trato empático, amable y firme con familias y comunidad escolar.',
      'Experiencia en atención al público o seguridad escolar/residencial.',
      'Referencias laborales verificables.',
    ],
    benefits: [
      'Turnos diurnos estables con descanso garantizado.',
      'Certificación y evaluación continua sin costo.',
      'Seguro social y prestaciones de ley desde el día 1.',
    ],
    active: true,
  },
  {
    id: 'vac-supervisor-movil',
    code: 'VAC-05',
    title: 'Supervisor Operativo de Campo en Patrulla',
    area: 'Supervisión',
    city: 'Apodaca',
    shift: 'Turnos 24x24 / Disponibilidad de ruta metropolitana',
    attire: 'Uniforme de supervisión y unidad asignada',
    compensation: 'Sueldo base superior + Comisiones por cobertura + IMSS',
    excerpt:
      'Visitas aleatorias a servicios en Monterrey y zona metropolitana, auditoría de consignas, relevos urgentes y reportes en vivo.',
    requirements: [
      'Licencia de conducir vigente tipo A/C y dominio del Área Metropolitana.',
      'Experiencia mínima de 2 años liderando cuadrillas o supervisión.',
      'Capacidad de respuesta rápida y reporte digital en tiempo real.',
    ],
    benefits: [
      'Unidad vehicular equipada y teléfono de red operativa.',
      'Bonos por cumplimiento de indicadores y cobertura 24/7.',
      'Crecimiento directo hacia Coordinación de Zona.',
    ],
    active: true,
  },
  {
    id: 'vac-monitorista-24-7',
    code: 'VAC-06',
    title: 'Monitorista Central CCTV & Enlace 24/7 (Eventos y Temporales)',
    area: 'Monitoreo',
    city: 'Guadalupe',
    shift: 'Turnos 8x16 o 12x12 · Central Climatizada',
    attire: 'Uniforme ejecutivo operativo',
    compensation: 'Sueldo base + Bono nocturno + Prestaciones de ley',
    excerpt:
      'Monitoreo continuo de cámaras activas, seguimiento GPS de rondines y coordinación de proyectos temporales y urgencias en campo.',
    requirements: [
      'Conocimiento intermedio de PC, radiofrecuencia y bitácoras.',
      'Atención al detalle y reacción serena bajo presión.',
      'Disponibilidad para rol de turnos diurno o nocturno.',
    ],
    benefits: [
      'Trabajo en Central de Monitoreo con instalaciones modernas.',
      'Bono de productividad y capacitación en sistemas digitales.',
      'Prestaciones de ley desde ingreso.',
    ],
    active: true,
  },
];
