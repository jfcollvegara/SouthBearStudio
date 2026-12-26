export const privacyTasks=[
  {
    "id": "web-info",
    "title": "Información legal de la web",
    "group": "Web",
    "initial": "implemented",
    "steps": "Ya se publicaron el aviso legal, privacidad, cookies y solicitudes de presupuesto en ES/EN. Revisar cuando cambien los datos, servicios o finalidades.",
    "link": "/legal/privacidad/"
  },
  {
    "id": "forms",
    "title": "Formularios y consentimiento",
    "group": "Web",
    "initial": "implemented",
    "steps": "El contacto tiene información de privacidad y consentimiento comercial independiente. Revisar el texto si cambian los campos y guardar evidencia de la versión de la cláusula.",
    "link": "/contacto/"
  },
  {
    "id": "youtube",
    "title": "Vídeos y almacenamiento opcional",
    "group": "Web",
    "initial": "implemented",
    "steps": "YouTube queda bloqueado hasta elegir permitir; la portada es local y puede rechazarse o revocarse. Repetir pruebas si se añaden servicios externos.",
    "link": "/legal/cookies/"
  },
  {
    "id": "cloudflare",
    "title": "Cloudflare · alojamiento, D1, seguridad y Access",
    "group": "Proveedores",
    "initial": "pending",
    "steps": "Abrir el DPA oficial y contrastarlo con el acuerdo de tu cuenta (Self-Serve u otro) y servicios activos. Archivar el texto aplicable, fecha, subencargados, ubicaciones y mecanismos de transferencia. No marcar verificado sin evidencia.",
    "link": "https://www.cloudflare.com/cloudflare-customer-dpa/"
  },
  {
    "id": "hostalia",
    "title": "Hostalia · correo y dominio",
    "group": "Proveedores",
    "initial": "pending",
    "steps": "Comprobar el contrato de tu cuenta de correo con Hostalia/acens o la entidad contratante vigente, especialmente el apartado 13.5 y las condiciones particulares. Conserva una copia. Comprueba conservación, soporte y transferencias.",
    "link": "https://www.hostalia.com/legal/terminos-y-condiciones/"
  },
  {
    "id": "supabase",
    "title": "Supabase · comprobar si procesa datos del estudio",
    "group": "Proveedores",
    "initial": "pending",
    "steps": "El formulario y el panel propios usan Cloudflare D1. Confirma si algún proyecto real de SouthBear usa Supabase y qué datos contiene. Si no procesa datos personales de SouthBear, marca No aplica con una nota; si sí, documenta región, DPA y subencargados.",
    "link": "https://supabase.com/legal/customer-resources/data-processing-addendum"
  },
  {
    "id": "google",
    "title": "Google · Calendar y YouTube",
    "group": "Proveedores",
    "initial": "pending",
    "steps": "Revisar el tipo de cuenta Calendar y si recibe datos de citas, términos aplicables y rol de Google según servicio. YouTube es contenido externo opcional; no asumir que todos los productos Google son encargados. Revisar garantías de transferencias donde proceda.",
    "link": "https://policies.google.com/privacy"
  },
  {
    "id": "whatsapp",
    "title": "WhatsApp · contacto externo",
    "group": "Proveedores",
    "initial": "pending",
    "steps": "Confirmar si se usa WhatsApp personal o Business, cómo se atienden consultas, sincronización de contactos, privacidad y términos. Evitar sincronizar datos ajenos innecesarios. Documentar rol y transferencias aplicables.",
    "link": "https://www.whatsapp.com/legal/"
  },
  {
    "id": "rat",
    "title": "Revisar y fechar el registro de tratamientos",
    "group": "Documentación",
    "initial": "pending",
    "steps": "Lee el RAT preparado, confirma tratamientos reales, destinatarios, conservación y garantías. Elimina o marca como previstos los que no utilices. Anota fecha y cambios.",
    "link": "https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/7-registro-de-actividades-de-tratamiento"
  },
  {
    "id": "risk",
    "title": "Análisis de riesgos y medidas",
    "group": "Documentación",
    "initial": "pending",
    "steps": "Revisa los riesgos y controles propuestos; confirma los aplicados de verdad. Si empiezas a manejar datos sensibles, gran escala o tratamientos innovadores de alto riesgo, reevalúa necesidad de EIPD.",
    "link": "https://www.aepd.es/guias-y-herramientas/herramientas/facilita-rgpd"
  },
  {
    "id": "retention",
    "title": "Aplicar la política de conservación",
    "group": "Operación",
    "initial": "pending",
    "steps": "Revisar bandejas, CRM, briefings, copias y contactos de promoción. Eliminar o bloquear lo que ya no sea necesario; respetar obligaciones legales. Registrar fecha, acción, sistemas revisados y excepciones.",
    "link": ""
  },
  {
    "id": "access",
    "title": "Verificar accesos, 2FA y recuperación",
    "group": "Seguridad",
    "initial": "pending",
    "steps": "Confirma doble factor en correo, Cloudflare y GitHub, revisión de accesos y tokens, copias y prueba de recuperación. No guardar contraseñas ni secretos en este módulo.",
    "link": ""
  },
  {
    "id": "marketing",
    "title": "Bajas y evidencia de comunicaciones comerciales",
    "group": "Operación",
    "initial": "pending",
    "steps": "El panel ya contiene la lista de consentimientos y opción de eliminar contactos. Comprueba que toda campaña ofrece una baja sencilla; conserva evidencia mínima de consentimientos y retiradas, y no importes contactos sin base legal.",
    "link": "/acceso/panel/correos-promociones/"
  },
  {
    "id": "clients",
    "title": "Encargos de tratamiento con clientes",
    "group": "Futuro",
    "initial": "pending",
    "steps": "Antes de acceder a bases de datos reales de un cliente, resolver si actúas como encargado y firmar el contrato adaptado, con instrucciones, seguridad y subencargados. Si solo diseñas con datos ficticios, anota que aún no aplica.",
    "link": ""
  },
  {
    "id": "rights",
    "title": "Prueba del procedimiento de derechos",
    "group": "Operación",
    "initial": "pending",
    "steps": "Haz una prueba interna de recepción, identificación proporcional, búsqueda y respuesta sin datos reales. El plazo ordinario es un mes. Guarda referencia y actuación; no publiques casos.",
    "link": ""
  },
  {
    "id": "breaches",
    "title": "Prueba del protocolo de incidentes",
    "group": "Seguridad",
    "initial": "pending",
    "steps": "Revisar contactos y tiempos. Una brecha con riesgo debe notificarse sin dilación y, si es posible, dentro de 72 horas desde que se conoce; alto riesgo, informar también a las personas afectadas salvo excepción legal.",
    "link": "https://www.aepd.es/areas-de-actuacion/brechas-de-datos-personales"
  },
  {
    "id": "review",
    "title": "Revisión periódica",
    "group": "Operación",
    "initial": "pending",
    "steps": "Revisar este módulo periódicamente y al cambiar proveedores, recogida de datos o actividad. Registrar la revisión y actualizar documentos. Es recomendable una revisión como mínimo anual.",
    "link": ""
  }
];
export const privacyDocuments=[
  {
    "id": "rat",
    "title": "Registro de actividades de tratamiento (RAT)",
    "intro": "Registro interno inicial · responsable: José Francisco Coll Vegara / SouthBear Studio · info@southbearstudio.com · domicilio y NIF en el aviso legal vigente. No se ha iniciado actividad económica, pero la web ya admite consultas. Los procesos de clientes se anotan como previstos. Fecha de elaboración: 26/12/2026.",
    "sections": [
      [
        "Consultas y solicitudes de presupuestos · activo",
        "Finalidad: responder, preparar propuestas a petición y atender comunicaciones. Interesados: visitantes, potenciales clientes y representantes. Datos: nombre, email, teléfono y empresa opcionales, interés y mensaje; presupuesto generado localmente y enviado por email si el visitante decide. Base: art. 6.1.b RGPD para medidas precontractuales; 6.1.f para otras consultas. Destinatarios: Hostalia (correo), Cloudflare (alojamiento y seguridad). Conservación: hasta finalizar la consulta o preparar el presupuesto; si se deriva una relación, incorporar al expediente pertinente. Mensajes por email, no en la tabla de consultas. Seguridad: HTTPS, verificación antiabuso, acceso restringido; comprobar configuración y copias."
      ],
      [
        "Marketing por email · activo si se obtiene consentimiento",
        "Finalidad: novedades y ofertas. Interesados: personas que seleccionan casilla voluntaria. Datos: nombre, correo, teléfono y empresa opcionales, fecha de consentimiento. Base: art. 6.1.a RGPD y art. 21 LSSI. Destinatarios: Cloudflare D1 y Hostalia SMTP. Conservación: hasta retirada; conservar solo evidencia mínima necesaria para gestionar bajas y responsabilidades. Medidas: acceso verificado, consulta de consentimiento antes de envío, mecanismo de baja. Revisar versión del consentimiento y prueba de retirada."
      ],
      [
        "Seguridad y acceso · activo",
        "Finalidad: prevenir abuso, mantener acceso autorizado. Interesados: visitantes del formulario y administrador. Datos: IP y señal Turnstile, huella derivada de IP, número de intentos, metadatos de acceso y cuenta. Base: interés legítimo de seguridad, art. 6.1.f RGPD. Destinatario: Cloudflare. La tabla antiabuso se depura periódicamente tras 48 horas; revisar caducidad de logs, sesiones y evidencias. Medidas: Turnstile, HTTPS, hash, Cloudflare Access y validación de JWT en API."
      ],
      [
        "Citas y canales externos · verificar uso",
        "Finalidad: coordinar consultas por correo, Google Calendar o WhatsApp si los utiliza el interesado. Datos: contacto, mensaje o fecha de cita. Interesados: solicitantes. Base: medidas precontractuales o interés legítimo según finalidad. Destinatarios: proveedores según el canal seleccionado. Retención: hasta gestionar la consulta, salvo necesidad justificada. Verificar configuraciones, roles y transferencias de cada cuenta."
      ],
      [
        "Clientes, presupuestos, proyectos y briefings · previsto",
        "Finalidad: diligencias precontractuales y ejecución futura. Datos: identificación y contacto, datos fiscales y documentación estrictamente necesaria, preferencias y respuestas creativas. Interesados: clientes, contactos, proveedores. Base: art. 6.1.b, 6.1.c cuando exista obligación legal, 6.1.f en contactos profesionales. Destinatarios: Cloudflare D1, Hostalia y proveedores contratados para cada proyecto; administración/asesoría cuando proceda. Retención: ejecución, obligaciones legales y plazos de responsabilidad aplicables. No recoger categorías especiales sin necesidad y base específica. Verificar antes de comenzar."
      ],
      [
        "Gestión de derechos, incidencias y cumplimiento · activo como herramienta",
        "Finalidad: gestionar derechos RGPD, documentar brechas y controles. Interesados: solicitantes y afectados. Datos mínimos: referencia, fecha, tipo, actuaciones, resultado, evidencia imprescindible. Base: art. 6.1.c RGPD (arts. 5.2, 12, 30, 33) y 6.1.f para seguridad. Destinatarios: D1 y autoridades cuando corresponda. Conservación: plazo necesario para acreditar la actuación y posibles responsabilidades; revisar al cerrar y limitar acceso. Usar referencias en lugar de nombres completos cuando sea posible."
      ],
      [
        "Transferencias y encargados · revisión documental 26/12/2026",
        "Cloudflare: D1 de producción en jurisdicción UE comprobada por API; otros servicios globales sujetos al DPA estándar v6.4 incorporado al SSA. Cloudflare Inc. figura activo en el registro DPF; SCC y garantías adicionales cuando correspondan. Hostalia: contrato general §13.5 revisado; condiciones particulares y ubicación de servicio pendientes. WhatsApp Business: titular confirma uso; términos de empresa, DPT y anexo de transferencias localizados (WhatsApp Ireland; DPF/SCC según flujo). Google Calendar: Gmail personal, mantenido por decisión expresa; pendiente resolver marco aplicable; YouTube es contenido externo opcional. Supabase: no aplicable al SouthBear actual, sin acceso a datos de otros proyectos. Reabrir revisión si cambia cualquier proveedor. No supone certificar el cumplimiento integral. Ver expediente de proveedores y tareas asociadas."
      ]
    ]
  },
  {
    "id": "risks",
    "title": "Análisis inicial de riesgos y seguridad",
    "intro": "Plan de riesgos cualitativo. Las medidas propuestas no se consideran aplicadas hasta verificarlas. Revisar al cambiar servicios, datos o amenazas.",
    "sections": [
      [
        "Acceso no autorizado · prioridad alta",
        "Impacto: exposición de contactos, presupuestos y respuestas. Controles ya visibles en código: Cloudflare Access, verificación JWT, API protegida, no-cache. Pendiente: 2FA de todas las cuentas, recuperación segura, revisión de permisos y de tokens de repositorios. No almacenar claves ni bases de datos en GitHub."
      ],
      [
        "Pérdida o corrupción · prioridad media-alta",
        "Mantener copias seguras cifradas, revisar retención y capacidad de restauración D1 y correo. Probar restauración sin sobrescribir producción. Documentar resultado y fecha. No exportar datos de clientes a dispositivos compartidos."
      ],
      [
        "Recogida excesiva y retención indebida · prioridad media",
        "Limitar campos y accesos; evitar datos de salud, documentos de identidad innecesarios y credenciales. Revisar consultas cerradas, briefings y promociones; separar archivos que precisen conservación legal."
      ],
      [
        "Marketing sin consentimiento · prioridad media",
        "Casilla opcional independiente, consultar consentimiento antes de enviar, facilitar bajas sin coste. Guardar evidencia de texto, fecha y fuente. Evitar importaciones de listas compradas. Retirar a quien solicite baja."
      ],
      [
        "Transferencia a terceros · prioridad alta hasta verificar",
        "Revisar contrato de encargo, subencargados, localización, medidas y garantías del capítulo V. Si no se acredita un tratamiento o garantía imprescindible, detener ese flujo de datos hasta regularizarlo."
      ],
      [
        "Demos y futuros clientes · prioridad variable",
        "Las demos deben usar datos ficticios. Si gestionas formularios o almacenamiento de clientes, aplicar permisos mínimos, contrato de encargo e instrucciones. Si surge tratamiento probablemente de alto riesgo, realizar evaluación de impacto antes de iniciarlo."
      ],
      [
        "Revisión y evidencia",
        "Valorar probabilidad e impacto antes y después de medidas. Actualizar con evidencia real; si persisten riesgos, añadir acciones y fechas en el módulo. No se confirma el riesgo residual ni se certifica el cumplimiento hasta completar la revisión."
      ]
    ]
  },
  {
    "id": "retention",
    "title": "Conservación, eliminación y acceso",
    "intro": "Procedimiento interno inicial. Ajustar los plazos a la realidad y las obligaciones concretas antes de comenzar a facturar.",
    "sections": [
      [
        "Consultas y presupuestos",
        "Revisar mensualmente el correo y las solicitudes cerradas. Borrar la consulta cuando se haya atendido y ya no sea necesaria para una propuesta o defensa de derechos; no mantenerla indefinidamente. Si se abre expediente, conservar solo datos pertinentes y justificarlo."
      ],
      [
        "Publicidad",
        "Al recibir una baja, eliminar el contacto del listado promocional antes de nuevos envíos. Conservar, si se necesita y está justificado, una evidencia mínima de la solicitud y fecha evitando reutilizarla para marketing. Verificar que la retirada se propague a listas y proveedores."
      ],
      [
        "Clientes y facturación (futuro)",
        "Los documentos fiscales, mercantiles y contractuales podrían tener plazos legales distintos. Separarlos de campañas y consultas; restringir y, cuando proceda, bloquear los datos en vez de eliminar documentación que deba guardarse. Confirmar con asesoría los plazos antes de emitir facturas."
      ],
      [
        "Copias, descargas y servicios externos",
        "Propagar eliminación a sistemas activos y proveedores cuando corresponda; documentar las copias con calendario de caducidad. En restauraciones, evitar reintroducir datos eliminados. No conservar archivos descargados en equipos compartidos. Revisar registros técnicos y las retenciones de proveedores."
      ],
      [
        "Registro de revisión",
        "Anotar fecha, sistema revisado, criterio, acción, excepciones y próxima revisión. En este panel usa referencias y no datos personales innecesarios. Nunca borrar a ciegas: comprobar obligaciones legales, solicitudes abiertas y evidencias."
      ]
    ]
  },
  {
    "id": "rights",
    "title": "Procedimiento de ejercicio de derechos",
    "intro": "Derechos RGPD: acceso, rectificación, supresión, limitación, oposición, portabilidad cuando proceda y retirada del consentimiento.",
    "sections": [
      [
        "Recepción",
        "Recibir en info@southbearstudio.com, registrar fecha de entrada y referencia, tipo de derecho y estado. Confirmar identidad solo si hay dudas razonables y de manera proporcionada; evitar pedir copia del DNI por defecto."
      ],
      [
        "Plazo",
        "Responder sin dilación indebida y, como máximo, en un mes desde la recepción. Si es necesario por complejidad o número de solicitudes, ampliar hasta dos meses adicionales e informar al solicitante en el primer mes de la ampliación y motivos. Es gratis salvo excepciones legales."
      ],
      [
        "Tramitación",
        "Buscar los datos en correo, base de datos, briefings, promociones, proveedores y archivos relevantes. Enviar respuesta segura solo al interesado o representante legitimado. Respetar derechos de terceros, excepciones y plazos legales; comunicar a destinatarios cuando proceda."
      ],
      [
        "Cierre",
        "Documentar respuesta, fecha, actuaciones y resultado. Si se deniega total o parcialmente, explicar motivos y vías de reclamación ante la AEPD. No conservar copias de documentos de identificación más de lo necesario."
      ],
      [
        "Modelo de respuesta",
        "Asunto: Solicitud de derechos RGPD [referencia]. Hemos recibido su solicitud el [fecha]. [Indicar actuación realizada, datos o razones del resultado]. Puede escribir a info@southbearstudio.com y reclamar ante la Agencia Española de Protección de Datos (www.aepd.es). [Fecha, responsable]. Adaptar a cada caso y enviar solo al destinatario verificado."
      ]
    ]
  },
  {
    "id": "incidents",
    "title": "Protocolo de brechas de datos personales",
    "intro": "Si hay una pérdida, acceso o divulgación no autorizada, actuar inmediatamente. No toda incidencia es notificable, pero toda brecha personal debe documentarse.",
    "sections": [
      [
        "1. Detectar y contener",
        "Registrar fecha y hora de conocimiento, referencia, sistemas, naturaleza del incidente. Aislar el acceso comprometido, revocar sesiones o claves afectadas de forma segura, conservar evidencias necesarias y contactar con proveedores pertinentes. No divulgar datos afectados en medios públicos."
      ],
      [
        "2. Evaluar el riesgo",
        "Identificar categorías y volumen aproximado de datos y personas, facilidad de identificación, posibles consecuencias y medidas de contención. Decidir y documentar si es improbable el riesgo, existe riesgo o existe alto riesgo. Si hay duda, pedir asesoramiento especializado."
      ],
      [
        "3. Notificar cuando corresponda",
        "Si la brecha puede suponer un riesgo, notificar a la AEPD sin dilación indebida y, si es posible, dentro de las 72 horas desde que se tuvo constancia. Si es posterior, justificar retraso. Si hay alto riesgo, informar sin dilación a las personas afectadas salvo excepción legal. Cuando SouthBear actúe como encargado, avisar al responsable sin dilación indebida."
      ],
      [
        "4. Documentar y remediar",
        "Registrar hechos, efectos, decisión de notificar o no y razones, fecha de comunicación, medidas y recuperación. Completar información por fases si es necesario. Verificar la corrección y aplicar prevención. Conservar el registro de todas las brechas de datos personales."
      ],
      [
        "Canal oficial",
        "Agencia Española de Protección de Datos: www.aepd.es · Sede electrónica: sedeagpd.gob.es. Utilizar el canal de notificación de brechas vigente. El registro de este panel no envía notificaciones automáticamente."
      ]
    ]
  },
  {
    "id": "contract",
    "title": "Modelo de contrato de encargo de tratamiento",
    "intro": "BORRADOR PARA ADAPTAR Y FIRMAR POR AMBAS PARTES. No es un contrato firmado ni debe utilizarse sin completar el anexo. Aplicable solo cuando SouthBear trate datos por cuenta del cliente y siguiendo instrucciones.",
    "sections": [
      [
        "Partes y alcance",
        "Responsable: [cliente, NIF, domicilio, contacto]. Encargado: José Francisco Coll Vegara / SouthBear Studio, [datos y contacto]. Objeto: [servicio contratado]. Duración: [desde/hasta y fases]. Naturaleza y finalidad: [operaciones concretas]. Categorías de interesados y tipos de datos: [detallar]. El cliente determina fines y medios esenciales."
      ],
      [
        "Instrucciones y confidencialidad",
        "El encargado tratará datos solo según instrucciones documentadas del responsable, también sobre transferencias internacionales, salvo obligación legal; informará antes de tratar por esa obligación salvo prohibición. Avisará si considera que una instrucción infringe la normativa. Garantizará confidencialidad y autorización del personal."
      ],
      [
        "Seguridad",
        "Aplicar medidas técnicas y organizativas apropiadas al riesgo, conforme al art. 32 RGPD. Anexo: accesos mínimos, autenticación, cifrado, copias, recuperación, pruebas y control de incidencias según el servicio. Ambas partes identificarán responsabilidades y responsables de cada medida."
      ],
      [
        "Subencargados y transferencias",
        "No utilizar otros encargados sin autorización previa específica o general escrita. En autorización general, informar de incorporaciones o sustituciones y permitir objeción. Imponer obligaciones equivalentes al subencargado y responder ante el responsable según art. 28.4. Enumerar proveedores, ubicaciones y garantías de transferencias, si las hay."
      ],
      [
        "Asistencia",
        "Ayudar al responsable a atender derechos, seguridad, brechas, evaluaciones de impacto y consulta previa, teniendo en cuenta naturaleza del tratamiento e información disponible. Notificar al responsable las brechas sin dilación indebida y aportar información necesaria."
      ],
      [
        "Fin del servicio y auditoría",
        "A elección del responsable, devolver o suprimir los datos y borrar copias al finalizar, salvo conservación obligatoria por ley. Facilitar información para demostrar cumplimiento y permitir auditorías e inspecciones acordadas. Comunicar incidencias de cumplimiento."
      ],
      [
        "Anexo y firma",
        "Detallar instrucciones, operaciones, datos, interesados, duración, acceso, medidas, proveedores, ubicación, mecanismo de transferencia, procedimiento de devolución/supresión y contactos de incidentes. Lugar, fecha y firmas del responsable y encargado. No iniciar tratamiento real sin el acuerdo aplicable."
      ]
    ]
  },
  {
    "id": "providers",
    "title": "Expediente de proveedores y transferencias",
    "intro": "Revisión documental realizada el 26/12/2026. Cloudflare y WhatsApp Business cuentan con términos estándares de tratamiento revisados; Supabase no aplica al alcance actual. Hostalia tiene cláusulas generales localizadas pero faltan condiciones particulares de la cuenta. Google Calendar personal se mantiene por decisión del titular, con revisión pendiente. No se han aceptado nuevos contratos ni se ha certificado el cumplimiento integral.",
    "sections": [
      [
        "Cloudflare",
        "26/12/2026 — Revisado el marco contractual estándar. La zona southbearstudio.com está activa en plan Free Website; Pages utiliza D1 de producción con jurisdicción eu, confirmada por API (solo la base de datos queda localizada en la UE, no todo el tráfico/soporte). SSA §6.1 incorpora el DPA v6.4 (03/04/2026), aplicable al contrato estándar sin firma separada. El DPA regula instrucciones, confidencialidad, subencargados y transferencias; DPF de Cloudflare Inc. activo según registro oficial consultado, con SCC de respaldo según corresponda. Documentos: https://www.cloudflare.com/terms/ | https://www.cloudflare.com/cloudflare-customer-dpa/ | https://www.cloudflare.com/cloudflare-customer-scc/ | https://www.cloudflare.com/gdpr/subprocessors/ | https://www.dataprivacyframework.gov/participant/5666 | https://developers.cloudflare.com/d1/configuration/data-location/ . Verificación del marco estándar y configuración, no certificación integral ni copia de aceptación individual; revisar si existe acuerdo particular o cambian proveedores."
      ],
      [
        "Hostalia",
        "26/12/2026 — Se ha revisado el contrato general público Hostalia/acens (Telefónica Soluciones), sección 13.5: instrucciones, confidencialidad, seguridad, subcontratación, asistencia, devolución/supresión y auditoría. La sección 1 incorpora condiciones generales al contratar y §22 da prioridad a condiciones particulares. Confirmado el uso del correo Hostalia en SouthBear; falta obtener orden/contrato o factura que identifique el plan real y condiciones particulares aplicables, confirmar localización y subencargados; no se presume la aceptación de una versión concreta. Documentos: https://www.hostalia.com/legal/terminos-y-condiciones/ | https://www.acens.com/corporativo/informacion-sobre-el-rgpd/ | https://www.acens.com/corporativo/politicas-y-condiciones-de-uso/ | https://static.acens.com/legal/condiciones-particulares-correo-cloud-office-y-correo-profesional.pdf (solo si corresponde al plan contratado). No se necesita contratar otro servicio; solicitar copia del contrato vigente."
      ],
      [
        "Supabase",
        "26/12/2026 — El conector Supabase solo muestra un proyecto de HyperDrive, ajeno a este expediente; el panel y contacto de SouthBear usan Cloudflare D1 de producción y no se identificó un proyecto Supabase de SouthBear. No procede tratar Supabase como encargado actual de SouthBear en el alcance revisado. Si se usa en un futuro proyecto con datos reales, reabrir esta tarea y verificar región, contrato y subencargados. DPA oficial de referencia: https://supabase.com/legal/customer-resources/data-processing-addendum | https://supabase.com/terms . No se ha accedido a bases de datos de HyperDrive."
      ],
      [
        "Google Calendar y YouTube",
        "26/12/2026 — El titular confirma que el calendario de citas usa una cuenta Gmail gratuita (personal) y solicita mantenerlo mientras se revisa solución. No se ha acreditado un contrato de encargado para el uso comercial de ese calendario; el CDPA de Google cubre Google Workspace/Cloud Identity o Cloud Platform, no se presume aplicable al Gmail personal. El enlace se mantiene por decisión expresa, sin cambios. Limitar citas a datos imprescindibles; evitar notas sensibles y contenidos de clientes. Revisar alternativa por correo Hostalia/calendario profesional o Workspace con CDPA si procede; no se ha contratado nada. YouTube es un contenido externo opcional bloqueado hasta permiso y no debe confundirse con un servicio Workspace. Fuentes: https://policies.google.com/privacy | https://cloud.google.com/terms/data-processing-addendum/ | https://knowledge.workspace.google.com/admin/compliance/privacy-compliance-and-records-for-google-workspace-and-cloud-identity . Pendiente resolver el calendario y documentar rol/transferencias; no se afirma que su uso sea automáticamente ilícito."
      ],
      [
        "WhatsApp Business",
        "26/12/2026 — El titular confirma WhatsApp Business App. Términos vigentes 23/09/2026: se aceptan mediante uso/descarga; WhatsApp Ireland Limited es contraparte en EEE y actúa como encargado sobre datos de contactos en el ámbito de los términos; para otros datos puede actuar con fines propios. Los términos incorporan DPT 22/08/2025 y anexo de transferencias para WhatsApp LLC/Meta, con DPF o mecanismos alternativos reconocidos. Registro DPF consultado: WhatsApp LLC activo y Meta Platforms activo con recertificación en revisión. Fuentes: https://www.whatsapp.com/legal/WhatsApp-Terms-for-WhatsApp-Business-App | https://www.whatsapp.com/legal/business-data-processing-terms | https://www.whatsapp.com/legal/business-data-transfer-addendum | https://www.dataprivacyframework.gov/participant/7735 | https://www.dataprivacyframework.gov/participant/4452 . Revisión contractual documentada; pendiente verificar ajustes reales (2FA, copia de seguridad cifrada o desactivada, sincronización mínima de contactos y baja/retención); no se ha aceptado ni modificado ningún contrato o ajuste."
      ],
      [
        "Próxima revisión",
        "Conservar las condiciones específicas del servicio, verificar subencargados, ubicaciones, alcance y medidas efectivas, y revisar las garantías si cambian las certificaciones o el servicio. En el caso de Hostalia, solicitar contrato/orden y condiciones particulares. Para Google Calendar, valorar correo/calendario profesional o Google Workspace sin contratar nada sin aprobación. Para WhatsApp, comprobar autenticación, sincronización de contactos, copias y conservación."
      ]
    ]
  }
];
