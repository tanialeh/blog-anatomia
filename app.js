const posts = [
    {
        id: 1,
        title: "Arterias Coronarias y Dominancia Cardíaca",
        category: "cardio",
        categoryLabel: "Cardiovascular",
        date: "Diciembre 2026",
        summary: "Origen en los senos aórticos, ramas principales (DA, circunfleja, CD) y correlación con territorios isquémicos.",
        content: `
            <figure class="anatomy-figure">
                <svg viewBox="0 0 640 265" role="img" aria-label="Esquema de arterias coronarias principales">
                    <rect x="0" y="0" width="640" height="265" rx="12" fill="#fff5f8" stroke="#f3d2de" stroke-width="2" />
                    <path d="M320 58 C252 32, 182 78, 198 150 C210 202, 274 228, 320 246 C366 228, 430 202, 442 150 C458 78, 388 32, 320 58 Z"
                          fill="#fde8ef" stroke="#d96b88" stroke-width="2.5" />
                    <rect x="301" y="20" width="38" height="45" rx="8" fill="#ffd9e3" stroke="#d96b88" stroke-width="2" />
                    <text x="320" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="#2d3748">Aorta ascendente</text>
                    <path d="M305 64 C272 80, 242 108, 230 152 C224 176, 244 200, 274 214"
                          fill="none" stroke="#e05a78" stroke-width="4.5" stroke-linecap="round" />
                    <text x="135" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#832743">Coronaria Derecha</text>
                    <text x="135" y="124" text-anchor="middle" font-size="11" fill="#64748b">Surco coronario der.</text>
                    <path d="M335 64 L349 84" fill="none" stroke="#d96b88" stroke-width="4.5" stroke-linecap="round" />
                    <path d="M349 84 C333 122, 322 168, 320 228"
                          fill="none" stroke="#d96b88" stroke-width="4.5" stroke-linecap="round" />
                    <path d="M349 84 C380 98, 408 124, 418 158"
                          fill="none" stroke="#f08ca3" stroke-width="4" stroke-dasharray="5,3" stroke-linecap="round" />
                    <text x="505" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#832743">Rama Circunfleja</text>
                    <text x="505" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#832743">Interventricular Ant. (DA)</text>
                    <text x="505" y="186" text-anchor="middle" font-size="11" fill="#64748b">2/3 ant. del septum + ápex</text>
                </svg>
                <figcaption>Figura 1. Esquema didáctico de ramas coronarias principales (vista anterior orientativa).</figcaption>
            </figure>

            <h2>Origen y Trayecto General</h2>
            <p>Las arterias coronarias derecha e izquierda nacen de la aorta ascendente justo por encima de la válvula aórtica, en los <strong>senos aórticos</strong> (derecho e izquierdo).</p>
            <ul>
                <li><strong>Arteria Coronaria Izquierda (ACI):</strong> Tras un tronco corto, se bifurca en la <em>rama interventricular anterior (descendente anterior)</em> —que irriga la pared anterior del ventrículo izquierdo, los dos tercios anteriores del septum interventricular y el ápex— y la <em>rama circunfleja</em>, que recorre el surco coronario izquierdo hacia la cara lateral y posterior.</li>
                <li><strong>Arteria Coronaria Derecha (ACD):</strong> Discurre por el surco coronario derecho y emite la <em>rama marginal derecha</em> (cara anterior del ventrículo derecho) y, en la mayoría de los corazones, la <em>rama interventricular posterior</em>.</li>
            </ul>
            <h2>Dominancia Coronaria</h2>
            <p>Se define según qué arteria origina la <strong>rama interventricular posterior</strong> (que irriga el tercio posterior del septum interventricular): es <em>derecha</em> en cerca del 70–80% de los casos, <em>izquierda</em> en un 10–15% y <em>codominante</em> en el resto.</p>
            <div class="clinical-box">
                <strong>Correlación Clínica:</strong> La oclusión proximal de la <strong>arteria interventricular anterior</strong> compromete extensamente el miocardio ventricular izquierdo y el septum, pudiendo afectar las ramas del haz de His y precipitar insuficiencia cardíaca aguda o arritmias ventriculares graves.
            </div>
        `,
        quiz: {
            question: "¿Qué estructura irriga habitualmente los dos tercios anteriores del septum interventricular?",
            options: [
                "Rama marginal derecha",
                "Rama interventricular anterior (descendente anterior)",
                "Rama del nodo sinoatrial",
                "Vena cardíaca magna"
            ],
            correctIndex: 1,
            explanation: "Correcto. La rama interventricular anterior irriga la cara anterior del ventrículo izquierdo y los dos tercios anteriores del tabique interventricular."
        }
    },
    {
        id: 2,
        title: "Cámaras Cardíacas, Válvulas y Sistema de Conducción",
        category: "cardio",
        categoryLabel: "Cardiovascular",
        date: "Diciembre 2026",
        summary: "Morfología interna de atrios y ventrículos, aparatos valvulares, trabéculas carnosas y recorrido eléctrico.",
        content: `
            <figure class="anatomy-figure">
                <svg viewBox="0 0 640 250" role="img" aria-label="Esquema de cámaras cardíacas y vía de conducción">
                    <rect x="0" y="0" width="640" height="250" rx="12" fill="#fff5f8" stroke="#f3d2de" stroke-width="2" />
                    <!-- Atrio derecho -->
                    <rect x="190" y="45" width="115" height="75" rx="18" fill="#e3effa" stroke="#4f7cac" stroke-width="2" />
                    <text x="247" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#2d3748">Atrio Derecho</text>
                    <text x="247" y="96" text-anchor="middle" font-size="10.5" fill="#64748b">Nodo SA → Nodo AV</text>
                    <!-- Atrio izquierdo -->
                    <rect x="335" y="45" width="115" height="75" rx="18" fill="#efe9fc" stroke="#8b72be" stroke-width="2" />
                    <text x="392" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#2d3748">Atrio Izquierdo</text>
                    <text x="392" y="96" text-anchor="middle" font-size="10.5" fill="#64748b">4 venas pulmonares</text>
                    <!-- Ventrículo derecho -->
                    <path d="M190 128 L305 128 L295 215 C245 225, 200 195, 190 128 Z" fill="#dff5ec" stroke="#4c8c5e" stroke-width="2" />
                    <text x="245" y="162" text-anchor="middle" font-size="11.5" font-weight="700" fill="#276749">Ventrículo Der.</text>
                    <text x="245" y="178" text-anchor="middle" font-size="10" fill="#2d3748">Banda moderadora</text>
                    <!-- Ventrículo izquierdo -->
                    <path d="M335 128 L450 128 C442 198, 398 228, 345 215 Z" fill="#fde8ef" stroke="#d96b88" stroke-width="2" />
                    <text x="395" y="162" text-anchor="middle" font-size="11.5" font-weight="700" fill="#832743">Ventrículo Izq.</text>
                    <text x="395" y="178" text-anchor="middle" font-size="10" fill="#2d3748">Pared gruesa + mitral</text>
                    <!-- Septum -->
                    <rect x="311" y="128" width="18" height="90" rx="6" fill="#ffede4" stroke="#c07a56" stroke-width="1.5" />
                    <text x="320" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2d3748">Septum + Haz de His</text>
                </svg>
                <figcaption>Figura 2. Diagrama esquemático de las cuatro cavidades, tabique interventricular y conducción.</figcaption>
            </figure>

            <h2>Atrios y Ventrículos</h2>
            <ul>
                <li><strong>Atrio Derecho:</strong> Recibe las venas cavas superior e inferior y el seno coronario. Presenta musculatura pectínea en su orejuela y la <em>fosa oval</em> en el tabique interatrial.</li>
                <li><strong>Ventrículo Derecho:</strong> Paredes más delgadas que el izquierdo (bombea a baja presión hacia la circulación pulmonar); contiene el <em>músculo papilar septal</em> y la <em>trabécula septomarginal</em> (banda moderadora), por donde viaja la rama derecha del haz atrioventricular.</li>
                <li><strong>Atrio y Ventrículo Izquierdos:</strong> El atrio recibe cuatro venas pulmonares; el ventrículo izquierdo posee paredes gruesas y dos músculos papilares principales (anterior y posterior) anclados a la válvula mitral mediante cuerdas tendinosas.</li>
            </ul>
            <h2>Válvulas y Conducción</h2>
            <p>Las válvulas atrioventriculares son la <strong>tricúspide</strong> (derecha) y la <strong>mitral/bicúspide</strong> (izquierda); las semilunares son la <strong>pulmonar</strong> y la <strong>aórtica</strong>. El impulso nace en el <em>nodo sinoatrial</em> (cerca de la desembocadura de la vena cava superior), pasa al <em>nodo atrioventricular</em> y desciende por el <em>fascículo atrioventricular (haz de His)</em> y sus ramas.</p>
            <div class="clinical-box">
                <strong>Correlación Clínica:</strong> Una isquemia o necrosis de un músculo papilar ventricular izquierdo (frecuentemente el posteromedial, irrigado por una sola arteria) puede provocar insuficiencia mitral aguda severa con edema pulmonar rápido.
            </div>
        `,
        quiz: {
            question: "¿Por qué estructura anatómica del ventrículo derecho suele transitar la rama derecha del haz de His?",
            options: [
                "Por el seno coronario",
                "Por la trabécula septomarginal (banda moderadora)",
                "Por el anillo fibroso aórtico",
                "Por la fosa oval"
            ],
            correctIndex: 1,
            explanation: "Exacto. La trabécula septomarginal conecta el septum interventricular con la base del músculo papilar anterior y conduce fibras de la rama derecha."
        }
    },
    {
        id: 3,
        title: "Árbol Bronquial, Lóbulos y Segmentos Pulmonares",
        category: "pulmonar",
        categoryLabel: "Respiratorio y Tórax",
        date: "Diciembre 2026",
        summary: "Bifurcación traqueal, asimetría bronquial, cisuras pulmonares y división broncopulmonar funcional.",
        content: `
            <figure class="anatomy-figure">
                <svg viewBox="0 0 640 255" role="img" aria-label="Esquema de bifurcación traqueal y pulmones">
                    <rect x="0" y="0" width="640" height="255" rx="12" fill="#f2fbf7" stroke="#cde9dc" stroke-width="2" />
                    <!-- Tráquea -->
                    <rect x="306" y="20" width="28" height="72" rx="6" fill="#e3effa" stroke="#4f7cac" stroke-width="2" />
                    <text x="320" y="14" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2d3748">Tráquea</text>
                    <!-- Bronquio principal derecho (más vertical y ancho) -->
                    <path d="M320 92 L245 145" stroke="#4f7cac" stroke-width="11" stroke-linecap="round" />
                    <!-- Bronquio principal izquierdo (más horizontal) -->
                    <path d="M320 92 L412 138" stroke="#4f7cac" stroke-width="9" stroke-linecap="round" />
                    <!-- Pulmón derecho (3 lóbulos esquemáticos) -->
                    <path d="M235 110 C175 115, 145 165, 155 225 L265 225 L265 130 Z" fill="#dff5ec" stroke="#4c8c5e" stroke-width="2" />
                    <line x1="158" y1="165" x2="265" y2="165" stroke="#4c8c5e" stroke-width="1.5" stroke-dasharray="4,3" />
                    <line x1="195" y1="165" x2="265" y2="210" stroke="#4c8c5e" stroke-width="1.5" stroke-dasharray="4,3" />
                    <text x="208" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#276749">Pulmón Derecho</text>
                    <text x="208" y="242" text-anchor="middle" font-size="10.5" fill="#64748b">3 lóbulos · Bronquio + vertical</text>
                    <!-- Pulmón izquierdo (2 lóbulos esquemáticos) -->
                    <path d="M405 110 C465 115, 495 165, 485 225 L375 225 L375 130 Z" fill="#e3effa" stroke="#4f7cac" stroke-width="2" />
                    <line x1="375" y1="145" x2="482" y2="215" stroke="#4f7cac" stroke-width="1.5" stroke-dasharray="4,3" />
                    <text x="432" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#365f8a">Pulmón Izquierdo</text>
                    <text x="432" y="242" text-anchor="middle" font-size="10.5" fill="#64748b">2 lóbulos · Bronquio + horizontal</text>
                </svg>
                <figcaption>Figura 3. Asimetría del árbol bronquial y división lobular comparativa de ambos pulmones.</figcaption>
            </figure>

            <h2>Tráquea y Bronquios Principales</h2>
            <p>La tráquea se bifurca a nivel del ángulo esternal (aprox. <strong>T4–T5</strong>) en los bronquios principales derecho e izquierdo:</p>
            <ul>
                <li><strong>Bronquio Principal Derecho:</strong> Más ancho, más corto y de trayecto más vertical que el izquierdo. Por ello, los cuerpos extraños aspirados tienden a alojarse con mayor frecuencia en el árbol bronquial derecho.</li>
                <li><strong>Bronquio Principal Izquierdo:</strong> Más largo y horizontal, pasa inferior al arco de la aorta y anterior al esófago y la aorta torácica descendente.</li>
            </ul>
            <h2>Lóbulos y Segmentos Broncopulmonares</h2>
            <p>El <strong>pulmón derecho</strong> tiene tres lóbulos (superior, medio e inferior) separados por las fisuras oblicua y horizontal, y 10 segmentos broncopulmonares. El <strong>pulmón izquierdo</strong> tiene dos lóbulos (superior e inferior) separados por la fisura oblicua, presenta la <em>língula</em> y suele describirse con 8–10 segmentos según la clasificación.</p>
            <div class="clinical-box">
                <strong>Correlación Clínica:</strong> Cada segmento broncopulmonar está ventilado por un bronquio segmentario propio e irrigado en su centro por una <strong>arteria segmentaria</strong>, mientras que las <em>venas pulmonares</em> corren en los planos intersegmentarios, permitiendo resecciones quirúrgicas conservadoras.
            </div>
        `,
        quiz: {
            question: "¿Cuál es la característica anatómica del bronquio principal derecho que favorece la aspiración de cuerpos extraños hacia ese lado?",
            options: [
                "Es más estrecho y horizontal que el izquierdo",
                "Es más ancho, corto y vertical que el izquierdo",
                "Pasa por detrás del esófago antes de dividirse",
                "No se divide en bronquios lobares"
            ],
            correctIndex: 1,
            explanation: "Correcto. El bronquio principal derecho es más ancho, más corto y más vertical, ofreciendo una vía más directa al flujo aéreo."
        }
    },
    {
        id: 4,
        title: "Hilio Pulmonar, Pleuras y Recesos Costofrénicos",
        category: "pulmonar",
        categoryLabel: "Respiratorio y Tórax",
        date: "Diciembre 2026",
        summary: "Disposición en las raíces pulmonares, pleura parietal vs. visceral, inervación pleural y espacios de acumulación líquida.",
        content: `
            <figure class="anatomy-figure">
                <svg viewBox="0 0 640 245" role="img" aria-label="Esquema de pleuras y receso costofrénico">
                    <rect x="0" y="0" width="640" height="245" rx="12" fill="#f2fbf7" stroke="#cde9dc" stroke-width="2" />
                    <!-- Pared torácica y diafragma -->
                    <path d="M180 35 C270 20, 370 20, 460 35 L460 175 C370 165, 270 165, 180 175 Z"
                          fill="#ffffff" stroke="#64748b" stroke-width="2.5" />
                    <!-- Pleura parietal -->
                    <path d="M188 42 C270 28, 370 28, 452 42 L452 188 C370 198, 270 198, 188 188 Z"
                          fill="none" stroke="#4f7cac" stroke-width="2.5" stroke-dasharray="6,3" />
                    <!-- Pulmón + pleura visceral -->
                    <path d="M210 58 C275 45, 365 45, 430 58 L430 162 C365 152, 275 152, 210 162 Z"
                          fill="#dff5ec" stroke="#4c8c5e" stroke-width="2.5" />
                    <!-- Receso costofrénico resaltado -->
                    <path d="M188 166 L210 162 L210 185 Z" fill="#ffede4" stroke="#d96b88" stroke-width="1.5" />
                    <path d="M452 166 L430 162 L430 185 Z" fill="#ffede4" stroke="#d96b88" stroke-width="1.5" />
                    <text x="320" y="108" text-anchor="middle" font-size="12.5" font-weight="700" fill="#276749">Pulmón + Pleura Visceral</text>
                    <text x="320" y="125" text-anchor="middle" font-size="10.5" fill="#64748b">(Insensible al dolor somático)</text>
                    <text x="320" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#365f8a">Pleura Parietal (segmentada) + Receso Costofrénico</text>
                </svg>
                <figcaption>Figura 4. Relación entre pleura visceral, pleura parietal y recesos costofrénicos inferiores.</figcaption>
            </figure>

            <h2>Raíz e Hilio Pulmonar</h2>
            <p>El hilio es la zona medial de la cara mediastínica del pulmón por donde entran y salen las estructuras que forman la raíz pulmonar, envueltas por un manguito pleural. En el hilio derecho el <strong>bronquio lobar superior</strong> suele ubicarse más superior, mientras que en el izquierdo la <strong>arteria pulmonar</strong> ocupa una posición más alta respecto al bronquio principal.</p>
            <h2>Pleuras y Recesos</h2>
            <ul>
                <li><strong>Pleura Visceral:</strong> Adherida íntimamente al parénquima pulmonar y a sus fisuras; es insensible al dolor somático.</li>
                <li><strong>Pleura Parietal:</strong> Tapiza las paredes torácicas, el diafragma y el mediastino; está inervada por nervios intercostales (costal y periferia diafragmática) y por el <em>nervio frénico</em> (porción central diafragmática y mediastínica).</li>
                <li><strong>Recesos Costofrénicos:</strong> Espacios potenciales entre la pleura costal y la pleura diafragmática donde el borde inferior del pulmón no penetra durante la espiración tranquila.</li>
            </ul>
            <div class="clinical-box">
                <strong>Correlación Clínica:</strong> En decúbito o bipedestación, el exceso de líquido pleural (derrame pleural) tiende a acumularse primero en los <strong>recesos costofrénicos</strong>, borrando el ángulo costofrénico en la radiografía de tórax.
            </div>
        `,
        quiz: {
            question: "¿Qué nervio aporta sensibilidad dolorosa a la porción central de la pleura diafragmática y a la pleura mediastínica?",
            options: [
                "Nervio vago (NC X)",
                "Nervio frénico",
                "Nervio laríngeo recurrente",
                "Nervio torácico largo"
            ],
            correctIndex: 1,
            explanation: "Así es. El nervio frénico inerva la pleura mediastínica y la parte central de la pleura diafragmática; su irritación puede referir dolor hacia el hombro (C3–C5)."
        }
    },
    {
        id: 5,
        title: "Plexo Braquial: Raíces, Troncos y Ramos Terminales",
        category: "locomotor",
        categoryLabel: "Locomotor",
        date: "Diciembre 2026",
        summary: "Esquema práctico para memorizar la formación del plexo braquial (C5-T1), relaciones axilares y lesiones nerviosas clásicas.",
        content: `
            <figure class="anatomy-figure">
                <svg viewBox="0 0 640 240" role="img" aria-label="Mapa esquemático del plexo braquial">
                    <rect x="0" y="0" width="640" height="240" rx="12" fill="#fff8f3" stroke="#f5decb" stroke-width="2" />
                    <!-- Columnas jerárquicas -->
                    <rect x="28" y="38" width="96" height="165" rx="12" fill="#ffede4" stroke="#d98a5f" stroke-width="2" />
                    <text x="76" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#9c4221">Raíces</text>
                    <text x="76" y="95" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2d3748">C5 · C6</text>
                    <text x="76" y="125" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2d3748">C7</text>
                    <text x="76" y="155" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2d3748">C8 · T1</text>

                    <rect x="156" y="38" width="112" height="165" rx="12" fill="#e3effa" stroke="#4f7cac" stroke-width="2" />
                    <text x="212" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#365f8a">Troncos</text>
                    <text x="212" y="95" text-