export interface ProductScreenshot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  url: string;
  portrait?: boolean;
}

export const PRODUCT_SCREENSHOTS = {
  // Hero y Resumen
  heroResumen: {
    id: "heroResumen",
    src: "/capturas/00_hero_resumen_ejecutivo.jpg",
    alt: "Resumen ejecutivo de Sitecorp con plantilla autorizada, trabajadores activos, vacantes y porcentaje de ocupación",
    caption: "Resumen ejecutivo de la entidad",
    url: "app.sitecorp.cu/home",
  },
  resumenAlertas: {
    id: "resumenAlertas",
    src: "/capturas/01_resumen_b_alertas_contratos.jpg",
    alt: "Avisos de contratos por tiempo determinado vencidos con nombre, cargo y días de atraso",
    caption: "Avisos de contratos vencidos",
    url: "app.sitecorp.cu/home",
  },
  resumenReportes: {
    id: "resumenReportes",
    src: "/capturas/01_resumen_c_reportes.jpg",
    alt: "Reportes de trabajadores por edad, sexo y nivel académico en todo el grupo empresarial",
    caption: "Reportes de la plantilla por edad y sexo",
    url: "app.sitecorp.cu/home",
  },

  // Organización
  organizacionSelectorActual: {
    id: "organizacionSelectorActual",
    src: "/capturas/02_organizacion_selector_actual.png",
    alt: "Selector multi-entidad desplegado con el grupo empresarial, sus empresas y sus UEBs",
    caption: "Selector de entidades",
    url: "app.sitecorp.cu/home",
    portrait: true,
  },
  organizacionArbol: {
    id: "organizacionArbol",
    src: "/capturas/02_organizacion_a_selector_multientidad.jpg",
    alt: "Árbol jerárquico de entidades disponibles entre grupo, empresas y UEBs",
    caption: "Árbol de entidades disponibles",
    url: "app.sitecorp.cu/home",
    portrait: true,
  },

  // Personas
  personasDirectorio: {
    id: "personasDirectorio",
    src: "/capturas/03_personas_a_directorio_trabajadores.jpg",
    alt: "Directorio de trabajadores con buscador por nombre, carné de identidad o código",
    caption: "Directorio de trabajadores",
    url: "app.sitecorp.cu/workers",
  },
  personasDatosPersonales: {
    id: "personasDatosPersonales",
    src: "/capturas/03_personas_b_ficha_datos_personales.jpg",
    alt: "Ficha del trabajador mostrando datos personales e información profesional",
    caption: "Ficha: datos personales",
    url: "app.sitecorp.cu/workers",
  },
  personasContrato: {
    id: "personasContrato",
    src: "/capturas/03_personas_c_ficha_contrato.jpg",
    alt: "Pestaña de contratación en la ficha del trabajador con tipo de contrato, jornada, salario y pluriempleo",
    caption: "Ficha: contrato, jornada y salario",
    url: "app.sitecorp.cu/workers",
  },
  personasDocumentos: {
    id: "personasDocumentos",
    src: "/capturas/03_personas_d_ficha_documentos.jpg",
    alt: "Expediente documental digital en PDF dentro de la ficha del trabajador",
    caption: "Ficha: expediente documental",
    url: "app.sitecorp.cu/workers",
  },
  personasCandidatos: {
    id: "personasCandidatos",
    src: "/capturas/03_personas_e_candidatos.jpg",
    alt: "Listado de candidatos con nivel educacional, especialidad y datos de contacto",
    caption: "Listado de candidatos",
    url: "app.sitecorp.cu/hiring",
  },

  // Plantilla y Anexo 14B
  plantillaAnexo14b: {
    id: "plantillaAnexo14b",
    src: "/capturas/04_plantilla_a_anexo14b.jpg",
    alt: "Plantilla de personal ordenada por área y cargo con botón para exportar el Anexo 14B",
    caption: "Plantilla por área con Exportar Anexo14B",
    url: "app.sitecorp.cu/staffing",
  },
  plantillaPlazasVacantes: {
    id: "plantillaPlazasVacantes",
    src: "/capturas/04_plantilla_b_plazas_vacantes.jpg",
    alt: "Detalle de plazas ocupadas y plazas vacantes por área, cargo y salario",
    caption: "Plazas ocupadas y vacantes por cargo",
    url: "app.sitecorp.cu/staffing",
  },

  // Contratación
  contratacionVacantes: {
    id: "contratacionVacantes",
    src: "/capturas/05_contratacion_a_puestos_vacantes.jpg",
    alt: "Listado de puestos cubiertos y puestos con vacantes con acción directa para cubrir el puesto",
    caption: "Puestos cubiertos y con vacantes",
    url: "app.sitecorp.cu/hiring",
  },
  contratacionCubrirPuesto: {
    id: "contratacionCubrirPuesto",
    src: "/capturas/05_contratacion_b_cubrir_puesto.jpg",
    alt: "Formulario para cubrir un puesto vacante seleccionando persona, puesto, salario y funciones",
    caption: "Formulario para cubrir un puesto",
    url: "app.sitecorp.cu/hiring",
  },

  // Prenómina
  prenominaDetalle: {
    id: "prenominaDetalle",
    src: "/capturas/06_prenomina_a_detalle_mes.jpg",
    alt: "Prenómina mensual cerrada con días trabajados, horas calculadas, pago salarial y exportación a Excel",
    caption: "Prenómina de octubre cerrada",
    url: "app.sitecorp.cu/payroll-preparation",
  },
  prenominaPeriodos: {
    id: "prenominaPeriodos",
    src: "/capturas/06_prenomina_b_periodos.jpg",
    alt: "Histórico de períodos de prenómina mensual ordinaria y de feriados",
    caption: "Períodos de prenómina",
    url: "app.sitecorp.cu/payroll-preparation",
  },
  prenominaEscalaSalarial: {
    id: "prenominaEscalaSalarial",
    src: "/capturas/06_prenomina_c_escala_salarial.jpg",
    alt: "Escala salarial de la entidad con salarios vigentes en CUP e historial de cambios",
    caption: "Escala salarial de la entidad",
    url: "app.sitecorp.cu/settings",
  },

  // Vacaciones y licencias
  vacacionesSaldos: {
    id: "vacacionesSaldos",
    src: "/capturas/07_vacaciones_a_saldos.jpg",
    alt: "Panel de vacaciones con saldo disponible, próximo devengo, saldo proyectado y avisos de límite",
    caption: "Saldos de vacaciones",
    url: "app.sitecorp.cu/vacations",
  },
  vacacionesFicha: {
    id: "vacacionesFicha",
    src: "/capturas/07_vacaciones_b_ficha_trabajador.jpg",
    alt: "Pestaña de vacaciones en la ficha del trabajador con períodos disfrutados, saldo e historial",
    caption: "Vacaciones de un trabajador",
    url: "app.sitecorp.cu/workers",
  },
  vacacionesLicencias: {
    id: "vacacionesLicencias",
    src: "/capturas/07_vacaciones_c_licencias_certificados.jpg",
    alt: "Registro de licencias y certificados médicos con archivo PDF y generación del modelo SC-4-04",
    caption: "Registro de certificados médicos",
    url: "app.sitecorp.cu/medical-certificates",
  },

  // Capacitación
  capacitacionCalendario: {
    id: "capacitacionCalendario",
    src: "/capturas/08_capacitacion_a_calendario.jpg",
    alt: "Calendario anual de capacitaciones por meses con sesiones realizadas y participantes",
    caption: "Calendario anual de capacitaciones",
    url: "app.sitecorp.cu/training",
  },
  capacitacionCarpetas: {
    id: "capacitacionCarpetas",
    src: "/capturas/08_capacitacion_b_carpetas_temas.jpg",
    alt: "Carpetas por área organizativa con temas de capacitación, documentos Word y PDF y sesiones programadas",
    caption: "Carpetas por área con temas y sesiones",
    url: "app.sitecorp.cu/training",
  },

  // SST
  sstPanel: {
    id: "sstPanel",
    src: "/capturas/09_sst_a_panel.jpg",
    alt: "Panel principal de Seguridad y Salud en el Trabajo con indicadores y calendario por cargo",
    caption: "Panel de SST",
    url: "app.sitecorp.cu/sst",
  },
  sstMatrizRiesgos: {
    id: "sstMatrizRiesgos",
    src: "/capturas/09_sst_b_matriz_riesgos.jpg",
    alt: "Matriz de evaluación de riesgos laborales por probabilidad y severidad",
    caption: "Matriz de riesgos",
    url: "app.sitecorp.cu/sst",
  },
  sstEpp: {
    id: "sstEpp",
    src: "/capturas/09_sst_c_epp.jpg",
    alt: "Catálogo de equipos de protección personal obligatorios por cargo e historial de entregas",
    caption: "Equipos de protección por cargo",
    url: "app.sitecorp.cu/sst",
  },
  sstAccidentesSalud: {
    id: "sstAccidentesSalud",
    src: "/capturas/09_sst_d_accidentes_salud_ocupacional.jpg",
    alt: "Registro de accidentes e incidentes laborales y control administrativo de aptitud ocupacional",
    caption: "Accidentes y control de aptitud",
    url: "app.sitecorp.cu/sst",
  },

  // Altas y bajas
  altasBajasRegistro: {
    id: "altasBajasRegistro",
    src: "/capturas/10_altas_bajas_registro.jpg",
    alt: "Registro histórico de altas, bajas definitivas y reincorporaciones con exportación a Excel",
    caption: "Registro de altas y bajas",
    url: "app.sitecorp.cu/settings",
  },

  // Seguridad y roles
  seguridadPermisosRol: {
    id: "seguridadPermisosRol",
    src: "/capturas/11_seguridad_a_permisos_rol.jpg",
    alt: "Ventana de configuración con los 47 permisos asignables a cada rol dentro de una entidad",
    caption: "Permisos del rol Administrador",
    url: "app.sitecorp.cu/settings",
  },

  // Cómo funciona
  comoFuncionaAjustes: {
    id: "comoFuncionaAjustes",
    src: "/capturas/12_como_funciona_a_ajustes.jpg",
    alt: "Panel de ajustes iniciales de la entidad para plantilla, funciones, altas y bajas y salarios",
    caption: "Ajustes de la entidad",
    url: "app.sitecorp.cu/settings",
  },
  comoFuncionaCargaExcel: {
    id: "comoFuncionaCargaExcel",
    src: "/capturas/12_como_funciona_b_carga_inicial_excel.jpg",
    alt: "Pantalla de carga inicial de trabajadores desde plantilla Excel con validación previa",
    caption: "Carga inicial desde Excel",
    url: "app.sitecorp.cu/settings",
  },
} as const;

export type ScreenshotKey = keyof typeof PRODUCT_SCREENSHOTS;
