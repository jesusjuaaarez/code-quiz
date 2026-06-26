import { useState, useEffect, useCallback } from "react";

// ─── Banco de preguntas (100 preguntas) ───────────────────────────────────────
const QUESTIONS_BANK = {
  Python: [
    { q: "¿Cuál es el resultado de `type([])`?", opts: ["list", "array", "tuple", "dict"], a: 0 },
    { q: "¿Qué hace `list(range(3))`?", opts: ["[0,1,2]", "[1,2,3]", "[0,1,2,3]", "Error"], a: 0 },
    { q: "¿Cuál es la diferencia entre `==` y `is`?", opts: ["Ninguna", "`is` compara identidad", "`==` compara identidad", "Son alias"], a: 1 },
    { q: "¿Qué retorna `bool('')`?", opts: ["True", "False", "None", "Error"], a: 1 },
    { q: "¿Cómo se define una función lambda que duplica un número?", opts: ["lambda x: x*2", "def x: x*2", "func x => x*2", "lambda(x) x*2"], a: 0 },
    { q: "¿Qué es un decorator en Python?", opts: ["Un comentario especial", "Una función que modifica otra función", "Un tipo de clase", "Una variable global"], a: 1 },
    { q: "¿Cuál es la salida de `[x**2 for x in range(4)]`?", opts: ["[0,1,4,9]", "[1,4,9,16]", "[0,1,2,3]", "[1,2,3,4]"], a: 0 },
    { q: "¿Qué módulo se usa para fechas en Python?", opts: ["time", "calendar", "datetime", "date"], a: 2 },
    { q: "¿Qué hace `zip([1,2],[3,4])`?", opts: ["Comprime archivos", "Combina iterables en tuplas", "Suma listas", "Error"], a: 1 },
    { q: "¿Cuál es el resultado de `'abc'[::-1]`?", opts: ["abc", "cba", "Error", "None"], a: 1 },
    { q: "¿Qué hace `*args` en una función?", opts: ["Multiplica argumentos", "Acepta argumentos posicionales variables", "Acepta argumentos keyword", "Define args globales"], a: 1 },
    { q: "¿Qué es GIL en Python?", opts: ["Global Import Library", "Global Interpreter Lock", "Generic Interface Layer", "Graph Index List"], a: 1 },
    { q: "¿Qué retorna `dict.get('clave', 'default')` si no existe la clave?", opts: ["None", "Error", "'default'", "False"], a: 2 },
    { q: "¿Cuál es la complejidad de buscar en un set de Python?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], a: 2 },
    { q: "¿Qué hace `enumerate(['a','b','c'])`?", opts: ["Cuenta los elementos", "Devuelve pares (índice, valor)", "Ordena la lista", "Convierte a dict"], a: 1 },
    { q: "¿Qué es un generador en Python?", opts: ["Una función que usa `yield`", "Una clase especial", "Un tipo de lista", "Un módulo"], a: 0 },
    { q: "¿Cuál es el resultado de `10 // 3`?", opts: ["3.33", "3", "4", "Error"], a: 1 },
    { q: "¿Qué hace `map(func, lista)`?", opts: ["Crea un mapa visual", "Aplica func a cada elemento", "Filtra elementos", "Ordena con func"], a: 1 },
    { q: "¿Cómo se hereda una clase en Python?", opts: ["class B extends A:", "class B(A):", "class B inherits A:", "class B: inherit A"], a: 1 },
    { q: "¿Qué operador se usa para potencia en Python?", opts: ["^", "**", "pow()", "^^"], a: 1 },
  ],
  SQL: [
    { q: "¿Qué hace `SELECT DISTINCT`?", opts: ["Selecciona filas únicas", "Selecciona columnas", "Ordena resultados", "Filtra NULL"], a: 0 },
    { q: "¿Cuál es la diferencia entre `INNER JOIN` y `LEFT JOIN`?", opts: ["Ninguna", "LEFT devuelve todas las filas del lado izquierdo", "INNER devuelve solo filas derechas", "Son sinónimos"], a: 1 },
    { q: "¿Qué hace `GROUP BY`?", opts: ["Ordena resultados", "Agrupa filas por columna", "Filtra grupos", "Une tablas"], a: 1 },
    { q: "¿Cuál es el propósito de `HAVING`?", opts: ["Filtrar filas antes de agrupar", "Filtrar grupos después de GROUP BY", "Ordenar grupos", "Unir tablas agrupadas"], a: 1 },
    { q: "¿Qué retorna `COUNT(*)`?", opts: ["Suma de valores", "Número de filas", "Promedio", "Máximo"], a: 1 },
    { q: "¿Qué hace `TRUNCATE TABLE`?", opts: ["Elimina la tabla", "Elimina todos los registros", "Renombra la tabla", "Copia la tabla"], a: 1 },
    { q: "¿Qué es una clave foránea (FOREIGN KEY)?", opts: ["Clave única de la tabla", "Referencia a clave primaria de otra tabla", "Índice especial", "Restricción de no nulo"], a: 1 },
    { q: "¿Cuál es la diferencia entre `DELETE` y `DROP`?", opts: ["Son iguales", "DELETE elimina filas, DROP elimina la tabla", "DROP elimina filas, DELETE la tabla", "Ninguna diferencia real"], a: 1 },
    { q: "¿Qué hace `COALESCE(a, b, c)`?", opts: ["Combina columnas", "Retorna el primer valor no NULL", "Suma valores", "Crea alias"], a: 1 },
    { q: "¿Qué es una vista (VIEW)?", opts: ["Copia física de una tabla", "Consulta almacenada como tabla virtual", "Índice especial", "Procedimiento almacenado"], a: 1 },
    { q: "¿Cuál es la función de `INDEX` en SQL?", opts: ["Numera filas", "Acelera búsquedas", "Crea restricciones", "Define claves"], a: 1 },
    { q: "¿Qué hace `BETWEEN 10 AND 20`?", opts: ["Excluye 10 y 20", "Incluye valores entre 10 y 20 inclusive", "Solo entre 11 y 19", "Filtra strings"], a: 1 },
    { q: "¿Qué función devuelve el número de caracteres de un string?", opts: ["SIZE()", "LEN()", "LENGTH()", "COUNT()"], a: 2 },
    { q: "¿Qué es un índice compuesto?", opts: ["Índice de múltiples tablas", "Índice sobre múltiples columnas", "Índice único", "Índice primario"], a: 1 },
    { q: "¿Qué hace `UNION ALL` vs `UNION`?", opts: ["Son idénticos", "UNION ALL conserva duplicados", "UNION conserva duplicados", "UNION ALL es más lento siempre"], a: 1 },
    { q: "¿Qué es una transacción en SQL?", opts: ["Una consulta SELECT", "Un conjunto de operaciones atómicas", "Un tipo de JOIN", "Una función de agregación"], a: 1 },
    { q: "¿Qué hace `ROLLBACK`?", opts: ["Confirma la transacción", "Revierte cambios de la transacción", "Borra la base de datos", "Reinicia el servidor"], a: 1 },
    { q: "¿Cuál es la diferencia entre `CHAR` y `VARCHAR`?", opts: ["Ninguna", "CHAR es longitud fija, VARCHAR variable", "VARCHAR es más rápido siempre", "CHAR acepta números"], a: 1 },
    { q: "¿Qué hace `EXPLAIN` en una query?", opts: ["Comenta el código", "Muestra el plan de ejecución", "Ejecuta la query dos veces", "Valida la sintaxis"], a: 1 },
    { q: "¿Qué es normalización en bases de datos?", opts: ["Comprimir datos", "Organizar datos para reducir redundancia", "Encriptar tablas", "Indexar todas las columnas"], a: 1 },
  ],
  JavaScript: [
    { q: "¿Qué es el Event Loop en JavaScript?", opts: ["Un bucle for especial", "Mecanismo para manejar asincronía", "Un tipo de promesa", "Una función recursiva"], a: 1 },
    { q: "¿Cuál es la diferencia entre `let` y `var`?", opts: ["Ninguna", "`let` tiene scope de bloque", "`var` tiene scope de bloque", "Son alias modernos"], a: 1 },
    { q: "¿Qué retorna `typeof null`?", opts: ["'null'", "'object'", "'undefined'", "'boolean'"], a: 1 },
    { q: "¿Qué hace `Array.prototype.reduce()`?", opts: ["Reduce el tamaño del array", "Acumula valores en un único resultado", "Filtra elementos", "Ordena el array"], a: 1 },
    { q: "¿Qué es un closure?", opts: ["Una función sin retorno", "Función que accede a variables de su scope externo", "Una clase sellada", "Un error de alcance"], a: 1 },
    { q: "¿Cuál es la diferencia entre `==` y `===`?", opts: ["Ninguna en la práctica", "`===` compara valor y tipo", "`==` compara tipo", "Son alias"], a: 1 },
    { q: "¿Qué es `Promise.all()`?", opts: ["Ejecuta promesas en secuencia", "Espera que todas las promesas se resuelvan", "Cancela promesas", "Crea una promesa nueva"], a: 1 },
    { q: "¿Qué hace el operador spread `...`?", opts: ["Multiplica arrays", "Expande un iterable en elementos individuales", "Crea copias profundas", "Filtra undefined"], a: 1 },
    { q: "¿Qué es hoisting?", opts: ["Subir componentes al DOM", "Declaraciones movidas al tope de su scope", "Optimización del motor V8", "Herencia prototípica"], a: 1 },
    { q: "¿Qué hace `Object.freeze()`?", opts: ["Elimina propiedades", "Previene modificaciones al objeto", "Congela herencia", "Serializa el objeto"], a: 1 },
    { q: "¿Qué es debouncing?", opts: ["Eliminar rebotes de botones", "Retrasar ejecución hasta que cesen los llamados", "Una técnica de animación", "Manejo de errores"], a: 1 },
    { q: "¿Qué retorna `[] + []`?", opts: ["[]", "0", "''", "Error"], a: 2 },
    { q: "¿Cuál es la diferencia entre `null` y `undefined`?", opts: ["Son iguales", "`null` es asignado, `undefined` es ausencia de valor", "`undefined` es asignado", "Depende del navegador"], a: 1 },
    { q: "¿Qué hace `Array.from()`?", opts: ["Copia un array", "Crea array desde iterable o array-like", "Aplana arrays anidados", "Filtra elementos falsy"], a: 1 },
    { q: "¿Qué es el prototype chain?", opts: ["Cadena de herencia de prototipos en JS", "Una cadena de promesas", "El historial del DOM", "Una técnica de animación CSS"], a: 0 },
    { q: "¿Qué hace `JSON.stringify()`?", opts: ["Parsea JSON a objeto", "Convierte objeto a string JSON", "Valida formato JSON", "Comprime datos JSON"], a: 1 },
    { q: "¿Qué es `async/await`?", opts: ["Una nueva sintaxis de clases", "Sintaxis para manejar promesas de forma síncrona", "Un nuevo tipo de función", "Una librería de animaciones"], a: 1 },
    { q: "¿Qué hace `Array.prototype.flat()`?", opts: ["Ordena el array", "Aplana arrays anidados", "Elimina duplicados", "Revierte el array"], a: 1 },
    { q: "¿Qué es el DOM?", opts: ["Un lenguaje de programación", "Representación de objetos del documento HTML", "Un framework de JS", "Un protocolo de red"], a: 1 },
    { q: "¿Qué hace `localStorage`?", opts: ["Almacena datos en el servidor", "Almacena datos en el navegador sin expiración", "Crea cookies seguras", "Almacena variables de sesión"], a: 1 },
  ],
  Git: [
    { q: "¿Qué hace `git rebase`?", opts: ["Fusiona ramas como merge", "Reaplica commits sobre otra base", "Revierte commits", "Crea una nueva rama"], a: 1 },
    { q: "¿Cuál es la diferencia entre `git merge` y `git rebase`?", opts: ["Ninguna", "merge preserva historia, rebase la reescribe linearmente", "rebase es más seguro", "merge solo funciona en main"], a: 1 },
    { q: "¿Qué hace `git stash`?", opts: ["Elimina cambios no commiteados", "Guarda temporalmente cambios sin commitear", "Crea un commit temporal", "Sube cambios al remoto"], a: 1 },
    { q: "¿Qué es un conflicto de merge?", opts: ["Error de sintaxis en código", "Cambios incompatibles en el mismo archivo", "Fallo de conexión con remoto", "Commit duplicado"], a: 1 },
    { q: "¿Qué hace `git cherry-pick`?", opts: ["Selecciona archivos del stage", "Aplica un commit específico a la rama actual", "Revierte un commit", "Crea una etiqueta"], a: 1 },
    { q: "¿Qué es HEAD en Git?", opts: ["El primer commit del repo", "Puntero al commit actual o rama activa", "El commit más reciente en main", "El último commit pusheado"], a: 1 },
    { q: "¿Qué hace `git reset --hard`?", opts: ["Reinicia suavemente el historial", "Descarta todos los cambios y vuelve al commit especificado", "Solo mueve HEAD", "Resetea el remoto"], a: 1 },
    { q: "¿Qué es un repositorio bare?", opts: ["Repo sin commits", "Repo sin directorio de trabajo, solo la base de datos git", "Repo público en GitHub", "Repo sin branches"], a: 1 },
    { q: "¿Qué hace `git fetch` vs `git pull`?", opts: ["Son iguales", "fetch descarga sin integrar, pull descarga y hace merge", "pull es más seguro", "fetch actualiza el workspace"], a: 1 },
    { q: "¿Qué es `.gitignore`?", opts: ["Lista de colaboradores", "Archivo que especifica qué ignorar en el tracking", "Log de commits", "Configuración del remoto"], a: 1 },
    { q: "¿Qué hace `git bisect`?", opts: ["Divide la rama en dos", "Búsqueda binaria para encontrar el commit que introduce un bug", "Compara dos commits", "Muestra diferencias de archivos"], a: 1 },
    { q: "¿Qué es un tag en Git?", opts: ["Una rama temporal", "Un puntero estático a un commit específico (versión)", "Un alias de commit", "Una nota en el commit"], a: 1 },
    { q: "¿Qué hace `git log --oneline`?", opts: ["Muestra solo el último commit", "Muestra historial comprimido en una línea por commit", "Filtra commits por autor", "Muestra solo merges"], a: 1 },
    { q: "¿Qué es un fork en GitHub?", opts: ["Dividir una rama", "Copia personal de un repositorio ajeno", "Un tipo de merge", "Clonar localmente"], a: 1 },
    { q: "¿Qué hace `git diff HEAD~1`?", opts: ["Muestra diferencia con el remoto", "Muestra cambios entre el commit actual y el anterior", "Compara dos ramas", "Muestra archivos modificados"], a: 1 },
  ],
  Algoritmos: [
    { q: "¿Cuál es la complejidad de Binary Search?", opts: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], a: 1 },
    { q: "¿Qué estructura de datos usa BFS (Breadth-First Search)?", opts: ["Stack", "Queue", "Heap", "Árbol AVL"], a: 1 },
    { q: "¿Cuál es la complejidad de QuickSort en el peor caso?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], a: 2 },
    { q: "¿Qué es la programación dinámica?", opts: ["Programar con variables dinámicas", "Resolver subproblemas guardando resultados para evitar recalcular", "Usar tipos dinámicos", "Programación orientada a eventos"], a: 1 },
    { q: "¿Qué estructura tiene complejidad O(1) para inserción y acceso?", opts: ["Linked List", "Array", "Hash Map", "Árbol binario"], a: 2 },
    { q: "¿Qué algoritmo usa la técnica Divide y Vencerás?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], a: 1 },
    { q: "¿Qué es un grafo acíclico dirigido (DAG)?", opts: ["Árbol con ciclos", "Grafo dirigido sin ciclos", "Grafo no dirigido", "Árbol binario de búsqueda"], a: 1 },
    { q: "¿Cuál es la propiedad de un Min-Heap?", opts: ["El nodo raíz es el máximo", "El nodo raíz es el mínimo", "Todos los nodos son iguales", "Los hijos son mayores al padre"], a: 1 },
    { q: "¿Qué hace el algoritmo de Dijkstra?", opts: ["Ordena grafos", "Encuentra el camino más corto entre nodos", "Detecta ciclos", "Balancea árboles"], a: 1 },
    { q: "¿Cuál es la diferencia entre DFS y BFS?", opts: ["Ninguna en grafos simples", "DFS usa stack, BFS usa queue", "DFS usa queue, BFS usa stack", "DFS es siempre más rápido"], a: 1 },
    { q: "¿Qué es la notación Big O?", opts: ["El mejor caso de un algoritmo", "Describe el crecimiento en el peor caso", "La velocidad exacta en ms", "El espacio en memoria usado"], a: 1 },
    { q: "¿Cuánta memoria extra usa MergeSort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2 },
    { q: "¿Qué es memoización?", opts: ["Usar memoria RAM adicional", "Cachear resultados de funciones para evitar recalculos", "Ordenar datos en memoria", "Comprimir algoritmos"], a: 1 },
    { q: "¿Cuál es la complejidad de acceder a un elemento de un array por índice?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], a: 2 },
    { q: "¿Qué algoritmo de sort es más eficiente para datos casi ordenados?", opts: ["QuickSort", "MergeSort", "Insertion Sort", "Heap Sort"], a: 2 },
  ],
};

const LANG_CONFIG = {
  Python: { color: "#10b981", bg: "#063d2a", icon: "🐍", label: "Python" },
  SQL: { color: "#f59e0b", bg: "#3d2b0a", icon: "🗄️", label: "SQL" },
  JavaScript: { color: "#eab308", bg: "#3d3000", icon: "⚡", label: "JavaScript" },
  Git: { color: "#00403", bg: "#3d1a00", icon: "🔀", label: "GitHub" },
  Algoritmos: { color: "#3b82f6", bg: "#1e3a5f", icon: "🧠", label: "Algoritmos" },
};

const TIMER_SECONDS = 15;

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getRandomQuestions(bank, count = 10) {
  const shuffled = shuffle(bank);
  return shuffled.slice(0, count).map((q) => {
    const combined = q.opts.map((o, i) => ({ text: o, correct: i === q.a }));
    const shuffledOpts = shuffle(combined);
    return {
      question: q.q,
      options: shuffledOpts.map((o) => o.text),
      answer: shuffledOpts.findIndex((o) => o.correct),
    };
  });
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home"); // home | game | result
  const [selectedLang, setSelectedLang] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [timer, setTimer] = useState(TIMER_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [scoreHistory, setScoreHistory] = useState({});
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [answers, setAnswers] = useState([]); // track wrong answers

  const handleTimeout = useCallback(() => {
    if (selected !== null || timedOut) return;
    setTimedOut(true);
    setShowResult(true);
    setStreak(0);
  }, [selected, timedOut]);

  useEffect(() => {
    if (screen !== "game" || showResult) return;
    if (timer <= 0) { handleTimeout(); return; }
    const t = setTimeout(() => setTimer((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, screen, showResult, handleTimeout]);

  function startGame(lang) {
    setSelectedLang(lang);
    setQuestions(getRandomQuestions(QUESTIONS_BANK[lang]));
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setTimer(TIMER_SECONDS);
    setTimedOut(false);
    setStreak(0);
    setBestStreak(0);
    setAnswers([]);
    setScreen("game");
  }

  function handleAnswer(idx) {
    if (selected !== null || timedOut) return;
    setSelected(idx);
    setShowResult(true);
    const q = questions[current];
    const correct = idx === q.answer;
    if (correct) {
      setScore((s) => s + (timer > 15 ? 150 : timer > 10 ? 100 : 70));
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
    } else {
      setStreak(0);
      setAnswers((prev) => [...prev, { ...q, userAnswer: q.options[idx], lang: selectedLang }]);
    }
  }

  function nextQuestion() {
    if (current + 1 >= questions.length) {
      setScoreHistory((h) => ({ ...h, [selectedLang]: Math.max(score, h[selectedLang] || 0) }));
      setScreen("result");
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowResult(false);
      setTimer(TIMER_SECONDS);
      setTimedOut(false);
    }
  }

  const cfg = selectedLang ? LANG_CONFIG[selectedLang] : null;
  const q = questions[current];
  const timerPct = (timer / TIMER_SECONDS) * 100;
  const timerColor = timer > 10 ? "#10b981" : timer > 5 ? "#f59e0b" : "#ef4444";

  // ── HOME ──────────────────────────────────────────────────────────────────
  if (screen === "home") return (
    <div style={{
      minHeight: "100vh", background: "#000000",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "24px",
      fontFamily: "'Courier New', monospace"
    }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes glow { 0%,100%{text-shadow:0 0 20px #3b82f6} 50%{text-shadow:0 0 40px #60a5fa,0 0 60px #3b82f6} }
        .lang-btn:hover { transform: scale(1.05) !important; }
        .lang-btn { transition: transform 0.2s, box-shadow 0.2s !important; }
      `}</style>

      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <div style={{ fontSize: "3.5rem", marginBottom: "8px", animation: "float 3s ease-in-out infinite" }}>💻</div>
        <h1 style={{
          fontSize: "clamp(2rem,6vw,3.5rem)", fontWeight: 900, margin: 0,
          color: "#ff0000", letterSpacing: "-0.03em",
          animation: "glow 3s ease-in-out infinite"
        }}>CODE QUIZ XDD</h1>
        <p style={{ color: "#64748b", margin: "8px 0 0", fontSize: "0.9rem", letterSpacing: "0.2em" }}>
          DESAFÍO DE PROGRAMACIÓN V1 xd
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "16px", width: "100%", maxWidth: "700px" }}>
        {Object.entries(LANG_CONFIG).map(([lang, c]) => {
          const best = scoreHistory[lang];
          return (
            <button
              key={lang}
              className="lang-btn"
              onClick={() => startGame(lang)}
              style={{
                background: c.bg, border: `2px solid ${c.color}40`,
                borderRadius: "16px", padding: "20px 16px",
                cursor: "pointer", textAlign: "center",
                boxShadow: `0 0 20px ${c.color}15`
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{c.icon}</div>
              <div style={{ color: c.color, fontWeight: 700, fontSize: "0.9rem" }}>{c.label}</div>
              {best && (
                <div style={{ color: "#475569", fontSize: "0.7rem", marginTop: "4px" }}>
                  mejor: {best}pts
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: "40px", display: "flex", gap: "32px", color: "#334155", fontSize: "0.75rem" }}>
        <span>⏱ 20s por pregunta</span>
        <span>⚡ 10 preguntas</span>
        <span>🔥 bonus racha</span>
      </div>
    </div>
  );

  // ── GAME ──────────────────────────────────────────────────────────────────
  if (screen === "game" && q) return (
    <div style={{
      minHeight: "100vh", background: "#0a0e1a",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "24px 16px", fontFamily: "'Courier New', monospace"
    }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }
        @keyframes pop { 0%{transform:scale(1)} 50%{transform:scale(1.04)} 100%{transform:scale(1)} }
        .opt-btn:hover:not([disabled]) { filter: brightness(1.15) !important; transform: translateX(4px) !important; }
        .opt-btn { transition: all 0.15s !important; }
      `}</style>

      {/* Header */}
      <div style={{ width: "100%", maxWidth: "620px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <button onClick={() => setScreen("home")} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "0.8rem" }}>
          ← SALIR
        </button>
        <div style={{ display: "flex", gap: "20px", fontSize: "0.8rem" }}>
          <span style={{ color: cfg.color }}>
            {cfg.icon} {selectedLang}
          </span>
          <span style={{ color: "#94a3b8" }}>{current + 1}/{questions.length}</span>
          {streak >= 2 && (
            <span style={{ color: "#f97316" }}>🔥×{streak}</span>
          )}
        </div>
        <span style={{ color: "#fff", fontWeight: 700 }}>
          ⭐ {score}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ width: "100%", maxWidth: "620px", height: "4px", background: "#1e293b", borderRadius: "2px", marginBottom: "24px", overflow: "hidden" }}>
        <div style={{
          height: "100%", background: cfg.color,
          width: `${((current) / questions.length) * 100}%`,
          transition: "width 0.4s ease", borderRadius: "2px"
        }} />
      </div>

      {/* Timer */}
      <div style={{ width: "100%", maxWidth: "620px", marginBottom: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ color: "#475569", fontSize: "0.72rem", letterSpacing: "0.1em" }}>TIEMPO</span>
          <span style={{
            color: timerColor, fontWeight: 700, fontSize: "0.9rem",
            animation: timer <= 5 ? "pulse 0.5s infinite" : "none"
          }}>{timer}s</span>
        </div>
        <div style={{ height: "6px", background: "#1e293b", borderRadius: "3px", overflow: "hidden" }}>
          <div style={{
            height: "100%", background: timerColor,
            width: `${timerPct}%`, transition: "width 1s linear, background 0.3s",
            borderRadius: "3px"
          }} />
        </div>
      </div>

      {/* Question */}
      <div style={{
        width: "100%", maxWidth: "620px",
        background: "#111827", border: `1px solid ${cfg.color}30`,
        borderRadius: "16px", padding: "24px", marginBottom: "20px",
        boxShadow: `0 0 30px ${cfg.color}10`
      }}>
        <p style={{ margin: 0, color: "#e2e8f0", fontSize: "clamp(0.95rem,3vw,1.1rem)", lineHeight: 1.7, fontWeight: 500 }}>
          {q.question}
        </p>
      </div>

      {/* Options */}
      <div style={{ width: "100%", maxWidth: "620px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          const isSelected = i === selected;
          let bg = "#111827";
          let border = "1px solid #1e293b";
          let color = "#94a3b8";
          if (showResult) {
            if (isCorrect) { bg = "rgba(16,185,129,0.12)"; border = "1px solid #10b981"; color = "#10b981"; }
            else if (isSelected && !isCorrect) { bg = "rgba(239,68,68,0.12)"; border = "1px solid #ef4444"; color = "#ef4444"; }
          }
          return (
            <button
              key={i}
              className="opt-btn"
              disabled={showResult}
              onClick={() => handleAnswer(i)}
              style={{
                background: bg, border, borderRadius: "12px",
                padding: "14px 18px", cursor: showResult ? "default" : "pointer",
                textAlign: "left", color, fontSize: "0.9rem",
                display: "flex", alignItems: "center", gap: "12px",
                animation: showResult && isSelected && !isCorrect ? "shake 0.4s" : "none"
              }}
            >
              <span style={{
                width: "28px", height: "28px", borderRadius: "50%",
                background: showResult && isCorrect ? "#10b981" : showResult && isSelected ? "#ef4444" : "#1e293b",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.75rem", fontWeight: 700, flexShrink: 0,
                color: showResult ? "#fff" : "#475569"
              }}>
                {showResult && isCorrect ? "✓" : showResult && isSelected ? "✗" : String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Timeout message */}
      {timedOut && !selected && (
        <div style={{ marginTop: "16px", color: "#f59e0b", fontSize: "0.85rem", textAlign: "center" }}>
          ⏰ ¡Tiempo agotado! La respuesta era: <strong style={{ color: "#fff" }}>{q.options[q.answer]}</strong>
        </div>
      )}

      {/* Next button */}
      {showResult && (
        <button
          onClick={nextQuestion}
          style={{
            marginTop: "20px", padding: "14px 40px",
            background: cfg.color, color: "#000",
            border: "none", borderRadius: "12px",
            fontWeight: 800, fontSize: "0.9rem", cursor: "pointer",
            letterSpacing: "0.05em", fontFamily: "'Courier New', monospace",
            animation: "pop 0.3s ease"
          }}
        >
          {current + 1 >= questions.length ? "Mirar que onda el resultado →" : "Siguiente →"}
        </button>
      )}
    </div>
  );

  // ── RESULT ────────────────────────────────────────────────────────────────
  if (screen === "result") {
    const pct = (score / (questions.length * 150)) * 100;
    const grade = pct >= 90 ? "S" : pct >= 75 ? "A" : pct >= 60 ? "B" : pct >= 40 ? "C" : "D";
    const gradeColor = { S: "#f59e0b", A: "#10b981", B: "#3b82f6", C: "#8b5cf6", D: "#ef4444" }[grade];
    const msg = { S: "¡Alto capo sos! 🏆", A: "¡Re bien! 🎉", B: "¡Ta bien! 👍", C: "Medio pelo 💪", D: "¡Ponete a estudiar! 📚" }[grade];

    return (
      <div style={{
        minHeight: "100vh", background: "#0a0e1a",
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", padding: "24px",
        fontFamily: "'Courier New', monospace"
      }}>
        <div style={{
          width: "100%", maxWidth: "480px",
          background: "#111827", border: `2px solid ${gradeColor}40`,
          borderRadius: "24px", padding: "40px 32px", textAlign: "center",
          boxShadow: `0 0 60px ${gradeColor}15`
        }}>
          <div style={{ fontSize: "4rem", fontWeight: 900, color: gradeColor, marginBottom: "4px" }}>{grade}</div>
          <div style={{ color: "#fff", fontSize: "1.3rem", fontWeight: 700, marginBottom: "8px" }}>{msg}</div>
          <div style={{ color: "#64748b", fontSize: "0.8rem", marginBottom: "32px" }}>
            {cfg.icon} {selectedLang}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "32px" }}>
            {[
              { label: "PUNTOS", value: score, color: cfg.color },
              { label: "RACHA", value: `×${bestStreak}`, color: "#f97316" },
              { label: "ACIERTOS", value: `${questions.length - answers.length}/${questions.length}`, color: "#10b981" },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ background: "#0a0e1a", borderRadius: "12px", padding: "16px 8px" }}>
                <div style={{ color, fontSize: "1.4rem", fontWeight: 800 }}>{value}</div>
                <div style={{ color: "#475569", fontSize: "0.65rem", letterSpacing: "0.1em", marginTop: "4px" }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={() => startGame(selectedLang)}
              style={{
                flex: 1, padding: "14px", background: cfg.color, color: "#000",
                border: "none", borderRadius: "12px", fontWeight: 800,
                fontSize: "0.85rem", cursor: "pointer", fontFamily: "'Courier New', monospace"
              }}
            >
              🔄 REINTENTAR
            </button>
            <button
              onClick={() => setScreen("home")}
              style={{
                flex: 1, padding: "14px", background: "#1e293b", color: "#94a3b8",
                border: "1px solid #334155", borderRadius: "12px", fontWeight: 700,
                fontSize: "0.85rem", cursor: "pointer", fontFamily: "'Courier New', monospace"
              }}
            >
              🏠 INICIO
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}