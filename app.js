(function () {
  const DATA = window.AI_PLANNER_DATA;
  const STORAGE_KEY = DATA.STORAGE_KEY;

  let state = {
    activeTab: 'dashboard',
    yearFilter: 'all',
    trackFilter: 'all',
    expandedPhases: { p1: true, p2: true, p3: false, p4: false, p5: false, p6: false, p7: false, p8: false },
    profile: JSON.parse(JSON.stringify(DATA.DEFAULT_PROFILE)),
    routines: [],
    phases: [],
    portfolio: [],
    logs: [],
    ideas: [],
    resources: [],
    ytChannels: [],
    ytVideos: [],
    ytSubTab: 'channels',
    ytCategory: '전체',
    ytSearch: '',
    ytSort: 'pinned',
    routineOpenMobile: false,
    darkMode: false
  };

  let chartInstance = null;
  let confirmCallback = null;
  let toastTimer = null;
  let currentPreviewVideoId = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.profile = Object.assign(clone(DATA.DEFAULT_PROFILE), parsed.profile || {});
        state.routines = Array.isArray(parsed.routines) ? parsed.routines : clone(DATA.WEEKLY_ROUTINES);
        state.phases = Array.isArray(parsed.phases) ? parsed.phases : clone(DATA.DEFAULT_PHASES);
        state.portfolio = Array.isArray(parsed.portfolio) ? parsed.portfolio : clone(DATA.DEFAULT_PORTFOLIO);
        state.logs = Array.isArray(parsed.logs) ? parsed.logs : clone(DATA.DEFAULT_LOGS);
        state.ideas = Array.isArray(parsed.ideas) ? parsed.ideas : clone(DATA.DEFAULT_IDEAS);
        state.resources = Array.isArray(parsed.resources) ? parsed.resources : clone(DATA.DEFAULT_RESOURCES);
        state.ytChannels = Array.isArray(parsed.ytChannels) ? parsed.ytChannels : clone(DATA.DEFAULT_YT_CHANNELS);
        state.ytVideos = Array.isArray(parsed.ytVideos) ? parsed.ytVideos : clone(DATA.DEFAULT_YT_VIDEOS);
        state.expandedPhases = parsed.expandedPhases || state.expandedPhases;
        state.darkMode = Boolean(parsed.darkMode);
        return;
      }
    } catch (e) {
      // Fallback to defaults if storage is unavailable or corrupted
    }
    resetToDefaults(false);
  }

  function resetToDefaults(shouldSave) {
    state.profile = clone(DATA.DEFAULT_PROFILE);
    state.routines = clone(DATA.WEEKLY_ROUTINES);
    state.phases = clone(DATA.DEFAULT_PHASES);
    state.portfolio = clone(DATA.DEFAULT_PORTFOLIO);
    state.logs = clone(DATA.DEFAULT_LOGS);
    state.ideas = clone(DATA.DEFAULT_IDEAS);
    state.resources = clone(DATA.DEFAULT_RESOURCES);
    state.ytChannels = clone(DATA.DEFAULT_YT_CHANNELS);
    state.ytVideos = clone(DATA.DEFAULT_YT_VIDEOS);
    state.ytCategory = '전체';
    state.ytSearch = '';
    state.expandedPhases = { p1: true, p2: true, p3: false, p4: false, p5: false, p6: false, p7: false, p8: false };
    if (shouldSave) saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        profile: state.profile,
        routines: state.routines,
        phases: state.phases,
        portfolio: state.portfolio,
        logs: state.logs,
        ideas: state.ideas,
        resources: state.resources,
        ytChannels: state.ytChannels,
        ytVideos: state.ytVideos,
        expandedPhases: state.expandedPhases,
        darkMode: state.darkMode
      }));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function trackBadgeClass(track) {
    if (track === 'Antigravity') return 'track-badge-Antigravity';
    if (track === 'Copilot Studio') return 'track-badge-Copilot';
    if (track === '수익화') return 'track-badge-수익화';
    return 'track-badge-기초';
  }

  function colorBadgeClass(color) {
    const map = {
      indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
      emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
      rose: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
      amber: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
      sky: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
      teal: 'bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
    };
    return map[color] || map.indigo;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function applyTheme() {
    const html = document.documentElement;
    const sun = document.getElementById('iconSun');
    const moon = document.getElementById('iconMoon');
    if (state.darkMode) {
      html.classList.add('dark');
      sun.classList.remove('hidden');
      moon.classList.add('hidden');
    } else {
      html.classList.remove('dark');
      sun.classList.add('hidden');
      moon.classList.remove('hidden');
    }
  }

  function getStats() {
    let totalTasks = 0;
    let doneTasks = 0;
    let year1Total = 0;
    let year1Done = 0;
    let year2Total = 0;
    let year2Done = 0;
    let currentPhase = state.phases[0] || { id: 'p1', quarter: '', title: '', goal: '', tasks: [] };

    state.phases.forEach(p => {
      const pTotal = p.tasks.length;
      const pDone = p.tasks.filter(t => t.done).length;
      totalTasks += pTotal;
      doneTasks += pDone;
      if (p.year === 1) {
        year1Total += pTotal;
        year1Done += pDone;
      } else {
        year2Total += pTotal;
        year2Done += pDone;
      }
    });

    for (const p of state.phases) {
      if (p.tasks.some(t => !t.done)) {
        currentPhase = p;
        break;
      }
    }

    const totalPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
    const totalMinutes = state.logs.reduce((acc, l) => acc + (Number(l.minutes) || 0), 0);

    // Recent 7 days study minutes
    const now = new Date();
    const sevenDaysAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
    const weeklyMinutes = state.logs.reduce((acc, l) => {
      if (!l.date) return acc;
      const d = new Date(l.date + 'T00:00:00');
      if (!isNaN(d.getTime()) && d >= sevenDaysAgo) {
        return acc + (Number(l.minutes) || 0);
      }
      return acc;
    }, 0);

    const routineDone = state.routines.filter(r => r.done).length;

    return {
      totalTasks,
      doneTasks,
      totalPct,
      year1Total,
      year1Done,
      year2Total,
      year2Done,
      currentPhase,
      totalMinutes,
      weeklyMinutes,
      routineDone
    };
  }

  function updateHeaderAndTabs() {
    const stats = getStats();
    document.getElementById('heroProgressText').textContent = stats.totalPct + '%';
    document.getElementById('heroProgressBar').style.width = stats.totalPct + '%';
    document.getElementById('tabLogCount').textContent = state.logs.length;
    document.getElementById('tabPortfolioCount').textContent = state.portfolio.length;
    document.getElementById('tabIdeaCount').textContent = state.ideas.length;
    document.getElementById('tabYoutubeCount').textContent = state.ytVideos.length;

    const retireStr = state.profile.retirementDate || '2028-12-10';
    const targetDate = new Date(retireStr + 'T00:00:00');
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.ceil((targetDate - today) / (1000 * 60 * 60 * 24));
    const ddayText = diffDays > 0 ? `D-${diffDays}` : diffDays === 0 ? 'D-Day!' : `D+${Math.abs(diffDays)}`;
    const ddayDesktop = document.getElementById('heroDdayBadge');
    const ddayMobile = document.getElementById('heroDdayBadgeMobile');
    if (ddayDesktop) ddayDesktop.textContent = ddayText;
    if (ddayMobile) ddayMobile.textContent = ddayText;
    document.getElementById('heroDdayDate').textContent = `목표일: ${retireStr.replace(/-/g, '.')}`;

    document.querySelectorAll('.nav-tab').forEach(btn => {
      const active = btn.dataset.tab === state.activeTab;
      btn.className = active
        ? 'nav-tab px-3.5 py-2 rounded-lg text-sm font-bold transition whitespace-nowrap cursor-pointer bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
        : 'nav-tab px-3.5 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap cursor-pointer text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white';
    });

    document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
      const active = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
    });
  }

  function renderDashboard() {
    const stats = getStats();
    const cp = stats.currentPhase;
    const nextTasks = cp ? cp.tasks.filter(t => !t.done).slice(0, 4) : [];
    const y1Pct = stats.year1Total ? Math.round((stats.year1Done / stats.year1Total) * 100) : 0;
    const y2Pct = stats.year2Total ? Math.round((stats.year2Done / stats.year2Total) * 100) : 0;
    const totalHours = (stats.totalMinutes / 60).toFixed(1);
    const weeklyGoal = Math.max(60, Number(state.profile.weeklyGoalMinutes) || 420);
    const weeklyPct = Math.min(100, Math.round((stats.weeklyMinutes / weeklyGoal) * 100));

    const container = document.getElementById('viewContainer');
    container.innerHTML = `
      <div class="space-y-4 sm:space-y-5">
        <!-- KPI Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-3.5 sm:p-4 space-y-1">
            <span class="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-zinc-400">전체 로드맵 과제</span>
            <p class="text-xl sm:text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">${stats.doneTasks} <span class="text-xs sm:text-sm font-semibold text-slate-400">/ ${stats.totalTasks}</span></p>
            <p class="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400">달성률 ${stats.totalPct}% · 포폴 ${state.portfolio.length}건</p>
          </div>
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-3.5 sm:p-4 space-y-1">
            <span class="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-zinc-400">Year 1 (학습 올인)</span>
            <p class="text-xl sm:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">${y1Pct}%</p>
            <p class="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400">${stats.year1Done} / ${stats.year1Total} 완료</p>
          </div>
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-3.5 sm:p-4 space-y-1">
            <span class="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-zinc-400">Year 2 (수익화)</span>
            <p class="text-xl sm:text-2xl font-extrabold text-amber-600 dark:text-amber-400">${y2Pct}%</p>
            <p class="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400">${stats.year2Done} / ${stats.year2Total} 완료</p>
          </div>
          <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-3.5 sm:p-4 space-y-1.5">
            <div class="flex items-center justify-between text-[11px] sm:text-xs font-medium text-slate-500 dark:text-zinc-400">
              <span>최근 7일 학습</span>
              <span class="font-bold text-indigo-600 dark:text-indigo-400">${weeklyPct}%</span>
            </div>
            <p class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">${stats.weeklyMinutes}분 <span class="text-[11px] sm:text-xs font-medium text-slate-400">/ ${weeklyGoal}분</span></p>
            <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
              <div class="h-full bg-indigo-600 rounded-full" style="width:${weeklyPct}%"></div>
            </div>
            <p class="text-[11px] text-slate-400">누적 ${totalHours}시간 (${state.logs.length}건)</p>
          </div>
        </div>

        <!-- Focus + Chart -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          <div class="lg:col-span-7 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3.5 sm:space-y-4">
            <div class="flex items-start justify-between gap-2.5">
              <div class="min-w-0">
                <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 mb-1.5">현재 집중 단계 · ${escapeHtml(cp.quarter)}</span>
                <h3 class="text-sm sm:text-base font-bold leading-snug">${escapeHtml(cp.title)}</h3>
                <p class="text-xs text-slate-500 dark:text-zinc-400 mt-1">${escapeHtml(cp.goal)}</p>
              </div>
              <button type="button" data-action="goto-tab" data-tab="roadmap" class="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0 cursor-pointer">전체 →</button>
            </div>

            <div class="space-y-2">
              ${nextTasks.length === 0 ? `<p class="text-sm text-emerald-600 font-semibold py-6 text-center">축하합니다! 모든 2년 로드맵 과제를 완료했습니다!</p>` : nextTasks.map(t => `
                <label class="flex items-start gap-3 p-3.5 sm:p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/60 active:bg-slate-100 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer">
                  <input type="checkbox" data-action="toggle-task" data-phase="${escapeHtml(cp.id)}" data-task="${escapeHtml(t.id)}" ${t.done ? 'checked' : ''} class="mt-0.5 w-5 h-5 sm:w-4 sm:h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0" />
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${trackBadgeClass(t.track)}">${escapeHtml(t.track || '기초')}</span>
                      <p class="text-sm font-medium leading-snug">${escapeHtml(t.title)}</p>
                    </div>
                    ${t.note ? `<p class="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">${escapeHtml(t.note)}</p>` : ''}
                  </div>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="lg:col-span-5 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div>
              <h3 class="text-sm sm:text-base font-bold">단계별 달성률 (Phase 1~8)</h3>
              <p class="text-xs text-slate-500 dark:text-zinc-400">파랑: Year 1 학습 집중 · 주황: Year 2 수익화 준비</p>
            </div>
            <div class="relative h-52 sm:h-60 w-full">
              <canvas id="roadmapChart"></canvas>
            </div>
          </div>
        </div>

        <!-- Two-Track Strategy Banner -->
        <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 space-y-3.5">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <h3 class="text-sm font-bold text-slate-800 dark:text-zinc-100">나의 강점을 극대화하는 3대 핵심 전략 (정년퇴직 2년 전 맞춤)</h3>
            <button type="button" data-action="goto-tab" data-tab="logs" class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">주간 루틴 체크하기 (${stats.routineDone}/${state.routines.length}) →</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
            <div class="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-100 dark:border-sky-900/40 space-y-1.5">
              <p class="font-bold text-sky-700 dark:text-sky-300">1. 회사 = Copilot Studio 실전 연구실</p>
              <p class="text-slate-600 dark:text-zinc-300">사내 기밀은 철저히 지키되, "업무 데이터를 에이전트로 자동화하는 설계 방법론"을 일반화해 기록하면 퇴직 후 기업·중장년 교육 및 전자책의 강력한 무기가 됩니다.</p>
            </div>
            <div class="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-100 dark:border-emerald-900/40 space-y-1.5">
              <p class="font-bold text-emerald-700 dark:text-emerald-300">2. 집 = Google Antigravity 1인 공방</p>
              <p class="text-slate-600 dark:text-zinc-300">지금처럼 개인 홈페이지와 미니 웹앱을 계속 만들어 포트폴리오로 쌓으세요. 6개월 차에 DB/API 연동을 붙이면 1인 마이크로 SaaS·유료 템플릿으로 바로 진화합니다.</p>
            </div>
            <div class="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-100 dark:border-amber-900/40 space-y-1.5">
              <p class="font-bold text-amber-800 dark:text-amber-300">3. 퇴직 전 1년 = 겸업 규정 준수 & 팬층 축적</p>
              <p class="text-slate-600 dark:text-zinc-300">재직 중에는 상업적 갈등을 피하고 무료 공개 웹앱·학습 기록 콘텐츠·구독자 리스트를 쌓아두었다가, 정년퇴직 시점에 수익 파이프라인을 즉시 가동하는 것이 가장 안전하고 빠릅니다.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    renderChart();
  }

  function renderChart() {
    const canvas = document.getElementById('roadmapChart');
    if (!canvas || typeof Chart === 'undefined') return;
    if (chartInstance) chartInstance.destroy();

    const labels = state.phases.map((_, idx) => `P${idx + 1}`);
    const data = state.phases.map(p => {
      const t = p.tasks.length;
      const d = p.tasks.filter(x => x.done).length;
      return t ? Math.round((d / t) * 100) : 0;
    });
    const colors = state.phases.map(p => p.year === 1 ? 'rgba(79, 70, 229, 0.85)' : 'rgba(217, 119, 6, 0.85)');
    const tickColor = state.darkMode ? '#a1a1aa' : '#64748b';
    const gridColor = state.darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';

    chartInstance = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: '달성률 (%)',
          data,
          backgroundColor: colors,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            ticks: { color: tickColor },
            grid: { display: false }
          },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { color: tickColor, callback: v => v + '%' },
            grid: { color: gridColor }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: items => {
                const idx = items[0].dataIndex;
                return state.phases[idx] ? state.phases[idx].title : '';
              }
            }
          }
        }
      }
    });
  }

  function renderRoadmap() {
    const container = document.getElementById('viewContainer');
    const filteredPhases = state.phases.filter(p => state.yearFilter === 'all' || String(p.year) === String(state.yearFilter));
    const tracks = ['all', 'Antigravity', 'Copilot Studio', '수익화', '기초'];

    container.innerHTML = `
      <div class="space-y-3.5 sm:space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <button type="button" data-action="filter-year" data-year="all" class="px-3.5 py-2 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${state.yearFilter === 'all' ? 'bg-slate-900 text-white dark:bg-white dark:text-zinc-900 border-transparent' : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800'}">전체 2년 (8단계)</button>
            <button type="button" data-action="filter-year" data-year="1" class="px-3.5 py-2 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${state.yearFilter === '1' ? 'bg-indigo-600 text-white border-transparent' : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800'}">Year 1 · 학습 올인</button>
            <button type="button" data-action="filter-year" data-year="2" class="px-3.5 py-2 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${state.yearFilter === '2' ? 'bg-amber-600 text-white border-transparent' : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800'}">Year 2 · 수익화 전환</button>
          </div>
          <div class="flex items-center gap-2 text-xs self-end sm:self-auto">
            <button type="button" data-action="expand-all" class="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer">모두 펼치기</button>
            <button type="button" data-action="collapse-all" class="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer">모두 접기</button>
          </div>
        </div>

        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 text-xs">
          <span class="text-slate-500 dark:text-zinc-400 font-semibold mr-1 shrink-0">트랙:</span>
          ${tracks.map(tr => `
            <button type="button" data-action="filter-track" data-track="${escapeHtml(tr)}" class="px-3 py-1.5 sm:py-1 rounded-lg font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${state.trackFilter === tr ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300'}">${tr === 'all' ? '전체' : escapeHtml(tr)}</button>
          `).join('')}
        </div>

        <div class="space-y-3.5 sm:space-y-4">
          ${filteredPhases.map(p => {
            const visibleTasks = p.tasks.filter(t => state.trackFilter === 'all' || (t.track || '기초') === state.trackFilter);
            const total = p.tasks.length;
            const done = p.tasks.filter(t => t.done).length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            const isOpen = Boolean(state.expandedPhases[p.id]);
            const badgeCls = p.year === 1
              ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
              : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300';

            return `
              <article class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 overflow-hidden shadow-xs">
                <div class="p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-zinc-800/30 transition" data-action="toggle-phase" data-phase="${escapeHtml(p.id)}">
                  <div class="space-y-1.5 min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badgeCls}">Year ${p.year} · ${escapeHtml(p.quarter)} (${escapeHtml(p.period)})</span>
                      <span class="text-xs font-semibold text-slate-500 dark:text-zinc-400">${done}/${total} (${pct}%)</span>
                    </div>
                    <h3 class="text-sm sm:text-base font-bold leading-snug">${escapeHtml(p.title)}</h3>
                    <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(p.goal)}</p>
                    <div class="sm:hidden w-full h-1.5 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden pt-0">
                      <div class="h-full ${p.year === 1 ? 'bg-indigo-600' : 'bg-amber-500'} rounded-full transition-all" style="width:${pct}%"></div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0 pt-1">
                    <div class="hidden sm:block w-24 h-2 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                      <div class="h-full ${p.year === 1 ? 'bg-indigo-600' : 'bg-amber-500'} rounded-full transition-all" style="width:${pct}%"></div>
                    </div>
                    <svg class="w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                  </div>
                </div>

                ${isOpen ? `
                <div class="px-4 sm:px-5 pb-5 pt-2.5 border-t border-slate-100 dark:border-zinc-800 space-y-4">
                  ${p.channels && p.channels.length ? `
                    <div class="flex items-center gap-1.5 flex-wrap text-xs">
                      <span class="font-semibold text-slate-500 dark:text-zinc-400">추천 채널:</span>
                      ${p.channels.map(ch => `<button type="button" data-action="jump-yt-channel" data-channel-name="${escapeHtml(ch)}" class="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-950/60 text-red-700 dark:text-red-300 font-medium transition cursor-pointer">▶ ${escapeHtml(ch)}</button>`).join('')}
                    </div>
                  ` : ''}

                  <div class="space-y-2">
                    ${visibleTasks.length === 0 ? `<p class="text-xs text-slate-400 py-2">선택한 트랙 필터에 해당하는 과제가 없습니다.</p>` : visibleTasks.map(t => `
                      <div class="flex items-start justify-between gap-2 p-3.5 sm:p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/50">
                        <label class="flex items-start gap-3 flex-1 min-w-0 cursor-pointer">
                          <input type="checkbox" data-action="toggle-task" data-phase="${escapeHtml(p.id)}" data-task="${escapeHtml(t.id)}" ${t.done ? 'checked' : ''} class="mt-0.5 w-5 h-5 sm:w-4 sm:h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0" />
                          <div class="min-w-0 flex-1 space-y-1">
                            <div class="flex items-center gap-1.5 flex-wrap">
                              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${trackBadgeClass(t.track)}">${escapeHtml(t.track || '기초')}</span>
                              <p class="text-sm font-medium leading-snug ${t.done ? 'line-through text-slate-400 dark:text-zinc-500' : ''}">${escapeHtml(t.title)}</p>
                            </div>
                            ${t.note ? `<p class="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">${escapeHtml(t.note)}</p>` : ''}
                          </div>
                        </label>
                        <button type="button" data-action="delete-task" data-phase="${escapeHtml(p.id)}" data-task="${escapeHtml(t.id)}" title="과제 삭제" class="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer shrink-0">✕</button>
                      </div>
                    `).join('')}
                  </div>

                  <button type="button" data-action="open-add-task" data-phase="${escapeHtml(p.id)}" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 cursor-pointer">+ 이 단계에 학습 과제 추가</button>

                  <div>
                    <label class="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-1">단계별 개인 메모 / 회고 (자동 저장)</label>
                    <textarea rows="2" data-action="edit-phase-memo" data-phase="${escapeHtml(p.id)}" class="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40" placeholder="진행하면서 느낀 점, 막힌 점, 다음 주 액션을 적어보세요.">${escapeHtml(p.memo || '')}</textarea>
                  </div>
                </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderLogs() {
    const container = document.getElementById('viewContainer');
    const phaseMap = new Map(state.phases.map(p => [p.id, p.title]));
    const sorted = [...state.logs].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const doneRoutines = state.routines.filter(r => r.done).length;

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        <!-- Weekly Routine Checklist (Collapsible on mobile so logs stay immediately reachable) -->
        <div class="lg:col-span-5 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3.5 self-start">
          <div class="flex items-center justify-between gap-2">
            <button type="button" data-action="toggle-routine-drawer" class="lg:pointer-events-none flex items-center gap-2 text-left min-w-0 flex-1 cursor-pointer">
              <div class="min-w-0 flex-1">
                <h3 class="text-sm sm:text-base font-bold">이번 주 실행 루틴 <span class="text-indigo-600 dark:text-indigo-400">(${doneRoutines}/${state.routines.length})</span></h3>
                <p class="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">주 7시간 기준 · 회사 Copilot + 집 Antigravity</p>
              </div>
              <svg class="lg:hidden w-5 h-5 text-slate-400 transition-transform shrink-0 ${state.routineOpenMobile ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <button type="button" data-action="reset-routines" class="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-800 text-xs font-semibold text-slate-600 dark:text-zinc-300 hover:text-indigo-600 cursor-pointer shrink-0">리셋</button>
          </div>
          <div class="${state.routineOpenMobile ? 'block' : 'hidden'} lg:block space-y-2">
            ${state.routines.map(r => `
              <label class="flex items-start gap-3 p-3.5 sm:p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/50 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer">
                <input type="checkbox" data-action="toggle-routine" data-id="${escapeHtml(r.id)}" ${r.done ? 'checked' : ''} class="mt-0.5 w-5 h-5 sm:w-4 sm:h-4 rounded text-indigo-600 cursor-pointer shrink-0" />
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold">${escapeHtml(r.day)}</span>
                    <span class="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">${escapeHtml(r.track)}</span>
                  </div>
                  <p class="text-xs sm:text-sm font-medium mt-0.5 leading-snug ${r.done ? 'line-through text-slate-400' : ''}">${escapeHtml(r.title)}</p>
                </div>
              </label>
            `).join('')}
          </div>
        </div>

        <!-- Study Log Feed -->
        <div class="lg:col-span-7 space-y-3.5 sm:space-y-4">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <h3 class="text-sm sm:text-base font-bold">학습 일지 (${sorted.length}건)</h3>
              <p class="text-xs text-slate-500 dark:text-zinc-400">매일의 기록이 유튜브 대본·블로그 글·전자책 원고가 됩니다.</p>
            </div>
            <button type="button" data-action="open-add-log" class="px-3.5 py-2.5 sm:py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0">+ 기록 추가</button>
          </div>

          ${sorted.length === 0 ? `
            <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-slate-300 dark:border-zinc-700 p-10 text-center text-sm text-slate-500">아직 기록된 학습 일지가 없습니다.</div>
          ` : `
            <div class="space-y-3">
              ${sorted.map(l => `
                <article class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 flex items-start justify-between gap-2.5">
                  <div class="space-y-1.5 min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span class="text-xs font-bold text-indigo-600 dark:text-indigo-400">${escapeHtml(l.date)}</span>
                      <span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 text-[11px] font-semibold">${escapeHtml(l.minutes)}분</span>
                      ${l.category ? `<span class="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">${escapeHtml(l.category)}</span>` : ''}
                      ${l.phaseId && phaseMap.has(l.phaseId) ? `<span class="text-[11px] text-slate-500 dark:text-zinc-400 line-clamp-2 sm:truncate">${escapeHtml(phaseMap.get(l.phaseId))}</span>` : ''}
                    </div>
                    <p class="text-sm text-slate-800 dark:text-zinc-200 whitespace-pre-line leading-relaxed">${escapeHtml(l.content)}</p>
                  </div>
                  <button type="button" data-action="delete-log" data-id="${escapeHtml(l.id)}" title="삭제" class="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer shrink-0">✕</button>
                </article>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  function renderPortfolio() {
    const container = document.getElementById('viewContainer');
    const statusCls = {
      '기획중': 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
      '제작중': 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
      '완성': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
      '운영중': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
      '배포완료': 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
    };

    container.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="text-base font-bold">내 AI 프로젝트 & 개인 홈페이지 쇼케이스 (${state.portfolio.length}건)</h3>
            <p class="text-xs text-slate-500 dark:text-zinc-400">집에서 Google Antigravity로 만든 웹앱들과 회사 Copilot Studio 에이전트 성과를 한곳에 모아 관리하세요.</p>
          </div>
          <button type="button" data-action="open-add-portfolio" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer">+ 프로젝트 등록</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${state.portfolio.map(proj => `
            <article class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 flex flex-col justify-between space-y-4">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${proj.tool === 'Copilot Studio' ? 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'}">${escapeHtml(proj.tool)}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusCls[proj.status] || statusCls['기획중']}">${escapeHtml(proj.status)}</span>
                  </div>
                  <button type="button" data-action="delete-portfolio" data-id="${escapeHtml(proj.id)}" title="삭제" class="p-1 text-slate-400 hover:text-red-600 cursor-pointer">✕</button>
                </div>
                <h4 class="text-base font-bold">${escapeHtml(proj.title)}</h4>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(proj.desc)}</p>
              </div>

              <div class="pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-2">
                ${proj.link ? `
                  <a href="${escapeHtml(proj.link)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-3 py-2 sm:py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition">
                    <span>프로젝트 열기 ↗</span>
                  </a>
                ` : `<span class="text-xs text-slate-400">사내 전용 / 비공개</span>`}

                <select data-action="change-portfolio-status" data-id="${escapeHtml(proj.id)}" class="px-2.5 py-2 sm:py-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-xs font-medium cursor-pointer">
                  ${['기획중', '제작중', '완성', '운영중', '배포완료'].map(s => `<option value="${s}" ${proj.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderIdeas() {
    const container = document.getElementById('viewContainer');
    const statusColors = {
      '아이디어': 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
      '기획중': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
      '파일럿 검증': 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
      '퇴직 후 런칭 준비': 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300',
      '수익화': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
    };

    container.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="text-base font-bold">정년퇴직 후 수익화 파이프라인 보드 (${state.ideas.length}건)</h3>
            <p class="text-xs text-slate-500 dark:text-zinc-400">콘텐츠(쇼츠/블로그) · 바이브코딩 웹앱/템플릿 · AI/Copilot 강의·컨설팅 3트랙을 체계적으로 검증하세요.</p>
          </div>
          <button type="button" data-action="open-add-idea" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer">+ 아이디어 추가</button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${state.ideas.map(idea => `
            <article class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 flex flex-col justify-between space-y-4">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300">${escapeHtml(idea.type)}</span>
                  <button type="button" data-action="delete-idea" data-id="${escapeHtml(idea.id)}" class="p-1 text-slate-400 hover:text-red-600 cursor-pointer">✕</button>
                </div>
                <h4 class="text-base font-bold leading-snug">${escapeHtml(idea.title)}</h4>
                ${idea.revenue ? `<p class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">수익 모델: ${escapeHtml(idea.revenue)}</p>` : ''}
                <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(idea.desc)}</p>
              </div>

              <div class="pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-2 text-xs">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusColors[idea.status] || statusColors['아이디어']}">${escapeHtml(idea.status)}</span>
                <select data-action="change-idea-status" data-id="${escapeHtml(idea.id)}" class="px-2 py-1 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-xs font-medium cursor-pointer">
                  ${['아이디어', '기획중', '파일럿 검증', '퇴직 후 런칭 준비', '수익화'].map(s => `<option value="${s}" ${idea.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }

  function extractVideoId(url) {
    if (!url) return '';
    try {
      const u = new URL(url.trim());
      if (u.hostname.includes('youtu.be')) {
        return u.pathname.replace(/^\//, '').split('/')[0] || '';
      }
      if (u.searchParams.get('v')) {
        return u.searchParams.get('v');
      }
      const parts = u.pathname.split('/').filter(Boolean);
      const idx = parts.findIndex(p => p === 'shorts' || p === 'embed' || p === 'live');
      if (idx !== -1 && parts[idx + 1]) return parts[idx + 1];
    } catch (e) {
      const m = String(url).match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
      if (m) return m[1];
    }
    return '';
  }

  function getYtCategories() {
    const set = new Set();
    state.ytChannels.forEach(c => {
      if (c.category && c.category.trim()) set.add(c.category.trim());
    });
    return ['전체', '즐겨찾기', ...Array.from(set)];
  }

  function getFilteredYtChannels() {
    const q = state.ytSearch.trim().toLowerCase();
    const list = state.ytChannels.filter(ch => {
      if (state.ytCategory === '즐겨찾기' && !ch.pinned) return false;
      if (state.ytCategory !== '전체' && state.ytCategory !== '즐겨찾기' && ch.category !== state.ytCategory) return false;
      if (!q) return true;
      const chVideos = state.ytVideos.filter(v => v.channelId === ch.id);
      const matchCh = (ch.title + ' ' + (ch.description || '') + ' ' + (ch.memo || '') + ' ' + (ch.category || '')).toLowerCase().includes(q);
      const matchVid = chVideos.some(v => (v.title + ' ' + (v.memo || '')).toLowerCase().includes(q));
      return matchCh || matchVid;
    });

    list.sort((a, b) => {
      if (state.ytSort === 'pinned') {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        return (a.addedAt || 0) - (b.addedAt || 0);
      }
      if (state.ytSort === 'name') {
        return (a.title || '').localeCompare(b.title || '', 'ko');
      }
      if (state.ytSort === 'added') {
        return (b.addedAt || 0) - (a.addedAt || 0);
      }
      if (state.ytSort === 'videos') {
        const ca = state.ytVideos.filter(v => v.channelId === a.id).length;
        const cb = state.ytVideos.filter(v => v.channelId === b.id).length;
        return cb - ca;
      }
      return 0;
    });
    return list;
  }

  function getFilteredYtVideos(watchLaterOnly) {
    const q = state.ytSearch.trim().toLowerCase();
    const chMap = new Map(state.ytChannels.map(c => [c.id, c]));
    const list = state.ytVideos.filter(v => {
      if (watchLaterOnly && (!v.watchLater || v.watched)) return false;
      const ch = chMap.get(v.channelId);
      if (state.ytCategory === '즐겨찾기' && (!ch || !ch.pinned)) return false;
      if (state.ytCategory !== '전체' && state.ytCategory !== '즐겨찾기' && (!ch || ch.category !== state.ytCategory)) return false;
      if (!q) return true;
      return (v.title + ' ' + (v.memo || '') + ' ' + (ch ? ch.title : '')).toLowerCase().includes(q);
    });

    list.sort((a, b) => {
      if (state.ytSort === 'name') return (a.title || '').localeCompare(b.title || '', 'ko');
      return (b.addedAt || 0) - (a.addedAt || 0);
    });
    return list;
  }

  function renderYtChannelAvatar(ch) {
    const initial = escapeHtml((ch.title || '?').trim().charAt(0));
    if (ch.avatarUrl) {
      return `<div class="w-12 h-12 rounded-full overflow-hidden bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-lg shrink-0 border border-slate-200 dark:border-zinc-700 relative">
        <img src="${escapeHtml(ch.avatarUrl)}" alt="${escapeHtml(ch.title)}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <span class="hidden w-full h-full items-center justify-center">${initial}</span>
      </div>`;
    }
    return `<div class="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-lg shrink-0 border border-red-200/70 dark:border-red-900/40">${initial}</div>`;
  }

  function buildYtChannelsHtml() {
    const list = getFilteredYtChannels();
    if (list.length === 0) {
      return `
        <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-slate-300 dark:border-zinc-700 p-12 text-center space-y-3">
          <p class="text-base font-semibold text-slate-700 dark:text-zinc-200">조건에 맞는 채널이 없습니다.</p>
          <p class="text-sm text-slate-500 dark:text-zinc-400">검색어나 카테고리를 변경하거나 새 유튜브 채널을 추가해 보세요.</p>
          <button type="button" data-action="yt-add-channel" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer">+ 채널 추가</button>
        </div>`;
    }

    return `<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      ${list.map(ch => {
        const vids = state.ytVideos.filter(v => v.channelId === ch.id);
        const pinClass = ch.pinned ? 'text-amber-400' : 'text-slate-300 dark:text-zinc-600 hover:text-amber-400';
        return `
        <article class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs hover:shadow-md transition flex flex-col overflow-hidden">
          <div class="p-5 flex-1 space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3.5 min-w-0">
                ${renderYtChannelAvatar(ch)}
                <div class="min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <h4 class="text-base font-bold truncate">${escapeHtml(ch.title)}</h4>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300">${escapeHtml(ch.category || '미분류')}</span>
                  </div>
                  <p class="text-xs text-slate-500 dark:text-zinc-400 mt-1 line-clamp-2">${escapeHtml(ch.description || '채널 설명이 없습니다.')}</p>
                </div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-action="yt-toggle-pin" data-id="${escapeHtml(ch.id)}" title="즐겨찾기 고정" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 ${pinClass} cursor-pointer">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </button>
                <button type="button" data-action="yt-edit-channel" data-id="${escapeHtml(ch.id)}" title="수정" class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200 cursor-pointer">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                </button>
                <button type="button" data-action="yt-delete-channel" data-id="${escapeHtml(ch.id)}" title="삭제" class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-600 cursor-pointer">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>
            </div>

            ${ch.memo ? `<div class="px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200">
              <span class="font-semibold">학습 메모:</span> ${escapeHtml(ch.memo)}
            </div>` : ''}

            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-slate-500 dark:text-zinc-400">저장된 영상 (${vids.length})</span>
                <button type="button" data-action="yt-add-video-for-channel" data-id="${escapeHtml(ch.id)}" class="text-xs font-semibold text-red-600 hover:text-red-700 dark:text-red-400 cursor-pointer">+ 영상 추가</button>
              </div>
              ${vids.length === 0 ? `<p class="text-xs text-slate-400 dark:text-zinc-500 py-2">아직 저장된 영상이 없습니다.</p>` : `
                <div class="space-y-1.5">
                  ${vids.slice(0, 3).map(v => `
                    <div class="group flex items-center justify-between gap-2 p-2.5 sm:p-2 rounded-xl bg-slate-50 dark:bg-zinc-800/60 hover:bg-slate-100 dark:hover:bg-zinc-800 transition">
                      <button type="button" data-action="yt-preview-video" data-id="${escapeHtml(v.id)}" class="flex items-center gap-2.5 min-w-0 text-left flex-1 cursor-pointer">
                        <div class="w-20 h-11 sm:w-16 sm:h-9 rounded-lg overflow-hidden bg-slate-200 dark:bg-zinc-700 shrink-0 relative">
                          <img src="${escapeHtml(v.thumbnailUrl)}" alt="" class="w-full h-full object-cover" onerror="this.style.display='none'" />
                          ${v.duration ? `<span class="absolute bottom-0.5 right-0.5 px-1 rounded bg-black/80 text-[9px] text-white font-medium">${escapeHtml(v.duration)}</span>` : ''}
                        </div>
                        <div class="min-w-0 flex-1">
                          <p class="text-xs font-semibold line-clamp-2 leading-snug ${v.watched ? 'line-through text-slate-400 dark:text-zinc-500' : ''}">${escapeHtml(v.title)}</p>
                          ${v.memo ? `<p class="text-[11px] text-slate-500 dark:text-zinc-400 truncate mt-0.5">${escapeHtml(v.memo)}</p>` : ''}
                        </div>
                      </button>
                      <div class="flex items-center gap-0.5 shrink-0">
                        <button type="button" data-action="yt-toggle-watched" data-id="${escapeHtml(v.id)}" title="${v.watched ? '시청 완료 해제' : '시청 완료 표시'}" class="w-8 h-8 inline-flex items-center justify-center rounded-lg ${v.watched ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' : 'text-slate-400 hover:text-emerald-600'} cursor-pointer">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                        </button>
                        <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" title="유튜브에서 보기" class="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-600">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                        </a>
                      </div>
                    </div>
                  `).join('')}
                  ${vids.length > 3 ? `<button type="button" data-action="yt-view-channel-videos" data-title="${escapeHtml(ch.title)}" class="w-full text-center py-1 text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer">+ ${vids.length - 3}개 영상 더 보기</button>` : ''}
                </div>
              `}
            </div>
          </div>

          <div class="px-5 py-3 bg-slate-50 dark:bg-zinc-800/40 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-2">
            <span class="text-[11px] text-slate-400 dark:text-zinc-500 truncate">${escapeHtml(ch.channelId || '사용자 추가 채널')}</span>
            <a href="${escapeHtml(ch.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 hover:border-red-500 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:text-red-600 transition shrink-0">
              <span>채널 바로가기</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          </div>
        </article>`;
      }).join('')}
    </div>`;
  }

  function buildYtVideosHtml(watchLaterOnly) {
    const list = getFilteredYtVideos(watchLaterOnly);
    const chMap = new Map(state.ytChannels.map(c => [c.id, c]));

    if (list.length === 0) {
      return `
        <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-slate-300 dark:border-zinc-700 p-12 text-center space-y-3">
          <p class="text-base font-semibold text-slate-700 dark:text-zinc-200">${watchLaterOnly ? '나중에 볼 영상이 비어 있습니다.' : '저장된 영상이 없습니다.'}</p>
          <p class="text-sm text-slate-500 dark:text-zinc-400">학습에 도움이 되는 유튜브 영상 URL을 북마크해 모아보세요.</p>
          <button type="button" data-action="yt-add-video" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer">+ 영상 북마크</button>
        </div>`;
    }

    return `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      ${list.map(v => {
        const ch = chMap.get(v.channelId);
        return `
        <article class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col">
          <button type="button" data-action="yt-preview-video" data-id="${escapeHtml(v.id)}" class="relative aspect-video bg-slate-200 dark:bg-zinc-800 overflow-hidden group cursor-pointer text-left">
            <img src="${escapeHtml(v.thumbnailUrl)}" alt="${escapeHtml(v.title)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" onerror="this.style.display='none'" />
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition flex items-center justify-center">
              <div class="w-11 h-11 rounded-full bg-red-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-lg">
                <svg class="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
            ${v.duration ? `<span class="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[11px] font-semibold text-white">${escapeHtml(v.duration)}</span>` : ''}
            ${v.watched ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-emerald-600 text-[10px] font-semibold text-white">시청 완료</span>` : ''}
          </button>
          <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-red-600 dark:text-red-400 truncate">${escapeHtml(ch ? ch.title : '기타 채널')}</span>
                ${ch ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 shrink-0">${escapeHtml(ch.category)}</span>` : ''}
              </div>
              <h4 class="text-sm font-bold leading-snug line-clamp-2 ${v.watched ? 'text-slate-400 dark:text-zinc-500' : ''}">${escapeHtml(v.title)}</h4>
              ${v.memo ? `<p class="text-xs text-slate-500 dark:text-zinc-400 line-clamp-2">${escapeHtml(v.memo)}</p>` : ''}
            </div>
            <div class="pt-2.5 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-1">
              <div class="flex items-center gap-1">
                <button type="button" data-action="yt-toggle-watched" data-id="${escapeHtml(v.id)}" title="시청 완료" class="w-9 h-9 inline-flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800 ${v.watched ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' : 'text-slate-400'} cursor-pointer">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                </button>
                <button type="button" data-action="yt-toggle-watch-later" data-id="${escapeHtml(v.id)}" title="나중에 볼 영상" class="w-9 h-9 inline-flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800 ${v.watchLater ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400'} cursor-pointer">
                  <svg class="w-4 h-4" fill="${v.watchLater ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </button>
                <button type="button" data-action="yt-edit-video" data-id="${escapeHtml(v.id)}" title="수정" class="w-9 h-9 inline-flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-700 cursor-pointer">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                </button>
                <button type="button" data-action="yt-delete-video" data-id="${escapeHtml(v.id)}" title="삭제" class="w-9 h-9 inline-flex items-center justify-center rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-600 cursor-pointer">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>
              <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-slate-700 dark:text-zinc-200 hover:text-red-600 px-3 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800">열기 ↗</a>
            </div>
          </div>
        </article>`;
      }).join('')}
    </div>`;
  }

  function buildDocsResourcesHtml() {
    return `
      <div class="space-y-4">
        <div class="flex items-center justify-between gap-2">
          <p class="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">Copilot Studio, GitHub Pages, Supabase 등 공식 가이드와 유용한 사이트를 모아두세요.</p>
          <button type="button" data-action="open-add-resource" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0">+ 공식 사이트 추가</button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${state.resources.map(ch => `
            <article class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 flex flex-col justify-between space-y-4">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${colorBadgeClass(ch.color)}">${escapeHtml(ch.tag || '학습 리소스')}</span>
                  <button type="button" data-action="delete-resource" data-id="${escapeHtml(ch.id)}" title="삭제" class="p-1 text-slate-400 hover:text-red-600 cursor-pointer">✕</button>
                </div>
                <h4 class="text-base font-bold">${escapeHtml(ch.name)}</h4>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">${escapeHtml(ch.desc)}</p>
              </div>
              <a href="${escapeHtml(ch.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white dark:bg-zinc-800 dark:hover:bg-indigo-600 text-xs font-semibold transition">
                <span>바로가기 ↗</span>
              </a>
            </article>
          `).join('')}
        </div>
      </div>`;
  }

  function renderYoutubeBody() {
    const area = document.getElementById('ytContentArea');
    if (!area) return;
    if (state.ytSubTab === 'channels') area.innerHTML = buildYtChannelsHtml();
    else if (state.ytSubTab === 'videos') area.innerHTML = buildYtVideosHtml(false);
    else if (state.ytSubTab === 'watchLater') area.innerHTML = buildYtVideosHtml(true);
    else area.innerHTML = buildDocsResourcesHtml();
  }

  function renderResources() {
    const container = document.getElementById('viewContainer');
    const cats = getYtCategories();
    if (!cats.includes(state.ytCategory)) state.ytCategory = '전체';
    const wlCount = state.ytVideos.filter(v => v.watchLater && !v.watched).length;
    const watchedCount = state.ytVideos.filter(v => v.watched).length;

    container.innerHTML = `
      <div class="space-y-4">
        <!-- YouTube Favorites Header -->
        <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-sm shadow-red-600/25 shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-base font-bold">나만의 학습 유튜브 즐겨찾기</h3>
              <p class="text-xs text-slate-500 dark:text-zinc-400">채널 ${state.ytChannels.length}개 · 저장 영상 ${state.ytVideos.length}개 · 시청 완료 ${watchedCount}개 · 나중에 볼 영상 ${wlCount}개</p>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
            <button type="button" data-action="yt-add-channel" class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer">
              <span>+ 채널 추가</span>
            </button>
            <button type="button" data-action="yt-add-video" class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-100 text-xs sm:text-sm font-semibold transition cursor-pointer">
              <span>+ 영상 북마크</span>
            </button>
          </div>
        </div>

        <!-- Sub-tabs + Search + Sort -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
          <div class="flex p-1 rounded-xl bg-slate-200/70 dark:bg-zinc-800/80 w-full sm:w-auto sm:self-start overflow-x-auto no-scrollbar">
            <button type="button" data-action="yt-subtab" data-subtab="channels" class="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${state.ytSubTab === 'channels' ? 'bg-white dark:bg-zinc-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-zinc-400'}">채널 <span class="ml-0.5 text-xs opacity-75">${state.ytChannels.length}</span></button>
            <button type="button" data-action="yt-subtab" data-subtab="videos" class="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${state.ytSubTab === 'videos' ? 'bg-white dark:bg-zinc-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-zinc-400'}">영상 <span class="ml-0.5 text-xs opacity-75">${state.ytVideos.length}</span></button>
            <button type="button" data-action="yt-subtab" data-subtab="watchLater" class="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${state.ytSubTab === 'watchLater' ? 'bg-white dark:bg-zinc-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-zinc-400'}">나중에 <span class="ml-0.5 text-xs opacity-75">${wlCount}</span></button>
            <button type="button" data-action="yt-subtab" data-subtab="docs" class="flex-1 sm:flex-none px-3 py-2 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${state.ytSubTab === 'docs' ? 'bg-white dark:bg-zinc-900 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-zinc-400'}">공식문서 <span class="ml-0.5 text-xs opacity-75">${state.resources.length}</span></button>
          </div>

          ${state.ytSubTab !== 'docs' ? `
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 lg:max-w-xl lg:justify-end">
            <div class="relative flex-1">
              <svg class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              <input id="ytSearchInput" type="search" value="${escapeHtml(state.ytSearch)}" placeholder="채널명, 영상 제목, 메모 검색..." class="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/40" />
            </div>
            <select id="ytSortSelect" class="px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/40 cursor-pointer">
              <option value="pinned" ${state.ytSort === 'pinned' ? 'selected' : ''}>즐겨찾기 우선</option>
              <option value="name" ${state.ytSort === 'name' ? 'selected' : ''}>이름순</option>
              <option value="added" ${state.ytSort === 'added' ? 'selected' : ''}>최근 추가순</option>
              <option value="videos" ${state.ytSort === 'videos' ? 'selected' : ''}>영상 많은순</option>
            </select>
          </div>
          ` : ''}
        </div>

        ${state.ytSubTab !== 'docs' ? `
        <!-- Category Chips -->
        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          ${cats.map(cat => {
            const active = cat === state.ytCategory;
            const cls = active
              ? 'bg-slate-900 text-white dark:bg-white dark:text-zinc-900 border-transparent'
              : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800';
            return `<button type="button" data-action="yt-category" data-category="${escapeHtml(cat)}" class="${cls} px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium transition shrink-0 cursor-pointer">${cat === '즐겨찾기' ? '★ 즐겨찾기' : escapeHtml(cat)}</button>`;
          }).join('')}
        </div>
        ` : ''}

        <div id="ytContentArea"></div>
      </div>
    `;

    renderYoutubeBody();
  }

  function render() {
    applyTheme();
    updateHeaderAndTabs();
    if (state.activeTab === 'dashboard') renderDashboard();
    else if (state.activeTab === 'roadmap') renderRoadmap();
    else if (state.activeTab === 'logs') renderLogs();
    else if (state.activeTab === 'portfolio') renderPortfolio();
    else if (state.activeTab === 'ideas') renderIdeas();
    else renderResources();
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
    if (id === 'ytPlayerModal') {
      document.getElementById('ytPlayerIframe').src = '';
      currentPreviewVideoId = null;
    }
  }

  function openConfirm(title, msg, cb) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = msg;
    confirmCallback = cb;
    document.getElementById('confirmModal').classList.remove('hidden');
  }

  function openLogModal(prefill) {
    document.getElementById('logForm').reset();
    const today = new Date();
    const localIso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    document.getElementById('logDateInput').value = localIso;
    document.getElementById('logMinutesInput').value = (prefill && prefill.minutes) ? prefill.minutes : 60;
    if (prefill && prefill.category) {
      document.getElementById('logCategorySelect').value = prefill.category;
    }
    const sel = document.getElementById('logPhaseSelect');
    sel.innerHTML = state.phases.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.title)}</option>`).join('');
    if (prefill && prefill.content) {
      document.getElementById('logContentInput').value = prefill.content;
    }
    document.getElementById('logModal').classList.remove('hidden');
  }

  function populateYtChannelSelect(selectedId) {
    const sel = document.getElementById('ytVideoChannelSelect');
    sel.innerHTML = `<option value="">채널 선택 안 함</option>` + state.ytChannels.map(c =>
      `<option value="${escapeHtml(c.id)}" ${c.id === selectedId ? 'selected' : ''}>${escapeHtml(c.title)}</option>`
    ).join('');
  }

  function openYtChannelModal(channelId) {
    const form = document.getElementById('ytChannelForm');
    form.reset();
    if (channelId) {
      const ch = state.ytChannels.find(c => c.id === channelId);
      if (!ch) return;
      document.getElementById('ytChannelModalTitle').textContent = '유튜브 채널 정보 수정';
      document.getElementById('ytChannelEditId').value = ch.id;
      document.getElementById('ytChannelTitleInput').value = ch.title;
      document.getElementById('ytChannelUrlInput').value = ch.url;
      document.getElementById('ytChannelCategoryInput').value = ch.category || '';
      document.getElementById('ytChannelPinnedInput').checked = Boolean(ch.pinned);
      document.getElementById('ytChannelMemoInput').value = ch.memo || '';
    } else {
      document.getElementById('ytChannelModalTitle').textContent = '새 유튜브 채널 추가';
      document.getElementById('ytChannelEditId').value = '';
      document.getElementById('ytChannelPinnedInput').checked = true;
    }
    document.getElementById('ytChannelModal').classList.remove('hidden');
  }

  function openYtVideoModal(videoId, presetChannelId) {
    const form = document.getElementById('ytVideoForm');
    form.reset();
    if (videoId) {
      const v = state.ytVideos.find(item => item.id === videoId);
      if (!v) return;
      document.getElementById('ytVideoModalTitle').textContent = '유튜브 영상 북마크 수정';
      document.getElementById('ytVideoEditId').value = v.id;
      document.getElementById('ytVideoUrlInput').value = v.url;
      document.getElementById('ytVideoTitleInput').value = v.title;
      populateYtChannelSelect(v.channelId);
      document.getElementById('ytVideoDurationInput').value = v.duration || '';
      document.getElementById('ytVideoMemoInput').value = v.memo || '';
      document.getElementById('ytVideoWatchLaterInput').checked = Boolean(v.watchLater);
      document.getElementById('ytVideoWatchedInput').checked = Boolean(v.watched);
    } else {
      document.getElementById('ytVideoModalTitle').textContent = '유튜브 영상 북마크 추가';
      document.getElementById('ytVideoEditId').value = '';
      populateYtChannelSelect(presetChannelId || '');
      document.getElementById('ytVideoWatchLaterInput').checked = true;
    }
    document.getElementById('ytVideoModal').classList.remove('hidden');
  }

  function openYtPlayerModal(videoId) {
    const v = state.ytVideos.find(item => item.id === videoId);
    if (!v) return;
    currentPreviewVideoId = v.id;
    document.getElementById('ytPlayerTitle').textContent = v.title;
    document.getElementById('ytPlayerExternalLink').href = v.url;
    const vid = v.videoId || extractVideoId(v.url);
    document.getElementById('ytPlayerIframe').src = vid ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=1` : '';
    document.getElementById('ytPlayerModal').classList.remove('hidden');
  }

  // Global Header, Mobile Bottom Nav & Modal Listeners
  function switchTab(tab, scrollTop) {
    state.activeTab = tab;
    render();
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab, false));
  });

  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab, true));
  });

  // Backdrop click & Escape key close for all modals
  const ALL_MODALS = [
    'settingsModal', 'taskModal', 'logModal', 'portfolioModal',
    'ideaModal', 'resourceModal', 'ytChannelModal', 'ytVideoModal',
    'ytPlayerModal', 'confirmModal'
  ];
  ALL_MODALS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', e => {
      if (e.target === el) closeModal(id);
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ALL_MODALS.forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.classList.contains('hidden')) closeModal(id);
      });
    }
  });

  document.getElementById('btnAddLogTop').addEventListener('click', () => openLogModal());

  document.getElementById('ytPlayerLogBtn').addEventListener('click', () => {
    const v = state.ytVideos.find(item => item.id === currentPreviewVideoId);
    closeModal('ytPlayerModal');
    if (v) {
      const ch = state.ytChannels.find(c => c.id === v.channelId);
      const prefix = ch ? `[유튜브 · ${ch.title}] ` : '[유튜브] ';
      openLogModal({
        category: '강의 · 독서',
        content: `${prefix}${v.title}\n핵심 정리: `
      });
    } else {
      openLogModal({ category: '강의 · 독서' });
    }
  });

  document.getElementById('btnProfileSettings').addEventListener('click', () => {
    document.getElementById('settingRetireDate').value = state.profile.retirementDate || '2028-12-10';
    document.getElementById('settingWeeklyMinutes').value = state.profile.weeklyGoalMinutes || 420;
    document.getElementById('settingsModal').classList.remove('hidden');
  });

  document.getElementById('settingsForm').addEventListener('submit', e => {
    e.preventDefault();
    state.profile.retirementDate = document.getElementById('settingRetireDate').value;
    state.profile.weeklyGoalMinutes = Number(document.getElementById('settingWeeklyMinutes').value) || 420;
    saveState();
    closeModal('settingsModal');
    render();
    showToast('정년퇴직 목표일과 주간 목표를 저장했습니다.');
  });

  document.getElementById('btnThemeToggle').addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    saveState();
    render();
  });

  const moreDropdown = document.getElementById('moreDropdown');
  document.getElementById('btnMenuMore').addEventListener('click', e => {
    e.stopPropagation();
    moreDropdown.classList.toggle('hidden');
  });
  document.addEventListener('click', () => moreDropdown.classList.add('hidden'));

  document.getElementById('btnExportJson').addEventListener('click', () => {
    const payload = {
      profile: state.profile,
      routines: state.routines,
      phases: state.phases,
      portfolio: state.portfolio,
      logs: state.logs,
      ideas: state.ideas,
      resources: state.resources,
      ytChannels: state.ytChannels,
      ytVideos: state.ytVideos
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ai_retirement_roadmap_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('전체 데이터(유튜브 즐겨찾기 포함)를 JSON으로 백업했습니다.');
  });

  document.getElementById('inputImportJson').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        // Support standalone YouTube favorites backup files as well
        if (Array.isArray(parsed.channels) && Array.isArray(parsed.videos) && !Array.isArray(parsed.phases)) {
          state.ytChannels = parsed.channels;
          state.ytVideos = parsed.videos;
          saveState();
          render();
          showToast('유튜브 즐겨찾기 백업 데이터를 불러왔습니다.');
          return;
        }
        if (!Array.isArray(parsed.phases)) {
          showToast('올바른 백업 JSON 파일이 아닙니다.');
          return;
        }
        if (parsed.profile) state.profile = Object.assign(clone(DATA.DEFAULT_PROFILE), parsed.profile);
        if (Array.isArray(parsed.routines)) state.routines = parsed.routines;
        state.phases = parsed.phases;
        if (Array.isArray(parsed.portfolio)) state.portfolio = parsed.portfolio;
        if (Array.isArray(parsed.logs)) state.logs = parsed.logs;
        if (Array.isArray(parsed.ideas)) state.ideas = parsed.ideas;
        if (Array.isArray(parsed.resources)) state.resources = parsed.resources;
        if (Array.isArray(parsed.ytChannels)) state.ytChannels = parsed.ytChannels;
        if (Array.isArray(parsed.ytVideos)) state.ytVideos = parsed.ytVideos;
        saveState();
        render();
        showToast('백업 데이터를 성공적으로 불러왔습니다.');
      } catch (err) {
        showToast('JSON 파일을 읽는 중 오류가 발생했습니다.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('btnResetDefault').addEventListener('click', () => {
    openConfirm('초기 계획으로 복원', '체크한 진행률, 일지, 포트폴리오, 수익화 아이디어를 모두 초기 상태로 되돌릴까요?', () => {
      resetToDefaults(true);
      render();
      showToast('초기 2년 학습 계획으로 복원했습니다.');
    });
  });

  document.getElementById('confirmCancelBtn').addEventListener('click', () => closeModal('confirmModal'));
  document.getElementById('confirmOkBtn').addEventListener('click', () => {
    if (typeof confirmCallback === 'function') confirmCallback();
    confirmCallback = null;
    closeModal('confirmModal');
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.getElementById('taskForm').addEventListener('submit', e => {
    e.preventDefault();
    const phaseId = document.getElementById('taskPhaseId').value;
    const track = document.getElementById('taskTrackSelect').value;
    const title = document.getElementById('taskTitleInput').value.trim();
    const note = document.getElementById('taskNoteInput').value.trim();
    const phase = state.phases.find(p => p.id === phaseId);
    if (phase && title) {
      phase.tasks.push({ id: 't_' + Date.now(), track, title, note, done: false });
      saveState();
      closeModal('taskModal');
      render();
      showToast('새 학습 과제를 추가했습니다.');
    }
  });

  document.getElementById('logForm').addEventListener('submit', e => {
    e.preventDefault();
    const date = document.getElementById('logDateInput').value;
    const minutes = Number(document.getElementById('logMinutesInput').value) || 30;
    const category = document.getElementById('logCategorySelect').value;
    const phaseId = document.getElementById('logPhaseSelect').value;
    const content = document.getElementById('logContentInput').value.trim();
    if (!date || !content) return;
    state.logs.unshift({ id: 'log_' + Date.now(), date, minutes, category, phaseId, content });
    saveState();
    closeModal('logModal');
    render();
    showToast('오늘의 학습 일지를 저장했습니다.');
  });

  document.getElementById('portfolioForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('projTitleInput').value.trim();
    const tool = document.getElementById('projToolSelect').value;
    const status = document.getElementById('projStatusSelect').value;
    const link = document.getElementById('projLinkInput').value.trim();
    const desc = document.getElementById('projDescInput').value.trim();
    if (!title) return;
    state.portfolio.unshift({ id: 'proj_' + Date.now(), title, tool, status, link, desc });
    saveState();
    closeModal('portfolioModal');
    render();
    showToast('새 프로젝트를 포트폴리오에 등록했습니다.');
  });

  document.getElementById('ideaForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('ideaTitleInput').value.trim();
    const type = document.getElementById('ideaTypeSelect').value;
    const status = document.getElementById('ideaStatusSelect').value;
    const revenue = document.getElementById('ideaRevenueInput').value.trim();
    const desc = document.getElementById('ideaDescInput').value.trim();
    if (!title) return;
    state.ideas.unshift({ id: 'idea_' + Date.now(), title, type, status, revenue, desc });
    saveState();
    closeModal('ideaModal');
    render();
    showToast('퇴직 후 수익화 아이디어를 추가했습니다.');
  });

  document.getElementById('resourceForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('resNameInput').value.trim();
    const url = document.getElementById('resUrlInput').value.trim();
    const tag = document.getElementById('resTagInput').value.trim() || '직접 추가';
    const desc = document.getElementById('resDescInput').value.trim();
    if (!name || !url) return;
    state.resources.unshift({ id: 'res_' + Date.now(), name, url, tag, color: 'indigo', desc });
    saveState();
    closeModal('resourceModal');
    render();
    showToast('새 학습 리소스를 추가했습니다.');
  });

  document.getElementById('ytChannelForm').addEventListener('submit', e => {
    e.preventDefault();
    const editId = document.getElementById('ytChannelEditId').value;
    const title = document.getElementById('ytChannelTitleInput').value.trim();
    const url = document.getElementById('ytChannelUrlInput').value.trim();
    const category = document.getElementById('ytChannelCategoryInput').value.trim() || '기타';
    const pinned = document.getElementById('ytChannelPinnedInput').checked;
    const memo = document.getElementById('ytChannelMemoInput').value.trim();
    if (!title || !url) return;

    if (editId) {
      const idx = state.ytChannels.findIndex(c => c.id === editId);
      if (idx !== -1) {
        state.ytChannels[idx] = Object.assign({}, state.ytChannels[idx], { title, url, category, pinned, memo });
        showToast(`'${title}' 채널을 수정했습니다.`);
      }
    } else {
      state.ytChannels.push({
        id: 'ch_' + Date.now(),
        channelId: '',
        title,
        url,
        avatarUrl: '',
        description: memo || '직접 추가한 유튜브 채널',
        category,
        pinned,
        memo,
        addedAt: Date.now()
      });
      showToast(`'${title}' 채널을 즐겨찾기에 추가했습니다.`);
    }
    saveState();
    closeModal('ytChannelModal');
    render();
  });

  document.getElementById('ytVideoForm').addEventListener('submit', e => {
    e.preventDefault();
    const editId = document.getElementById('ytVideoEditId').value;
    const url = document.getElementById('ytVideoUrlInput').value.trim();
    const title = document.getElementById('ytVideoTitleInput').value.trim();
    const channelId = document.getElementById('ytVideoChannelSelect').value;
    const duration = document.getElementById('ytVideoDurationInput').value.trim();
    const memo = document.getElementById('ytVideoMemoInput').value.trim();
    const watchLater = document.getElementById('ytVideoWatchLaterInput').checked;
    const watched = document.getElementById('ytVideoWatchedInput').checked;
    if (!url || !title) return;

    const videoId = extractVideoId(url);
    const thumbnailUrl = videoId ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg` : '';

    if (editId) {
      const idx = state.ytVideos.findIndex(v => v.id === editId);
      if (idx !== -1) {
        state.ytVideos[idx] = Object.assign({}, state.ytVideos[idx], { url, videoId, thumbnailUrl, title, channelId, duration, memo, watchLater, watched });
        showToast('영상 북마크를 수정했습니다.');
      }
    } else {
      state.ytVideos.unshift({
        id: 'v_' + Date.now(),
        videoId,
        channelId,
        title,
        url,
        thumbnailUrl,
        duration,
        watched,
        watchLater,
        memo,
        addedAt: Date.now()
      });
      showToast('새 유튜브 영상 북마크를 저장했습니다.');
    }
    saveState();
    closeModal('ytVideoModal');
    render();
  });

  // Delegated events inside viewContainer
  const vc = document.getElementById('viewContainer');
  vc.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'goto-tab') {
      state.activeTab = el.dataset.tab;
      render();
    } else if (action === 'filter-year') {
      state.yearFilter = el.dataset.year;
      render();
    } else if (action === 'filter-track') {
      state.trackFilter = el.dataset.track;
      render();
    } else if (action === 'expand-all') {
      state.phases.forEach(p => { state.expandedPhases[p.id] = true; });
      saveState();
      render();
    } else if (action === 'collapse-all') {
      state.phases.forEach(p => { state.expandedPhases[p.id] = false; });
      saveState();
      render();
    } else if (action === 'toggle-phase') {
      const pid = el.dataset.phase;
      state.expandedPhases[pid] = !state.expandedPhases[pid];
      saveState();
      render();
    } else if (action === 'open-add-task') {
      document.getElementById('taskForm').reset();
      document.getElementById('taskPhaseId').value = el.dataset.phase;
      document.getElementById('taskModal').classList.remove('hidden');
    } else if (action === 'delete-task') {
      const p = state.phases.find(x => x.id === el.dataset.phase);
      if (p) {
        p.tasks = p.tasks.filter(t => t.id !== el.dataset.task);
        saveState();
        render();
        showToast('과제를 삭제했습니다.');
      }
    } else if (action === 'toggle-routine-drawer') {
      state.routineOpenMobile = !state.routineOpenMobile;
      render();
    } else if (action === 'reset-routines') {
      state.routines.forEach(r => { r.done = false; });
      saveState();
      render();
      showToast('이번 주 루틴 체크를 초기화했습니다.');
    } else if (action === 'open-add-log') {
      openLogModal();
    } else if (action === 'delete-log') {
      state.logs = state.logs.filter(l => l.id !== el.dataset.id);
      saveState();
      render();
      showToast('학습 일지를 삭제했습니다.');
    } else if (action === 'open-add-portfolio') {
      document.getElementById('portfolioForm').reset();
      document.getElementById('portfolioModal').classList.remove('hidden');
    } else if (action === 'delete-portfolio') {
      state.portfolio = state.portfolio.filter(p => p.id !== el.dataset.id);
      saveState();
      render();
      showToast('포트폴리오 항목을 삭제했습니다.');
    } else if (action === 'open-add-idea') {
      document.getElementById('ideaForm').reset();
      document.getElementById('ideaModal').classList.remove('hidden');
    } else if (action === 'delete-idea') {
      state.ideas = state.ideas.filter(i => i.id !== el.dataset.id);
      saveState();
      render();
      showToast('아이디어를 삭제했습니다.');
    } else if (action === 'open-add-resource') {
      document.getElementById('resourceForm').reset();
      document.getElementById('resourceModal').classList.remove('hidden');
    } else if (action === 'delete-resource') {
      state.resources = state.resources.filter(r => r.id !== el.dataset.id);
      saveState();
      render();
      showToast('리소스를 삭제했습니다.');
    } else if (action === 'jump-yt-channel') {
      state.activeTab = 'resources';
      state.ytSubTab = 'channels';
      state.ytCategory = '전체';
      state.ytSearch = el.dataset.channelName || '';
      render();
    } else if (action === 'yt-subtab') {
      state.ytSubTab = el.dataset.subtab;
      render();
    } else if (action === 'yt-category') {
      state.ytCategory = el.dataset.category;
      render();
    } else if (action === 'yt-add-channel') {
      openYtChannelModal(null);
    } else if (action === 'yt-edit-channel') {
      openYtChannelModal(el.dataset.id);
    } else if (action === 'yt-delete-channel') {
      const ch = state.ytChannels.find(c => c.id === el.dataset.id);
      if (!ch) return;
      openConfirm('유튜브 채널 삭제', `'${ch.title}' 채널과 연결된 영상 북마크를 삭제할까요?`, () => {
        state.ytChannels = state.ytChannels.filter(c => c.id !== ch.id);
        state.ytVideos = state.ytVideos.filter(v => v.channelId !== ch.id);
        saveState();
        render();
        showToast('채널을 즐겨찾기에서 삭제했습니다.');
      });
    } else if (action === 'yt-toggle-pin') {
      const ch = state.ytChannels.find(c => c.id === el.dataset.id);
      if (ch) {
        ch.pinned = !ch.pinned;
        saveState();
        render();
        showToast(ch.pinned ? '채널을 상단에 고정했습니다.' : '상단 고정을 해제했습니다.');
      }
    } else if (action === 'yt-add-video') {
      openYtVideoModal(null, '');
    } else if (action === 'yt-add-video-for-channel') {
      openYtVideoModal(null, el.dataset.id);
    } else if (action === 'yt-edit-video') {
      openYtVideoModal(el.dataset.id, '');
    } else if (action === 'yt-delete-video') {
      const vid = el.dataset.id;
      openConfirm('영상 북마크 삭제', '이 영상 북마크를 삭제할까요?', () => {
        state.ytVideos = state.ytVideos.filter(v => v.id !== vid);
        saveState();
        render();
        showToast('영상을 삭제했습니다.');
      });
    } else if (action === 'yt-view-channel-videos') {
      state.ytSubTab = 'videos';
      state.ytSearch = el.dataset.title || '';
      render();
    } else if (action === 'yt-preview-video') {
      openYtPlayerModal(el.dataset.id);
    } else if (action === 'yt-toggle-watched') {
      const v = state.ytVideos.find(item => item.id === el.dataset.id);
      if (v) {
        v.watched = !v.watched;
        saveState();
        render();
        showToast(v.watched ? '시청 완료로 표시했습니다.' : '시청 완료를 해제했습니다.');
      }
    } else if (action === 'yt-toggle-watch-later') {
      const v = state.ytVideos.find(item => item.id === el.dataset.id);
      if (v) {
        v.watchLater = !v.watchLater;
        saveState();
        render();
        showToast(v.watchLater ? '나중에 볼 영상에 추가했습니다.' : '나중에 볼 영상에서 제거했습니다.');
      }
    }
  });

  vc.addEventListener('input', e => {
    if (e.target && e.target.id === 'ytSearchInput') {
      state.ytSearch = e.target.value;
      renderYoutubeBody();
    }
  });

  vc.addEventListener('change', e => {
    if (e.target && e.target.id === 'ytSortSelect') {
      state.ytSort = e.target.value;
      renderYoutubeBody();
      return;
    }
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'toggle-task') {
      const p = state.phases.find(x => x.id === el.dataset.phase);
      if (p) {
        const t = p.tasks.find(x => x.id === el.dataset.task);
        if (t) {
          t.done = el.checked;
          saveState();
          render();
          showToast(t.done ? '과제를 완료했습니다!' : '과제 완료를 해제했습니다.');
        }
      }
    } else if (action === 'toggle-routine') {
      const r = state.routines.find(x => x.id === el.dataset.id);
      if (r) {
        r.done = el.checked;
        saveState();
        render();
      }
    } else if (action === 'edit-phase-memo') {
      const p = state.phases.find(x => x.id === el.dataset.phase);
      if (p) {
        p.memo = el.value;
        saveState();
        showToast('단계 메모를 저장했습니다.');
      }
    } else if (action === 'change-portfolio-status') {
      const proj = state.portfolio.find(p => p.id === el.dataset.id);
      if (proj) {
        proj.status = el.value;
        saveState();
        render();
        showToast('프로젝트 상태를 변경했습니다.');
      }
    } else if (action === 'change-idea-status') {
      const idea = state.ideas.find(i => i.id === el.dataset.id);
      if (idea) {
        idea.status = el.value;
        saveState();
        render();
        showToast('아이디어 상태를 변경했습니다.');
      }
    }
  });

  loadState();
  render();
})();
