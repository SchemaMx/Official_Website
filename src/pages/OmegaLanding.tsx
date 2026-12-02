import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendlyButton } from '@/components/CalendlyButton'
import { demoPath } from '@/pages/omegaDemoApp'

type Lang = 'es' | 'en' | 'pt'

type TourTab = { id: string; label: string; title: string; desc: string; items: string[] }
type Tier = { name: string; price: string; cadence: string; intro: string; features: string[]; highlight?: boolean; cta: string }
type WhyRow = { generic: string; omega: string }
type HeroApt = { time: string; name: string; type: string; confirmed: boolean }
type Pillar = { title: string; desc: string; items: string[] }

type Content = {
  navProduct: string
  navWhy: string
  navPricing: string
  navDemo: string
  heroBadge: string
  heroTitle1: string
  heroTitle2: string
  heroBody: string
  heroCtaPrimary: string
  heroCtaSecondary: string
  heroCardTitle: string
  heroCardDate: string
  heroCardCount: string
  heroCardApts: HeroApt[]
  heroStatusConfirmed: string
  heroStatusPending: string
  heroBadgeTitle: string
  heroBadgeSub: string
  heroCardNote: string
  forEyebrow: string
  forTitle: string
  forSub: string
  forSpecialties: string[]
  forPillars: Pillar[]
  videoEyebrow: string
  videoTitle: string
  videoSub: string
  videoPlayLabel: string
  videoDuration: string
  featuresEyebrow: string
  featuresTitle: string
  featuresSub: string
  features: { num: string; title: string; desc: string }[]
  tourEyebrow: string
  tourTitle: string
  tourSub: string
  tour: TourTab[]
  whyEyebrow: string
  whyTitle: string
  whySub: string
  whyGenericLabel: string
  whyOmegaLabel: string
  whyRows: WhyRow[]
  whyMexicoFlag: string
  whyMexicoTitle: string
  whyMexicoBody: string
  stepsEyebrow: string
  stepsTitle: string
  steps: { step: string; title: string; desc: string }[]
  pricingEyebrow: string
  pricingTitle: string
  pricingSub: string
  setupBadgeBold: string
  setupBadgeRest: string
  tiers: Tier[]
  ctaEyebrow: string
  ctaTitle: string
  ctaBody: string
  ctaPrimary: string
  ctaSecondary: string
  footerCredit: string
  emailSubject: string
  emailBody: string
}

const CONTENT: Record<Lang, Content> = {
  es: {
    navProduct: 'Producto',
    navWhy: 'Por qué Omega',
    navPricing: 'Precios',
    navDemo: 'Probar demo',
    heroBadge: 'Software para consultorios y clínicas médicas',
    heroTitle1: 'Menos papel.',
    heroTitle2: 'Más tiempo con tus pacientes.',
    heroBody:
      'Omega Gestionador de Clínica Inteligente reúne el expediente, la agenda, las confirmaciones por WhatsApp y los cobros de tu consultorio en un solo lugar. Lee tus laboratorios por ti y te muestra cuánto ingresa cada mes, sin hojas de cálculo.',
    heroCtaPrimary: 'Probar demo interactivo',
    heroCtaSecondary: 'Solicitar demo por correo',
    heroCardTitle: 'Agenda de hoy',
    heroCardDate: 'Martes, 22 de septiembre',
    heroCardCount: '4 citas',
    heroCardApts: [
      { time: '09:00', name: 'Ana Paola Ibarra', type: 'Seguimiento', confirmed: true },
      { time: '10:30', name: 'Mitzy Gervacci Zazueta', type: 'Consulta inicial', confirmed: true },
      { time: '11:30', name: 'Roberto Salinas', type: 'Revisión de estudios', confirmed: false },
      { time: '14:00', name: 'Miguel Torres', type: 'Control de tratamiento', confirmed: true },
    ],
    heroStatusConfirmed: 'Confirmada',
    heroStatusPending: 'Pendiente',
    heroBadgeTitle: 'Confirmadas por WhatsApp',
    heroBadgeSub: 'sin que tu equipo llame',
    heroCardNote: 'Ejemplo ilustrativo con datos ficticios.',
    forEyebrow: 'Para cualquier especialidad',
    forTitle: 'Si tu consultorio todavía depende del papel, Omega es para ti.',
    forSub: 'Nació en una clínica de Monterrey que lo usa todos los días. Hoy lo configuramos para cualquier especialidad: tus formularios, tus servicios, tus precios y tus métricas.',
    forSpecialties: ['Medicina general', 'Medicina interna', 'Endocrinología', 'Cardiología', 'Ginecología', 'Pediatría', 'Dermatología', 'Nutrición', 'Psicología', 'Fisioterapia', 'Bariatría y metabolismo', 'Y más'],
    forPillars: [
      {
        title: 'Deja el papel',
        desc: 'Todo el consultorio en un sistema, desde la computadora o el celular.',
        items: ['Expediente digital, sin carpetas', 'Formulario de ingreso que el paciente llena desde su celular', 'Laboratorios en PDF leídos y guardados solos'],
      },
      {
        title: 'Recupera tu tiempo',
        desc: 'Lo repetitivo lo hace Omega; tu equipo atiende lo que sí necesita a una persona.',
        items: ['Confirmaciones y recordatorios por WhatsApp', 'Notas de consulta por voz', 'Próxima cita ofrecida al paciente sin llamarle'],
      },
      {
        title: 'Controla tus ingresos',
        desc: 'Cada cita guarda su monto y su forma de pago, y los reportes se arman solos.',
        items: ['Ingresos por mes y por forma de pago', 'Enlaces de pago con tarjeta por WhatsApp', 'Cancelaciones, retención y valor de cada paciente'],
      },
    ],
    videoEyebrow: 'Mira Omega en acción',
    videoTitle: 'Un recorrido completo, en menos de 7 minutos.',
    videoSub: 'Te mostramos el expediente, la lectura automática de laboratorios, la agenda y la automatización por WhatsApp, con el sistema funcionando en una clínica de ejemplo.',
    videoPlayLabel: 'Reproducir recorrido',
    videoDuration: '6:33 min',
    featuresEyebrow: 'Qué hace Omega',
    featuresTitle: 'Todo lo que hoy haces a mano, automatizado.',
    featuresSub: 'Nació trabajando con una clínica real en Monterrey que lo usa todos los días. Hoy lo adaptamos a cualquier especialidad.',
    features: [
      { num: '01', title: 'Expediente digital', desc: 'Historial, antecedentes, signos vitales, estudios y notas en un solo lugar, sin carpetas ni hojas sueltas.' },
      { num: '02', title: 'Lectura automática de estudios', desc: 'Sube el PDF del laboratorio y los valores llegan solos al expediente, con lo que está fuera de rango marcado. También lee básculas InBody.' },
      { num: '03', title: 'Notas de consulta por voz', desc: 'Graba la consulta y Omega la transcribe, distingue al doctor del paciente y arma la nota.' },
      { num: '04', title: 'Resumen del paciente con IA', desc: 'Un resumen claro de la evolución del paciente antes de cada consulta, generado automáticamente.' },
      { num: '05', title: 'Agenda de toda la clínica', desc: 'Varios doctores y especialistas, cada uno con su horario, sincronizados con Google Calendar y Apple Calendar.' },
      { num: '06', title: 'WhatsApp automático', desc: 'Confirma, recuerda, reagenda y ofrece la próxima cita sin que tu equipo tenga que llamar.' },
      { num: '07', title: 'Cobros e ingresos', desc: 'Registra el monto y la forma de pago de cada cita, y manda enlaces de pago con tarjeta por WhatsApp.' },
      { num: '08', title: 'Reportes de tu clínica', desc: 'Ingresos, citas, cancelaciones y retención de pacientes, con un resumen semanal hecho con IA.' },
    ],
    tourEyebrow: 'Recorre Omega',
    tourTitle: 'Cada área de tu clínica, cubierta',
    tourSub: 'Esto es lo que ya funciona en el sistema: no es una idea, es una demo de la operación real.',
    tour: [
      {
        id: 'pacientes', label: 'Pacientes',
        title: 'Un expediente que de verdad se usa',
        desc: 'Todo el historial del paciente en un solo lugar, buscable, sin carpetas físicas ni hojas de cálculo dispersas.',
        items: [
          'Expediente completo: antecedentes, medicamentos, signos vitales, estudios y notas',
          'Formulario de ingreso que el paciente llena desde su celular y llega directo al expediente',
          'Alertas a la vista: alergias, anticoagulantes, presión alta y estudios fuera de rango',
          'Varios doctores, búsqueda instantánea y detección de pacientes duplicados',
        ],
      },
      {
        id: 'agenda', label: 'Agenda',
        title: 'La agenda de la clínica, no solo la tuya',
        desc: 'Cada doctor y especialista con su horario, sincronizado con las herramientas que tu equipo ya usa.',
        items: [
          'Sincronización con Google Calendar y suscripción para Apple Calendar',
          'Horario por doctor, bloqueos, descansos y citas que requieren tu aprobación',
          'Historial de cada cita: quién la agendó, movió, canceló o confirmó',
          'Vista de escritorio y de celular',
        ],
      },
      {
        id: 'whatsapp', label: 'WhatsApp',
        title: 'Confirmaciones y recordatorios que se envían solos',
        desc: 'Tu equipo deja de llamar uno por uno: Omega confirma, recuerda y avisa cuando algo necesita atención humana.',
        items: [
          'Confirmación el día anterior: el paciente confirma, cancela o reagenda por chat',
          'Recordatorios antes de la consulta y seguimiento a quien no asistió',
          'Cuando toca la siguiente consulta, le ofrece al paciente horarios libres y la agenda',
          'Panel con aviso de "necesita atención" cuando la automatización no basta',
        ],
      },
      {
        id: 'cobros', label: 'Cobros e ingresos',
        title: 'Sabe cuánto entra, sin hojas de cálculo',
        desc: 'Cada cita guarda su monto y su forma de pago. Los reportes se arman solos y los puedes filtrar por doctor.',
        items: [
          'Monto y forma de pago por cita, con las formas de pago que tú definas',
          'Enlaces de pago con tarjeta enviados por WhatsApp, que se marcan como pagados solos',
          'Ingresos por mes, por forma de pago y ticket promedio',
          'Valor de vida: cuánto paga en citas un paciente en sus primeros meses',
        ],
      },
      {
        id: 'prospectos', label: 'Prospectos',
        title: 'Atiende a tus anuncios aunque nadie esté en el teléfono',
        desc: 'Un bot en tu WhatsApp de marketing contesta a quien escribe por tus anuncios de Meta o Google y agenda directo en tu calendario.',
        items: [
          'Da información y precios con lo que tu clínica define',
          'Ofrece horarios reales y agenda la primera cita',
          'Pasa al doctor las preguntas médicas y le pide aprobación cuando hace falta',
          'Embudo por anuncio: cuántos escriben, agendan y asisten',
        ],
      },
      {
        id: 'especialidad', label: 'Por especialidad',
        title: 'Herramientas para tu especialidad',
        desc: 'Configuramos formularios, servicios y métricas a tu forma de trabajar. Y si tu especialidad necesita algo que no existe, lo construimos.',
        items: [
          'Metabolismo y obesidad: Framingham, FINDRISC, HOMA-IR, EOSS, PREVENT, CKM y sarcopenia con InBody',
          'Planes de tratamiento farmacológico (GLP-1), quirúrgico o endoscópico, con metas de peso',
          'Riesgo quirúrgico: ASA, Caprini, RCRI y ARISCAT',
          'Nutrición y activación física: análisis del recordatorio de 24 horas y rutinas de ejercicio para el paciente',
          'El médico siempre confirma o ajusta antes de que algo quede en el expediente',
        ],
      },
    ],
    whyEyebrow: 'Por qué Omega',
    whyTitle: 'No solo especializado. Hecho a tu medida.',
    whySub: 'Las plataformas grandes te dan un software genérico y te dejan solo con la configuración. Nosotros hacemos las cosas distinto.',
    whyGenericLabel: 'Software genérico grande',
    whyOmegaLabel: 'Omega',
    whyRows: [
      { generic: 'Configúralo tú mismo, con manuales de cientos de páginas.', omega: 'Nosotros lo configuramos por ti, sin costo.' },
      { generic: 'Un producto igual para cualquier clínica.', omega: 'Adaptado a tu especialidad y tu forma de trabajar.' },
      { generic: 'Soporte por ticket, en otro país, en otro idioma.', omega: 'Fácil de contactarnos y pedirnos cambios cuando los necesites.' },
      { generic: 'Tú te encargas solo de la curva de aprendizaje.', omega: 'Sabemos que estás ocupado: te acompañamos hasta que tu equipo lo domine.' },
    ],
    whyMexicoFlag: '🇲🇽',
    whyMexicoTitle: 'Hecho en México, para médicos mexicanos',
    whyMexicoBody: 'Creemos que mereces herramientas tan buenas como las de cualquier país, pensadas para cómo se trabaja aquí: en español, con soporte cercano y sin fricciones de facturación o pagos internacionales.',
    stepsEyebrow: 'Proceso simple',
    stepsTitle: 'Así empiezas a usarlo',
    steps: [
      { step: '1', title: 'Nos cuentas cómo trabajas', desc: 'Formularios, métricas, especialidad: configuramos Omega a tu forma de trabajar, sin costo de instalación.' },
      { step: '2', title: 'Migramos tu información', desc: 'Te ayudamos a subir tus expedientes actuales para que no empieces de cero.' },
      { step: '3', title: 'Tu equipo empieza a usarlo', desc: 'Capacitación incluida para ti y tu personal, con dudas resueltas mientras te acostumbras.' },
    ],
    pricingEyebrow: 'Precios',
    pricingTitle: 'Un plan para cada etapa de tu clínica',
    pricingSub: 'Cada plan incluye todo lo del anterior. Cambia de plan cuando tu clínica lo necesite.',
    setupBadgeBold: '$0 costo de instalación',
    setupBadgeRest: 'configuramos la app a tu forma de trabajar',
    tiers: [
      {
        name: 'Base', price: '$800', cadence: 'MXN / mes',
        intro: 'Lo esencial para dejar de usar papel y hojas de cálculo.',
        features: ['Expediente completo de pacientes', 'Detalle clínico del paciente', 'Lectura de estudios de laboratorio e InBody', 'Resumen del paciente con IA', 'Calendario integrado'],
        cta: 'Solicitar información',
      },
      {
        name: 'Essentials', price: '$1,000', cadence: 'MXN / mes',
        intro: 'Todo lo de Base, más:',
        features: ['Formulario personalizado (más o menos campos según tu clínica)', 'Conexión con Google Calendar, Apple Calendar y otros', 'Métricas personalizadas: signos vitales, seguimiento, nutrición, otros especialistas'],
        cta: 'Solicitar información',
      },
      {
        name: 'Automation', price: '$1,500', cadence: 'MXN / mes',
        intro: 'Todo lo de Essentials, más:',
        features: ['Confirmación de citas por WhatsApp', 'Recordatorios a pacientes por WhatsApp', 'Reconocimiento de voz con IA', 'Gestión de leads y agenda'],
        highlight: true,
        cta: 'Solicitar información',
      },
      {
        name: 'Custom', price: '$2,500+', cadence: 'MXN / mes',
        intro: 'El tier que elijas como base, más:',
        features: ['Herramientas personalizadas a tu medida', 'Cuota única de desarrollo (OTOF) según alcance'],
        cta: 'Hablar con nosotros',
      },
    ],
    ctaEyebrow: '¿Listo para ver más?',
    ctaTitle: 'Prueba el demo o platícanos de tu consultorio.',
    ctaBody: 'Sin compromiso. Te mostramos cómo se vería Omega funcionando con tu especialidad y tu forma de trabajar.',
    ctaPrimary: 'Probar demo interactivo',
    ctaSecondary: 'Hablar con nosotros',
    footerCredit: 'Un producto construido por Schema',
    emailSubject: 'Solicitud de demo de Omega',
    emailBody: [
      'Hola, equipo de Schema:',
      '',
      'Estamos interesados en una demostración de Omega para conocer la plataforma y cómo puede ayudarnos a gestionar nuestra clínica.',
      '',
      'Nos gustaría conocer sus funcionalidades, los planes disponibles y los pasos para comenzar. ¿Podrían contactarnos para coordinar una demo?',
      '',
      'Nombre: ',
      'Clínica o consultorio: ',
      'Especialidad: ',
      'Teléfono (opcional): ',
      '',
      '¡Gracias! Quedamos atentos a su respuesta.',
    ].join('\r\n'),
  },
  en: {
    navProduct: 'Product',
    navWhy: 'Why Omega',
    navPricing: 'Pricing',
    navDemo: 'Try the demo',
    heroBadge: 'Software for medical practices and clinics',
    heroTitle1: 'Less paperwork.',
    heroTitle2: 'More time with your patients.',
    heroBody:
      'Omega Intelligent Clinic Management brings your practice’s patient records, schedule, WhatsApp confirmations and payments into one place. It reads your lab results for you and shows what comes in each month, with no spreadsheets.',
    heroCtaPrimary: 'Try the interactive demo',
    heroCtaSecondary: 'Request a demo by email',
    heroCardTitle: "Today's schedule",
    heroCardDate: 'Tuesday, 22 September',
    heroCardCount: '4 appointments',
    heroCardApts: [
      { time: '09:00', name: 'Ana Paola Ibarra', type: 'Follow-up', confirmed: true },
      { time: '10:30', name: 'Mitzy Gervacci Zazueta', type: 'Initial consultation', confirmed: true },
      { time: '11:30', name: 'Roberto Salinas', type: 'Lab results review', confirmed: false },
      { time: '14:00', name: 'Miguel Torres', type: 'Treatment check-in', confirmed: true },
    ],
    heroStatusConfirmed: 'Confirmed',
    heroStatusPending: 'Pending',
    heroBadgeTitle: 'Confirmed over WhatsApp',
    heroBadgeSub: 'without your team calling',
    heroCardNote: 'Illustrative example with fictional data.',
    forEyebrow: 'For any specialty',
    forTitle: 'If your practice still runs on paper, Omega is for you.',
    forSub: 'It was born in a Monterrey clinic that uses it every day. Today we set it up for any specialty: your forms, your services, your prices and your metrics.',
    forSpecialties: ['General practice', 'Internal medicine', 'Endocrinology', 'Cardiology', 'Gynecology', 'Pediatrics', 'Dermatology', 'Nutrition', 'Psychology', 'Physical therapy', 'Bariatrics and metabolism', 'And more'],
    forPillars: [
      {
        title: 'Go paperless',
        desc: 'Your whole practice in one system, from a computer or a phone.',
        items: ['Digital patient records, no folders', 'Intake form patients fill in from their phone', 'Lab PDFs read and filed on their own'],
      },
      {
        title: 'Get your time back',
        desc: 'Omega handles the repetitive work; your team handles what really needs a person.',
        items: ['WhatsApp confirmations and reminders', 'Visit notes by voice', 'Next visit offered to the patient, no phone call needed'],
      },
      {
        title: 'Keep track of revenue',
        desc: 'Every visit stores its amount and payment method, and the reports build themselves.',
        items: ['Revenue by month and by payment method', 'Card payment links sent over WhatsApp', 'Cancellations, retention and the value of each patient'],
      },
    ],
    videoEyebrow: 'See Omega in action',
    videoTitle: 'A full walkthrough, in under 7 minutes.',
    videoSub: 'We show you the patient record, automatic lab reading, the schedule and WhatsApp automation, with the system running in a sample clinic.',
    videoPlayLabel: 'Play the walkthrough',
    videoDuration: '6:33 min',
    featuresEyebrow: 'What Omega does',
    featuresTitle: 'Everything you do by hand today, automated.',
    featuresSub: 'It was built alongside a real Monterrey clinic that uses it every day. Today we adapt it to any specialty.',
    features: [
      { num: '01', title: 'Digital patient records', desc: 'History, background, vitals, studies and notes in one place, no folders or loose spreadsheets.' },
      { num: '02', title: 'Automatic lab reading', desc: 'Upload the lab PDF and the values land in the record on their own, with out-of-range results flagged. It reads InBody scales too.' },
      { num: '03', title: 'Visit notes by voice', desc: 'Record the visit and Omega transcribes it, tells doctor and patient apart, and drafts the note.' },
      { num: '04', title: 'AI patient summary', desc: 'A clear summary of the patient’s progress before every visit, generated automatically.' },
      { num: '05', title: 'The whole clinic’s schedule', desc: 'Several doctors and specialists, each with their own hours, synced with Google Calendar and Apple Calendar.' },
      { num: '06', title: 'Automatic WhatsApp', desc: 'Confirms, reminds, reschedules and offers the next visit, with no calls from your team.' },
      { num: '07', title: 'Payments and revenue', desc: 'Record each visit’s amount and payment method, and send card payment links over WhatsApp.' },
      { num: '08', title: 'Clinic reports', desc: 'Revenue, visits, cancellations and patient retention, with a weekly AI summary.' },
    ],
    tourEyebrow: 'Explore Omega',
    tourTitle: 'Every area of your clinic, covered',
    tourSub: 'This is what already works in the system: not an idea, a demo of the real operation.',
    tour: [
      {
        id: 'pacientes', label: 'Patients',
        title: 'A record your team actually uses',
        desc: 'The patient’s full history in one searchable place, no physical folders or scattered spreadsheets.',
        items: [
          'Complete record: background, medications, vitals, studies and notes',
          'Intake form patients fill in from their phone, straight into the record',
          'Alerts in plain sight: allergies, anticoagulants, high blood pressure and out-of-range labs',
          'Several doctors, instant search and duplicate-patient detection',
        ],
      },
      {
        id: 'agenda', label: 'Schedule',
        title: 'The clinic’s calendar, not just yours',
        desc: 'Every doctor and specialist with their own hours, synced with the tools your team already uses.',
        items: [
          'Google Calendar sync and an Apple Calendar subscription',
          'Hours per doctor, blocked time, breaks and visits that need your approval',
          'Each visit’s history: who booked, moved, cancelled or confirmed it',
          'Desktop and mobile view',
        ],
      },
      {
        id: 'whatsapp', label: 'WhatsApp',
        title: 'Confirmations and reminders that send themselves',
        desc: 'Your team stops calling one by one: Omega confirms, reminds, and flags when something needs a human.',
        items: [
          'Confirmation the day before: the patient confirms, cancels or reschedules by chat',
          'Reminders before the visit and follow-up with no-shows',
          'When the next visit is due, it offers the patient open times and books it',
          '"Needs attention" panel when automation isn’t enough',
        ],
      },
      {
        id: 'cobros', label: 'Payments and revenue',
        title: 'Know what comes in, without spreadsheets',
        desc: 'Every visit stores its amount and payment method. The reports build themselves and can be filtered by doctor.',
        items: [
          'Amount and payment method per visit, with the payment methods you define',
          'Card payment links sent over WhatsApp, marked as paid automatically',
          'Revenue by month, by payment method, and average ticket',
          'Lifetime value: what a patient pays in visits over their first months',
        ],
      },
      {
        id: 'prospectos', label: 'Leads',
        title: 'Answer your ads even when nobody is on the phone',
        desc: 'A bot on your marketing WhatsApp answers people who write in from your Meta or Google ads and books them straight into your calendar.',
        items: [
          'Gives information and prices based on what your clinic defines',
          'Offers real open times and books the first visit',
          'Passes medical questions to the doctor and asks for approval when needed',
          'Funnel per ad: how many write, book and show up',
        ],
      },
      {
        id: 'especialidad', label: 'By specialty',
        title: 'Tools for your specialty',
        desc: 'We set up forms, services and metrics to how you work. And if your specialty needs something that doesn’t exist yet, we build it.',
        items: [
          'Metabolism and obesity: Framingham, FINDRISC, HOMA-IR, EOSS, PREVENT, CKM and InBody-based sarcopenia',
          'Pharmacological (GLP-1), surgical or endoscopic treatment plans, with weight goals',
          'Surgical risk: ASA, Caprini, RCRI and ARISCAT',
          'Nutrition and physical activity: 24-hour recall analysis and exercise routines for the patient',
          'The doctor always confirms or adjusts before anything lands in the record',
        ],
      },
    ],
    whyEyebrow: 'Why Omega',
    whyTitle: 'Not just specialized. Built around you.',
    whySub: 'Big platforms hand you generic software and leave you alone with the setup. We do things differently.',
    whyGenericLabel: 'Big generic software',
    whyOmegaLabel: 'Omega',
    whyRows: [
      { generic: 'Set it up yourself, with hundred-page manuals.', omega: 'We set it up for you, at no cost.' },
      { generic: 'One-size-fits-all for every clinic.', omega: 'Adapted to your specialty and how you work.' },
      { generic: 'Ticket-based support, another country, another language.', omega: 'Easy to reach us and ask for changes whenever you need them.' },
      { generic: 'You handle the learning curve on your own.', omega: 'We know you’re busy: we stay with you until your team has it down.' },
    ],
    whyMexicoFlag: '🇲🇽',
    whyMexicoTitle: 'Made in Mexico, for Mexican doctors',
    whyMexicoBody: 'We believe you deserve tools as good as anywhere else, built for how clinics actually work here: in Spanish, with close support, and without international billing or payment friction.',
    stepsEyebrow: 'Simple process',
    stepsTitle: 'How you get started',
    steps: [
      { step: '1', title: 'You tell us how you work', desc: 'Forms, metrics, specialty: we configure Omega to how you work, at no setup cost.' },
      { step: '2', title: 'We migrate your data', desc: 'We help you bring in your existing records so you don’t start from zero.' },
      { step: '3', title: 'Your team starts using it', desc: 'Training included for you and your staff, with questions answered as you get used to it.' },
    ],
    pricingEyebrow: 'Pricing',
    pricingTitle: 'A plan for every stage of your clinic',
    pricingSub: 'Each plan includes everything in the one before it. Change plans whenever your clinic needs to.',
    setupBadgeBold: '$0 setup cost',
    setupBadgeRest: 'we configure the app to how you work',
    tiers: [
      {
        name: 'Base', price: '$800', cadence: 'MXN / month',
        intro: 'The essentials to stop using paper and spreadsheets.',
        features: ['Complete patient records', 'Patient clinical detail', 'Lab study and InBody reading', 'AI patient summary', 'Built-in calendar'],
        cta: 'Request information',
      },
      {
        name: 'Essentials', price: '$1,000', cadence: 'MXN / month',
        intro: 'Everything in Base, plus:',
        features: ['Customized intake form (more or fewer fields per clinic)', 'Google Calendar, Apple Calendar, and other connections', 'Custom metrics: vitals, follow-up, nutrition, other specialists'],
        cta: 'Request information',
      },
      {
        name: 'Automation', price: '$1,500', cadence: 'MXN / month',
        intro: 'Everything in Essentials, plus:',
        features: ['WhatsApp appointment confirmation', 'WhatsApp patient reminders', 'AI voice recognition', 'Lead and scheduling management'],
        highlight: true,
        cta: 'Request information',
      },
      {
        name: 'Custom', price: '$2,500+', cadence: 'MXN / month',
        intro: 'The tier you choose as a base, plus:',
        features: ['Tools custom-built for you', 'One-time development fee (OTOF) based on scope'],
        cta: 'Talk to us',
      },
    ],
    ctaEyebrow: 'Ready to see more?',
    ctaTitle: 'Try the demo or tell us about your practice.',
    ctaBody: 'No commitment. We’ll show you what Omega would look like running with your specialty and the way you work.',
    ctaPrimary: 'Try the interactive demo',
    ctaSecondary: 'Talk to us',
    footerCredit: 'A product built by Schema',
    emailSubject: 'Omega demo request',
    emailBody: [
      'Hello Schema team,',
      '',
      'We are interested in a demo of Omega to learn more about the platform and how it can help us manage our clinic.',
      '',
      'We would like to learn about its features, available plans, and how to get started. Could you contact us to arrange a demo?',
      '',
      'Name: ',
      'Clinic or practice: ',
      'Specialty: ',
      'Phone (optional): ',
      '',
      'Thank you! We look forward to hearing from you.',
    ].join('\r\n'),
  },
  pt: {
    navProduct: 'Produto',
    navWhy: 'Por que Omega',
    navPricing: 'Preços',
    navDemo: 'Testar demo',
    heroBadge: 'Software para consultórios e clínicas médicas',
    heroTitle1: 'Menos papel.',
    heroTitle2: 'Mais tempo com seus pacientes.',
    heroBody:
      'O Omega Gestor de Clínica Inteligente reúne o prontuário, a agenda, as confirmações pelo WhatsApp e as cobranças do seu consultório em um só lugar. Lê seus exames por você e mostra quanto entra a cada mês, sem planilhas.',
    heroCtaPrimary: 'Testar demo interativo',
    heroCtaSecondary: 'Solicitar demo por e-mail',
    heroCardTitle: 'Agenda de hoje',
    heroCardDate: 'Terça-feira, 22 de setembro',
    heroCardCount: '4 consultas',
    heroCardApts: [
      { time: '09:00', name: 'Ana Paula Ribeiro', type: 'Acompanhamento', confirmed: true },
      { time: '10:30', name: 'Mariana Gonçalves', type: 'Primeira consulta', confirmed: true },
      { time: '11:30', name: 'Roberto Salgado', type: 'Revisão de exames', confirmed: false },
      { time: '14:00', name: 'Miguel Tavares', type: 'Controle de tratamento', confirmed: true },
    ],
    heroStatusConfirmed: 'Confirmada',
    heroStatusPending: 'Pendente',
    heroBadgeTitle: 'Confirmadas pelo WhatsApp',
    heroBadgeSub: 'sem que sua equipe ligue',
    heroCardNote: 'Exemplo ilustrativo com dados fictícios.',
    forEyebrow: 'Para qualquer especialidade',
    forTitle: 'Se o seu consultório ainda depende do papel, o Omega é para você.',
    forSub: 'Nasceu em uma clínica de Monterrey que o usa todos os dias. Hoje o configuramos para qualquer especialidade: seus formulários, seus serviços, seus preços e suas métricas.',
    forSpecialties: ['Clínica geral', 'Medicina interna', 'Endocrinologia', 'Cardiologia', 'Ginecologia', 'Pediatria', 'Dermatologia', 'Nutrição', 'Psicologia', 'Fisioterapia', 'Bariátrica e metabolismo', 'E mais'],
    forPillars: [
      {
        title: 'Deixe o papel',
        desc: 'Todo o consultório em um só sistema, no computador ou no celular.',
        items: ['Prontuário digital, sem pastas', 'Formulário de cadastro que o paciente preenche no celular', 'Exames em PDF lidos e arquivados sozinhos'],
      },
      {
        title: 'Recupere seu tempo',
        desc: 'O Omega faz o repetitivo; sua equipe cuida do que realmente precisa de uma pessoa.',
        items: ['Confirmações e lembretes pelo WhatsApp', 'Notas de consulta por voz', 'Próxima consulta oferecida ao paciente sem ligar'],
      },
      {
        title: 'Controle sua receita',
        desc: 'Cada consulta guarda o valor e a forma de pagamento, e os relatórios se montam sozinhos.',
        items: ['Receita por mês e por forma de pagamento', 'Links de pagamento com cartão pelo WhatsApp', 'Cancelamentos, retenção e o valor de cada paciente'],
      },
    ],
    videoEyebrow: 'Veja o Omega em ação',
    videoTitle: 'Um tour completo, em menos de 7 minutos.',
    videoSub: 'Mostramos o prontuário, a leitura automática de exames, a agenda e a automação por WhatsApp, com o sistema rodando em uma clínica de exemplo.',
    videoPlayLabel: 'Assistir ao tour',
    videoDuration: '6:33 min',
    featuresEyebrow: 'O que o Omega faz',
    featuresTitle: 'Tudo o que você faz à mão hoje, automatizado.',
    featuresSub: 'Nasceu trabalhando com uma clínica real em Monterrey que o usa todos os dias. Hoje o adaptamos a qualquer especialidade.',
    features: [
      { num: '01', title: 'Prontuário digital', desc: 'Histórico, antecedentes, sinais vitais, exames e notas em um só lugar, sem pastas nem planilhas soltas.' },
      { num: '02', title: 'Leitura automática de exames', desc: 'Envie o PDF do laboratório e os valores chegam sozinhos ao prontuário, com o que está fora da faixa marcado. Também lê balanças InBody.' },
      { num: '03', title: 'Notas de consulta por voz', desc: 'Grave a consulta e o Omega a transcreve, distingue médico e paciente e monta a nota.' },
      { num: '04', title: 'Resumo do paciente com IA', desc: 'Um resumo claro da evolução do paciente antes de cada consulta, gerado automaticamente.' },
      { num: '05', title: 'Agenda de toda a clínica', desc: 'Vários médicos e especialistas, cada um com seu horário, sincronizados com o Google Agenda e o Apple Calendar.' },
      { num: '06', title: 'WhatsApp automático', desc: 'Confirma, lembra, remarca e oferece a próxima consulta sem que sua equipe precise ligar.' },
      { num: '07', title: 'Cobranças e receita', desc: 'Registre o valor e a forma de pagamento de cada consulta e envie links de pagamento com cartão pelo WhatsApp.' },
      { num: '08', title: 'Relatórios da sua clínica', desc: 'Receita, consultas, cancelamentos e retenção de pacientes, com um resumo semanal feito com IA.' },
    ],
    tourEyebrow: 'Conheça o Omega',
    tourTitle: 'Cada área da sua clínica, coberta',
    tourSub: 'Isto é o que já funciona no sistema: não é uma ideia, é uma demonstração da operação real.',
    tour: [
      {
        id: 'pacientes', label: 'Pacientes',
        title: 'Um prontuário que realmente se usa',
        desc: 'Todo o histórico do paciente em um só lugar, pesquisável, sem pastas físicas nem planilhas espalhadas.',
        items: [
          'Prontuário completo: antecedentes, medicamentos, sinais vitais, exames e notas',
          'Formulário de cadastro que o paciente preenche no celular e chega direto ao prontuário',
          'Alertas à vista: alergias, anticoagulantes, pressão alta e exames fora da faixa',
          'Vários médicos, busca instantânea e detecção de pacientes duplicados',
        ],
      },
      {
        id: 'agenda', label: 'Agenda',
        title: 'A agenda da clínica, não só a sua',
        desc: 'Cada médico e especialista com seu horário, sincronizado com as ferramentas que sua equipe já usa.',
        items: [
          'Sincronização com o Google Agenda e assinatura para o Apple Calendar',
          'Horário por médico, bloqueios, pausas e consultas que precisam da sua aprovação',
          'Histórico de cada consulta: quem marcou, mudou, cancelou ou confirmou',
          'Visualização em desktop e celular',
        ],
      },
      {
        id: 'whatsapp', label: 'WhatsApp',
        title: 'Confirmações e lembretes que se enviam sozinhos',
        desc: 'Sua equipe para de ligar um por um: o Omega confirma, lembra e avisa quando algo precisa de atenção humana.',
        items: [
          'Confirmação na véspera: o paciente confirma, cancela ou remarca pelo chat',
          'Lembretes antes da consulta e acompanhamento de quem faltou',
          'Quando chega a hora da próxima consulta, oferece horários livres ao paciente e a marca',
          'Painel com aviso de "precisa de atenção" quando a automação não basta',
        ],
      },
      {
        id: 'cobros', label: 'Cobranças e receita',
        title: 'Saiba quanto entra, sem planilhas',
        desc: 'Cada consulta guarda o valor e a forma de pagamento. Os relatórios se montam sozinhos e podem ser filtrados por médico.',
        items: [
          'Valor e forma de pagamento por consulta, com as formas de pagamento que você definir',
          'Links de pagamento com cartão enviados pelo WhatsApp, marcados como pagos automaticamente',
          'Receita por mês, por forma de pagamento e ticket médio',
          'Valor do paciente: quanto ele paga em consultas nos primeiros meses',
        ],
      },
      {
        id: 'prospectos', label: 'Leads',
        title: 'Atenda seus anúncios mesmo sem ninguém no telefone',
        desc: 'Um bot no seu WhatsApp de marketing responde a quem escreve pelos seus anúncios da Meta ou do Google e marca direto na sua agenda.',
        items: [
          'Dá informações e preços com o que sua clínica define',
          'Oferece horários reais e marca a primeira consulta',
          'Encaminha as perguntas médicas ao médico e pede aprovação quando necessário',
          'Funil por anúncio: quantos escrevem, marcam e comparecem',
        ],
      },
      {
        id: 'especialidad', label: 'Por especialidade',
        title: 'Ferramentas para a sua especialidade',
        desc: 'Configuramos formulários, serviços e métricas do seu jeito de trabalhar. E se a sua especialidade precisar de algo que ainda não existe, nós construímos.',
        items: [
          'Metabolismo e obesidade: Framingham, FINDRISC, HOMA-IR, EOSS, PREVENT, CKM e sarcopenia com InBody',
          'Planos de tratamento farmacológico (GLP-1), cirúrgico ou endoscópico, com metas de peso',
          'Risco cirúrgico: ASA, Caprini, RCRI e ARISCAT',
          'Nutrição e atividade física: análise do recordatório de 24 horas e rotinas de exercício para o paciente',
          'O médico sempre confirma ou ajusta antes que algo fique no prontuário',
        ],
      },
    ],
    whyEyebrow: 'Por que Omega',
    whyTitle: 'Não apenas especializado. Feito sob medida.',
    whySub: 'As grandes plataformas entregam um software genérico e deixam você sozinho com a configuração. Nós fazemos diferente.',
    whyGenericLabel: 'Software genérico grande',
    whyOmegaLabel: 'Omega',
    whyRows: [
      { generic: 'Configure você mesmo, com manuais de centenas de páginas.', omega: 'Nós configuramos para você, sem custo.' },
      { generic: 'Um produto igual para qualquer clínica.', omega: 'Adaptado à sua especialidade e ao seu jeito de trabalhar.' },
      { generic: 'Suporte por ticket, em outro país, em outro idioma.', omega: 'Fácil de falar conosco e pedir mudanças quando precisar.' },
      { generic: 'Você enfrenta a curva de aprendizado sozinho.', omega: 'Sabemos que você está ocupado: acompanhamos até sua equipe dominar.' },
    ],
    whyMexicoFlag: '🌎',
    whyMexicoTitle: 'Feito na América Latina, perto de como você trabalha',
    whyMexicoBody: 'Acreditamos que você merece ferramentas tão boas quanto as de qualquer país, pensadas para a realidade das clínicas da região: no seu idioma, com suporte próximo e sem a fricção de cobranças e pagamentos internacionais.',
    stepsEyebrow: 'Processo simples',
    stepsTitle: 'Assim você começa a usar',
    steps: [
      { step: '1', title: 'Você nos conta como trabalha', desc: 'Formulários, métricas, especialidade: configuramos o Omega ao seu jeito de trabalhar, sem custo de instalação.' },
      { step: '2', title: 'Migramos suas informações', desc: 'Ajudamos você a trazer seus prontuários atuais para não começar do zero.' },
      { step: '3', title: 'Sua equipe começa a usar', desc: 'Treinamento incluído para você e sua equipe, com dúvidas resolvidas enquanto vocês se acostumam.' },
    ],
    pricingEyebrow: 'Preços',
    pricingTitle: 'Um plano para cada etapa da sua clínica',
    pricingSub: 'Cada plano inclui tudo o do anterior. Mude de plano quando sua clínica precisar.',
    setupBadgeBold: '$0 de custo de instalação',
    setupBadgeRest: 'configuramos o app ao seu jeito de trabalhar',
    tiers: [
      {
        name: 'Base', price: '$800', cadence: 'MXN / mês',
        intro: 'O essencial para parar de usar papel e planilhas.',
        features: ['Prontuário completo de pacientes', 'Detalhe clínico do paciente', 'Leitura de exames laboratoriais e InBody', 'Resumo do paciente com IA', 'Agenda integrada'],
        cta: 'Solicitar informações',
      },
      {
        name: 'Essentials', price: '$1,000', cadence: 'MXN / mês',
        intro: 'Tudo do Base, mais:',
        features: ['Formulário personalizado (mais ou menos campos conforme sua clínica)', 'Conexão com Google Agenda, Apple Calendar e outros', 'Métricas personalizadas: sinais vitais, acompanhamento, nutrição, outros especialistas'],
        cta: 'Solicitar informações',
      },
      {
        name: 'Automation', price: '$1,500', cadence: 'MXN / mês',
        intro: 'Tudo do Essentials, mais:',
        features: ['Confirmação de consultas pelo WhatsApp', 'Lembretes a pacientes pelo WhatsApp', 'Reconhecimento de voz com IA', 'Gestão de leads e agenda'],
        highlight: true,
        cta: 'Solicitar informações',
      },
      {
        name: 'Custom', price: '$2,500+', cadence: 'MXN / mês',
        intro: 'O plano que você escolher como base, mais:',
        features: ['Ferramentas personalizadas sob medida', 'Taxa única de desenvolvimento (OTOF) conforme o escopo'],
        cta: 'Falar conosco',
      },
    ],
    ctaEyebrow: 'Pronto para ver mais?',
    ctaTitle: 'Teste o demo ou nos conte sobre seu consultório.',
    ctaBody: 'Sem compromisso. Mostramos como o Omega ficaria funcionando com a sua especialidade e o seu jeito de trabalhar.',
    ctaPrimary: 'Testar demo interativo',
    ctaSecondary: 'Falar conosco',
    footerCredit: 'Um produto desenvolvido pela Schema',
    emailSubject: 'Solicitação de demo do Omega',
    emailBody: [
      'Olá, equipe Schema,',
      '',
      'Temos interesse em uma demonstração do Omega para conhecer melhor a plataforma e como ela pode nos ajudar a gerir nossa clínica.',
      '',
      'Gostaríamos de conhecer os recursos, os planos disponíveis e como começar. Vocês poderiam entrar em contato para agendar uma demonstração?',
      '',
      'Nome: ',
      'Clínica ou consultório: ',
      'Especialidade: ',
      'Telefone (opcional): ',
      '',
      'Obrigado! Ficamos no aguardo.',
    ].join('\r\n'),
  },
}

// Paste the YouTube video id here (the part after ?v= ). Unlisted videos work
// fine. Leave empty and the video section simply doesn't render.
// Also drives the VideoObject schema in scripts/prerender.mjs.
export const VIDEO_ID = '_c4QmzOqnhY'
export const VIDEO_UPLOAD_DATE = '2026-10-06'
export const VIDEO_DURATION_ISO = 'PT6M33S'

// Click-to-load facade: shows YouTube's thumbnail and only mounts the real
// iframe once someone presses play, so the page doesn't pay ~1MB of player JS
// (or set YouTube's cookies) for visitors who never watch.
function VideoPlayer({ playLabel, duration, title }: { playLabel: string; duration: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <div className="relative w-full rounded-2xl overflow-hidden bg-black" style={{ aspectRatio: '16 / 9' }}>
        <iframe
          className="absolute inset-0 w-full h-full"
          // rel=0 keeps end-screen suggestions within the same channel. Note there is
          // no parameter that hides the channel name or the "Watch on YouTube" link
          // (modestbranding was deprecated in 2023), so whichever account uploads the
          // video is what doctors see here. Upload from an Omega/Schema brand account.
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      aria-label={playLabel}
      className="group relative w-full rounded-2xl overflow-hidden bg-[#0e1c1a] block"
      style={{ aspectRatio: '16 / 9' }}
    >
      {/* maxresdefault is the sharp 16:9 still, but YouTube only generates it once HD
          processing finishes and not for every upload. Fall back to hqdefault, whose
          4:3 letterboxing object-cover crops back to exactly the 16:9 frame. */}
      <img
        src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
        onError={(e) => {
          const img = e.currentTarget
          if (img.dataset.fallback) return
          img.dataset.fallback = '1'
          img.src = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`
        }}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#0e1c1a]/70 via-transparent to-transparent" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-full pl-5 pr-6 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] group-hover:scale-105 transition-transform">
          <span className="w-9 h-9 rounded-full bg-[#1ab89a] flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M4 2.5l7 4.5-7 4.5V2.5z" fill="white" />
            </svg>
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[14px] font-semibold text-[#0e1c1a]">{playLabel}</span>
            <span className="block text-[11.5px] text-[#8aada9]">{duration}</span>
          </span>
        </span>
      </span>
    </button>
  )
}

export function OmegaLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="w-7 h-7 rounded-lg bg-[#1ab89a] flex items-center justify-center shrink-0">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 2v10M2 7h10" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <span className="font-semibold text-[15px] tracking-tight text-[#0e1c1a]">Omega</span>
    </div>
  )
}

export function OmegaLanding() {
  const [lang, setLang] = useState<Lang>('es')
  const t = CONTENT[lang]
  const contactHref = `mailto:hola@schema.mx?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(t.emailBody)}`
  const [activeTour, setActiveTour] = useState(0)
  const tour = t.tour[activeTour]
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="bg-white text-[#0e1c1a]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#e8f0ef]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between relative">
          <OmegaLogo />
          <div className="flex items-center gap-2 sm:gap-4 md:gap-5">
            <a href="#producto" className="hidden md:block text-sm text-[#5a7a76] hover:text-[#0e1c1a] transition-colors">
              {t.navProduct}
            </a>
            <a href="#por-que" className="hidden md:block text-sm text-[#5a7a76] hover:text-[#0e1c1a] transition-colors">
              {t.navWhy}
            </a>
            <a href="#precios" className="hidden md:block text-sm text-[#5a7a76] hover:text-[#0e1c1a] transition-colors">
              {t.navPricing}
            </a>
            <div className="flex items-center border border-[#e8f0ef] rounded-full overflow-hidden text-xs font-semibold shrink-0">
              {(['es', 'en', 'pt'] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`px-1.5 sm:px-2.5 py-1.5 transition-colors ${
                    lang === code ? 'bg-[#0e1c1a] text-white' : 'text-[#8aada9] hover:text-[#0e1c1a]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <Link
              to={demoPath(lang)}
              className="bg-[#0e1c1a] text-white text-[13px] sm:text-sm px-3.5 sm:px-5 py-2.5 rounded-full hover:bg-[#1ab89a] transition-colors font-medium whitespace-nowrap"
            >
              {/* Narrow phones can't fit the full label alongside the logo, language toggle and menu. */}
              <span className="min-[360px]:hidden">Demo</span>
              <span className="hidden min-[360px]:inline">{t.navDemo}</span>
            </Link>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menú"
              className="md:hidden w-8 h-8 shrink-0 flex items-center justify-center text-[#0e1c1a]"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                {menuOpen ? (
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-[#e8f0ef] shadow-[0_8px_24px_rgba(14,28,26,0.08)] p-2">
              {[
                ['#producto', t.navProduct],
                ['#por-que', t.navWhy],
                ['#precios', t.navPricing],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-[15px] font-medium text-[#0e1c1a] hover:bg-[#f7f8f9] transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#f0faf7] text-[#1ab89a] text-xs font-medium px-3.5 py-1.5 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1ab89a]" />
              {t.heroBadge}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight text-[#0e1c1a] mb-6">
              {t.heroTitle1}
              <br />
              <span className="text-[#1ab89a]">{t.heroTitle2}</span>
            </h1>
            <p className="text-[#5a7a76] text-lg leading-relaxed mb-10 max-w-md font-light">{t.heroBody}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={demoPath(lang)}
                className="bg-[#1ab89a] text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-[#13a389] transition-colors"
              >
                {t.heroCtaPrimary}
              </Link>
              <a href={contactHref} className="border border-[#d0e8e4] text-[#0e1c1a] px-7 py-3.5 rounded-full font-medium text-sm hover:border-[#1ab89a] hover:text-[#1ab89a] transition-colors">
                {t.heroCtaSecondary}
              </a>
            </div>
          </div>

          {/* Product snapshot: the day's agenda with WhatsApp confirmation states,
              mirroring what the app actually shows. */}
          <div>
            <div className="relative">
            <div className="rounded-2xl border border-[#e8f0ef] bg-white shadow-[0_4px_24px_rgba(14,28,26,0.06)] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <p className="text-xs text-[#8aada9] mb-0.5">{t.heroCardTitle}</p>
                  <p className="text-[15px] font-bold text-[#0e1c1a]">{t.heroCardDate}</p>
                </div>
                <span className="shrink-0 text-[11px] font-medium bg-[#f0faf7] text-[#1ab89a] px-2.5 py-1 rounded-full whitespace-nowrap">
                  {t.heroCardCount}
                </span>
              </div>

              <div className="flex flex-col">
                {t.heroCardApts.map((a) => (
                  <div
                    key={a.time}
                    className="flex items-center gap-3 sm:gap-4 py-3 border-b border-[#f0f8f6] last:border-0"
                  >
                    <span
                      className="text-[12px] font-semibold text-[#1ab89a] shrink-0"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {a.time}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold text-[#0e1c1a] truncate leading-tight">{a.name}</p>
                      <p className="text-[11.5px] text-[#8aada9] truncate mt-0.5">{a.type}</p>
                    </div>
                    <span
                      className={`shrink-0 text-[10.5px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${
                        a.confirmed ? 'bg-[#f0faf7] text-[#1ab89a]' : 'bg-[#f7f8f9] text-[#8aada9]'
                      }`}
                    >
                      {a.confirmed ? t.heroStatusConfirmed : t.heroStatusPending}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 lg:mt-0 lg:absolute lg:-bottom-6 lg:-left-6 flex items-center gap-3 bg-white border border-[#e8f0ef] rounded-2xl shadow-[0_8px_24px_rgba(14,28,26,0.10)] px-4 py-3">
              <span className="w-8 h-8 rounded-lg bg-[#f0faf7] text-[#1ab89a] flex items-center justify-center shrink-0">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8.5l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-semibold text-[#0e1c1a]">{t.heroBadgeTitle}</p>
                <p className="text-[11.5px] text-[#8aada9]">{t.heroBadgeSub}</p>
              </div>
            </div>

            </div>
            <p className="text-[11px] text-[#c8ddd9] mt-3 lg:mt-10 lg:text-center">{t.heroCardNote}</p>
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR: any specialty, and the three outcomes it buys them */}
      <section className="border-t border-[#e8f0ef] bg-[#f8fefe]" id="para-quien">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-3">{t.forEyebrow}</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1c1a] mb-3 max-w-2xl mx-auto leading-tight text-balance">{t.forTitle}</h2>
            <p className="text-[#5a7a76] text-sm leading-relaxed font-light max-w-xl mx-auto">{t.forSub}</p>
          </div>

          <ul className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
            {t.forSpecialties.map((s) => (
              <li key={s} className="text-[12.5px] text-[#5a7a76] bg-white border border-[#e8f0ef] rounded-full px-3.5 py-1.5">
                {s}
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.forPillars.map((p, i) => (
              <div key={p.title} className="bg-white border border-[#e8f0ef] rounded-2xl p-6 sm:p-7 flex flex-col">
                <span className="w-10 h-10 rounded-xl bg-[#f0faf7] text-[#1ab89a] flex items-center justify-center mb-5">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    {i === 0 && (
                      <path d="M6 2.5h6l3.5 3.5v11.5h-9.5zM12 2.5V6h3.5M8.5 10h5M8.5 13h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    )}
                    {i === 1 && (
                      <path d="M10 17.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM10 6v4.2l2.8 1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    )}
                    {i === 2 && (
                      <path d="M3 16.5h14M5.5 13.5V10M9 13.5V7M12.5 13.5V9M16 13.5V4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    )}
                  </svg>
                </span>
                <h3 className="text-lg font-bold text-[#0e1c1a] mb-2">{p.title}</h3>
                <p className="text-sm text-[#8aada9] leading-relaxed font-light mb-5">{p.desc}</p>
                <ul className="flex flex-col gap-2.5">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <svg className="shrink-0 mt-0.5 text-[#1ab89a]" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[13px] text-[#0e1c1a] leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO WALKTHROUGH */}
      {VIDEO_ID && (
        <section className="border-t border-[#e8f0ef]" id="video">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-3">{t.videoEyebrow}</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1c1a] mb-3">{t.videoTitle}</h2>
              <p className="text-[#5a7a76] text-sm leading-relaxed font-light max-w-xl mx-auto">{t.videoSub}</p>
            </div>
            <VideoPlayer playLabel={t.videoPlayLabel} duration={t.videoDuration} title={t.videoTitle} />
          </div>
        </section>
      )}

      {/* WHAT IT DOES */}
      <section className="border-y border-[#e8f0ef] bg-[#f8fefe]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-16">
            <div className="lg:pt-2">
              <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-3">{t.featuresEyebrow}</p>
              <h2 className="text-3xl font-extrabold text-[#0e1c1a] leading-tight mb-4">{t.featuresTitle}</h2>
              <p className="text-[#5a7a76] text-sm leading-relaxed font-light">{t.featuresSub}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#e8f0ef] border border-[#e8f0ef] rounded-2xl overflow-hidden">
              {t.features.map((f) => (
                <div key={f.num} className="bg-white p-7 hover:bg-[#f8fefe] transition-colors group">
                  <p className="text-xs text-[#c8ddd9] font-medium mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>
                    {f.num}
                  </p>
                  <h3 className="text-[15px] font-semibold text-[#0e1c1a] mb-2 group-hover:text-[#1ab89a] transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-sm text-[#8aada9] leading-relaxed font-light">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT TOUR */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24" id="producto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-3">{t.tourEyebrow}</p>
          <h2 className="text-3xl font-extrabold text-[#0e1c1a] mb-3">{t.tourTitle}</h2>
          <p className="text-[#5a7a76] text-sm leading-relaxed font-light max-w-lg mx-auto">{t.tourSub}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {t.tour.map((tt, i) => (
            <button
              key={tt.id}
              onClick={() => setActiveTour(i)}
              className={`text-sm px-4 py-2.5 rounded-full font-medium transition-colors ${
                activeTour === i
                  ? 'bg-[#0e1c1a] text-white'
                  : 'bg-[#f8fefe] text-[#5a7a76] border border-[#e8f0ef] hover:border-[#1ab89a] hover:text-[#0e1c1a]'
              }`}
            >
              {tt.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10 rounded-2xl border border-[#e8f0ef] bg-[#f8fefe] p-5 sm:p-8 md:p-12" key={tour.id}>
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-extrabold text-[#0e1c1a] mb-4 leading-tight">{tour.title}</h3>
            <p className="text-[#5a7a76] text-sm leading-relaxed font-light">{tour.desc}</p>
          </div>
          <div className="lg:col-span-3">
            <ul className="flex flex-col gap-4">
              {tour.items.map((item) => (
                <li key={item} className="flex items-start gap-3 bg-white border border-[#e8f0ef] rounded-xl p-4">
                  <svg className="shrink-0 mt-0.5 text-[#1ab89a]" width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[13px] text-[#0e1c1a] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WHY OMEGA */}
      <section className="border-y border-[#e8f0ef] bg-[#f8fefe]" id="por-que">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-3">{t.whyEyebrow}</p>
            <h2 className="text-3xl font-extrabold text-[#0e1c1a] mb-3">{t.whyTitle}</h2>
            <p className="text-[#5a7a76] text-sm leading-relaxed font-light max-w-lg mx-auto">{t.whySub}</p>
          </div>

          <div className="rounded-2xl border border-[#e8f0ef] bg-white overflow-hidden mb-10">
            <div className="grid grid-cols-2">
              <div className="px-5 md:px-8 py-4 bg-[#f8fefe] border-b border-r border-[#e8f0ef]">
                <span className="text-xs font-semibold text-[#8aada9] uppercase tracking-wide">{t.whyGenericLabel}</span>
              </div>
              <div className="px-5 md:px-8 py-4 bg-[#0e1c1a] border-b border-[#0e1c1a]">
                <span className="text-xs font-semibold text-[#1ab89a] uppercase tracking-wide">{t.whyOmegaLabel}</span>
              </div>
            </div>
            {t.whyRows.map((row, i) => (
              <div key={i} className="grid grid-cols-2">
                <div className={`px-5 md:px-8 py-5 text-[13px] text-[#8aada9] leading-snug border-r border-[#e8f0ef] ${i < t.whyRows.length - 1 ? 'border-b' : ''}`}>
                  {row.generic}
                </div>
                <div className={`px-5 md:px-8 py-5 text-[13px] font-medium text-[#0e1c1a] leading-snug flex items-start gap-2 ${i < t.whyRows.length - 1 ? 'border-b border-[#e8f0ef]' : ''}`}>
                  <svg className="shrink-0 mt-0.5 text-[#1ab89a]" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {row.omega}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0e1c1a] p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <span className="text-4xl shrink-0">{t.whyMexicoFlag}</span>
            <div>
              <h3 className="text-white text-lg font-bold mb-1.5">{t.whyMexicoTitle}</h3>
              <p className="text-[#8aada9] text-sm leading-relaxed">{t.whyMexicoBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-3">{t.stepsEyebrow}</p>
          <h2 className="text-3xl font-extrabold text-[#0e1c1a]">{t.stepsTitle}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-px bg-[#e8f0ef]" />
          {t.steps.map((s) => (
            <div key={s.step} className="text-center relative">
              <div className="w-16 h-16 rounded-2xl bg-[#f0faf7] border border-[#d0e8e4] mx-auto mb-5 flex items-center justify-center bg-white">
                <span className="text-xl font-extrabold text-[#1ab89a]">{s.step}</span>
              </div>
              <h3 className="font-semibold text-[#0e1c1a] mb-2">{s.title}</h3>
              <p className="text-sm text-[#8aada9] leading-relaxed font-light max-w-xs mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="border-y border-[#e8f0ef] bg-[#f8fefe]" id="precios">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="text-center mb-6">
            <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-3">{t.pricingEyebrow}</p>
            <h2 className="text-3xl font-extrabold text-[#0e1c1a] mb-4">{t.pricingTitle}</h2>
            <p className="text-[#5a7a76] text-sm leading-relaxed font-light max-w-lg mx-auto">{t.pricingSub}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 bg-white border border-[#d0e8e4] text-[#0e1c1a] text-sm px-5 py-3 sm:py-2.5 rounded-2xl sm:rounded-full mb-12 mx-auto w-full sm:w-fit text-center">
            <span className="font-semibold text-[#1ab89a]">{t.setupBadgeBold}</span>
            <span className="text-[#8aada9] hidden sm:inline">·</span>
            <span className="text-[#8aada9]">{t.setupBadgeRest}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col rounded-2xl p-5 sm:p-7 ${
                  tier.highlight ? 'bg-[#0e1c1a] text-white border border-[#0e1c1a]' : 'bg-white border border-[#e8f0ef]'
                }`}
              >
                <h3 className={`font-semibold text-base mb-1 ${tier.highlight ? 'text-white' : 'text-[#0e1c1a]'}`}>{tier.name}</h3>
                <div className="mb-4">
                  <span className={`text-3xl font-extrabold ${tier.highlight ? 'text-white' : 'text-[#0e1c1a]'}`}>{tier.price}</span>
                  <span className={`text-xs ml-1.5 ${tier.highlight ? 'text-white/50' : 'text-[#8aada9]'}`}>{tier.cadence}</span>
                </div>
                <p className={`text-xs font-medium mb-5 ${tier.highlight ? 'text-[#1ab89a]' : 'text-[#5a7a76]'}`}>{tier.intro}</p>
                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {tier.features.map((text) => (
                    <li key={text} className="flex items-start gap-2.5">
                      <svg className="shrink-0 mt-0.5 text-[#1ab89a]" width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2.5 7l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className={`text-[13px] leading-snug ${tier.highlight ? 'text-white/80' : 'text-[#5a7a76]'}`}>{text}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={contactHref}
                  className={`w-full text-center px-5 py-3 rounded-full font-semibold text-sm transition-colors ${
                    tier.highlight
                      ? 'bg-[#1ab89a] text-white hover:bg-[#13a389]'
                      : 'border border-[#d0e8e4] text-[#0e1c1a] hover:border-[#1ab89a] hover:text-[#1ab89a]'
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="bg-[#0e1c1a] rounded-2xl px-6 sm:px-10 py-10 sm:py-14 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 30% 50%, #1ab89a 0%, transparent 60%), radial-gradient(circle at 70% 50%, #3ab8c8 0%, transparent 60%)',
            }}
          />
          <div className="relative">
            <p className="text-xs font-semibold text-[#1ab89a] tracking-widest uppercase mb-4">{t.ctaEyebrow}</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">{t.ctaTitle}</h2>
            <p className="text-[#5a8a82] text-base mb-8 max-w-sm mx-auto font-light">{t.ctaBody}</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                to={demoPath(lang)}
                className="bg-[#1ab89a] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#13a389] transition-colors"
              >
                {t.ctaPrimary}
              </Link>
              <CalendlyButton className="border border-white/20 text-white px-8 py-3.5 rounded-full font-medium text-sm hover:border-white/40 transition-colors">
                {t.ctaSecondary}
              </CalendlyButton>
            </div>
          </div>
        </div>
      </section>

      {/* OMEGA FOOTER STRIP */}
      <div className="border-t border-[#e8f0ef]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <OmegaLogo />
          <a href="https://schema.mx" className="text-xs text-[#c8ddd9] hover:text-[#8aada9] transition-colors">
            {t.footerCredit}
          </a>
        </div>
      </div>
    </div>
  )
}
