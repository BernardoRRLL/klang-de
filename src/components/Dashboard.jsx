import React, { useState } from 'react';
import {
  BookOpen, Sparkles, Play, CheckCircle2, History, MessageSquare,
  ChevronDown, ChevronRight, ArrowRight, Trophy, Flame
} from 'lucide-react';
import { CURRICULUM, TUTORS } from '../data/curriculum';

// Extrae el subnivel (A1.1, A1.2, A2.1, A2.2) del id del módulo (a11-... -> A1.1)
const getSublevel = (moduleId) => {
  const prefix = (moduleId || '').slice(0, 3); // 'a11', 'a12', 'a21', 'a22'
  const map = {
    a11: 'A1.1',
    a12: 'A1.2',
    a21: 'A2.1',
    a22: 'A2.2'
  };
  return map[prefix] || 'Otros';
};

const SUBLEVEL_ORDER = ['A1.1', 'A1.2', 'A2.1', 'A2.2'];

export default function Dashboard({
  profile,
  tutorId,
  onChangeTutor,
  onChangeProfile,
  onOpenNotebook,
  onStartLesson
}) {
  const [customTopic, setCustomTopic] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const completedLessons = profile.completedLessons || [];
  const allLessons = CURRICULUM.flatMap((m) => m.lessons);
  const totalLessons = allLessons.length;
  const completedCount = allLessons.filter((l) => completedLessons.includes(l.id)).length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const nextLesson = allLessons.find((l) => !completedLessons.includes(l.id)) || null;
  const activeTutor = TUTORS[tutorId] || TUTORS.stefan;

  const savedSessions = profile.savedSessions || [];
  const lastSession = savedSessions.length > 0 ? savedSessions[0] : null;

  // Agrupar módulos por subnivel
  const modulesBySublevel = CURRICULUM.reduce((acc, mod) => {
    const sub = getSublevel(mod.id);
    if (!acc[sub]) acc[sub] = [];
    acc[sub].push(mod);
    return acc;
  }, {});

  const availableSublevels = SUBLEVEL_ORDER.filter((s) => modulesBySublevel[s]?.length > 0);

  // Subnivel activo por defecto: el de la próxima lección pendiente (o el primero)
  const defaultSublevel = (() => {
    if (!nextLesson) return availableSublevels[0];
    const mod = CURRICULUM.find((m) => m.lessons.some((l) => l.id === nextLesson.id));
    return mod ? getSublevel(mod.id) : availableSublevels[0];
  })();

  const [activeSublevel, setActiveSublevel] = useState(defaultSublevel);
  const [expandedModuleId, setExpandedModuleId] = useState(() => {
    if (!nextLesson) return null;
    const mod = CURRICULUM.find((m) => m.lessons.some((l) => l.id === nextLesson.id));
    return mod ? mod.id : null;
  });

  const toggleModule = (moduleId) => {
    setExpandedModuleId((prev) => (prev === moduleId ? null : moduleId));
  };

  const handleStartCustom = (e) => {
    e.preventDefault();
    if (!customTopic.trim()) return;
    const topic = customTopic.trim();
    setCustomTopic('');
    setShowCustom(false);
    onStartLesson({
      id: `custom-${Date.now()}`,
      title: topic,
      level: profile.current_level || 'A1.0',
      scenario: `El alumno pidió practicar este tema específico hoy: "${topic}". Enséñale el vocabulario base y guíalo en una conversación progresiva.`,
      objectives: [
        'Dominar las palabras clave del tema',
        'Construir frases completas con buena pronunciación',
        'Completar al menos 6 intercambios con el profesor'
      ]
    });
  };

  const handleResumeSession = (sess) => {
    onStartLesson(
      {
        id: sess.lesson_id,
        title: sess.title,
        level: profile.current_level,
        scenario: sess.scenario_prompt || sess.title,
        objectives: [
          'Continuar la conversación pendiente',
          'Aplicar las correcciones del profesor',
          'Completar al menos 6 intercambios'
        ]
      },
      sess
    );
  };

  // Progreso por subnivel (lecciones completadas / total del subnivel)
  const getSublevelProgress = (sub) => {
    const mods = modulesBySublevel[sub] || [];
    const total = mods.reduce((sum, m) => sum + m.lessons.length, 0);
    const done = mods.reduce(
      (sum, m) => sum + m.lessons.filter((l) => completedLessons.includes(l.id)).length,
      0
    );
    return { done, total };
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      {/* Barra superior */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-slate-950/85 border-b border-slate-900 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={onChangeProfile}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-2xl overflow-hidden shadow">
              {profile.avatar_image ? (
                <img src={profile.avatar_image} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <div
                  className={`w-full h-full bg-gradient-to-br ${
                    profile.avatar_color || 'from-blue-600 to-indigo-700'
                  } flex items-center justify-center font-bold text-base text-white`}
                >
                  {profile.avatar_icon && profile.avatar_icon !== 'user'
                    ? profile.avatar_icon
                    : profile.name[0]}
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-white">{profile.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-white">
                  Cambiar
                </span>
              </div>
              <p className="text-[11px] text-slate-400">{profile.current_level}</p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenNotebook}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-semibold text-emerald-300 hover:border-emerald-700/60 transition"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Cuaderno</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px]">
                {(profile.notebook || []).length}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pt-6 space-y-6">
        {/* HERO PERSONAL */}
        <section className="rounded-3xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-900 border border-indigo-800/40 p-5 shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-indigo-300/80 font-semibold">
                Tu progreso
              </p>
              <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
                {completedCount === 0
                  ? `¡Vamos, ${profile.name}!`
                  : completedCount === totalLessons
                  ? `¡Completaste todo, ${profile.name}! 🎉`
                  : `Vas muy bien, ${profile.name}`}
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                {completedCount} de {totalLessons} sesiones completadas · {progressPercent}%
              </p>

              <div className="mt-3 w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-emerald-400 to-teal-400 transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-amber-400" />
              </div>
              <span className="text-[10px] text-slate-400 font-semibold">
                {completedCount}/{totalLessons}
              </span>
            </div>
          </div>

          {/* Tutor inline */}
          <div className="mt-4 pt-4 border-t border-slate-800/60 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Practicando con</span>
              <span className="font-bold text-white">{activeTutor.name}</span>
            </div>
            <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800">
              {Object.values(TUTORS).map((t) => (
                <button
                  key={t.id}
                  onClick={() => onChangeTutor(t.id)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-semibold transition ${
                    tutorId === t.id
                      ? 'bg-slate-800 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ACCIÓN PRINCIPAL: Continuar o Próxima sesión */}
        {lastSession ? (
          <section className="rounded-3xl bg-slate-900/80 border border-sky-800/50 p-5 space-y-3 shadow-lg">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-sky-400" />
              <h2 className="font-bold text-sm text-white">Continuar donde quedaste</h2>
            </div>
            <button
              onClick={() => handleResumeSession(lastSession)}
              className="w-full rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-sky-500/60 p-4 flex items-center justify-between gap-3 text-left transition group"
            >
              <div className="min-w-0">
                <h3 className="font-bold text-sm text-white truncate">{lastSession.title}</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {(lastSession.messages || []).filter((m) => m.role === 'user').length} respuestas tuyas ·{' '}
                  {TUTORS[lastSession.tutor_id || 'stefan']?.name}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <MessageSquare className="w-4 h-4 text-sky-400" />
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white transition" />
              </div>
            </button>

            {savedSessions.length > 1 && (
              <details className="text-xs">
                <summary className="cursor-pointer text-slate-400 hover:text-slate-200 select-none">
                  Ver otras {savedSessions.length - 1} conversaciones en curso
                </summary>
                <div className="mt-2 space-y-2">
                  {savedSessions.slice(1, 5).map((sess) => (
                    <button
                      key={sess.id}
                      onClick={() => handleResumeSession(sess)}
                      className="w-full rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-sky-500/40 p-3 flex items-center justify-between gap-3 text-left transition"
                    >
                      <div className="min-w-0">
                        <h4 className="font-semibold text-xs text-white truncate">{sess.title}</h4>
                        <p className="text-[10px] text-slate-500">
                          {(sess.messages || []).filter((m) => m.role === 'user').length} respuestas
                        </p>
                      </div>
                      <MessageSquare className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </details>
            )}
          </section>
        ) : nextLesson && (
          <section className="rounded-3xl bg-slate-900/80 border border-emerald-800/50 p-5 space-y-3 shadow-lg">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-emerald-400" />
              <h2 className="font-bold text-sm text-white">Tu próxima sesión</h2>
            </div>
            <button
              onClick={() => onStartLesson(nextLesson)}
              className="w-full rounded-2xl bg-gradient-to-br from-emerald-600/20 to-teal-600/10 border border-emerald-700/40 hover:border-emerald-500/70 p-4 flex items-center justify-between gap-3 text-left transition group"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                    Sesión {nextLesson.id} · {nextLesson.level}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-white truncate">{nextLesson.title}</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{nextLesson.scenario}</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                <Play className="w-4 h-4 text-slate-950 fill-current" />
              </div>
            </button>
          </section>
        )}

        {/* PRACTICAR ALGO PUNTUAL (colapsable) */}
        <section className="rounded-3xl bg-slate-900/60 border border-slate-800/80 overflow-hidden">
          <button
            onClick={() => setShowCustom((v) => !v)}
            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-900/80 transition"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <div>
                <h3 className="font-bold text-sm text-white">Practicar algo puntual</h3>
                <p className="text-[11px] text-slate-400">
                  ¿Querés hablar de un tema específico con {activeTutor.name}?
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform ${showCustom ? 'rotate-180' : ''}`}
            />
          </button>

          {showCustom && (
            <div className="px-5 pb-5 space-y-3 border-t border-slate-800/60 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Practicar los números del 1 al 50',
                  'Comprar pasajes de tren en la estación',
                  'Pedir un café y cuenta en un restaurante',
                  'Hablar sobre mi trabajo y equipo'
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setCustomTopic(chip)}
                    className="text-[11px] px-3 py-1 rounded-full bg-slate-950/70 border border-slate-800 text-slate-300 hover:border-indigo-500 hover:text-white transition"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form onSubmit={handleStartCustom} className="flex gap-2">
                <input
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder="Escribe cualquier tema o situación..."
                  className="flex-1 rounded-2xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shrink-0 shadow transition"
                >
                  Conversar
                </button>
              </form>
            </div>
          )}
        </section>

        {/* CUADERNO INSIGHT */}
        {(profile.notebook || []).length > 0 && (
          <section>
            <button
              onClick={onOpenNotebook}
              className="w-full rounded-3xl bg-slate-900/70 border border-slate-800/80 hover:border-emerald-600/50 p-4 flex items-center justify-between gap-3 text-left transition group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">
                    Tu cuaderno tiene {(profile.notebook || []).length} frases
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Repasá lo que practicaste en tus clases
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition" />
            </button>
          </section>
        )}

        {/* RUTAS CON TABS POR SUBNIVEL */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm text-white">Tus rutas</h2>
            <span className="text-[11px] text-slate-500">
              {availableSublevels.length} subniveles
            </span>
          </div>

          {/* Tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {availableSublevels.map((sub) => {
              const { done, total } = getSublevelProgress(sub);
              const isActive = activeSublevel === sub;
              const isDone = total > 0 && done === total;
              return (
                <button
                  key={sub}
                  onClick={() => {
                    setActiveSublevel(sub);
                    setExpandedModuleId(null);
                  }}
                  className={`px-3.5 py-2 rounded-2xl text-xs font-semibold border transition shrink-0 flex items-center gap-2 ${
                    isActive
                      ? 'bg-slate-800 border-slate-700 text-white shadow'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{sub}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-950 text-slate-400'
                    }`}
                  >
                    {done}/{total}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Módulos del subnivel activo */}
          <div className="space-y-2.5">
            {(modulesBySublevel[activeSublevel] || []).map((module) => {
              const Icon = module.icon;
              const moduleCompleted = module.lessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;
              const moduleTotal = module.lessons.length;
              const isExpanded = expandedModuleId === module.id;
              const moduleDone = moduleCompleted === moduleTotal;

              return (
                <div
                  key={module.id}
                  className={`rounded-3xl border overflow-hidden transition ${
                    moduleDone
                      ? 'bg-emerald-950/20 border-emerald-800/40'
                      : 'bg-slate-900/70 border-slate-800/80'
                  }`}
                >
                  <button
                    onClick={() => toggleModule(module.id)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-900/60 transition"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          moduleDone
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-slate-950 text-amber-400'
                        }`}
                      >
                        {moduleDone ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-sm text-white truncate">{module.title}</h3>
                        <p className="text-[11px] text-slate-500">
                          {moduleCompleted}/{moduleTotal} lecciones
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform shrink-0 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-2 border-t border-slate-800/60 pt-3">
                      {module.lessons.map((lesson) => {
                        const isCompleted = completedLessons.includes(lesson.id);
                        return (
                          <div
                            key={lesson.id}
                            className={`rounded-2xl border p-3.5 flex items-center justify-between gap-3 transition ${
                              isCompleted
                                ? 'bg-emerald-950/20 border-emerald-800/30'
                                : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                            }`}
                          >
                            <div className="space-y-1 flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-amber-400">
                                  {lesson.id} · {lesson.level}
                                </span>
                                {isCompleted && (
                                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                                    <CheckCircle2 className="w-3 h-3" /> Superada
                                  </span>
                                )}
                              </div>
                              <h4 className="font-bold text-xs text-white">{lesson.title}</h4>
                              <p className="text-[11px] text-slate-400 line-clamp-2">
                                {lesson.scenario}
                              </p>
                            </div>

                            <button
                              onClick={() => onStartLesson(lesson)}
                              className={`px-3.5 py-2 rounded-xl font-bold text-[11px] flex items-center gap-1.5 shrink-0 transition ${
                                isCompleted
                                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                              }`}
                            >
                              <Play className="w-3 h-3 fill-current" />
                              <span>{isCompleted ? 'Repasar' : 'Entrar'}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
