/* ==========================================================================
   EMT INTERNATIONAL — JAVASCRIPT PURO (SIN DEPENDENCIAS)
   Incluye:
   1. Sistema multi-idioma (Català por defecto + ES, EN, FR, DE, IT, PT)
   2. Menú móvil accesible
   3. Animaciones discretas al hacer scroll
   4. Visor modal (Lightbox) para ampliar fotos de Instagram
   5. Centro de soporte / Asistente IA estático con filtro estricto de pertinencia
   ========================================================================== */

const TRANSLATIONS = {
  ca: {
    skip_link: "Salta al contingut principal",
    lang_label: "Idioma",
    nav_home: "Inici",
    nav_gallery: "Galeria",
    nav_hours: "Horaris",
    nav_location: "Ubicació",
    nav_docs: "Documentació",
    nav_contact: "Contacte",
    hero_eyebrow: "Institut Escola Municipal del Treball · Programa Europeu",
    hero_title: "El teu futur professional comença creuant fronteres",
    hero_lead: "Impulsem la mobilitat internacional de l'alumnat i professorat de <strong>EMT Granollers</strong> a través del programa <strong>Erasmus+</strong>: pràctiques en empreses europees, aprenentatge intercultural i creixement acadèmic.",
    hero_cta_primary: "Contactar amb Coordinació",
    hero_cta_secondary: "Veure @emtinternational",
    hl_program_label: "Programa",
    hl_center_label: "Centre",
    hl_community_label: "Comunitat",
    hero_badge: "Instagram Oficial",
    hero_caption: "Segueix el dia a dia de les nostres mobilitats a <strong>@emtinternational</strong>",
    gallery_tag: "Comunitat en moviment",
    gallery_title: "Galeria de @emtinternational",
    gallery_desc: "Selecció visual de les nostres publicacions oficials a Instagram. Fes clic a qualsevol imatge per ampliar-la o visita el nostre perfil per veure els posts complets.",
    gallery_zoom: "Ampliar imatge",
    gallery_more: "Explorar totes les publicacions a Instagram →",
    post_1_caption: "Post 1 — Mobilitat Erasmus+ EMT International.",
    post_2_caption: "Post 2 — Pràctiques a Europa EMT Granollers.",
    post_3_caption: "Post 3 — Trobades internacionals i acollida.",
    post_4_caption: "Post 4 — Experiències d'alumnat en destinació.",
    post_5_caption: "Post 5 — Projectes europeus EMT.",
    post_6_caption: "Post 6 — Convocatòries i sessions informatives.",
    hours_tag: "Atenció a l'alumnat i famílies",
    hours_title: "Horaris del Centre i Coordinació",
    hours_desc: "Consulta les franges habituals de secretaria i atenció presencial a l'Institut Escola Municipal del Treball. Es recomana concertar cita prèvia per correu electrònic.",
    hours_card1_title: "Horari General de l'Institut",
    hours_mon_fri_m: "Dilluns a Divendres (Matins)",
    hours_mon_fri_a: "Dilluns a Divendres (Tardes)",
    hours_weekend: "Dissabtes i Diumenges",
    hours_closed: "Tancat",
    hours_card2_title: "Coordinació Internacional / Secretaria",
    hours_sec_m: "Atenció Secretaria (Matí)",
    hours_sec_a: "Atenció Secretaria (Tarda)",
    hours_erasmus: "Consultes Erasmus+",
    hours_appointment: "Amb cita prèvia per email",
    loc_tag: "On som",
    loc_title: "Ubicació a Granollers",
    loc_desc: "Ens trobaràs al campus de l'<strong>Institut Escola Municipal del Treball</strong>, un centre públic de referència tecnològica, industrial i de formació professional al Vallès Oriental.",
    loc_btn_map: "Obrir a OpenStreetMap",
    loc_btn_web: "Web oficial de l'institut",
    docs_tag: "Espai reservat · Properament",
    docs_title: "Documentació Erasmus+",
    docs_desc: "Aquest espai està preparat per allotjar les guies oficials, barems de selecció, Learning Agreements i formularis de convocatòria quan estiguin disponibles.",
    docs_soon: "Properament",
    docs_c1_title: "Bases i Convocatòria",
    docs_c1_desc: "Requisits acadèmics, criteris de baremació d'idiomes i terminis de sol·licitud per a alumnat de cicles formatius.",
    docs_c1_meta: "Format previst: PDF · Carpeta /docs",
    docs_c2_title: "Guia de l'Estudiant",
    docs_c2_desc: "Informació pràctica sobre allotjament, transport, assegurança mèdica europea, targeta sanitària i gestió de beques.",
    docs_c2_meta: "Format previst: PDF · Carpeta /docs",
    docs_c3_title: "Acords d'Aprenentatge",
    docs_c3_desc: "Models oficials de Learning Agreement, convenis de pràctiques i certificats d'estada en empresa.",
    docs_c3_meta: "Format previst: PDF / DOCX · Carpeta /docs",
    contact_tag: "Canals oficials verificats",
    contact_title: "Tens dubtes sobre la teva mobilitat Erasmus+?",
    contact_desc: "Posa't en contacte directe amb la secretaria i la coordinació internacional del centre a través dels nostres canals reals. Et respondrem al més aviat possible.",
    contact_email_label: "Correu electrònic",
    contact_email_action: "Escriure correu →",
    contact_phone_label: "Telèfon del centre",
    contact_phone_action: "Trucar ara →",
    contact_ig_label: "Instagram oficial",
    contact_ig_action: "Enviar missatge directe →",
    footer_top: "Tornar amunt ↑",
    ai_fab_label: "Suport Erasmus+",
    ai_title: "Assistent Erasmus+ EMT",
    ai_subtitle: "Centre de suport · Granollers",
    ai_input_placeholder: "Pregunta sobre Erasmus+, horaris o contacte...",
    ai_welcome: "Hola! Soc l'assistent informatiu d'<strong>EMT International</strong>. Puc ajudar-te amb dubtes sobre mobilitat Erasmus+, horaris de secretaria, ubicació, documentació o contacte oficial.",
    ai_offtopic: "Només puc respondre preguntes relacionades amb el programa <strong>Erasmus+</strong> i l'<strong>Institut Escola Municipal del Treball (EMT Granollers)</strong> (horaris, ubicació, documentació, pràctiques o contacte).",
    ai_chips: [
      { label: "Horaris d'atenció", query: "Quins són els horaris de secretaria?" },
      { label: "On és l'institut?", query: "On està ubicat l'EMT Granollers?" },
      { label: "Contacte Erasmus+", query: "Com contactar amb coordinació?" },
      { label: "Documentació", query: "On està la documentació Erasmus?" }
    ],
    ai_answers: {
      horarios: "L'institut obre de dilluns a divendres de <strong>08:00 a 14:30 h</strong> i de <strong>15:00 a 21:00 h</strong>. La secretaria atén de <strong>09:00 a 13:30 h</strong> i de <strong>16:00 a 19:00 h</strong>. Per a consultes Erasmus+ es recomana demanar cita prèvia a <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>.",
      ubicacion: "Estem al <strong>Carrer de Roger de Flor, 66, 08401 Granollers (Barcelona)</strong>. Pots veure el mapa interactiu a la secció <a href='#ubicacion'>Ubicació</a>.",
      contacto: "Pots contactar oficialment per correu a <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>, trucant al <strong>93 879 55 18</strong> o per missatge a <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>.",
      documentacion: "L'apartat de <a href='#documentacion'>Documentació</a> està preparat per publicar properament les bases, la Guia de l'Estudiant i els models de <em>Learning Agreement</em>.",
      erasmus: "El programa <strong>Erasmus+ KA1</strong> de l'EMT Granollers impulsa pràctiques en empreses europees i mobilitat per a alumnat i professorat. Segueix les novetats a <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a> o escriu a <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>."
    }
  },
  es: {
    skip_link: "Saltar al contenido principal",
    lang_label: "Idioma",
    nav_home: "Inicio",
    nav_gallery: "Galería",
    nav_hours: "Horarios",
    nav_location: "Ubicación",
    nav_docs: "Documentación",
    nav_contact: "Contacto",
    hero_eyebrow: "Institut Escola Municipal del Treball · Programa Europeo",
    hero_title: "Tu futuro profesional empieza cruzando fronteras",
    hero_lead: "Impulsamos la movilidad internacional del alumnado y profesorado de <strong>EMT Granollers</strong> a través del programa <strong>Erasmus+</strong>: prácticas en empresas europeas, aprendizaje intercultural y crecimiento académico.",
    hero_cta_primary: "Contactar con Coordinación",
    hero_cta_secondary: "Ver @emtinternational",
    hl_program_label: "Programa",
    hl_center_label: "Centro",
    hl_community_label: "Comunidad",
    hero_badge: "Instagram Oficial",
    hero_caption: "Sigue el día a día de nuestras movilidades en <strong>@emtinternational</strong>",
    gallery_tag: "Comunidad en movimiento",
    gallery_title: "Galería de @emtinternational",
    gallery_desc: "Selección visual de nuestras publicaciones oficiales en Instagram. Haz clic en cualquier imagen para ampliarla o visita nuestro perfil para ver los posts completos.",
    gallery_zoom: "Ampliar imagen",
    gallery_more: "Explorar todas las publicaciones en Instagram →",
    post_1_caption: "Post 1 — Movilidad Erasmus+ EMT International.",
    post_2_caption: "Post 2 — Prácticas en Europa EMT Granollers.",
    post_3_caption: "Post 3 — Encuentros internacionales y acogida.",
    post_4_caption: "Post 4 — Experiencias de alumnado en destino.",
    post_5_caption: "Post 5 — Proyectos europeos EMT.",
    post_6_caption: "Post 6 — Convocatorias y sesiones informativas.",
    hours_tag: "Atención al alumnado y familias",
    hours_title: "Horarios del Centro y Coordinación",
    hours_desc: "Consulta las franjas habituales de secretaría y atención presencial en el Institut Escola Municipal del Treball. Se recomienda concertar cita previa por correo electrónico.",
    hours_card1_title: "Horario General del Instituto",
    hours_mon_fri_m: "Lunes a Viernes (Mañanas)",
    hours_mon_fri_a: "Lunes a Viernes (Tardes)",
    hours_weekend: "Sábados y Domingos",
    hours_closed: "Cerrado",
    hours_card2_title: "Coordinación Internacional / Secretaría",
    hours_sec_m: "Atención Secretaría (Mañana)",
    hours_sec_a: "Atención Secretaría (Tarde)",
    hours_erasmus: "Consultas Erasmus+",
    hours_appointment: "Con cita previa por email",
    loc_tag: "Dónde estamos",
    loc_title: "Ubicación en Granollers",
    loc_desc: "Nos encontrarás en el campus del <strong>Institut Escola Municipal del Treball</strong>, un centro público de referencia tecnológica, industrial y de formación profesional en el Vallès Oriental.",
    loc_btn_map: "Abrir en OpenStreetMap",
    loc_btn_web: "Web oficial del instituto",
    docs_tag: "Espacio reservado · Próximamente",
    docs_title: "Documentación Erasmus+",
    docs_desc: "Este espacio está preparado para alojar las guías oficiales, baremos de selección, Learning Agreements y formularios de convocatoria en cuanto estén disponibles.",
    docs_soon: "Próximamente",
    docs_c1_title: "Bases y Convocatoria",
    docs_c1_desc: "Requisitos académicos, criterios de baremación de idiomas y plazos de solicitud para alumnado de ciclos formativos.",
    docs_c1_meta: "Formato previsto: PDF · Carpeta /docs",
    docs_c2_title: "Guía del Estudiante",
    docs_c2_desc: "Información práctica sobre alojamiento, transporte, seguro médico europeo, tarjeta sanitaria y gestión de becas.",
    docs_c2_meta: "Formato previsto: PDF · Carpeta /docs",
    docs_c3_title: "Acuerdos de Aprendizaje",
    docs_c3_desc: "Modelos oficiales de Learning Agreement, convenios de prácticas y certificados de estancia en empresa.",
    docs_c3_meta: "Formato previsto: PDF / DOCX · Carpeta /docs",
    contact_tag: "Canales oficiales verificados",
    contact_title: "¿Tienes dudas sobre tu movilidad Erasmus+?",
    contact_desc: "Ponte en contacto directo con la secretaría y la coordinación internacional del centro a través de nuestros canales reales. Te responderemos a la mayor brevedad.",
    contact_email_label: "Correo electrónico",
    contact_email_action: "Escribir correo →",
    contact_phone_label: "Teléfono del centro",
    contact_phone_action: "Llamar ahora →",
    contact_ig_label: "Instagram oficial",
    contact_ig_action: "Enviar mensaje directo →",
    footer_top: "Volver arriba ↑",
    ai_fab_label: "Soporte Erasmus+",
    ai_title: "Asistente Erasmus+ EMT",
    ai_subtitle: "Centro de soporte · Granollers",
    ai_input_placeholder: "Pregunta sobre Erasmus+, horarios o contacto...",
    ai_welcome: "¡Hola! Soy el asistente informativo de <strong>EMT International</strong>. Puedo ayudarte con dudas sobre movilidad Erasmus+, horarios de secretaría, ubicación, documentación o contacto oficial.",
    ai_offtopic: "Solo puedo responder preguntas pertinentes sobre el programa <strong>Erasmus+</strong> y el <strong>Institut Escola Municipal del Treball (EMT Granollers)</strong> (horarios, ubicación, documentación, prácticas o contacto).",
    ai_chips: [
      { label: "Horarios de atención", query: "¿Cuáles son los horarios de secretaría?" },
      { label: "¿Dónde está el centro?", query: "¿Dónde está ubicado el EMT Granollers?" },
      { label: "Contacto Erasmus+", query: "¿Cómo contactar con coordinación?" },
      { label: "Documentación", query: "¿Dónde está la documentación Erasmus?" }
    ],
    ai_answers: {
      horarios: "El instituto abre de lunes a viernes de <strong>08:00 a 14:30 h</strong> y de <strong>15:00 a 21:00 h</strong>. La secretaría atiende de <strong>09:00 a 13:30 h</strong> y de <strong>16:00 a 19:00 h</strong>. Para consultas Erasmus+ se recomienda pedir cita previa en <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>.",
      ubicacion: "Estamos en <strong>Carrer de Roger de Flor, 66, 08401 Granollers (Barcelona)</strong>. Puedes ver el mapa interactivo en la sección <a href='#ubicacion'>Ubicación</a>.",
      contacto: "Puedes contactar oficialmente por correo en <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>, llamando al <strong>93 879 55 18</strong> o por mensaje en <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>.",
      documentacion: "El apartado de <a href='#documentacion'>Documentación</a> está preparado para publicar próximamente las bases, la Guía del Estudiante y los modelos de <em>Learning Agreement</em>.",
      erasmus: "El programa <strong>Erasmus+ KA1</strong> del EMT Granollers impulsa prácticas en empresas europeas y movilidad para alumnado y profesorado. Sigue las novedades en <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a> o escribe a <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>."
    }
  },
  en: {
    skip_link: "Skip to main content",
    lang_label: "Language",
    nav_home: "Home",
    nav_gallery: "Gallery",
    nav_hours: "Hours",
    nav_location: "Location",
    nav_docs: "Documentation",
    nav_contact: "Contact",
    hero_eyebrow: "Institut Escola Municipal del Treball · European Programme",
    hero_title: "Your professional future begins by crossing borders",
    hero_lead: "We promote international mobility for students and staff at <strong>EMT Granollers</strong> through the <strong>Erasmus+</strong> programme: internships in European companies, intercultural learning, and academic growth.",
    hero_cta_primary: "Contact Coordination",
    hero_cta_secondary: "View @emtinternational",
    hl_program_label: "Programme",
    hl_center_label: "Institution",
    hl_community_label: "Community",
    hero_badge: "Official Instagram",
    hero_caption: "Follow the daily life of our mobilities on <strong>@emtinternational</strong>",
    gallery_tag: "Community on the move",
    gallery_title: "@emtinternational Gallery",
    gallery_desc: "Visual selection from our official Instagram posts. Click any image to enlarge it or visit our profile to view full posts.",
    gallery_zoom: "Enlarge image",
    gallery_more: "Explore all posts on Instagram →",
    post_1_caption: "Post 1 — Erasmus+ Mobility EMT International.",
    post_2_caption: "Post 2 — Internships in Europe EMT Granollers.",
    post_3_caption: "Post 3 — International meetings and hosting.",
    post_4_caption: "Post 4 — Student experiences abroad.",
    post_5_caption: "Post 5 — EMT European projects.",
    post_6_caption: "Post 6 — Calls and information sessions.",
    hours_tag: "Student & family support",
    hours_title: "School & Coordination Hours",
    hours_desc: "Check the regular office and in-person support hours at Institut Escola Municipal del Treball. Booking an appointment by email is recommended.",
    hours_card1_title: "General School Opening Hours",
    hours_mon_fri_m: "Monday to Friday (Mornings)",
    hours_mon_fri_a: "Monday to Friday (Afternoons)",
    hours_weekend: "Saturdays & Sundays",
    hours_closed: "Closed",
    hours_card2_title: "International Coordination / Office",
    hours_sec_m: "Office Hours (Morning)",
    hours_sec_a: "Office Hours (Afternoon)",
    hours_erasmus: "Erasmus+ Inquiries",
    hours_appointment: "By email appointment",
    loc_tag: "Where we are",
    loc_title: "Location in Granollers",
    loc_desc: "Find us at the campus of <strong>Institut Escola Municipal del Treball</strong>, a leading public technological, industrial, and vocational training institution in Vallès Oriental.",
    loc_btn_map: "Open in OpenStreetMap",
    loc_btn_web: "Official school website",
    docs_tag: "Reserved space · Coming soon",
    docs_title: "Erasmus+ Documentation",
    docs_desc: "This space is prepared to host official guidelines, selection criteria, Learning Agreements, and application forms once available.",
    docs_soon: "Coming soon",
    docs_c1_title: "Rules & Call for Applications",
    docs_c1_desc: "Academic requirements, language scoring criteria, and application deadlines for vocational training students.",
    docs_c1_meta: "Planned format: PDF · Folder /docs",
    docs_c2_title: "Student Guide",
    docs_c2_desc: "Practical information on accommodation, transport, European health insurance, and grant management.",
    docs_c2_meta: "Planned format: PDF · Folder /docs",
    docs_c3_title: "Learning Agreements",
    docs_c3_desc: "Official Learning Agreement templates, internship agreements, and company placement certificates.",
    docs_c3_meta: "Planned format: PDF / DOCX · Folder /docs",
    contact_tag: "Verified official channels",
    contact_title: "Questions about your Erasmus+ mobility?",
    contact_desc: "Get in direct touch with our school office and international coordination team through our official channels. We will reply as soon as possible.",
    contact_email_label: "Email address",
    contact_email_action: "Send email →",
    contact_phone_label: "School phone",
    contact_phone_action: "Call now →",
    contact_ig_label: "Official Instagram",
    contact_ig_action: "Send direct message →",
    footer_top: "Back to top ↑",
    ai_fab_label: "Erasmus+ Support",
    ai_title: "EMT Erasmus+ Assistant",
    ai_subtitle: "Support Center · Granollers",
    ai_input_placeholder: "Ask about Erasmus+, hours, or contact...",
    ai_welcome: "Hello! I am the <strong>EMT International</strong> support assistant. I can help you with questions about Erasmus+ mobility, office hours, location, documentation, or official contact.",
    ai_offtopic: "I can only answer relevant questions related to the <strong>Erasmus+</strong> programme and <strong>Institut Escola Municipal del Treball (EMT Granollers)</strong> (hours, location, documentation, internships, or contact).",
    ai_chips: [
      { label: "Opening hours", query: "What are the office hours?" },
      { label: "School location", query: "Where is EMT Granollers located?" },
      { label: "Erasmus+ contact", query: "How to contact coordination?" },
      { label: "Documentation", query: "Where is the Erasmus documentation?" }
    ],
    ai_answers: {
      horarios: "The school is open Monday to Friday from <strong>08:00 to 14:30</strong> and <strong>15:00 to 21:00</strong>. The office is open from <strong>09:00 to 13:30</strong> and <strong>16:00 to 19:00</strong>. For Erasmus+ inquiries, booking an email appointment at <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a> is recommended.",
      ubicacion: "We are located at <strong>Carrer de Roger de Flor, 66, 08401 Granollers (Barcelona)</strong>. Check the interactive map in the <a href='#ubicacion'>Location</a> section.",
      contacto: "You can reach us officially by email at <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>, by phone at <strong>+34 93 879 55 18</strong>, or via <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>.",
      documentacion: "The <a href='#documentacion'>Documentation</a> section is ready to host official guidelines, the Student Guide, and <em>Learning Agreement</em> templates once published.",
      erasmus: "The <strong>Erasmus+ KA1</strong> programme at EMT Granollers supports internships in European companies and mobility for students and staff. Follow updates on <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a> or email <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>."
    }
  },
  fr: {
    skip_link: "Aller au contenu principal",
    lang_label: "Langue",
    nav_home: "Accueil",
    nav_gallery: "Galerie",
    nav_hours: "Horaires",
    nav_location: "Localisation",
    nav_docs: "Documentation",
    nav_contact: "Contact",
    hero_eyebrow: "Institut Escola Municipal del Treball · Programme Européen",
    hero_title: "Votre avenir professionnel commence en franchissant les frontières",
    hero_lead: "Nous encourageons la mobilité internationale des étudiants et du personnel de <strong>EMT Granollers</strong> grâce au programme <strong>Erasmus+</strong> : stages en entreprises européennes, apprentissage interculturel et évolution académique.",
    hero_cta_primary: "Contacter la Coordination",
    hero_cta_secondary: "Voir @emtinternational",
    hl_program_label: "Programme",
    hl_center_label: "Établissement",
    hl_community_label: "Communauté",
    hero_badge: "Instagram Officiel",
    hero_caption: "Suivez le quotidien de nos mobilités sur <strong>@emtinternational</strong>",
    gallery_tag: "Communauté en mouvement",
    gallery_title: "Galerie de @emtinternational",
    gallery_desc: "Sélection visuelle de nos publications officielles sur Instagram. Cliquez sur une image pour l'agrandir ou visitez notre profil.",
    gallery_zoom: "Agrandir l'image",
    gallery_more: "Explorer toutes les publications sur Instagram →",
    post_1_caption: "Post 1 — Mobilité Erasmus+ EMT International.",
    post_2_caption: "Post 2 — Stages en Europe EMT Granollers.",
    post_3_caption: "Post 3 — Rencontres internationales et accueil.",
    post_4_caption: "Post 4 — Expériences des étudiants à l'étranger.",
    post_5_caption: "Post 5 — Projets européens EMT.",
    post_6_caption: "Post 6 — Appels à candidatures et sessions d'information.",
    hours_tag: "Accueil des étudiants et des familles",
    hours_title: "Horaires de l'Établissement et Coordination",
    hours_desc: "Consultez les horaires habituels du secrétariat à l'Institut Escola Municipal del Treball. Il est recommandé de prendre rendez-vous par e-mail.",
    hours_card1_title: "Horaires Généraux de l'Institut",
    hours_mon_fri_m: "Lundi au Vendredi (Matin)",
    hours_mon_fri_a: "Lundi au Vendredi (Après-midi)",
    hours_weekend: "Samedi et Dimanche",
    hours_closed: "Fermé",
    hours_card2_title: "Coordination Internationale / Secrétariat",
    hours_sec_m: "Secrétariat (Matin)",
    hours_sec_a: "Secrétariat (Après-midi)",
    hours_erasmus: "Renseignements Erasmus+",
    hours_appointment: "Sur rendez-vous par e-mail",
    loc_tag: "Où nous trouver",
    loc_title: "Localisation à Granollers",
    loc_desc: "Retrouvez-nous sur le campus de l'<strong>Institut Escola Municipal del Treball</strong>, établissement public de référence technologique, industrielle et professionnelle.",
    loc_btn_map: "Ouvrir sur OpenStreetMap",
    loc_btn_web: "Site officiel de l'institut",
    docs_tag: "Espace réservé · Prochainement",
    docs_title: "Documentation Erasmus+",
    docs_desc: "Cet espace accueillera prochainement les guides officiels, critères de sélection, Learning Agreements et formulaires de candidature.",
    docs_soon: "Prochainement",
    docs_c1_title: "Règlement et Candidatures",
    docs_c1_desc: "Conditions académiques, critères linguistiques et délais de candidature pour les étudiants.",
    docs_c1_meta: "Format prévu : PDF · Dossier /docs",
    docs_c2_title: "Guide de l'Étudiant",
    docs_c2_desc: "Informations pratiques sur le logement, les transports, l'assurance maladie européenne et les bourses.",
    docs_c2_meta: "Format prévu : PDF · Dossier /docs",
    docs_c3_title: "Contrats d'Études",
    docs_c3_desc: "Modèles officiels de Learning Agreement, conventions de stage et attestations de mobilité.",
    docs_c3_meta: "Format prévu : PDF / DOCX · Dossier /docs",
    contact_tag: "Canaux officiels vérifiés",
    contact_title: "Des questions sur votre mobilité Erasmus+ ?",
    contact_desc: "Contactez directement le secrétariat et la coordination internationale via nos canaux officiels. Nous vous répondrons dans les plus brefs délais.",
    contact_email_label: "Adresse e-mail",
    contact_email_action: "Envoyer un e-mail →",
    contact_phone_label: "Téléphone de l'institut",
    contact_phone_action: "Appeler maintenant →",
    contact_ig_label: "Instagram officiel",
    contact_ig_action: "Envoyer un message direct →",
    footer_top: "Haut de page ↑",
    ai_fab_label: "Support Erasmus+",
    ai_title: "Assistant Erasmus+ EMT",
    ai_subtitle: "Centre de support · Granollers",
    ai_input_placeholder: "Posez votre question sur Erasmus+...",
    ai_welcome: "Bonjour ! Je suis l'assistant d'<strong>EMT International</strong>. Je peux répondre à vos questions sur la mobilité Erasmus+, les horaires, l'adresse, la documentation ou le contact.",
    ai_offtopic: "Je ne peux répondre qu'aux questions pertinentes concernant le programme <strong>Erasmus+</strong> et l'<strong>Institut Escola Municipal del Treball (EMT Granollers)</strong>.",
    ai_chips: [
      { label: "Horaires", query: "Quels sont les horaires du secrétariat ?" },
      { label: "Localisation", query: "Où se trouve l'institut ?" },
      { label: "Contact", query: "Comment contacter la coordination ?" },
      { label: "Documentation", query: "Où est la documentation ?" }
    ],
    ai_answers: {
      horarios: "L'institut est ouvert du lundi au vendredi de <strong>08h00 à 14h30</strong> et de <strong>15h00 à 21h00</strong>. Le secrétariat reçoit de <strong>09h00 à 13h30</strong> et de <strong>16h00 à 19h00</strong>. Rendez-vous conseillé via <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>.",
      ubicacion: "Nous sommes situés au <strong>Carrer de Roger de Flor, 66, 08401 Granollers (Barcelone)</strong>. Voir la section <a href='#ubicacion'>Localisation</a>.",
      contacto: "Contactez-nous par e-mail à <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>, par téléphone au <strong>+34 93 879 55 18</strong> ou sur <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>.",
      documentacion: "La section <a href='#documentacion'>Documentation</a> accueillera prochainement les règlements, le Guide de l'Étudiant et les modèles de <em>Learning Agreement</em>.",
      erasmus: "Le programme <strong>Erasmus+ KA1</strong> d'EMT Granollers finance des stages en Europe et des mobilités. Suivez <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>."
    }
  },
  de: {
    skip_link: "Zum Hauptinhalt springen",
    lang_label: "Sprache",
    nav_home: "Start",
    nav_gallery: "Galerie",
    nav_hours: "Öffnungszeiten",
    nav_location: "Standort",
    nav_docs: "Dokumentation",
    nav_contact: "Kontakt",
    hero_eyebrow: "Institut Escola Municipal del Treball · Europäisches Programm",
    hero_title: "Deine berufliche Zukunft beginnt über Grenzen hinweg",
    hero_lead: "Wir fördern die internationale Mobilität von Studierenden und Lehrkräften der <strong>EMT Granollers</strong> über das Programm <strong>Erasmus+</strong>: Praktika in europäischen Unternehmen, interkulturelles Lernen und akademische Weiterentwicklung.",
    hero_cta_primary: "Koordination kontaktieren",
    hero_cta_secondary: "@emtinternational ansehen",
    hl_program_label: "Programm",
    hl_center_label: "Schule",
    hl_community_label: "Community",
    hero_badge: "Offizielles Instagram",
    hero_caption: "Folge dem Alltag unserer Mobilitäten auf <strong>@emtinternational</strong>",
    gallery_tag: "Community in Bewegung",
    gallery_title: "Galerie von @emtinternational",
    gallery_desc: "Visuelle Auswahl unserer offiziellen Instagram-Beiträge. Klicke auf ein Bild zum Vergrößern oder besuche unser Profil.",
    gallery_zoom: "Bild vergrößern",
    gallery_more: "Alle Beiträge auf Instagram ansehen →",
    post_1_caption: "Beitrag 1 — Erasmus+ Mobilität EMT International.",
    post_2_caption: "Beitrag 2 — Praktika in Europa EMT Granollers.",
    post_3_caption: "Beitrag 3 — Internationale Treffen und Empfang.",
    post_4_caption: "Beitrag 4 — Erfahrungen von Studierenden im Ausland.",
    post_5_caption: "Beitrag 5 — Europäische Projekte EMT.",
    post_6_caption: "Beitrag 6 — Ausschreibungen und Informationsveranstaltungen.",
    hours_tag: "Service für Studierende und Familien",
    hours_title: "Öffnungszeiten von Schule und Koordination",
    hours_desc: "Hier findest du die regulären Zeiten des Sekretariats am Institut Escola Municipal del Treball. Eine Terminvereinbarung per E-Mail wird empfohlen.",
    hours_card1_title: "Allgemeine Öffnungszeiten der Schule",
    hours_mon_fri_m: "Montag bis Freitag (Vormittag)",
    hours_mon_fri_a: "Montag bis Freitag (Nachmittag)",
    hours_weekend: "Samstag und Sonntag",
    hours_closed: "Geschlossen",
    hours_card2_title: "Internationale Koordination / Sekretariat",
    hours_sec_m: "Sekretariat (Vormittag)",
    hours_sec_a: "Sekretariat (Nachmittag)",
    hours_erasmus: "Erasmus+ Beratung",
    hours_appointment: "Nach Terminvereinbarung per E-Mail",
    loc_tag: "Wo wir sind",
    loc_title: "Standort in Granollers",
    loc_desc: "Du findest uns auf dem Campus des <strong>Institut Escola Municipal del Treball</strong>, einer führenden öffentlichen Berufsbildungseinrichtung im Vallès Oriental.",
    loc_btn_map: "In OpenStreetMap öffnen",
    loc_btn_web: "Offizielle Schulwebsite",
    docs_tag: "Reservierter Bereich · Demnächst",
    docs_title: "Erasmus+ Dokumentation",
    docs_desc: "Dieser Bereich wird künftig offizielle Leitfäden, Auswahlkriterien, Learning Agreements und Bewerbungsformulare bereitstellen.",
    docs_soon: "Demnächst",
    docs_c1_title: "Richtlinien & Ausschreibung",
    docs_c1_desc: "Akademische Voraussetzungen, Sprachkriterien und Bewerbungsfristen für Auszubildende und Studierende.",
    docs_c1_meta: "Geplantes Format: PDF · Ordner /docs",
    docs_c2_title: "Studierendenleitfaden",
    docs_c2_desc: "Praktische Informationen zu Unterkunft, Transport, europäischer Krankenversicherung und Stipendien.",
    docs_c2_meta: "Geplantes Format: PDF · Ordner /docs",
    docs_c3_title: "Learning Agreements",
    docs_c3_desc: "Offizielle Vorlagen für Learning Agreements, Praktikumsvereinbarungen und Bescheinigungen.",
    docs_c3_meta: "Geplantes Format: PDF / DOCX · Ordner /docs",
    contact_tag: "Verifizierte offizielle Kanäle",
    contact_title: "Fragen zu deiner Erasmus+ Mobilität?",
    contact_desc: "Kontaktiere direkt unser Sekretariat und die internationale Koordination über unsere offiziellen Kanäle. Wir antworten schnellstmöglich.",
    contact_email_label: "E-Mail-Adresse",
    contact_email_action: "E-Mail schreiben →",
    contact_phone_label: "Telefon der Schule",
    contact_phone_action: "Jetzt anrufen →",
    contact_ig_label: "Offizielles Instagram",
    contact_ig_action: "Direktnachricht senden →",
    footer_top: "Nach oben ↑",
    ai_fab_label: "Erasmus+ Support",
    ai_title: "EMT Erasmus+ Assistent",
    ai_subtitle: "Support-Center · Granollers",
    ai_input_placeholder: "Frage zu Erasmus+, Zeiten oder Kontakt...",
    ai_welcome: "Hallo! Ich bin der Info-Assistent von <strong>EMT International</strong>. Ich beantworte Fragen zu Erasmus+, Öffnungszeiten, Standort, Dokumentation und Kontakt.",
    ai_offtopic: "Ich beantworte ausschließlich relevante Fragen zum Programm <strong>Erasmus+</strong> und zum <strong>Institut Escola Municipal del Treball (EMT Granollers)</strong>.",
    ai_chips: [
      { label: "Öffnungszeiten", query: "Wie sind die Öffnungszeiten?" },
      { label: "Standort", query: "Wo liegt die Schule?" },
      { label: "Kontakt", query: "Wie erreiche ich die Koordination?" },
      { label: "Dokumentation", query: "Wo finde ich die Dokumente?" }
    ],
    ai_answers: {
      horarios: "Die Schule ist Mo–Fr von <strong>08:00–14:30 Uhr</strong> und <strong>15:00–21:00 Uhr</strong> geöffnet. Sekretariat: <strong>09:00–13:30 Uhr</strong> und <strong>16:00–19:00 Uhr</strong>. Termin per E-Mail an <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>.",
      ubicacion: "Adresse: <strong>Carrer de Roger de Flor, 66, 08401 Granollers (Barcelona)</strong>. Siehe <a href='#ubicacion'>Standort</a>.",
      contacto: "E-Mail: <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a> · Telefon: <strong>+34 93 879 55 18</strong> · Instagram: <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>.",
      documentacion: "Im Bereich <a href='#documentacion'>Dokumentation</a> werden demnächst Leitfäden und <em>Learning Agreements</em> veröffentlicht.",
      erasmus: "<strong>Erasmus+ KA1</strong> an der EMT Granollers ermöglicht Auslandspraktika in Europa. Infos auf <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>."
    }
  },
  it: {
    skip_link: "Vai al contenuto principale",
    lang_label: "Lingua",
    nav_home: "Home",
    nav_gallery: "Galleria",
    nav_hours: "Orari",
    nav_location: "Dove siamo",
    nav_docs: "Documentazione",
    nav_contact: "Contatti",
    hero_eyebrow: "Institut Escola Municipal del Treball · Programma Europeo",
    hero_title: "Il tuo futuro professionale inizia attraversando i confini",
    hero_lead: "Promuoviamo la mobilità internazionale di studenti e docenti di <strong>EMT Granollers</strong> attraverso il programma <strong>Erasmus+</strong>: tirocini in aziende europee, apprendimento interculturale e crescita accademica.",
    hero_cta_primary: "Contatta il Coordinamento",
    hero_cta_secondary: "Vedi @emtinternational",
    hl_program_label: "Programma",
    hl_center_label: "Istituto",
    hl_community_label: "Comunità",
    hero_badge: "Instagram Ufficiale",
    hero_caption: "Segui la quotidianità delle nostre mobilità su <strong>@emtinternational</strong>",
    gallery_tag: "Comunità in movimento",
    gallery_title: "Galleria di @emtinternational",
    gallery_desc: "Selezione visiva dei nostri post ufficiali su Instagram. Clicca su qualsiasi immagine per ingrandirla o visita il nostro profilo.",
    gallery_zoom: "Ingrandisci immagine",
    gallery_more: "Esplora tutti i post su Instagram →",
    post_1_caption: "Post 1 — Mobilità Erasmus+ EMT International.",
    post_2_caption: "Post 2 — Tirocini in Europa EMT Granollers.",
    post_3_caption: "Post 3 — Incontri internazionali e accoglienza.",
    post_4_caption: "Post 4 — Esperienze degli studenti all'estero.",
    post_5_caption: "Post 5 — Progetti europei EMT.",
    post_6_caption: "Post 6 — Bandi e sessioni informative.",
    hours_tag: "Supporto a studenti e famiglie",
    hours_title: "Orari dell'Istituto e Coordinamento",
    hours_desc: "Consulta gli orari abituali della segreteria presso l'Institut Escola Municipal del Treball. Si consiglia di fissare un appuntamento via e-mail.",
    hours_card1_title: "Orario Generale dell'Istituto",
    hours_mon_fri_m: "Lunedì a Venerdì (Mattina)",
    hours_mon_fri_a: "Lunedì a Venerdì (Pomeriggio)",
    hours_weekend: "Sabato e Domenica",
    hours_closed: "Chiuso",
    hours_card2_title: "Coordinamento Internazionale / Segreteria",
    hours_sec_m: "Segreteria (Mattina)",
    hours_sec_a: "Segreteria (Pomeriggio)",
    hours_erasmus: "Informazioni Erasmus+",
    hours_appointment: "Su appuntamento via e-mail",
    loc_tag: "Dove siamo",
    loc_title: "Sede a Granollers",
    loc_desc: "Ci trovi nel campus dell'<strong>Institut Escola Municipal del Treball</strong>, istituto pubblico di riferimento tecnologico, industriale e professionale.",
    loc_btn_map: "Apri in OpenStreetMap",
    loc_btn_web: "Sito ufficiale dell'istituto",
    docs_tag: "Spazio riservato · Prossimamente",
    docs_title: "Documentazione Erasmus+",
    docs_desc: "Questo spazio ospiterà prossimamente le guide ufficiali, i criteri di selezione, i Learning Agreement e i moduli di candidatura.",
    docs_soon: "Prossimamente",
    docs_c1_title: "Bandi e Regolamento",
    docs_c1_desc: "Requisiti accademici, criteri linguistici e scadenze di candidatura per gli studenti.",
    docs_c1_meta: "Formato previsto: PDF · Cartella /docs",
    docs_c2_title: "Guida dello Studente",
    docs_c2_desc: "Informazioni pratiche su alloggio, trasporti, tessera sanitaria europea e gestione delle borse.",
    docs_c2_meta: "Formato previsto: PDF · Cartella /docs",
    docs_c3_title: "Learning Agreement",
    docs_c3_desc: "Modelli ufficiali di Learning Agreement, convenzioni di tirocinio e certificati aziendali.",
    docs_c3_meta: "Formato previsto: PDF / DOCX · Cartella /docs",
    contact_tag: "Canali ufficiali verificati",
    contact_title: "Hai dubbi sulla tua mobilità Erasmus+?",
    contact_desc: "Contatta direttamente la segreteria e il coordinamento internazionale attraverso i nostri canali ufficiali. Ti risponderemo al più presto.",
    contact_email_label: "Indirizzo e-mail",
    contact_email_action: "Scrivi e-mail →",
    contact_phone_label: "Telefono dell'istituto",
    contact_phone_action: "Chiama ora →",
    contact_ig_label: "Instagram ufficiale",
    contact_ig_action: "Invia messaggio diretto →",
    footer_top: "Torna su ↑",
    ai_fab_label: "Supporto Erasmus+",
    ai_title: "Assistente Erasmus+ EMT",
    ai_subtitle: "Centro supporto · Granollers",
    ai_input_placeholder: "Chiedi su Erasmus+, orari o contatti...",
    ai_welcome: "Ciao! Sono l'assistente di <strong>EMT International</strong>. Posso aiutarti con domande su Erasmus+, orari, sede, documentazione o contatti ufficiali.",
    ai_offtopic: "Posso rispondere solo a domande pertinenti sul programma <strong>Erasmus+</strong> e sull'<strong>Institut Escola Municipal del Treball (EMT Granollers)</strong>.",
    ai_chips: [
      { label: "Orari", query: "Quali sono gli orari di segreteria?" },
      { label: "Dove siamo", query: "Dove si trova l'istituto?" },
      { label: "Contatti", query: "Come contattare il coordinamento?" },
      { label: "Documentazione", query: "Dov'è la documentazione?" }
    ],
    ai_answers: {
      horarios: "L'istituto è aperto lun–ven <strong>08:00–14:30</strong> e <strong>15:00–21:00</strong>. Segreteria: <strong>09:00–13:30</strong> e <strong>16:00–19:00</strong>. Appuntamento consigliato via <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>.",
      ubicacion: "Siamo in <strong>Carrer de Roger de Flor, 66, 08401 Granollers (Barcellona)</strong>. Vedi la sezione <a href='#ubicacion'>Dove siamo</a>.",
      contacto: "Scrivi a <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>, chiama il <strong>+34 93 879 55 18</strong> o visita <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>.",
      documentacion: "Nella sezione <a href='#documentacion'>Documentazione</a> saranno pubblicati prossimamente bandi e modelli di <em>Learning Agreement</em>.",
      erasmus: "Il programma <strong>Erasmus+ KA1</strong> di EMT Granollers promuove tirocini in Europa. Seguici su <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>."
    }
  },
  pt: {
    skip_link: "Saltar para o conteúdo principal",
    lang_label: "Idioma",
    nav_home: "Início",
    nav_gallery: "Galeria",
    nav_hours: "Horários",
    nav_location: "Localização",
    nav_docs: "Documentação",
    nav_contact: "Contacto",
    hero_eyebrow: "Institut Escola Municipal del Treball · Programa Europeu",
    hero_title: "O teu futuro profissional começa a cruzar fronteiras",
    hero_lead: "Impulsionamos a mobilidade internacional de alunos e professores da <strong>EMT Granollers</strong> através do programa <strong>Erasmus+</strong>: estágios em empresas europeias, aprendizagem intercultural e crescimento académico.",
    hero_cta_primary: "Contactar Coordenação",
    hero_cta_secondary: "Ver @emtinternational",
    hl_program_label: "Programa",
    hl_center_label: "Instituição",
    hl_community_label: "Comunidade",
    hero_badge: "Instagram Oficial",
    hero_caption: "Acompanha o dia a dia das nossas mobilidades em <strong>@emtinternational</strong>",
    gallery_tag: "Comunidade em movimento",
    gallery_title: "Galeria de @emtinternational",
    gallery_desc: "Seleção visual das nossas publicações oficiais no Instagram. Clica em qualquer imagem para ampliar ou visita o nosso perfil.",
    gallery_zoom: "Ampliar imagem",
    gallery_more: "Explorar todas as publicações no Instagram →",
    post_1_caption: "Post 1 — Mobilidade Erasmus+ EMT International.",
    post_2_caption: "Post 2 — Estágios na Europa EMT Granollers.",
    post_3_caption: "Post 3 — Encontros internacionais e acolhimento.",
    post_4_caption: "Post 4 — Experiências de alunos no destino.",
    post_5_caption: "Post 5 — Projetos europeus EMT.",
    post_6_caption: "Post 6 — Convocatórias e sessões informativas.",
    hours_tag: "Apoio a alunos e famílias",
    hours_title: "Horários da Escola e Coordenação",
    hours_desc: "Consulta os horários habituais da secretaria no Institut Escola Municipal del Treball. Recomenda-se agendar marcação por e-mail.",
    hours_card1_title: "Horário Geral do Instituto",
    hours_mon_fri_m: "Segunda a Sexta (Manhãs)",
    hours_mon_fri_a: "Segunda a Sexta (Tardes)",
    hours_weekend: "Sábados e Domingos",
    hours_closed: "Encerrado",
    hours_card2_title: "Coordenação Internacional / Secretaria",
    hours_sec_m: "Atendimento Secretaria (Manhã)",
    hours_sec_a: "Atendimento Secretaria (Tarde)",
    hours_erasmus: "Consultas Erasmus+",
    hours_appointment: "Com marcação prévia por e-mail",
    loc_tag: "Onde estamos",
    loc_title: "Localização em Granollers",
    loc_desc: "Encontra-nos no campus do <strong>Institut Escola Municipal del Treball</strong>, uma instituição pública de referência tecnológica, industrial e de ensino profissional.",
    loc_btn_map: "Abrir no OpenStreetMap",
    loc_btn_web: "Site oficial do instituto",
    docs_tag: "Espaço reservado · Em breve",
    docs_title: "Documentação Erasmus+",
    docs_desc: "Este espaço está preparado para alojar os guias oficiais, critérios de seleção, Learning Agreements e formulários de candidatura.",
    docs_soon: "Em breve",
    docs_c1_title: "Normas e Convocatória",
    docs_c1_desc: "Requisitos académicos, critérios linguísticos e prazos de candidatura para estudantes.",
    docs_c1_meta: "Formato previsto: PDF · Pasta /docs",
    docs_c2_title: "Guia do Estudante",
    docs_c2_desc: "Informação prática sobre alojamento, transportes, cartão europeu de seguro de doença e bolsas.",
    docs_c2_meta: "Formato previsto: PDF · Pasta /docs",
    docs_c3_title: "Acordos de Aprendizagem",
    docs_c3_desc: "Modelos oficiais de Learning Agreement, protocolos de estágio e certificados de empresa.",
    docs_c3_meta: "Formato previsto: PDF / DOCX · Pasta /docs",
    contact_tag: "Canais oficiais verificados",
    contact_title: "Tens dúvidas sobre a tua mobilidade Erasmus+?",
    contact_desc: "Entra em contacto direto com a secretaria e a coordenação internacional através dos nossos canais oficiais. Responderemos com a maior brevidade.",
    contact_email_label: "Correio eletrónico",
    contact_email_action: "Enviar e-mail →",
    contact_phone_label: "Telefone da escola",
    contact_phone_action: "Ligar agora →",
    contact_ig_label: "Instagram oficial",
    contact_ig_action: "Enviar mensagem direta →",
    footer_top: "Voltar ao topo ↑",
    ai_fab_label: "Suporte Erasmus+",
    ai_title: "Assistente Erasmus+ EMT",
    ai_subtitle: "Centro de suporte · Granollers",
    ai_input_placeholder: "Pergunta sobre Erasmus+, horários ou contacto...",
    ai_welcome: "Olá! Sou o assistente de <strong>EMT International</strong>. Posso ajudar com dúvidas sobre mobilidade Erasmus+, horários, localização, documentação ou contacto oficial.",
    ai_offtopic: "Apenas posso responder a perguntas pertinentes sobre o programa <strong>Erasmus+</strong> e o <strong>Institut Escola Municipal del Treball (EMT Granollers)</strong>.",
    ai_chips: [
      { label: "Horários", query: "Quais são os horários da secretaria?" },
      { label: "Localização", query: "Onde fica a escola?" },
      { label: "Contacto", query: "Como contactar a coordenação?" },
      { label: "Documentação", query: "Onde está a documentação?" }
    ],
    ai_answers: {
      horarios: "A escola funciona de seg. a sex. das <strong>08:00 às 14:30</strong> e das <strong>15:00 às 21:00</strong>. Secretaria: <strong>09:00–13:30</strong> e <strong>16:00–19:00</strong>. Marcação via <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>.",
      ubicacion: "Estamos em <strong>Carrer de Roger de Flor, 66, 08401 Granollers (Barcelona)</strong>. Consulta a secção <a href='#ubicacion'>Localização</a>.",
      contacto: "Contacta por e-mail em <a href='mailto:oficines@iesemt.net'>oficines@iesemt.net</a>, telefone <strong>+34 93 879 55 18</strong> ou <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>.",
      documentacion: "A secção <a href='#documentacion'>Documentação</a> está preparada para publicar em breve os regulamentos e modelos de <em>Learning Agreement</em>.",
      erasmus: "O programa <strong>Erasmus+ KA1</strong> da EMT Granollers promove estágios na Europa. Acompanha em <a href='https://www.instagram.com/emtinternational/' target='_blank' rel='noopener noreferrer'>@emtinternational</a>."
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  let currentLang = "ca";

  // 1. CANVI D'IDIOMA
  const langSelect = document.getElementById("langSelect");

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.ca;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    renderAssistantChips();

    try {
      localStorage.setItem("emt_erasmus_lang", lang);
    } catch (e) {}
  }

  let savedLang = "ca";
  try {
    const stored = localStorage.getItem("emt_erasmus_lang");
    if (stored && TRANSLATIONS[stored]) savedLang = stored;
  } catch (e) {}

  // 2. MENÚ MÒBIL RESPONSIVE
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = primaryNav ? primaryNav.querySelectorAll("a") : [];

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. ANIMACIONS DISCRETES AL FER SCROLL
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. LIGHTBOX PER A LA GALERIA D'INSTAGRAM
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const galleryTriggers = document.querySelectorAll(".gallery-trigger");
  let lastFocusedTrigger = null;

  function openLightbox(imgSrc, captionKey, triggerEl) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ca;
    const captionText = dict[captionKey] || "";
    lastFocusedTrigger = triggerEl;
    lightboxImg.src = imgSrc;
    lightboxImg.alt = captionText;
    lightboxCaption.textContent = captionText;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  galleryTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const imgSrc = btn.getAttribute("data-img");
      const captionKey = btn.getAttribute("data-caption-key") || "";
      openLightbox(imgSrc, captionKey, btn);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  // 5. CENTRO DE SOPORTE / ASISTENTE DE DUDAS IA (SOLO PREGUNTAS PERTINENTES)
  const aiFab = document.getElementById("aiFab");
  const aiPanel = document.getElementById("aiPanel");
  const aiCloseBtn = document.getElementById("aiCloseBtn");
  const aiMessages = document.getElementById("aiMessages");
  const aiChips = document.getElementById("aiChips");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  let welcomeShown = false;

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function appendMessage(htmlText, sender) {
    if (!aiMessages) return;
    const msg = document.createElement("div");
    msg.className = `ai-msg ${sender === "user" ? "ai-msg-user" : "ai-msg-bot"}`;
    if (sender === "user") {
      msg.textContent = htmlText;
    } else {
      msg.innerHTML = htmlText;
    }
    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function getRelevantReply(rawQuery) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ca;
    const q = normalizeText(rawQuery);

    // Detección estricta de temas pertinentes a EMT International / Erasmus+
    const isHours = /(horari|horario|hora|obertura|apertura|secretaria|cita|tancat|cerrado|open|hours|zeit|orari)/i.test(q);
    const isLocation = /(ubicacio|ubicacion|adreca|direccion|on sou|donde|granollers|roger de flor|mapa|map|location|standort|sede|localizacao)/i.test(q);
    const isContact = /(contact|correu|correo|email|mail|telefon|telefono|trucar|llamar|instagram|insta|coordinacio|coordinacion|phone|kontakt|contatt)/i.test(q);
    const isDocs = /(document|pdf|guia|guide|learning agreement|acord|acuerdo|convocatoria|bases|requisit|beca|grant|stipend|borsa)/i.test(q);
    const isErasmusGeneral = /(erasmus|emt|mobilitat|movilidad|mobility|practiques|practicas|internship|stage|tirocin|estagio|europa|europe|ka1|institut|escola|treball)/i.test(q);

    if (isHours) return dict.ai_answers.horarios;
    if (isLocation) return dict.ai_answers.ubicacion;
    if (isContact) return dict.ai_answers.contacto;
    if (isDocs) return dict.ai_answers.documentacion;
    if (isErasmusGeneral) return dict.ai_answers.erasmus;

    // Si la pregunta no es pertinente al portal Erasmus+ / EMT, rechazar educadamente
    return dict.ai_offtopic;
  }

  function handleUserQuestion(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMessage(clean, "user");
    const reply = getRelevantReply(clean);
    setTimeout(() => {
      appendMessage(reply, "bot");
    }, 220);
  }

  function renderAssistantChips() {
    if (!aiChips) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ca;
    aiChips.innerHTML = "";
    (dict.ai_chips || []).forEach((chip) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ai-chip";
      btn.textContent = chip.label;
      btn.addEventListener("click", () => handleUserQuestion(chip.query));
      aiChips.appendChild(btn);
    });
  }

  function toggleAssistant(forceState) {
    if (!aiPanel || !aiFab) return;
    const shouldOpen = typeof forceState === "boolean" ? forceState : aiPanel.hidden;
    aiPanel.hidden = !shouldOpen;
    aiFab.setAttribute("aria-expanded", String(shouldOpen));

    if (shouldOpen) {
      if (!welcomeShown) {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ca;
        appendMessage(dict.ai_welcome, "bot");
        welcomeShown = true;
      }
      if (aiInput) aiInput.focus();
    }
  }

  if (aiFab) aiFab.addEventListener("click", () => toggleAssistant());
  if (aiCloseBtn) aiCloseBtn.addEventListener("click", () => toggleAssistant(false));

  if (aiForm && aiInput) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = aiInput.value;
      aiInput.value = "";
      handleUserQuestion(val);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (aiPanel && !aiPanel.hidden) toggleAssistant(false);
    }
  });

  if (langSelect) {
    langSelect.value = savedLang;
    langSelect.addEventListener("change", (e) => applyLanguage(e.target.value));
  }
  applyLanguage(savedLang);
});
