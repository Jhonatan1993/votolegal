import mongoose from 'mongoose';
import { Candidato } from '../models/Candidato';

export const seedData = [
  {
    _id: new mongoose.Types.ObjectId('65f1a2b3c4d5e6f7a8b90111'),
    nombre: 'Iván Cepeda Castro',
    partido: 'Pacto Histórico',
    foto_url: 'https://www.senado.gov.co/images/Fotos_Senadores_2022/ivan_cepeda.jpg',
    biografia: 'Filósofo y activista de derechos humanos de la Universidad de Lovaina. Lidera el Pacto Histórico promoviendo la reforma rural integral, la salud preventiva pública y la justicia social en territorios históricamente vulnerables.',
    programa_oficial_url: '/programas/programa_cepeda.pdf',
    propuestas: [
      {
        eje_id: 'economia',
        eje_nombre: 'Economía y Empleo',
        resumen_ejecutivo: 'Democratización del crédito agrario popular, catastro multipropósito y exenciones verdes para pequeños productores.',
        puntos_clave: [
          'Propone una transformación estructural de la economía y el agro colombiano mediante la democratización integral del crédito blando y subsidios directos a cooperativas agrarias y pequeños productores. Esto se complementará con la implementación acelerada de un catastro multipropósito de cobertura nacional, diseñado para gravar de forma justa y progresiva a los latifundios improductivos del país, incentivando así el uso eficiente y sostenible de la tierra, la soberanía alimentaria nacional y la generación de empleo digno en los territorios rurales.'
        ]
      },
      {
        eje_id: 'seguridad',
        eje_nombre: 'Seguridad',
        resumen_ejecutivo: 'Enfoque de Seguridad Humana integral y desarticulación financiera de redes de narcotráfico.',
        puntos_clave: [
          'Plantea un modelo de "Seguridad Humana" que prioriza la vida, el bienestar comunitario y el desarrollo social sobre el enfoque puramente militar tradicional. Se enfoca en desarticular a las bandas criminales atacando de manera frontal el lavado de activos mediante el fortalecimiento riguroso de la inteligencia financiera nacional, mientras que paralelamente se incrementa de forma masiva la inversión social del Estado, la presencia de infraestructura pública básica y el empleo juvenil en las regiones periféricas y zonas rurales marginadas históricamente por la violencia.'
        ]
      },
      {
        eje_id: 'justicia',
        eje_nombre: 'Justicia y Ley',
        resumen_ejecutivo: 'Fortalecimiento de juzgados de paz comunitarios, justicia restaurativa y fin al hacinamiento preventivo.',
        puntos_clave: [
          'Propone democratizar la administración de justicia penal mediante el fortalecimiento y financiación directa de los juzgados de paz comunitarios y las casas de justicia en los territorios periféricos. Promueve la adopción progresiva de esquemas de justicia restaurativa y social, implementando planes alternativos de penas que erradiquen progresivamente el hacinamiento carcelario, favoreciendo la resocialización comunitaria, la educación técnica obligatoria de los internos y el pago de penas con servicio de utilidad pública.'
        ]
      },
      {
        eje_id: 'salud',
        eje_nombre: 'Salud y Bienestar',
        resumen_ejecutivo: 'Sistema de salud público preventivo administrado directamente por el ADRES eliminando intermediarios.',
        puntos_clave: [
          'Plantea la eliminación de la intermediación financiera y administrativa de las EPS para que el Estado, a través de la entidad pública ADRES, pague de manera directa a clínicas, hospitales e IPS prestadoras de servicios. Su modelo se centra en la salud preventiva y familiar mediante la creación de equipos médicos oficiales permanentes que visiten periódicamente los hogares urbanos y rurales del país, garantizando estabilidad laboral digna, formalización contractual y salarios justos para el personal médico nacional.'
        ]
      },
      {
        eje_id: 'educacion',
        eje_nombre: 'Educación y Oportunidades',
        resumen_ejecutivo: 'Matrícula cero universal en educación superior pública e inversión satelital científica escolar.',
        puntos_clave: [
          'Garantizar la gratuidad universal (matrícula cero) en todas las universidades e instituciones públicas de educación superior del país de forma permanente e incondicional. Esto se respaldará duplicando el presupuesto nacional de ciencia y tecnología para el desarrollo de investigación satelital propia y garantizando conectividad digital a internet de alta velocidad gratuita para todas las escuelas públicas del territorio nacional.'
        ]
      },
      {
        eje_id: 'ambiente',
        eje_nombre: 'Medio Ambiente y Agro',
        resumen_ejecutivo: 'Declaración constitucional del agua como bien protegido y fondo verde para la conservación amazónica.',
        puntos_clave: [
          'Propone reformar la Constitución para declarar el agua como un bien común nacional de especial protección frente a megaproyectos de minería a gran escala y de fracturación hidráulica (Fracking). Además, impulsará la creación de un fondo internacional con financiamiento global destinado a la conservación de la selva amazónica, retribuyendo económicamente a las comunidades indígenas e interétnicas por su preservación activa y mitigación del cambio climático.'
        ]
      }
    ]
  },
  {
    _id: new mongoose.Types.ObjectId('65f1a2b3c4d5e6f7a8b90222'),
    nombre: 'Paloma Susana Valencia Laserna',
    partido: 'Centro Democrático',
    foto_url: 'https://www.segurilatam.com/wp-content/uploads/sites/5/2025/12/paloma-valencia-colombia-1200x630.jpg',
    biografia: 'Abogada constitucionalista de la Universidad de los Andes y Senadora de la República. Lidera la oposición defendiendo las libertades individuales, el libre mercado, la familia tradicional y el fortalecimiento militar.',
    programa_oficial_url: '/programas/programa_valencia.pdf',
    propuestas: [
      {
        eje_id: 'economia',
        eje_nombre: 'Economía y Empleo',
        resumen_ejecutivo: 'Reducción del impuesto de renta corporativo, digitalización en 24h y empleo juvenil flexible.',
        puntos_clave: [
          'Propone estimular la economía nacional mediante una fuerte reducción del impuesto de renta para empresas (llevándolo al 25%) para atraer inversión extranjera y fomentar la creación de empleo. Plantea la eliminación radical de trabas burocráticas digitalizando todo el proceso de registro empresarial en un plazo de 24 horas y promueve esquemas de flexibilidad laboral y contratación horaria para jóvenes sin experiencia.'
        ]
      },
      {
        eje_id: 'seguridad',
        eje_nombre: 'Seguridad',
        resumen_ejecutivo: 'Incremento del presupuesto de defensa militar y red cívica móvil de cooperantes ciudadanos.',
        puntos_clave: [
          'Impulsar un incremento de la seguridad nacional aumentando el presupuesto de defensa en un 1.5% adicional del PIB para adquirir tecnología táctica avanzada, drones de vigilancia y mejorar el equipamiento militar. Plantea integrar a la sociedad civil en la seguridad nacional mediante la creación de redes cívicas de cooperantes ciudadanos dotados de herramientas tecnológicas para denuncias seguras y un sistema nacional de recompensas.'
        ]
      },
      {
        eje_id: 'justicia',
        eje_nombre: 'Justicia y Ley',
        resumen_ejecutivo: 'Unificación judicial en una Corte Única y cadena perpetua para corruptos y violadores.',
        puntos_clave: [
          'Reforma a la justicia centrada en unificar las altas cortes colombianas en un único Tribunal Supremo de Justicia para erradicar el choque de trenes constitucional y acelerar los fallos judiciales. Propone endurecer severamente la legislación mediante el establecimiento de la cadena perpetua efectiva y sin beneficios judiciales para violadores de menores de edad y funcionarios públicos hallados culpables de corrupción administrativa.'
        ]
      },
      {
        eje_id: 'salud',
        eje_nombre: 'Salud y Bienestar',
        resumen_ejecutivo: 'Modelo mixto de libre elección de EPS con transferencias atadas a satisfacción del paciente.',
        puntos_clave: [
          'Defiende un sistema de salud mixto donde los ciudadanos tengan libertad absoluta para elegir su asegurador (público o privado). Propone condicionar las tarifas y transferencias a las EPS de acuerdo con un índice de satisfacción obligatoriamente evaluado por los pacientes, integrando un programa intensivo de telemedicina especializada obligatoria y cobertura satelital para las zonas más apartadas de la geografía nacional.'
        ]
      },
      {
        eje_id: 'educacion',
        eje_nombre: 'Educación y Oportunidades',
        resumen_ejecutivo: 'Bono escolar voucher de libre elección en colegios privados y bachillerato técnico industrial.',
        puntos_clave: [
          'Implementar el modelo de "Bono Escolar" o voucher educativo, mediante el cual el Estado subsidia directamente a las familias de menores ingresos para que elijan libremente la educación de sus hijos en colegios privados de alta calidad. Asimismo, propone una reestructuración del bachillerato público para capacitar de forma técnica y obligatoria a los estudiantes en áreas de alta demanda industrial y tecnológica.'
        ]
      },
      {
        eje_id: 'ambiente',
        eje_nombre: 'Medio Ambiente y Agro',
        resumen_ejecutivo: 'Aspersión aérea molecular segura y reforestación de cuencas financiada con bonos de carbono.',
        puntos_clave: [
          'Propone reactivar de forma controlada la aspersión aérea de cultivos ilícitos utilizando biotecnología molecular de última generación que no afecte la salud de las personas ni la fertilidad del suelo circundante. Adicionalmente, creará una plataforma nacional de comercio de bonos de carbono para financiar la reforestación privada y voluntaria de cuencas de ríos y áreas deforestadas en el país.'
        ]
      }
    ]
  },
  {
    _id: new mongoose.Types.ObjectId('65f1a2b3c4d5e6f7a8b90333'),
    nombre: 'Abelardo Gabriel de la Espriella',
    partido: 'Defensores de la Patria',
    foto_url: 'https://colombiacheck.s3.us-east-2.amazonaws.com/colcheck/s3fs-public/2019-03/Perfil%20abelardo%20de%20la%20espriella.jpg',
    biografia: 'Abogado penalista, autor y conferencista. Funda el movimiento Defensores de la Patria con una visión de derecha conservadora centrada en la mano firme, la seguridad de asalto y la desregulación económica extrema.',
    programa_oficial_url: '/programas/programa_espriella.pdf',
    propuestas: [
      {
        eje_id: 'economia',
        eje_nombre: 'Economía y Empleo',
        resumen_ejecutivo: 'Desregulación tributaria extrema, flexibilización laboral y exención de renta a multinacionales.',
        puntos_clave: [
          'Propugna por un modelo económico de libre mercado agresivo, mediante la exención total del impuesto de renta durante los primeros cinco años para las multinacionales que decidan instalar plantas productivas en territorio nacional y garanticen la creación de más de 500 empleos formales estables. Defiende la reducción de cargas laborales no salariales y la flexibilización de contratos para dinamizar la contratación empresarial.'
        ]
      },
      {
        eje_id: 'seguridad',
        eje_nombre: 'Seguridad',
        resumen_ejecutivo: 'Militarización urbana estratégica, desarme integral preventivo y megacárceles de aislamiento.',
        puntos_clave: [
          'Plantea una doctrina de seguridad de mano dura absoluta. Propone la militarización inmediata y patrullaje conjunto permanente del Ejército y la Policía en las principales urbes para recuperar el orden público, el desarme total preventivo y la construcción de megacárceles de aislamiento y máxima seguridad en zonas despobladas del país, dotadas de tecnología inhibidora de telecomunicaciones para incomunicar totalmente a cabecillas criminales.'
        ]
      },
      {
        eje_id: 'justicia',
        eje_nombre: 'Justicia y Ley',
        resumen_ejecutivo: 'Corte suprema meritocrática unificada, juicios express de 72h y trabajo carcelario obligatorio.',
        puntos_clave: [
          'Reforma constitucional para unificar las altas cortes en un único Tribunal Supremo con magistrados elegidos de forma meritocrática y apolítica. Propone instaurar juicios express presenciales en flagrancia con sentencia definitiva en un plazo máximo de 72 horas para delitos comunes y establecer de manera obligatoria el trabajo físico productivo y autofinanciado para todos los reclusos del país.'
        ]
      },
      {
        eje_id: 'salud',
        eje_nombre: 'Salud y Bienestar',
        resumen_ejecutivo: 'Privatización concesionada de la red hospitalaria pública y seguros médicos de mercado subsidiados.',
        puntos_clave: [
          'Propone la privatización concesionada de la administración de la red de hospitales y clínicas del sector público, delegando su operación en corporaciones internacionales de salud con altos estándares de eficiencia administrativa. Los sectores vulnerables recibirán un seguro médico privado subsidiado por el Estado, erradicando los retrasos de atención médica especializada mediante competencia de mercado.'
        ]
      },
      {
        eje_id: 'educacion',
        eje_nombre: 'Educación y Oportunidades',
        resumen_ejecutivo: 'Restablecimiento de valores cívico-morales y becas universitarias exclusivas por mérito en STEM.',
        puntos_clave: [
          'Plantea una reforma curricular de la educación básica centrada en el restablecimiento obligatorio de materias cívicas tradicionales, moralidad, historia patria y disciplina estricta de comportamiento. En la educación superior, propone reorientar los subsidios públicos y créditos del Estado exclusivamente hacia becas completas por riguroso mérito académico para estudiantes de ingenierías, matemáticas y ciencias exactas.'
        ]
      },
      {
        eje_id: 'ambiente',
        eje_nombre: 'Medio Ambiente y Agro',
        resumen_ejecutivo: 'Explotación de yacimientos mediante Fracking industrial regulado e inversión vial integral.',
        puntos_clave: [
          'Promueve la autosuficiencia energética nacional mediante el desarrollo y explotación masiva de yacimientos no convencionales de hidrocarburos utilizando la técnica de fracturación hidráulica (Fracking) regulada bajo estándares industriales internacionales. Los recursos y regalías provenientes de esta explotación se destinarán en su totalidad al financiamiento de la pavimentación y doble calzada vial regional en todo el país.'
        ]
      }
    ]
  },
  {
    _id: new mongoose.Types.ObjectId('65f1a2b3c4d5e6f7a8b90444'),
    nombre: 'Claudia Nayibe López Hernández',
    partido: 'Con Claudia Imparables',
    foto_url: 'https://bogota.gov.co/sites/default/files/styles/1050px/public/2021-08/foto-claudia-lopez-alcaldesa.jpeg',
    biografia: 'Ex-alcaldesa mayor de Bogotá y activista anticorrupción. Su propuesta busca unificar esfuerzos nacionales alrededor de la gratuidad universitaria, el transporte limpio y la descentralización regional.',
    programa_oficial_url: '/programas/programa_lopez.pdf',
    propuestas: [
      {
        eje_id: 'economia',
        eje_nombre: 'Economía y Empleo',
        resumen_ejecutivo: 'Subsidio directo y cofinanciación a microempresas, exenciones verdes y ecoturismo regional.',
        puntos_clave: [
          'Propone dinamizar el empleo nacional brindando apoyo financiero directo del Estado a las micro y pequeñas empresas mediante fondos de cofinanciación sin tasas de interés e incentivos de nómina. Impulsará el desarrollo económico sostenible mediante exenciones tributarias específicas para cooperativas dedicadas al reciclaje e industrialización verde y el fomento del ecoturismo regional estructurado y descentralizado.'
        ]
      },
      {
        eje_id: 'seguridad',
        eje_nombre: 'Seguridad',
        resumen_ejecutivo: 'Fuerza de policía comunitaria de proximidad vecinal, videovigilancia con IA y desarme metropolitano.',
        puntos_clave: [
          'Propone reformar el esquema policial nacional transitando hacia una policía comunitaria vecinal de proximidad enfocada en mediación de conflictos de convivencia diaria. Este modelo se respaldará en la instalación de cámaras de seguridad urbanas integradas con inteligencia artificial para la prevención de hurtos en tiempo real, combinado con programas masivos y sistemáticos de desarme de armas blancas y de fuego en el transporte público.'
        ]
      },
      {
        eje_id: 'justicia',
        eje_nombre: 'Justicia y Ley',
        resumen_ejecutivo: 'Juzgados virtuales inmediatos de violencia intrafamiliar y prisiones de formación resocializadora.',
        puntos_clave: [
          'Creación de una red de juzgados locales virtuales de atención inmediata y comisarías de familia digitales para tramitar y judicializar denuncias de violencia de género e intrafamiliar en tiempo récord con protección integral a la víctima. Su política penitenciaria enfocará la totalidad de las cárceles en centros de educación técnica avanzada y resocialización industrial obligatoria para la inserción laboral efectiva de los internos.'
        ]
      },
      {
        eje_id: 'salud',
        eje_nombre: 'Salud y Bienestar',
        resumen_ejecutivo: 'Creación de red nacional CAPS, dignificación del personal médico y atención de salud mental.',
        puntos_clave: [
          'Plantea consolidar una red de Centros de Atención Primaria Integral (CAPS) públicos a nivel nacional para descongestionar las urgencias hospitalarias y garantizar consulta general al instante de forma gratuita. Propone la dignificación laboral y formalización contractual de todo el personal médico de la red pública e implementará programas de salud mental con psicólogos profesionales permanentes en colegios públicos del país.'
        ]
      },
      {
        eje_id: 'educacion',
        eje_nombre: 'Educación y Oportunidades',
        resumen_ejecutivo: 'Beca universal nacional Jóvenes a la U, jornada única escolar STEM y ciudadelas universitarias.',
        puntos_clave: [
          'Garantizar la continuidad del exitoso programa de becas "Jóvenes a la U" expandiéndolo a escala nacional con financiamiento directo del presupuesto general de la República, cubriendo el 100% de la matrícula y sostenimiento a estudiantes vulnerables. Propone la construcción de ciudadelas universitarias regionales y la implementación de la jornada escolar única enfocada en disciplinas STEM.'
        ]
      },
      {
        eje_id: 'ambiente',
        eje_nombre: 'Medio Ambiente y Agro',
        resumen_ejecutivo: 'Fondo de Transición Energética de 5 billones, prohibición de Fracking e impuestos verdes.',
        puntos_clave: [
          'Propone la prohibición absoluta por ley del Fracking y de la minería en ecosistemas estratégicos, impulsando una transición ecológica acelerada financiada a través de un Fondo Soberano de Transición Energética dotado inicialmente con 5 billones de pesos públicos. Implementará impuestos verdes rigurosos sobre plásticos de un solo uso y las emisiones de carbono industriales.'
        ]
      }
    ]
  },
  {
    _id: new mongoose.Types.ObjectId('65f1a2b3c4d5e6f7a8b90666'),
    nombre: 'Luis Gilberto Murillo Urrutia',
    partido: 'La Oportunidad es Colombia',
    foto_url: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/20240521_posesi%C3%B3n_canciller_Murillo-Joel_Gonz%C3%A1lez1536_%28Cropped%29.jpg',
    biografia: 'Ingeniero de minas de la Universidad Estatal de Moscú y ex-Canciller de la República. Lidera el movimiento La Oportunidad es Colombia con una agenda enfocada en la bioeconomía, la inclusión social de minorías étnicas y la diplomacia ambiental internacional.',
    programa_oficial_url: '/programas/programa_murillo.pdf',
    propuestas: [
      {
        eje_id: 'economia',
        eje_nombre: 'Economía y Empleo',
        resumen_ejecutivo: 'Economía verde regional, transición productiva bioeconómica e inclusión laboral de minorías.',
        puntos_clave: [
          'Propone dinamizar el desarrollo nacional impulsando una transición hacia una economía verde y circular, centrada en el biocomercio de alto valor y en el ecoturismo científico en regiones de alta biodiversidad. Su plan contempla subsidios específicos y capacitación técnica gratuita en tecnologías verdes para jóvenes y minorías étnicas, combinando incentivos tributarios para empresas que creen empleos formales en zonas de posconflicto.'
        ]
      },
      {
        eje_id: 'seguridad',
        eje_nombre: 'Seguridad',
        resumen_ejecutivo: 'Seguridad territorial descentralizada, inteligencia estratégica rural e inversión social preventiva.',
        puntos_clave: [
          'Su modelo de seguridad adopta una perspectiva de prevención integral mediante la inversión masiva en infraestructura social, educación avanzada y oportunidades de empleo en territorios vulnerables. Propone un esquema de seguridad territorial coordinada, fortaleciendo la inteligencia policial y el análisis de datos de la policía rural para desmantelar grupos armados y combatir el crimen organizado de forma localizada.'
        ]
      },
      {
        eje_id: 'justicia',
        eje_nombre: 'Justicia y Ley',
        resumen_ejecutivo: 'Reforma integral para descongestión judicial digital y defensorías locales descentralizadas.',
        puntos_clave: [
          'Plantea una reforma judicial integral orientada a la descongestión y digitalización absoluta de los despachos judiciales. Propone fortalecer y ampliar la presencia física y tecnológica de la Defensoría del Pueblo y de los juzgados locales virtuales en municipios periféricos, garantizando un acceso equitativo e inmediato a la justicia para las poblaciones vulnerables y víctimas del conflicto.'
        ]
      },
      {
        eje_id: 'salud',
        eje_nombre: 'Salud y Bienestar',
        resumen_ejecutivo: 'Atención médica intercultural descentralizada y red de soporte de telemedicina satelital rural.',
        puntos_clave: [
          'Propone descentralizar el sistema de salud implementando un modelo mixto con un fuerte enfoque en atención médica preventiva e intercultural en las regiones marginadas del Pacífico y la Amazonía. Implementará una red nacional de telemedicina satelital con soporte de especialistas para hospitales públicos de nivel uno y formalizará contractualmente las condiciones salariales de los trabajadores de la salud.'
        ]
      },
      {
        eje_id: 'educacion',
        eje_nombre: 'Educación y Oportunidades',
        resumen_ejecutivo: 'Bilingüismo nacional obligatorio, Universidad de la Biodiversidad e infraestructura digital rural.',
        puntos_clave: [
          'Establecer un programa obligatorio de bilingüismo en la educación pública básica y media a nivel nacional, complementado con la creación de la Universidad Nacional de la Biodiversidad en la región del Pacífico. Su propuesta garantiza la financiación estatal completa para infraestructura digital de conectividad a internet satelital gratuito en el 100% de las escuelas públicas rurales del país.'
        ]
      },
      {
        eje_id: 'ambiente',
        eje_nombre: 'Medio Ambiente y Agro',
        resumen_ejecutivo: 'Transición energética limpia, bonos de carbono para preservación y Acuerdo de Escazú activo.',
        puntos_clave: [
          'Defiende una transición energética gradual y responsable hacia fuentes eólicas, solares y de biomasa, respetando estrictamente las consultas previas con comunidades étnicas. Impulsará el mercado nacional de bonos de carbono forestal para retribuir a familias guardabosques de selva húmeda y garantizará la aplicación rigurosa de los estándares del Acuerdo de Escazú para proteger a líderes ambientales.'
        ]
      }
    ]
  },
  {
    _id: new mongoose.Types.ObjectId('65f1a2b3c4d5e6f7a8b90555'),
    nombre: 'Sergio Fajardo Valderrama',
    partido: 'Dignidad & Compromiso',
    foto_url: 'https://sac.org.co/wp-content/uploads/2021/11/Fajardob.jpg',
    biografia: 'Matemático de la Universidad de los Andes y ex-gobernador de Antioquia. Centra su programa de gobierno bajo la premisa de que "la educación es el motor del cambio", combatiendo la corrupción mediante la transparencia.',
    programa_oficial_url: '/programas/programa_fajardo.pdf',
    propuestas: [
      {
        eje_id: 'economia',
        eje_nombre: 'Economía y Empleo',
        resumen_ejecutivo: 'Capital semilla de 2 billones para startups de bioeconomía y laboratorios de innovación rural.',
        puntos_clave: [
          'Propone reactivar el desarrollo productivo nacional incentivando la bioeconomía y la economía del conocimiento mediante la creación de un fondo estatal de capital semilla de 2 billones de pesos dirigido exclusivamente a startups tecnológicas y agroecológicas. Promoverá la descentralización económica instalando laboratorios de innovación científica y desarrollo tecnológico en zonas de desarrollo rural.'
        ]
      },
      {
        eje_id: 'seguridad',
        eje_nombre: 'Seguridad',
        resumen_ejecutivo: 'Construcción de Parques Educativos comunitarios de prevención y analítica delictiva de IA.',
        puntos_clave: [
          'Su estrategia de seguridad articula la prevención social de la violencia con la eficacia operativa de la fuerza pública. Propone erradicar el reclutamiento delictivo juvenil construyendo redes de Parques Educativos e infraestructuras culturales de acceso gratuito en comunas vulnerables, respaldado con el uso estratégico de software de analítica predictiva de delitos y tecnología táctica no letal.'
        ]
      },
      {
        eje_id: 'justicia',
        eje_nombre: 'Justicia y Ley',
        resumen_ejecutivo: 'Independencia presupuestal judicial indexada al PIB, digitalización total y concursos de méritos.',
        puntos_clave: [
          'Garantizar una total independencia presupuestal y financiera para la Rama Judicial (fijando un porcentaje fijo anual del PIB para su funcionamiento) para evitar presiones políticas. Propone la digitalización del 100% de los procesos judiciales del país para acabar con la lentitud procesal y establecer la obligatoriedad del concurso de méritos blindado para el nombramiento de fiscales y jueces territoriales.'
        ]
      },
      {
        eje_id: 'salud',
        eje_nombre: 'Salud y Bienestar',
        resumen_ejecutivo: 'Expedición de Historia Clínica Única Digital interoperable y pagos ligados a prevención familiar.',
        puntos_clave: [
          'Plantea revolucionar la gestión de la salud implementando a nivel nacional la Historia Clínica Única Digital interoperable entre todas las IPS públicas y privadas del país, reduciendo al mínimo los trámites médicos. Propone un modelo de financiamiento mixto donde las tarifas y bonificaciones a los prestadores se calculen estrictamente con base en metas cumplidas de prevención médica comunitaria.'
        ]
      },
      {
        eje_id: 'educacion',
        eje_nombre: 'Educación y Oportunidades',
        resumen_ejecutivo: 'Presupuesto de ciencia al 1.5% PIB, Universidad Digital Nacional y maestrías gratuitas de docencia.',
        puntos_clave: [
          'Defiende la educación como el motor primordial de la transformación social del país. Propone elevar la inversión pública en ciencia, tecnología e innovación al 1.5% del PIB nacional, fundar la Universidad Digital Nacional de carácter gratuito e interactivo para ampliar la cobertura rural y financiar maestrías gratuitas y de alta calidad para más de 50,000 docentes del sector oficial.'
        ]
      },
      {
        eje_id: 'ambiente',
        eje_nombre: 'Medio Ambiente y Agro',
        resumen_ejecutivo: 'Descarbonización gradual productiva, autogeneración solar comunitaria y protección de páramos.',
        puntos_clave: [
          'Plantea una transición ecológica planeada e inteligente para la descarbonización gradual de la matriz productiva del país, subsidiando proyectos comunitarios de autogeneración de energía solar y eólica descentralizada. Propone la delimitación técnica definitiva e inmodificable y la protección jurídica absoluta y permanente de todos los páramos y cuencas hídricas del país.'
        ]
      }
    ]
  }
];

export const seedCandidatos = async () => {
  try {
    console.log('[Seeder] Conectando a la base de datos para sembrado...');
    
    // Limpiar coleccion candidatos
    await Candidato.deleteMany({});
    console.log('[Seeder] Coleccion de candidatos vaciada con exito.');

    // Insertar registros oficiales
    await Candidato.insertMany(seedData);
    console.log(`[Seeder] ¡${seedData.length} Candidatos oficiales registrados con exito en MongoDB!`);
  } catch (error) {
    console.error('[Seeder Error] Error al sembrar los candidatos presidenciales:', error);
    throw error;
  }
};

// Si el script se ejecuta directamente de forma aislada
if (require.main === module) {
  const mongodbUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/votolegal';
  mongoose.connect(mongodbUri)
    .then(async () => {
      await seedCandidatos();
      await mongoose.connection.close();
      console.log('[Seeder] Conexion de Mongoose cerrada. Proceso completado.');
    })
    .catch((err) => {
      console.error('[Seeder Error] Fallo catastrofico en script aislado:', err);
    });
}
