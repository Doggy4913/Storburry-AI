/* ========================================
   STROBURRY IA - JAVASCRIPT
   Complete AI Assistant with Calculator & Formulas
   ======================================== */

// ========================================
// GLOBAL STATE
// ========================================

const STATE = {
    currentLanguage: 'es',
    currentSpecialty: 'general',
    currentMode: 'internet',
    isDarkMode: true,
    isAdminActive: false,
    blockedWords: [],
    learnedData: {},
    chatHistory: [],
    adminCode: 'Odie260181'
};

// ========================================
// TRANSLATIONS
// ========================================

const TRANSLATIONS = {
    es: {
        general: 'Chat General',
        science: 'Ciencia',
        math: 'Matemáticas',
        technology: 'Tecnología',
        ai: 'IA',
        education: 'Educación',
        travel: 'Viajes',
        news: 'Noticias',
        physics: 'Física',
        biology: 'Biología',
        chemistry: 'Química',
        medicine: 'Medicina',
        astronomy: 'Astronomía',
        weather: 'Clima',
        algebra: 'Álgebra',
        geometry: 'Geometría',
        calculus: 'Cálculo',
        statistics: 'Estadística',
        programming: 'Programación',
        mode: 'Modo',
        language: 'Idioma',
        admin: 'Admin',
        activateAdmin: 'Activar Admin',
        adminActive: '¡Modo admin activado!',
        teachStroburry: 'Enseñar a Stroburry',
        blockWords: 'Bloquear Palabras',
        memory: 'Memoria',
        darkMode: 'Modo Oscuro',
        clearChat: 'Limpiar Chat',
        downloadChat: 'Descargar Chat',
        ready: 'Listo',
        welcomeTitle: '¡Bienvenido a Stroburry IA!',
        welcomeMessage: 'Tu asistente inteligente con calculadora científica, 100 fórmulas, y conexión a internet.',
        calcFeature: 'Calculadora Científica',
        formulasFeature: '100 Fórmulas',
        internetFeature: 'Modo Internet',
        multiLang: '5 Idiomas',
        inputPlaceholder: 'Escribe tu mensaje...',
        hint1: 'Ej: "sqrt(144)", "¿Qué es E=mc²?", "2x + 5 = 15"',
        loading: 'Procesando...',
        teach: 'Enseñar',
        add: 'Agregar',
        viewBlocked: 'Ver Bloqueadas',
        clearBlocked: 'Limpiar Bloqueadas',
        saveMemory: 'Guardar Memoria',
        clearMemory: 'Limpiar Memoria',
        exportMemory: 'Exportar Memoria',
        importMemory: 'Importar Memoria',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Modo Internet',
        adminCode: 'Ingresa código admin...',
        teachQuestion: 'Pregunta (ej: capital de méxico)',
        teachAnswer: 'Respuesta (ej: Ciudad de México)',
        blockWord: 'Agregar palabra bloqueada...'
    },
    en: {
        general: 'General Chat',
        science: 'Science',
        math: 'Mathematics',
        technology: 'Technology',
        ai: 'AI',
        education: 'Education',
        travel: 'Travel',
        news: 'News',
        physics: 'Physics',
        biology: 'Biology',
        chemistry: 'Chemistry',
        medicine: 'Medicine',
        astronomy: 'Astronomy',
        weather: 'Weather',
        algebra: 'Algebra',
        geometry: 'Geometry',
        calculus: 'Calculus',
        statistics: 'Statistics',
        programming: 'Programming',
        mode: 'Mode',
        language: 'Language',
        admin: 'Admin',
        activateAdmin: 'Activate Admin',
        adminActive: 'Admin mode activated!',
        teachStroburry: 'Teach Stroburry',
        blockWords: 'Block Words',
        memory: 'Memory',
        darkMode: 'Dark Mode',
        clearChat: 'Clear Chat',
        downloadChat: 'Download Chat',
        ready: 'Ready',
        welcomeTitle: 'Welcome to Stroburry IA!',
        welcomeMessage: 'Your intelligent assistant with scientific calculator, 100 formulas, and internet connection.',
        calcFeature: 'Scientific Calculator',
        formulasFeature: '100 Formulas',
        internetFeature: 'Internet Mode',
        multiLang: '5 Languages',
        inputPlaceholder: 'Type your message...',
        hint1: 'Ex: "sqrt(144)", "What is E=mc²?", "2x + 5 = 15"',
        loading: 'Processing...',
        teach: 'Teach',
        add: 'Add',
        viewBlocked: 'View Blocked',
        clearBlocked: 'Clear Blocked',
        saveMemory: 'Save Memory',
        clearMemory: 'Clear Memory',
        exportMemory: 'Export Memory',
        importMemory: 'Import Memory',
        internet: 'INTERNET (Wikipedia/Weather/Time)',
        offline: 'Offline + Internet Mode',
        adminCode: 'Enter admin code...',
        teachQuestion: 'Question (ex: capital of mexico)',
        teachAnswer: 'Answer (ex: Mexico City)',
        blockWord: 'Add blocked word...'
    },
    fr: {
        general: 'Chat Général',
        science: 'Science',
        math: 'Mathématiques',
        technology: 'Technologie',
        ai: 'IA',
        education: 'Éducation',
        travel: 'Voyage',
        news: 'Actualités',
        physics: 'Physique',
        biology: 'Biologie',
        chemistry: 'Chimie',
        medicine: 'Médecine',
        astronomy: 'Astronomie',
        weather: 'Météo',
        algebra: 'Algèbre',
        geometry: 'Géométrie',
        calculus: 'Calcul',
        statistics: 'Statistiques',
        programming: 'Programmation',
        mode: 'Mode',
        language: 'Langue',
        admin: 'Admin',
        activateAdmin: 'Activer Admin',
        adminActive: 'Mode admin activé!',
        teachStroburry: 'Enseigner à Stroburry',
        blockWords: 'Bloquer des Mots',
        memory: 'Mémoire',
        darkMode: 'Mode Sombre',
        clearChat: 'Effacer Chat',
        downloadChat: 'Télécharger Chat',
        ready: 'Prêt',
        welcomeTitle: 'Bienvenue à Stroburry IA!',
        welcomeMessage: 'Votre assistant intelligent avec calculatrice scientifique, 100 formules et connexion internet.',
        calcFeature: 'Calculatrice Scientifique',
        formulasFeature: '100 Formules',
        internetFeature: 'Mode Internet',
        multiLang: '5 Langues',
        inputPlaceholder: 'Tapez votre message...',
        hint1: 'Ex: "sqrt(144)", "Qu\'est-ce que E=mc²?", "2x + 5 = 15"',
        loading: 'Traitement...',
        teach: 'Enseigner',
        add: 'Ajouter',
        viewBlocked: 'Voir Bloqués',
        clearBlocked: 'Effacer Bloqués',
        saveMemory: 'Sauvegarder Mémoire',
        clearMemory: 'Effacer Mémoire',
        exportMemory: 'Exporter Mémoire',
        importMemory: 'Importer Mémoire',
        internet: 'INTERNET (Wikipedia/Météo/Heure)',
        offline: 'Offline + Mode Internet',
        adminCode: 'Entrez le code admin...',
        teachQuestion: 'Question (ex: capitale du mexique)',
        teachAnswer: 'Réponse (ex: Mexico)',
        blockWord: 'Ajouter mot bloqué...'
    },
    de: {
        general: 'Allgemeiner Chat',
        science: 'Wissenschaft',
        math: 'Mathematik',
        technology: 'Technologie',
        ai: 'KI',
        education: 'Bildung',
        travel: 'Reisen',
        news: 'Nachrichten',
        physics: 'Physik',
        biology: 'Biologie',
        chemistry: 'Chemie',
        medicine: 'Medizin',
        astronomy: 'Astronomie',
        weather: 'Wetter',
        algebra: 'Algebra',
        geometry: 'Geometrie',
        calculus: 'Kalkül',
        statistics: 'Statistik',
        programming: 'Programmierung',
        mode: 'Modus',
        language: 'Sprache',
        admin: 'Admin',
        activateAdmin: 'Admin Aktivieren',
        adminActive: 'Admin-Modus aktiviert!',
        teachStroburry: 'Stroburry Beibringen',
        blockWords: 'Wörter Blockieren',
        memory: 'Speicher',
        darkMode: 'Dunkler Modus',
        clearChat: 'Chat Löschen',
        downloadChat: 'Chat Herunterladen',
        ready: 'Bereit',
        welcomeTitle: 'Willkommen bei Stroburry IA!',
        welcomeMessage: 'Ihr intelligenter Assistent mit wissenschaftlichem Taschenrechner, 100 Formeln und Internetverbindung.',
        calcFeature: 'Wissenschaftlicher Rechner',
        formulasFeature: '100 Formeln',
        internetFeature: 'Internet-Modus',
        multiLang: '5 Sprachen',
        inputPlaceholder: 'Nachricht eingeben...',
        hint1: 'z.B.: "sqrt(144)", "Was ist E=mc²?", "2x + 5 = 15"',
        loading: 'Verarbeitung...',
        teach: 'Lehren',
        add: 'Hinzufügen',
        viewBlocked: 'Blockierte Anzeigen',
        clearBlocked: 'Blockierte Löschen',
        saveMemory: 'Speicher Sichern',
        clearMemory: 'Speicher Löschen',
        exportMemory: 'Speicher Exportieren',
        importMemory: 'Speicher Importieren',
        internet: 'INTERNET (Wikipedia/Wetter/Zeit)',
        offline: 'Offline + Internet-Modus',
        adminCode: 'Admin-Code eingeben...',
        teachQuestion: 'Frage (z.B.: Hauptstadt von Mexiko)',
        teachAnswer: 'Antwort (z.B.: Mexiko-Stadt)',
        blockWord: 'Blockiertes Wort hinzufügen...'
    },
    ko: {
        general: '일반 채팅',
        science: '과학',
        math: '수학',
        technology: '기술',
        ai: 'AI',
        education: '교육',
        travel: '여행',
        news: '뉴스',
        physics: '물리학',
        biology: '생물학',
        chemistry: '화학',
        medicine: '의학',
        astronomy: '천문학',
        weather: '날씨',
        algebra: '대수학',
        geometry: '기하학',
        calculus: '미적분',
        statistics: '통계',
        programming: '프로그래밍',
        mode: '모드',
        language: '언어',
        admin: '관리자',
        activateAdmin: '관리자 활성화',
        adminActive: '관리자 모드 활성화!',
        teachStroburry: 'Stroburry 가르치기',
        blockWords: '단어 차단',
        memory: '메모리',
        darkMode: '다크 모드',
        clearChat: '채팅 지우기',
        downloadChat: '채팅 다운로드',
        ready: '준비됨',
        welcomeTitle: 'Stroburry IA에 오신 것을 환영합니다!',
        welcomeMessage: '과학 계산기, 100개의 공식, 인터넷 연결을 갖춘 지능형 어시스턴트입니다.',
        calcFeature: '과학 계산기',
        formulasFeature: '100개 공식',
        internetFeature: '인터넷 모드',
        multiLang: '5개 언어',
        inputPlaceholder: '메시지를 입력하세요...',
        hint1: '예: "sqrt(144)", "E=mc²이란?", "2x + 5 = 15"',
        loading: '처리 중...',
        teach: '가르치기',
        add: '추가',
        viewBlocked: '차단된 보기',
        clearBlocked: '차단 지우기',
        saveMemory: '메모리 저장',
        clearMemory: '메모리 지우기',
        exportMemory: '메모리 내보내기',
        importMemory: '메모리 가져오기',
        internet: '인터넷 (Wikipedia/날씨/시간)',
        offline: '오프라인 + 인터넷 모드',
        adminCode: '관리자 코드 입력...',
        teachQuestion: '질문 (예: 멕시코 수도)',
        teachAnswer: '답변 (예: 멕시코시티)',
        blockWord: '차단 단어 추가...'
    }
};

// ========================================
// 100 FORMULAS DATABASE
// ========================================

const FORMULAS = {
    // Physics Formulas (50)
    physics: [
        { name: 'Energía Cinética', formula: 'E = (1/2)mv²', description: 'Energía de un objeto en movimiento', category: 'Mecánica' },
        { name: 'Energía Potencial', formula: 'E = mgh', description: 'Energía debido a la posición', category: 'Mecánica' },
        { name: 'Segunda Ley de Newton', formula: 'F = ma', description: 'Fuerza = masa × aceleración', category: 'Mecánica' },
        { name: 'Trabajo', formula: 'W = Fd', description: 'Trabajo = fuerza × distancia', category: 'Mecánica' },
        { name: 'Potencia', formula: 'P = W/t', description: 'Potencia = trabajo / tiempo', category: 'Mecánica' },
        { name: 'Momento', formula: 'p = mv', description: 'Momento = masa × velocidad', category: 'Mecánica' },
        { name: 'Ley de Gravitación Universal', formula: 'F = G(m₁m₂)/r²', description: 'Fuerza gravitacional entre dos masas', category: 'Mecánica' },
        { name: 'Velocidad', formula: 'v = d/t', description: 'Velocidad = distancia / tiempo', category: 'Cinemática' },
        { name: 'Aceleración', formula: 'a = Δv/Δt', description: 'Cambio de velocidad en el tiempo', category: 'Cinemática' },
        { name: 'Ecuación de Movimiento', formula: 'd = v₀t + (1/2)at²', description: 'Distancia con aceleración constante', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad Final', formula: 'v = v₀ + at', description: 'Velocidad final con aceleración', category: 'Cinemática' },
        { name: 'Ecuación de Velocidad-Distancia', formula: 'v² = v₀² + 2ad', description: 'Relación velocidad-distancia', category: 'Cinemática' },
        { name: 'Densidad', formula: 'ρ = m/V', description: 'Densidad = masa / volumen', category: 'Mecánica' },
        { name: 'Presión', formula: 'P = F/A', description: 'Presión = fuerza / área', category: 'Fluidos' },
        { name: 'Ley de Hooke', formula: 'F = -kx', description: 'Fuerza de un resorte', category: 'Mecánica' },
        { name: 'Impulso', formula: 'J = FΔt', description: 'Impulso = fuerza × tiempo', category: 'Mecánica' },
        { name: 'Energía de Einstein', formula: 'E = mc²', description: 'Equivalencia masa-energía', category: 'Relatividad' },
        { name: 'Ley de Coulomb', formula: 'F = k(q₁q₂)/r²', description: 'Fuerza electrostática', category: 'Electromagnetismo' },
        { name: 'Ley de Ohm', formula: 'V = IR', description: 'Voltaje = corriente × resistencia', category: 'Electricidad' },
        { name: 'Potencia Eléctrica', formula: 'P = VI', description: 'Potencia = voltaje × corriente', category: 'Electricidad' },
        { name: 'Energía Eléctrica', formula: 'E = Pt', description: 'Energía = potencia × tiempo', category: 'Electricidad' },
        { name: 'Resistencias en Serie', formula: 'R_total = R₁ + R₂ + R₃...', description: 'Resistencia total en serie', category: 'Electricidad' },
        { name: 'Resistencias en Paralelo', formula: '1/R_total = 1/R₁ + 1/R₂ + 1/R₃...', description: 'Resistencia total en paralelo', category: 'Electricidad' },
        { name: 'Campo Eléctrico', formula: 'E = F/q', description: 'Campo eléctrico = fuerza / carga', category: 'Electromagnetismo' },
        { name: 'Capacitancia', formula: 'C = Q/V', description: 'Capacitancia = carga / voltaje', category: 'Electricidad' },
        { name: 'Energía en Capacitor', formula: 'E = (1/2)CV²', description: 'Energía almacenada en capacitor', category: 'Electricidad' },
        { name: 'Frecuencia', formula: 'f = 1/T', description: 'Frecuencia = 1 / período', category: 'Ondas' },
        { name: 'Velocidad de Onda', formula: 'v = fλ', description: 'Velocidad = frecuencia × longitud de onda', category: 'Ondas' },
        { name: 'Ley de Snell', formula: 'n₁sin(θ₁) = n₂sin(θ₂)', description: 'Refracción de la luz', category: 'Óptica' },
        { name: 'Ley de Lentes Delgadas', formula: '1/f = 1/d_o + 1/d_i', description: 'Relación focal en lentes', category: 'Óptica' },
        { name: 'Magnitud Aumento', formula: 'm = -d_i/d_o', description: 'Aumento en lentes', category: 'Óptica' },
        { name: 'Energía de Fotón', formula: 'E = hf', description: 'Energía = constante Planck × frecuencia', category: 'Cuántica' },
        { name: 'Efecto Fotoeléctrico', formula: 'E_k = hf - φ', description: 'Energía cinética de electrones', category: 'Cuántica' },
        { name: 'Longitud de Onda de De Broglie', formula: 'λ = h/p', description: 'Dualidad onda-partícula', category: 'Cuántica' },
        { name: 'Primera Ley Termodinámica', formula: 'ΔU = Q - W', description: 'Conservación de energía', category: 'Termodinámica' },
        { name: 'Calor Específico', formula: 'Q = mcΔT', description: 'Calor = masa × calor específico × cambio temp', category: 'Termodinámica' },
        { name: 'Dilatación Lineal', formula: 'ΔL = αL₀ΔT', description: 'Cambio de longitud por temperatura', category: 'Termodinámica' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Presión × volumen = moles × R × temperatura', category: 'Termodinámica' },
        { name: 'Ecuación de Bernoulli', formula: 'P + (1/2)ρv² + ρgh = constante', description: 'Conservación energía en fluidos', category: 'Fluidos' },
        { name: 'Ecuación de Continuidad', formula: 'A₁v₁ = A₂v₂', description: 'Flujo en tubo', category: 'Fluidos' },
        { name: 'Fuerza de Empuje', formula: 'F_e = ρVg', description: 'Principio de Arquímedes', category: 'Fluidos' },
        { name: 'Tensión Superficial', formula: 'γ = F/L', description: 'Tensión = fuerza / longitud', category: 'Fluidos' },
        { name: 'Ley de Stefan-Boltzmann', formula: 'P = σAT⁴', description: 'Radiación de cuerpo negro', category: 'Termodinámica' },
        { name: 'Ley de Wien', formula: 'λ_max = b/T', description: 'Longitud de onda máxima', category: 'Termodinámica' },
        { name: 'Período de Péndulo', formula: 'T = 2π√(L/g)', description: 'Período de oscilación', category: 'Oscilaciones' },
        { name: 'Frecuencia Angular', formula: 'ω = 2πf', description: 'Velocidad angular', category: 'Oscilaciones' },
        { name: 'Fuerza Centrípeta', formula: 'F_c = mv²/r', description: 'Fuerza hacia el centro', category: 'Movimiento Circular' },
        { name: 'Aceleración Centrípeta', formula: 'a_c = v²/r', description: 'Aceleración circular', category: 'Movimiento Circular' },
        { name: 'Velocidad Angular', formula: 'ω = v/r', description: 'Velocidad angular = velocidad / radio', category: 'Movimiento Circular' },
        { name: 'Momento de Inercia', formula: 'I = mr²', description: 'Resistencia a rotación', category: 'Rotación' }
    ],
    
    // Chemistry Formulas (50)
    chemistry: [
        { name: 'Masa Molar', formula: 'M = m/n', description: 'Masa molar = masa / moles', category: 'Estequiometría' },
        { name: 'Número de Moles', formula: 'n = m/M', description: 'Moles = masa / masa molar', category: 'Estequiometría' },
        { name: 'Número de Avogadro', formula: 'N = n × N_A', description: 'N_A = 6.022×10²³', category: 'Estequiometría' },
        { name: 'Concentración Molar', formula: 'M = n/V', description: 'Molaridad = moles / litros', category: 'Soluciones' },
        { name: 'Dilución', formula: 'M₁V₁ = M₂V₂', description: 'Relación de dilución', category: 'Soluciones' },
        { name: 'Porcentaje Masa', formula: '%m = (m_soluto/m_solución) × 100', description: 'Concentración en %', category: 'Soluciones' },
        { name: 'Fracción Molar', formula: 'X = n_componente/n_total', description: 'Proporción molar', category: 'Soluciones' },
        { name: 'Densidad', formula: 'd = m/V', description: 'Densidad = masa / volumen', category: 'Propiedades' },
        { name: 'Ley de Gases Ideales', formula: 'PV = nRT', description: 'Ecuación de estado', category: 'Gases' },
        { name: 'Ley de Boyle', formula: 'P₁V₁ = P₂V₂', description: 'A temperatura constante', category: 'Gases' },
        { name: 'Ley de Charles', formula: 'V₁/T₁ = V₂/T₂', description: 'A presión constante', category: 'Gases' },
        { name: 'Ley de Gay-Lussac', formula: 'P₁/T₁ = P₂/T₂', description: 'A volumen constante', category: 'Gases' },
        { name: 'Ley Combinada Gases', formula: '(P₁V₁)/T₁ = (P₂V₂)/T₂', description: 'Combinación de leyes', category: 'Gases' },
        { name: 'Presión Parcial', formula: 'P_i = X_i × P_total', description: 'Ley de Dalton', category: 'Gases' },
        { name: 'Densidad de Gas', formula: 'd = (PM)/(RT)', description: 'Densidad en condiciones variables', category: 'Gases' },
        { name: 'Velocidad Cuadrática Media', formula: 'v_rms = √(3RT/M)', description: 'Velocidad promedio moléculas', category: 'Gases' },
        { name: 'Energía de Ionización', formula: 'E = 13.6(Z²/n²) eV', description: 'Energía para remover electrón', category: 'Átomica' },
        { name: 'Ecuación de Planck', formula: 'E = hf', description: 'Energía de fotón', category: 'Cuántica' },
        { name: 'Ecuación de Einstein', formula: 'E = hf - φ', description: 'Efecto fotoeléctrico', category: 'Cuántica' },
        { name: 'Longitud de Onda', formula: 'λ = c/f', description: 'Relación onda-frecuencia', category: 'Espectroscopia' },
        { name: 'Energía de Enlace', formula: 'ΔH = Σ(enlaces rotos) - Σ(enlaces formados)', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Ecuación de Arrhenius', formula: 'k = Ae^(-E_a/RT)', description: 'Constante de velocidad', category: 'Cinética' },
        { name: 'Velocidad de Reacción', formula: 'v = k[A]^m[B]^n', description: 'Ley de velocidad', category: 'Cinética' },
        { name: 'Vida Media', formula: 't_{1/2} = 0.693/k', description: 'Reacción de primer orden', category: 'Cinética' },
        { name: 'Constante de Equilibrio', formula: 'K_c = [productos]/[reactivos]', description: 'Equilibrio químico', category: 'Equilibrio' },
        { name: 'Cociente de Reacción', formula: 'Q = [productos]/[reactivos]', description: 'Estado actual', category: 'Equilibrio' },
        { name: 'Principio de Le Chatelier', formula: 'K_p = K_c(RT)^Δn', description: 'Relación K_p y K_c', category: 'Equilibrio' },
        { name: 'pH', formula: 'pH = -log[H⁺]', description: 'Acidez', category: 'Ácido-Base' },
        { name: 'pOH', formula: 'pOH = -log[OH⁻]', description: 'Basicidad', category: 'Ácido-Base' },
        { name: 'Relación pH-pOH', formula: 'pH + pOH = 14', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Constante de Ionización', formula: 'K_a = [H⁺][A⁻]/[HA]', description: 'Ácido débil', category: 'Ácido-Base' },
        { name: 'pK_a', formula: 'pK_a = -log(K_a)', description: 'Fuerza ácida', category: 'Ácido-Base' },
        { name: 'Ecuación Henderson-Hasselbalch', formula: 'pH = pK_a + log([A⁻]/[HA])', description: 'Buffer', category: 'Ácido-Base' },
        { name: 'Producto Iónico Agua', formula: 'K_w = [H⁺][OH⁻] = 1×10⁻¹⁴', description: 'A 25°C', category: 'Ácido-Base' },
        { name: 'Entalpía de Reacción', formula: 'ΔH = H_productos - H_reactivos', description: 'Cambio entálpico', category: 'Termoquímica' },
        { name: 'Entropía de Reacción', formula: 'ΔS = S_productos - S_reactivos', description: 'Cambio entrópico', category: 'Termoquímica' },
        { name: 'Energía Libre Gibbs', formula: 'ΔG = ΔH - TΔS', description: 'Espontaneidad', category: 'Termoquímica' },
        { name: 'Relación ΔG-K', formula: 'ΔG° = -RT ln(K)', description: 'Energía libre estándar', category: 'Termoquímica' },
        { name: 'Ecuación de Nernst', formula: 'E = E° - (RT/nF)ln(Q)', description: 'Potencial celda', category: 'Electroquímica' },
        { name: 'Ley de Faraday', formula: 'm = (QM)/(nF)', description: 'Masa depositada', category: 'Electroquímica' },
        { name: 'Carga Eléctrica', formula: 'Q = It', description: 'Coulombios', category: 'Electroquímica' },
        { name: 'Conductividad', formula: 'κ = 1/R', description: 'Inversa resistencia', category: 'Electroquímica' },
        { name: 'Presión Osmótica', formula: 'π = MRT', description: 'Propiedades coligativas', category: 'Soluciones' },
        { name: 'Elevación Ebulloscópica', formula: 'ΔT_e = K_e × m', description: 'Aumento punto ebullición', category: 'Soluciones' },
        { name: 'Descenso Crioscópico', formula: 'ΔT_f = K_f × m', description: 'Disminución punto fusión', category: 'Soluciones' },
        { name: 'Ley de Raoult', formula: 'P_solución = X_solvente × P°_solvente', description: 'Presión vapor', category: 'Soluciones' },
        { name: 'Molalidad', formula: 'm = n_soluto/kg_solvente', description: 'Concentración molal', category: 'Soluciones' },
        { name: 'Normalidad', formula: 'N = (n × M)', description: 'Equivalentes por litro', category: 'Soluciones' },
        { name: 'ppm', formula: 'ppm = (mg_soluto/L_solución)', description: 'Partes por millón', category: 'Soluciones' },
        { name: 'Rendimiento', formula: '%R = (real/teórico) × 100', description: 'Porcentaje rendimiento', category: 'Estequiometría' }
    ]
};

// ========================================
// CALCULATOR FUNCTIONS
// ========================================

class ScientificCalculator {
    static evaluate(expression) {
        try {
            // Normalize expression
            let normalized = expression.toLowerCase()
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/√/g, 'sqrt')
                .replace(/π/g, 'Math.PI')
                .replace(/raiz\s+de\s+(\d+)/g, 'Math.sqrt($1)')
                .replace(/sqrt\(([^)]+)\)/g, 'Math.sqrt($1)')
                .replace(/sqrt\s+(\d+)/g, 'Math.sqrt($1)')
                .replace(/\^/g, '**')
                .replace(/sen/g, 'Math.sin')
                .replace(/cos/g, 'Math.cos')
                .replace(/tan/g, 'Math.tan')
                .replace(/log/g, 'Math.log10')
                .replace(/ln/g, 'Math.log')
                .replace(/abs/g, 'Math.abs')
                .replace(/ceil/g, 'Math.ceil')
                .replace(/floor/g, 'Math.floor')
                .replace(/round/g, 'Math.round')
                .replace(/exp/g, 'Math.exp')
                .replace(/e(?![a-z])/g, 'Math.E');

            // Solve simple algebra (x and y)
            const algebraMatch = normalized.match(/(\d*\.?\d*)x\s*([+\-])\s*(\d+\.?\d*)\s*=\s*(\d+\.?\d*)/);
            if (algebraMatch) {
                const [, a, op, b, result] = algebraMatch;
                const coef = parseFloat(a || 1);
                const constant = parseFloat(b);
                const target = parseFloat(result);
                
                let x;
                if (op === '+') {
                    x = (target - constant) / coef;
                } else {
                    x = (target + constant) / coef;
                }
                return { result: x, type: 'algebra', equation: expression };
            }

            // Evaluate mathematical expression
            const result = eval(normalized);
            return { result, type: 'calculation', expression };
            
        } catch (error) {
            throw new Error('Error en el cálculo: ' + error.message);
        }
    }

    static factorial(n) {
        if (n === 0 || n === 1) return 1;
        return n * this.factorial(n - 1);
    }
}

// ========================================
// AI RESPONSE SYSTEM
// ========================================

class AISystem {
    constructor() {
        this.responses = {
            greetings: ['¡Hola! Soy Stroburry IA. ¿En qué puedo ayudarte hoy?', 'Hola, ¿cómo estás? ¿Qué necesitas?', '¡Hola! Estoy aquí para ayudarte.'],
            thanks: ['¡De nada! ¿Hay algo más en lo que pueda ayudarte?', 'Con gusto. ¿Necesitas algo más?', '¡Para eso estoy aquí!'],
            unknown: ['Interesante pregunta. Déjame buscar eso para ti.', 'No estoy completamente seguro, pero voy a buscar información.', 'Esa es una buena pregunta.']
        };
    }

    async generateResponse(message, specialty, mode) {
        // Check for blocked words
        const hasBlockedWord = STATE.blockedWords.some(word => 
            message.toLowerCase().includes(word.toLowerCase())
        );
        
        if (hasBlockedWord) {
            return 'Lo siento, tu mensaje contiene una palabra bloqueada.';
        }

        // Check learned data first
        const learned = this.checkLearnedData(message);
        if (learned) {
            return learned;
        }

        // Try to calculate
        if (this.isCalculation(message)) {
            try {
                const calc = ScientificCalculator.evaluate(message);
                if (calc.type === 'algebra') {
                    return `Resolviendo: ${calc.equation}\n\nResultado: x = ${calc.result}`;
                } else {
                    return `Cálculo: ${calc.expression}\n\nResultado: ${calc.result}`;
                }
            } catch (error) {
                return 'Error en el cálculo. Verifica la sintaxis.';
            }
        }

        // Check for formula request
        const formulaResponse = this.findFormula(message);
        if (formulaResponse) {
            return formulaResponse;
        }

        // Generate contextual response based on specialty
        return this.generateContextualResponse(message, specialty, mode);
    }

    isCalculation(message) {
        const calcPatterns = [
            /\d+\s*[+\-x×÷*/^]\s*\d+/,
            /sqrt\(/,
            /raiz\s+de/,
            /\d+x\s*[+\-]\s*\d+\s*=\s*\d+/,
            /sen\(|cos\(|tan\(/,
            /log\(|ln\(/
        ];
        
        return calcPatterns.some(pattern => pattern.test(message.toLowerCase()));
    }

    checkLearnedData(message) {
        const normalized = message.toLowerCase().trim();
        for (const [question, answer] of Object.entries(STATE.learnedData)) {
            if (normalized.includes(question.toLowerCase())) {
                return answer;
            }
        }
        return null;
    }

    findFormula(message) {
        const normalized = message.toLowerCase();
        
        // Search in all formulas
        for (const category in FORMULAS) {
            for (const formula of FORMULAS[category]) {
                if (normalized.includes(formula.name.toLowerCase()) ||
                    normalized.includes(formula.formula.toLowerCase())) {
                    return this.formatFormula(formula);
                }
            }
        }
        
        // List all formulas if requested
        if (normalized.includes('fórmula') || normalized.includes('formula')) {
            if (normalized.includes('física') || normalized.includes('physics')) {
                return this.listFormulas('physics');
            } else if (normalized.includes('química') || normalized.includes('chemistry')) {
                return this.listFormulas('chemistry');
            }
        }
        
        return null;
    }

    formatFormula(formula) {
        return `📐 ${formula.name}\n\nFórmula: ${formula.formula}\n\nDescripción: ${formula.description}\n\nCategoría: ${formula.category}`;
    }

    listFormulas(category) {
        const formulas = FORMULAS[category];
        const categoryName = category === 'physics' ? 'Física' : 'Química';
        
        let response = `📚 Fórmulas de ${categoryName} (${formulas.length} disponibles):\n\n`;
        
        // Group by category
        const grouped = {};
        formulas.forEach(f => {
            if (!grouped[f.category]) grouped[f.category] = [];
            grouped[f.category].push(f);
        });
        
        for (const [cat, forms] of Object.entries(grouped)) {
            response += `\n${cat}:\n`;
            forms.forEach((f, i) => {
                if (i < 5) { // Show first 5 of each category
                    response += `  • ${f.name}: ${f.formula}\n`;
                }
            });
        }
        
        response += '\n\nPara ver una fórmula específica, pregúntame por su nombre.';
        return response;
    }

    async generateContextualResponse(message, specialty, mode) {
        const normalized = message.toLowerCase();

        // Greetings
        if (normalized.match(/\b(hola|hello|hi|hey|buenas|buenos días|buenas tardes)\b/)) {
            return this.responses.greetings[Math.floor(Math.random() * this.responses.greetings.length)];
        }

        // Thanks
        if (normalized.match(/\b(gracias|thanks|thank you|merci)\b/)) {
            return this.responses.thanks[Math.floor(Math.random() * this.responses.thanks.length)];
        }

        // Weather requests
        if (normalized.includes('clima') || normalized.includes('weather') || normalized.includes('temperatura')) {
            if (mode === 'internet') {
                return await this.getWeatherInfo(message);
            } else {
                return 'Para obtener información del clima, activa el modo Internet.';
            }
        }

        // Time requests
        if (normalized.includes('hora') || normalized.includes('time') || normalized.includes('qué hora')) {
            return `La hora actual es: ${new Date().toLocaleTimeString('es-ES')}`;
        }

        // Date requests
        if (normalized.includes('fecha') || normalized.includes('date') || normalized.includes('día')) {
            return `La fecha actual es: ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
        }

        // Wikipedia search
        if ((normalized.includes('qué es') || normalized.includes('what is') || normalized.includes('quién es')) && mode === 'internet') {
            const query = message.replace(/qué es|what is|quién es/gi, '').trim();
            return await this.searchWikipedia(query);
        }

        // Specialty-specific responses
        if (specialty === 'math') {
            return this.getMathResponse(message);
        } else if (specialty === 'science') {
            return this.getScienceResponse(message);
        } else {
            return this.getGeneralResponse(message);
        }
    }

    getMathResponse(message) {
        const responses = [
            'En matemáticas, ese es un concepto interesante. ¿Podrías darme más detalles?',
            'Matemáticamente hablando, hay varias formas de abordar esto.',
            'Puedo ayudarte con ese problema matemático. ¿Tienes algún dato específico?'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    getScienceResponse(message) {
        const responses = [
            'Desde el punto de vista científico, esto es fascinante.',
            'La ciencia nos dice que hay muchos factores a considerar aquí.',
            'Ese es un tema científico muy interesante. ¿Qué aspecto te interesa más?'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    getGeneralResponse(message) {
        const responses = [
            'Interesante pregunta. ¿Podrías darme más contexto?',
            'Entiendo lo que me preguntas. Déjame darte mi perspectiva.',
            'Esa es una buena pregunta. Hay varios aspectos a considerar.'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    async getWeatherInfo(message) {
        // This would ideally call a weather API
        // For demo, return simulated response
        return 'Para obtener información del clima en tiempo real, necesitarías conectar una API de clima. En modo demo, te recomiendo buscar "clima [tu ciudad]" en tu navegador.';
    }

    async searchWikipedia(query) {
        // This would call Wikipedia API
        // For demo purposes
        return `Buscando "${query}" en Wikipedia. En una implementación completa, esto consultaría la API de Wikipedia para obtener información actualizada.`;
    }
}

const aiSystem = new AISystem();

// ========================================
// UI FUNCTIONS
// ========================================

function translate(lang = STATE.currentLanguage) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });

    // Translate placeholders
    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.placeholder = TRANSLATIONS[lang][key];
        }
    });

    // Translate select options
    const options = document.querySelectorAll('[data-i18n-option]');
    options.forEach(opt => {
        const key = opt.getAttribute('data-i18n-option');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            opt.textContent = TRANSLATIONS[lang][key];
        }
    });

    STATE.currentLanguage = lang;
    saveState();
}

function switchSpecialty(specialty) {
    // Update active specialty tab
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.specialty === specialty);
    });

    // Update active topics list
    document.querySelectorAll('.topics-list').forEach(list => {
        list.classList.toggle('active', list.dataset.specialty === specialty);
    });

    // Update chat title
    const titleMap = {
        general: 'General Chat',
        science: 'Ciencia',
        math: 'Matemáticas'
    };
    document.getElementById('chatTitle').textContent = titleMap[specialty] || 'General Chat';

    STATE.currentSpecialty = specialty;
    saveState();
}

function addMessage(content, isUser = false) {
    const messagesContainer = document.getElementById('chatMessages');
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;
    
    const time = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${isUser ? '👤' : '🍓'}</div>
        <div class="message-content">
            <div class="message-bubble">${content.replace(/\n/g, '<br>')}</div>
            <span class="message-time">${time}</span>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Add to history
    STATE.chatHistory.push({
        content,
        isUser,
        time: new Date().toISOString(),
        specialty: STATE.currentSpecialty
    });

    saveState();
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;

    // Add user message
    addMessage(message, true);
    input.value = '';
    input.style.height = 'auto';

    // Show loading
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.style.display = 'flex';

    try {
        // Generate AI response
        const response = await aiSystem.generateResponse(
            message,
            STATE.currentSpecialty,
            STATE.currentMode
        );

        // Hide loading
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
            addMessage(response, false);
        }, 500);

    } catch (error) {
        loadingOverlay.style.display = 'none';
        addMessage('Lo siento, ocurrió un error al procesar tu mensaje.', false);
    }
}

function clearChat() {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">🍓</div>
            <h2 data-i18n="welcomeTitle">¡Bienvenido a Stroburry IA!</h2>
            <p data-i18n="welcomeMessage">Tu asistente inteligente con calculadora científica, 100 fórmulas, y conexión a internet.</p>
            <div class="features-grid">
                <div class="feature-card">
                    <i class="fas fa-calculator"></i>
                    <span data-i18n="calcFeature">Calculadora Científica</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-flask"></i>
                    <span data-i18n="formulasFeature">100 Fórmulas</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-globe"></i>
                    <span data-i18n="internetFeature">Internet Mode</span>
                </div>
                <div class="feature-card">
                    <i class="fas fa-language"></i>
                    <span data-i18n="multiLang">5 Idiomas</span>
                </div>
            </div>
        </div>
    `;
    STATE.chatHistory = [];
    saveState();
    translate(STATE.currentLanguage);
}

function downloadChat() {
    const chatData = {
        date: new Date().toISOString(),
        specialty: STATE.currentSpecialty,
        language: STATE.currentLanguage,
        messages: STATE.chatHistory
    };

    const dataStr = JSON.stringify(chatData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-chat-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    STATE.isDarkMode = document.body.classList.contains('dark-mode');
    
    const btn = document.getElementById('darkModeBtn');
    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');
    
    if (STATE.isDarkMode) {
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
    }
    
    saveState();
}

function activateAdmin() {
    const code = document.getElementById('adminCode').value;
    
    if (code === STATE.adminCode) {
        STATE.isAdminActive = true;
        document.getElementById('adminPanel').style.display = 'block';
        addMessage('✅ ¡Modo admin activado!', false);
        saveState();
    } else {
        const input = document.getElementById('adminCode');
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
        addMessage('❌ Código admin incorrecto.', false);
    }
}

function teachStroburry() {
    const question = document.getElementById('teachQuestion').value.trim();
    const answer = document.getElementById('teachAnswer').value.trim();
    
    if (!question || !answer) {
        alert('Por favor completa ambos campos.');
        return;
    }
    
    STATE.learnedData[question.toLowerCase()] = answer;
    saveState();
    
    addMessage(`📚 He aprendido algo nuevo:\nPregunta: ${question}\nRespuesta: ${answer}`, false);
    
    document.getElementById('teachQuestion').value = '';
    document.getElementById('teachAnswer').value = '';
}

function addBlockedWord() {
    const word = document.getElementById('blockWordInput').value.trim();
    
    if (!word) {
        alert('Ingresa una palabra para bloquear.');
        return;
    }
    
    if (STATE.blockedWords.includes(word.toLowerCase())) {
        alert('Esta palabra ya está bloqueada.');
        return;
    }
    
    STATE.blockedWords.push(word.toLowerCase());
    saveState();
    updateBlockedWordsList();
    
    document.getElementById('blockWordInput').value = '';
    addMessage(`🚫 Palabra bloqueada: "${word}"`, false);
}

function updateBlockedWordsList() {
    const listContainer = document.getElementById('blockedWordsList');
    
    if (STATE.blockedWords.length === 0) {
        listContainer.innerHTML = '<p style="color: var(--text-secondary); font-size: 12px; padding: 8px;">No hay palabras bloqueadas.</p>';
        return;
    }
    
    listContainer.innerHTML = STATE.blockedWords.map((word, index) => `
        <div class="blocked-item">
            <span>${word}</span>
            <button onclick="removeBlockedWord(${index})"><i class="fas fa-times"></i></button>
        </div>
    `).join('');
}

function removeBlockedWord(index) {
    const word = STATE.blockedWords[index];
    STATE.blockedWords.splice(index, 1);
    saveState();
    updateBlockedWordsList();
    addMessage(`✅ Palabra desbloqueada: "${word}"`, false);
}

function viewBlockedWords() {
    if (STATE.blockedWords.length === 0) {
        addMessage('No hay palabras bloqueadas actualmente.', false);
    } else {
        const list = STATE.blockedWords.map(w => `• ${w}`).join('\n');
        addMessage(`🚫 Palabras bloqueadas (${STATE.blockedWords.length}):\n\n${list}`, false);
    }
}

function clearBlockedWords() {
    if (confirm('¿Estás seguro de que quieres eliminar todas las palabras bloqueadas?')) {
        STATE.blockedWords = [];
        saveState();
        updateBlockedWordsList();
        addMessage('✅ Todas las palabras bloqueadas han sido eliminadas.', false);
    }
}

function saveMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('stroburry_memory', JSON.stringify(memoryData));
    addMessage('💾 Memoria guardada exitosamente.', false);
}

function clearMemory() {
    if (confirm('¿Estás seguro de que quieres borrar toda la memoria aprendida?')) {
        STATE.learnedData = {};
        saveState();
        addMessage('🗑️ Memoria limpiada.', false);
    }
}

function exportMemory() {
    const memoryData = {
        learnedData: STATE.learnedData,
        blockedWords: STATE.blockedWords,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(memoryData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stroburry-memory-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    addMessage('📤 Memoria exportada exitosamente.', false);
}

function importMemory() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                
                if (data.learnedData) {
                    STATE.learnedData = { ...STATE.learnedData, ...data.learnedData };
                }
                if (data.blockedWords) {
                    STATE.blockedWords = [...new Set([...STATE.blockedWords, ...data.blockedWords])];
                    updateBlockedWordsList();
                }
                
                saveState();
                addMessage('📥 Memoria importada exitosamente.', false);
            } catch (error) {
                addMessage('❌ Error al importar memoria: archivo inválido.', false);
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

function saveState() {
    localStorage.setItem('stroburry_state', JSON.stringify(STATE));
}

function loadState() {
    const savedState = localStorage.getItem('stroburry_state');
    if (savedState) {
        const loaded = JSON.parse(savedState);
        Object.assign(STATE, loaded);
    }

    const savedMemory = localStorage.getItem('stroburry_memory');
    if (savedMemory) {
        const memory = JSON.parse(savedMemory);
        STATE.learnedData = memory.learnedData || {};
        STATE.blockedWords = memory.blockedWords || [];
    }

    // Apply saved state to UI
    document.getElementById('languageSelect').value = STATE.currentLanguage;
    document.getElementById('modeSelect').value = STATE.currentMode;
    
    if (STATE.isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    translate(STATE.currentLanguage);
    switchSpecialty(STATE.currentSpecialty);
    
    if (STATE.isAdminActive) {
        document.getElementById('adminPanel').style.display = 'block';
    }
    
    updateBlockedWordsList();
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadState();

    // Specialty tabs
    document.querySelectorAll('.specialty-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchSpecialty(tab.dataset.specialty);
        });
    });

    // Topic items (optional: could auto-populate input)
    document.querySelectorAll('.topic-item').forEach(item => {
        item.addEventListener('click', () => {
            const topic = item.dataset.topic;
            const input = document.getElementById('chatInput');
            input.value = `Háblame sobre ${topic}`;
            input.focus();
        });
    });

    // Language selector
    document.getElementById('languageSelect').addEventListener('change', (e) => {
        translate(e.target.value);
    });

    // Mode selector
    document.getElementById('modeSelect').addEventListener('change', (e) => {
        STATE.currentMode = e.target.value;
        saveState();
        
        const status = e.target.value === 'internet' ? 
            'Stroburry IA (Modo Internet Activo)' : 
            'Stroburry IA (Offline + Internet Mode)';
        document.getElementById('statusText').textContent = status;
    });

    // Admin activation
    document.getElementById('activateAdmin').addEventListener('click', activateAdmin);
    document.getElementById('adminCode').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') activateAdmin();
    });

    // Admin features
    document.getElementById('teachBtn').addEventListener('click', teachStroburry);
    document.getElementById('addBlockBtn').addEventListener('click', addBlockedWord);
    document.getElementById('viewBlockBtn').addEventListener('click', viewBlockedWords);
    document.getElementById('clearBlockBtn').addEventListener('click', clearBlockedWords);
    document.getElementById('saveMemoryBtn').addEventListener('click', saveMemory);
    document.getElementById('clearMemoryBtn').addEventListener('click', clearMemory);
    document.getElementById('exportMemoryBtn').addEventListener('click', exportMemory);
    document.getElementById('importMemoryBtn').addEventListener('click', importMemory);

    // Action buttons
    document.getElementById('darkModeBtn').addEventListener('click', toggleDarkMode);
    document.getElementById('clearChatBtn').addEventListener('click', clearChat);
    document.getElementById('downloadChatBtn').addEventListener('click', downloadChat);

    // Chat input
    const chatInput = document.getElementById('chatInput');
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 150) + 'px';
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Send button
    document.getElementById('sendBtn').addEventListener('click', sendMessage);

    // Menu toggle for mobile
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });

    // Search topics
    document.getElementById('searchTopics').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.topic-item').forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(query) ? 'flex' : 'none';
        });
    });

    console.log('🍓 Stroburry IA initialized successfully!');
});
