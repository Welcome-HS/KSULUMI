
// HTML의 data 속성과 업무 기능 연결
{
  const actions = {
    "openLoginView": function(event) { openLoginView() },
    "handleDashboardEntry": function(event) { handleDashboardEntry() },
    "openConsultModal": function(event) { openConsultModal() },
    "switchView-landing": function(event) { switchView('landing') },
    "submitLogin": function(event) { submitLogin(event) },
    "selectDeviceAndOpenDashboard-desktop": function(event) { selectDeviceAndOpenDashboard('desktop') },
    "selectDeviceAndOpenDashboard-tablet-landscape": function(event) { selectDeviceAndOpenDashboard('tablet-landscape') },
    "selectDeviceAndOpenDashboard-mobile-portrait": function(event) { selectDeviceAndOpenDashboard('mobile-portrait') },
    "openDeviceSelectView": function(event) { openDeviceSelectView() },
    "setDashboardDeviceMode-desktop": function(event) { setDashboardDeviceMode('desktop') },
    "setDashboardDeviceMode-tablet-landscape": function(event) { setDashboardDeviceMode('tablet-landscape') },
    "rotateTabletOrientation": function(event) { rotateTabletOrientation() },
    "setDashboardDeviceMode-mobile-portrait": function(event) { setDashboardDeviceMode('mobile-portrait') },
    "selectMenu-dashboard": function(event) { selectMenu('dashboard') },
    "selectMenu-targets": function(event) { selectMenu('targets') },
    "selectMenu-logs": function(event) { selectMenu('logs') },
    "selectMenu-followups": function(event) { selectMenu('followups') },
    "selectMenu-reports": function(event) { selectMenu('reports') },
    "toggleGovPhoneWidget": function(event) { toggleGovPhoneWidget() },
    "openSettingsModal": function(event) { openSettingsModal() },
    "toggleProfileDropdown": function(event) { toggleProfileDropdown() },
    "openInfoModal": function(event) { openInfoModal() },
    "logoutAccount": function(event) { logoutAccount() },
    "openSync": function(event) { openSync() },
    "debouncedRenderTargets": function(event) { debouncedRenderTargets() },
    "openManageModal": function(event) { openManageModal() },
    "openInputModal": function(event) { openInputModal() },
    "syncVoiceTargetFields": function(event) { syncVoiceTargetFields() },
    "toggleVoiceRecording": function(event) { toggleVoiceRecording() },
    "processVoiceTranscriptAuto": function(event) { processVoiceTranscriptAuto() },
    "resetVoice": function(event) { resetVoice() },
    "saveVoiceAutoLog": function(event) { saveVoiceAutoLog() },
    "setLogFilter-ALL": function(event) { setLogFilter('ALL') },
    "setLogFilter-응답-완료": function(event) { setLogFilter('응답 완료') },
    "setLogFilter-미응답": function(event) { setLogFilter('미응답') },
    "setLogFilter-도움-요청": function(event) { setLogFilter('도움 요청') },
    "setLogFilter-연결-오류": function(event) { setLogFilter('연결 오류') },
    "setFollowupTab-pending": function(event) { setFollowupTab('pending') },
    "setFollowupTab-completed": function(event) { setFollowupTab('completed') },
    "setFollowupTab-all": function(event) { setFollowupTab('all') },
    "setFollowupTab-deleted": function(event) { setFollowupTab('deleted') },
    "clearDeletedFollowups": function(event) { clearDeletedFollowups() },
    "closeModals": function(event) { closeModals() },
    "saveContactLog": function(event) { saveContactLog() },
    "switchManageTab-add": function(event) { switchManageTab('add') },
    "switchManageTab-delete": function(event) { switchManageTab('delete') },
    "toggleScheduleDay-매일": function(event) { toggleScheduleDay(this, '매일') },
    "toggleScheduleDay-월": function(event) { toggleScheduleDay(this, '월') },
    "toggleScheduleDay-화": function(event) { toggleScheduleDay(this, '화') },
    "toggleScheduleDay-수": function(event) { toggleScheduleDay(this, '수') },
    "toggleScheduleDay-목": function(event) { toggleScheduleDay(this, '목') },
    "toggleScheduleDay-금": function(event) { toggleScheduleDay(this, '금') },
    "toggleScheduleDay-토": function(event) { toggleScheduleDay(this, '토') },
    "toggleScheduleDay-일": function(event) { toggleScheduleDay(this, '일') },
    "scheduleForm": function(event) { scheduleForm() },
    "saveNewTarget": function(event) { saveNewTarget() },
    "dismissOverlay": function(event) { if(event.target===this) closeModals() },
    "showSettingsSubView-menu": function(event) { showSettingsSubView('menu') },
    "connect2-": function(event) { connect2() },
    "exchange-push": function(event) { exchange('push') },
    "exchange-pull": function(event) { exchange('pull') },
    "cloudReset": function(event) { cloudReset(true) },
    "undo2-": function(event) { undo2() },
    "showSettingsSubView-theme": function(event) { showSettingsSubView('theme') },
    "showSettingsSubView-fontsize": function(event) { showSettingsSubView('fontsize') },
    "showSettingsSubView-resolution": function(event) { showSettingsSubView('resolution') },
    "showSettingsSubView-profile": function(event) { showSettingsSubView('profile') },
    "applyTheme-light": function(event) { applyTheme('light', '라이트 모드') },
    "applyTheme-dark": function(event) { applyTheme('dark', '다크 모드') },
    "applyTheme-custom": function(event) { applyTheme('custom', '사용자 설정') },
    "updateCustomThemeColors": function(event) { updateCustomThemeColors() },
    "applyFontSize-12": function(event) { applyFontSize(12) },
    "applyFontSize-14": function(event) { applyFontSize(14) },
    "applyFontSize-15": function(event) { applyFontSize(15) },
    "applyFontSize-16": function(event) { applyFontSize(16) },
    "applyFontSize-18": function(event) { applyFontSize(18) },
    "applyFontSize-20": function(event) { applyFontSize(20) },
    "applyResolution-1280x720": function(event) { applyResolution('1280x720') },
    "applyResolution-1920x1080": function(event) { applyResolution('1920x1080') },
    "applyResolution-2560x1440": function(event) { applyResolution('2560x1440') },
    "applyResolution-fit": function(event) { applyResolution('fit') },
    "saveProfileChanges": function(event) { saveProfileChanges() },
    "showLumiAlert-상담-신청이-접수되었습니다.": function(event) { showLumiAlert('상담 신청이 접수되었습니다.', '도입 문의 완료').then(() => closeModals()); },
  };
  for (const type of ['click','submit','input','change']) {
    document.querySelectorAll('[data-'+type+']').forEach(el => {
      el['on'+type] = actions[el.dataset[type]];
    });
  }
}

        window.lucide?.createIcons();

        // ============================================================
        // 기기 선택 화면 및 회전 전환 컨트롤 (원본 대시보드는 그대로 유지)
        // ============================================================
        let currentDeviceMode = 'desktop'; // 'desktop' | 'tablet-landscape' | 'tablet-portrait' | 'mobile-portrait'

        function openDeviceSelectView() {
            switchView('device-select');
        }

        function selectDeviceAndOpenDashboard(mode) {
            setDashboardDeviceMode(mode);
            switchView('dashboard', false);
            selectMenu(activeMenuName || 'dashboard', false);
        }

        const previewStage = document.getElementById('preview-stage');
        function fitDevicePreview() {
            const dashboard = document.getElementById('dashboard-view');
            if (dashboard.classList.contains('device-mode-desktop') || !previewStage.clientWidth) return;
            const style = getComputedStyle(dashboard);
            const width = parseFloat(style.getPropertyValue('--frame-width'));
            const height = parseFloat(style.getPropertyValue('--frame-height'));
            const margin = 2 * parseFloat(style.getPropertyValue('--bezel')) + 8;
            const scale = Math.min(1, previewStage.clientWidth / (width + margin), previewStage.clientHeight / (height + margin));
            dashboard.style.setProperty('--preview-scale', String(scale));
            dashboard.classList.toggle('native-size', Math.abs(window.innerWidth - width) <= 24);
        }
        let fitFrame = 0;
        function requestPreviewFit() {
            if (fitFrame) return;
            fitFrame = requestAnimationFrame(() => {
                fitFrame = 0;
                fitDevicePreview();
            });
        }
        new ResizeObserver(requestPreviewFit).observe(previewStage);
        function setDashboardDeviceMode(mode) {
            currentDeviceMode = mode || 'desktop';
            const dashEl = document.getElementById('dashboard-view');
            if (!dashEl) return;

            dashEl.classList.remove(
                'device-mode-desktop',
                'device-mode-tablet-landscape',
                'device-mode-tablet-portrait',
                'device-mode-mobile-portrait'
            );
            dashEl.classList.add(`device-mode-${currentDeviceMode}`);

            requestPreviewFit();
            const badge = document.getElementById('current-device-badge');
            const btnDesk = document.getElementById('dev-btn-desktop');
            const btnTab = document.getElementById('dev-btn-tablet');
            const btnRot = document.getElementById('dev-rotate-btn');
            const rotLabel = document.getElementById('dev-rotate-label');
            const btnMob = document.getElementById('dev-btn-mobile');

            const activeCls = 'px-2.5 py-1 rounded-lg bg-white text-zinc-900 font-bold transition';
            const normalCls = 'px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 font-semibold transition';

            if (btnDesk) btnDesk.className = currentDeviceMode === 'desktop' ? activeCls : normalCls;
            if (btnTab) btnTab.className = currentDeviceMode.startsWith('tablet') ? activeCls : normalCls;
            if (btnMob) btnMob.className = currentDeviceMode === 'mobile-portrait' ? activeCls : normalCls;

            if (currentDeviceMode === 'desktop') {
                if (badge) badge.textContent = '현재 기기: 데스크톱';
                if (btnRot) btnRot.classList.add('hidden');
            } else if (currentDeviceMode === 'tablet-landscape') {
                if (badge) badge.textContent = '현재 기기: 태블릿 화면 (가로)';
                if (btnRot) btnRot.classList.remove('hidden');
                if (rotLabel) rotLabel.textContent = '세로로 회전';
            } else if (currentDeviceMode === 'tablet-portrait') {
                if (badge) badge.textContent = '현재 기기: 태블릿 화면 (세로)';
                if (btnRot) btnRot.classList.remove('hidden');
                if (rotLabel) rotLabel.textContent = '가로로 회전';
            } else if (currentDeviceMode === 'mobile-portrait') {
                if (badge) badge.textContent = '현재 기기: 휴대폰 화면';
                if (btnRot) btnRot.classList.add('hidden');
            }
        }

        function rotateTabletOrientation() {
            if (currentDeviceMode === 'tablet-landscape') {
                setDashboardDeviceMode('tablet-portrait');
            } else {
                setDashboardDeviceMode('tablet-landscape');
            }
        }

        // ============================================================
        // 커스텀 중앙 확인/알림 모달 제어
        // ============================================================
        function showLumiConfirm({ title = '확인', message = '', confirmText = '확인', cancelText = '취소', danger = false }) {
            return new Promise((resolve) => {
                const overlay = document.getElementById('lumi-dialog-overlay');
                const titleEl = document.getElementById('lumi-dialog-title');
                const msgEl = document.getElementById('lumi-dialog-message');
                const iconWrap = document.getElementById('lumi-dialog-icon-wrap');
                const cancelBtn = document.getElementById('lumi-dialog-cancel-btn');
                const confirmBtn = document.getElementById('lumi-dialog-confirm-btn');

                titleEl.innerText = title;
                msgEl.innerText = message;
                confirmBtn.innerText = confirmText;
                cancelBtn.innerText = cancelText;
                cancelBtn.classList.remove('hidden');

                if (danger) {
                    iconWrap.className = 'w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5';
                    confirmBtn.className = 'px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-sm transition';
                } else {
                    iconWrap.className = 'w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5';
                    confirmBtn.className = 'px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-sm transition';
                }

                overlay.classList.remove('hidden');

                const cleanup = (result) => {
                    overlay.classList.add('hidden');
                    confirmBtn.onclick = null;
                    cancelBtn.onclick = null;
                    overlay.onclick = null;
                    resolve(result);
                };

                confirmBtn.onclick = () => cleanup(true);
                cancelBtn.onclick = () => cleanup(false);
                overlay.onclick = (e) => {
                    if (e.target === overlay) cleanup(false);
                };
            });
        }

        function showLumiAlert(message, title = '안내') {
            return new Promise((resolve) => {
                const overlay = document.getElementById('lumi-dialog-overlay');
                const titleEl = document.getElementById('lumi-dialog-title');
                const msgEl = document.getElementById('lumi-dialog-message');
                const cancelBtn = document.getElementById('lumi-dialog-cancel-btn');
                const confirmBtn = document.getElementById('lumi-dialog-confirm-btn');

                titleEl.innerText = title;
                msgEl.innerText = message;
                confirmBtn.innerText = '확인';
                cancelBtn.classList.add('hidden');
                confirmBtn.className = 'px-5 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold shadow-sm transition';

                overlay.classList.remove('hidden');

                const cleanup = () => {
                    overlay.classList.add('hidden');
                    confirmBtn.onclick = null;
                    overlay.onclick = null;
                    resolve(true);
                };

                confirmBtn.onclick = cleanup;
                overlay.onclick = (e) => {
                    if (e.target === overlay) cleanup();
                };
            });
        }

        // ============================================================
        // 1. 실시간 날짜 및 시간 업데이트
        // ============================================================
        const DAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];
        let cachedDateEl = null;
        let lastFormattedClock = '';
        function updateRealtimeClock() {
            const dash = document.getElementById('dashboard-view');
            if (document.hidden || dash?.classList.contains('hidden')) return;
            const now = new Date();
            const formatted = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 (${DAYS_KO[now.getDay()]}) ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            if (formatted === lastFormattedClock) return;
            lastFormattedClock = formatted;
            if (!cachedDateEl) cachedDateEl = document.getElementById('realtime-date');
            if (cachedDateEl) cachedDateEl.textContent = formatted;
            const clock = document.getElementById('device-clock');
            const minute = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
            if (clock.textContent !== minute) clock.textContent = minute;
        }
        updateRealtimeClock();
        setInterval(updateRealtimeClock, 1000);

        // ============================================================
        // 2. Supabase 클라이언트 초기화
        // ============================================================
        const SUPABASE_URL = 'https://vjfxmorygeflqvkuwtkl.supabase.co';
        const SUPABASE_ANON_KEY = 'sb_publishable_bQUGUnAEmtsGAEQ6-vILDQ_YJW9GH91';
const cloudEl=k=>document.getElementById('lumi-cloud-'+k);
let channel=null;
const profileKey=()=> 'lumi2-sync:'+currentUserId;
const cacheKey=()=> 'lumi-before-restore:'+currentUserId;
function snap(){return {targets:currentTargets,contact_logs:[...currentLogs,...deletedFollowupLogs]}}
function canonical(data){return JSON.stringify(data,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(key=>[key,v[key]])):v)}
function signature(data){let a=1,b=7;for(let c of canonical(data)){a=Math.imul(a^c.charCodeAt(0),16777619);b=Math.imul(b+c.charCodeAt(0),31)}return a+':'+b}
function syncStatus(s,kind='idle'){
 el('sync2').textContent=s;el('sync2').dataset.state=kind;
 cloudEl('msg').textContent=s;el('db-status-tooltip').textContent=s;
 el('db-status-dot').style.background=kind==='ok'?'#16846a':kind==='warn'?'#cb7029':'#888';
 el('sync2').setAttribute('aria-busy',String(kind==='busy'));
 cloudEl('off').hidden=!channel;cloudEl('connect').hidden=!!channel;
 cloudEl('undo').hidden=!currentUserId||!localStorage.getItem(cacheKey());
}
function cloudReset(clear=false){
 let c=channel;channel=null;
 if(c){clearTimeout(c.timer);c.client?.auth.stopAutoRefresh();if(clear&&c.client)c.client.auth.signOut({scope:'local'}).catch(()=>{})}
 if(clear&&currentUserId)localStorage.removeItem(profileKey());
 cloudEl('password').value='';cloudEl('email').value='';cloudEl('ok').checked=false;
 cloudEl('start').disabled=false;syncStatus('브라우저 저장')
}
function schedule2(ms=550){
 let c=channel;if(!c?.uid||c.conflict)return;
 clearTimeout(c.timer);c.timer=setTimeout(()=>{if(channel===c)exchange()},ms)
}
function changed2(){
 const c=channel;
 if(!c?.uid||c.applying||c.conflict)return;
 if(signature(snap())!==c.base){syncStatus(navigator.onLine?'동기화 대기':'오프라인 · 저장 대기','warn');schedule2()}
}
async function connect2(auto=false){
 if(!currentUserId||channel)return;
 let saved=JSON.parse(localStorage.getItem(profileKey())||'null');
 if(auto&&!saved)return;if(auto&&!navigator.onLine)return syncStatus('오프라인 · 브라우저 저장','warn');
 if(!window.supabase)return syncStatus('연결 불가 · 브라우저 저장','warn');
 let email=cloudEl('email').value.trim(),password=cloudEl('password').value;
 if(!auto&&(!email||!password||!cloudEl('ok').checked))return syncStatus('시연 계정 및 가상 데이터 확인 필요','warn');
 cloudEl('password').value='';cloudEl('start').disabled=true;
 let c=channel={profile:currentUserId};
 syncStatus('인증 중…','busy');
 try{
  c.client=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{storageKey:'lumi2-session-'+encodeURIComponent(c.profile),detectSessionInUrl:false,persistSession:true,autoRefreshToken:true}});
  let r=auto?await c.client.auth.getSession():await c.client.auth.signInWithPassword({email,password});
  if(c!==channel)return;
  if(r.error||!r.data.session)throw Error();
  c.uid=r.data.session.user.id;
  if(auto&&saved.uid!==c.uid)throw Error();
  if(saved?.uid===c.uid){c.base=saved.base;c.version=saved.version}
  c.first=true;
  await exchange()
 }catch{if(channel===c){cloudReset();syncStatus('인증 확인 필요 · 설정에서 재연결','warn')}}
}
function valid2(d){
 if(!Array.isArray(d.targets)||!Array.isArray(d.contact_logs))return false;
 const simple=x=>x&&typeof x==='object'&&Object.values(x).every(v=>v==null||['string','number','boolean'].includes(typeof v));
 return d.targets.every(t=>simple(t)&&typeof t.target_id==='string'&&typeof t.name==='string'&&(!t.phone||typeof t.phone==='string')&&(!t.address||typeof t.address==='string')&&(!t.contact_schedule||typeof t.contact_schedule==='string'))&&
 d.contact_logs.every(l=>simple(l)&&typeof l.target_name==='string'&&typeof l.memo==='string'&&statuses.includes(l.result_status)&&[l.contact_time,l.completed_at].every(d=>!d||Number.isFinite(Date.parse(d))))
}
function busyDraft(){return recorder||acquiring||audioClip||transcriptBox.value||memoBox.value||el('sheet2').open||['input-modal','manage-modal'].some(k=>!el(k).classList.contains('hidden'))}
function install2(d){
 if(!valid2(d)||busyDraft())return false;
 let old=snap();localStorage.setItem(cacheKey(),JSON.stringify(old));
 function put(v){currentTargets=v.targets;currentLogs=v.contact_logs.filter(l=>!l.deleted_at);deletedFollowupLogs=v.contact_logs.filter(l=>l.deleted_at)}
 if(channel)channel.applying=true;
 try{put(d);persistAccountState()}catch(e){put(old);throw e}finally{if(channel)channel.applying=false}
 person.value='';renderAllSections();return true
}
function undo2(){
 const d=JSON.parse(localStorage.getItem(cacheKey())||'null');
 if(!d||!confirm('이 브라우저에서 이전 상태를 복원할까요? 자동 연결은 해제됩니다.'))return;
 if(channel?.working)return notice('동기화가 끝난 뒤 시도하세요.');
 cloudReset(true);if(install2(d))notice('이전 기록 복원 완료');else notice('작성 중인 입력을 먼저 마무리하세요.')
}
async function exchange(mode='auto'){
 const c=channel;
 if(!c?.uid)return syncStatus('먼저 시연 계정을 연결하세요.','warn');
 if(c.working)return;
 if(c.conflict&&mode==='auto')return;
 if(!navigator.onLine){syncStatus('오프라인 · 브라우저 저장','warn');return}
 c.working=true;clearTimeout(c.timer);syncStatus('동기화 중…','busy');
 try{
 const table=()=>c.client.from('lumi_backups'),where=q=>q.eq('owner_id',c.uid).eq('profile_id',c.profile);
 const res=await where(table().select('targets,contact_logs,saved_at')).maybeSingle();
 if(channel!==c)return;
 if(res.error)throw res.error;
 const remote=res.data,ver=remote?.saved_at,local=snap(),hash=signature(local),other=remote?signature(remote):null;
 function conflict(msg){c.conflict=true;syncStatus(msg,'warn')}
 function done(version,base){
  c.first=false;c.conflict=false;c.version=version;c.base=base;
  localStorage.setItem(profileKey(),JSON.stringify({uid:c.uid,version,base}));
  syncStatus('동기화 완료 · '+new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'}),'ok');
  if(signature(snap())!==base)changed2()
 }
 if(remote&&!valid2(remote))return conflict('백업 형식 확인 필요 · 덮어쓰기 중지');
 if(remote&&hash===other){done(ver,hash);if(mode!=='auto')notice('클라우드와 같은 기록이에요.');return}
 if(mode==='pull'||(mode==='auto'&&remote&&((c.base===hash&&c.version!==ver)||(!c.base&&local.contact_logs.length===4&&local.contact_logs.every(x=>x.demo)&&canonical(local.targets)===canonical(DEFAULT_TARGETS))))){
   if(!remote)return conflict('백업 없음 · 저장을 선택하세요.');
   if((mode==='pull'||!c.base)&&!confirm('클라우드의 대상자 '+remote.targets.length+'명과 기록 '+remote.contact_logs.length+'건으로 이 기기 내용을 교체할까요?'))return conflict('선택 대기 · 설정에서 다시 시도');
   if(!install2(remote))return conflict('작성 완료 후 불러오기 선택');
   done(ver,signature(snap()));notice('클라우드 기록을 불러왔어요.');return
 }
 if(mode==='auto'&&((remote&&c.version!==ver)||(!remote&&c.version)))return conflict('기록 차이 · 설정에서 저장 또는 불러오기 선택');
 if(mode==='push'&&remote&&!confirm('클라우드의 이전 백업을 현재 명단과 기록으로 교체할까요?'))return conflict('선택 대기 · 설정에서 다시 시도');
 const value={...local,saved_at:new Date(Math.max(Date.now(),(Date.parse(ver)||0)+1)).toISOString()};
 let q=remote?where(table().update(value)).eq('saved_at',ver):table().insert({...value,profile_id:c.profile,owner_id:c.uid});
 const written=await q.select('saved_at').maybeSingle();
 if(channel!==c)return;
 if(written.error?.code==='23505'||(!written.error&&!written.data))return conflict('다른 기기에서 변경됨 · 설정에서 확인');
 if(written.error)throw written.error;
 const initial=c.first;done(written.data.saved_at,hash);if(mode!=='auto'||initial)notice('Supabase에 저장했어요.')
 }catch(err){
 if(channel!==c)return;
 if(err.code==='42501'||err.code==='PGRST301'){cloudReset();syncStatus('권한 확인 · 계정 재연결','warn');return}
 syncStatus('연결 대기 · 브라우저 저장','warn');if(!c.conflict)schedule2(15000)
 }finally{c.working=false}
}
window.addEventListener('online',()=>{if(!channel)connect2(true);else schedule2(100)});
window.addEventListener('offline',()=>{if(channel&&!channel.conflict)syncStatus('오프라인 · 브라우저 저장','warn')});
window.addEventListener('focus',()=>{if(channel&&!busyDraft())schedule2(500)});
function openSync(){openSettingsModal();cloudEl('panel').open=true}



















































































// ============================================================
        // 3. 기본 데이터 및 계정별 상태(localStorage) 관리 엔진
        // ============================================================
        const DEFAULT_LOGS = [
            {
                log_id: 2,
                target_id: '2',
                target_name: '대상자 B',
                result_status: '도움 요청',
                memo: '어제부터 허리 통증과 어지러움이 심해 병원 방문이 필요하다며 도움을 요청하였음',
                transcript: '[00:00:04] 담당자: 여보세요, 복지관입니다. 어르신 오늘 컨디션 어떠세요?\n[00:00:15] 대상자: 어제부터 허리가 너무 아프고 어지러워서 병원에 가야 할 것 같아요. 도움 좀 요청할게요.\n[00:00:30] 담당자: 알겠습니다 어르신. 오늘 중으로 담당자가 방문 확인 도와드리겠습니다.',
                manager_name: '김복지',
                followup_status: '미처리 (확인 대기)'
            },
            {
                log_id: 1,
                target_id: '1',
                target_name: '대상자 A',
                result_status: '미응답',
                memo: '1차 정기 안부 연락에 응답이 없어 부재중으로 확인되어 재연락이 필요하였음',
                transcript: '[00:00:05] 담당자: 안부 확인 정기 발신 연결 시도\n[00:00:30] 시스템: 연결음 지속 후 부재중 (통화 응답 없음)',
                manager_name: '김복지',
                followup_status: '재연락 필요'
            },
            {
                log_id: 4,
                target_id: '4',
                target_name: '대상자 D',
                result_status: '연결 오류',
                memo: '수신 불량으로 소리가 끊겨 통화가 종료되어 재연락 확인이 필요하였음',
                transcript: '[00:00:04] 담당자: 여보세요, 복지관입니다. 잘 들리시나요?\n[00:00:18] 대상자: 여보세요? 소리가 자꾸 끊기고 안 들려요...\n[00:00:30] 시스템: 수신 불량으로 통화 연결 종료',
                manager_name: '김복지',
                followup_status: '재연락 필요'
            },
            {
                log_id: 3,
                target_id: '3',
                target_name: '대상자 C',
                result_status: '응답 완료',
                memo: '아침 식사와 혈압약 복용을 마쳤으며 몸 상태도 괜찮다고 응답하였음',
                transcript: '[00:00:04] 담당자: 여보세요, 복지관입니다. 오늘 아침 식사는 잘 하셨어요?\n[00:00:16] 대상자: 네, 밥 먹고 혈압약도 챙겨 먹었어요. 몸도 괜찮습니다.\n[00:00:30] 담당자: 다행입니다 어르신. 다음 정기 연락 때 다시 전화드리겠습니다.',
                manager_name: '김복지',
                followup_status: '완료'
            }
        ];

        const DEFAULT_TARGETS = [
            { target_id: '1', name: '대상자 A', phone: '010-2341-5678', address: '부산광역시 남구 수영로 266번길 36, 102동 405호', contact_schedule: '매주 월·수·금 오전 09:30', manager_name: '김복지', status: '완료' },
            { target_id: '2', name: '대상자 B', phone: '010-3892-1104', address: '부산광역시 남구 못골로 87, 201동 302호', contact_schedule: '매일 오전 10:00 (집중 관리)', manager_name: '김복지', status: '완료' },
            { target_id: '3', name: '대상자 C', phone: '010-5120-8843', address: '부산광역시 남구 수영로 309 (경성대학교)', contact_schedule: '매주 화·목 오전 10:30', manager_name: '김복지', status: '완료' },
            { target_id: '4', name: '대상자 D', phone: '010-7745-3910', address: '부산광역시 남구 유엔평화로 12, 304동 801호', contact_schedule: '매주 월·목 오후 14:00', manager_name: '김복지', status: '완료' }
        ];

function getTargetPhone(t){return t.phone||''}





        const STORAGE_PREFIX = 'lumi_account_state_';
        const ACTIVE_USER_KEY = 'lumi_active_user_id';
        const RECENT_USERS_KEY = 'lumi_recent_users';

        let currentUserId = null;
        let activeMenuName = 'dashboard';
        let activeLogFilter = 'ALL';
        let currentThemeKey = 'light';
        let currentThemeLabel = '라이트 모드';
        let currentFontSize = 16;
        let currentResolution = '1920x1080';
        let customThemeConfig = { accent: '#17181A', mainBg: '#FFFFFF' };

        let currentLogs = JSON.parse(JSON.stringify(DEFAULT_LOGS));
        let currentTargets = JSON.parse(JSON.stringify(DEFAULT_TARGETS));
        let deletedTargetIds = [];
        let deletedFollowupLogs = [];
        let activeFollowupTab = 'pending';
        let managerProfile = {
            name: '김복지',
            role: '안부 확인 전담 사회복지사',
            org: '부산 남구 복지관'
        };

        // Appearance and navigation changes need only a small, per-account record.
        function accountPreferences() {
            return {lastMenu: activeMenuName, lastFilter: activeLogFilter, themeKey: currentThemeKey,
                themeLabel: currentThemeLabel, fontSize: currentFontSize, customTheme: customThemeConfig,
                resolution: currentResolution};
        }
        const PREFS_PREFIX = 'lumi_preferences_v1:';
        function savePreferences() {
            if (currentUserId) localStorage.setItem(PREFS_PREFIX + currentUserId, JSON.stringify(accountPreferences()));
        }

        function persistAccountState() {
            if (!currentUserId) return;
            const stateObj = {
                userId: currentUserId,
                ...accountPreferences(),
                profile: managerProfile,
                localLogs: currentLogs,
                localTargets: currentTargets,
                deletedTargetIds: deletedTargetIds,
                deletedFollowupLogs: deletedFollowupLogs,
                savedAt: new Date().toISOString()
            };
            localStorage.setItem(STORAGE_PREFIX + currentUserId, JSON.stringify(stateObj));
            localStorage.removeItem(PREFS_PREFIX + currentUserId);changed2();
        }

        function loadAccountState(userId) {
            const raw = localStorage.getItem(STORAGE_PREFIX + userId);
            if (!raw) return null;
            let state;
            try { state = JSON.parse(raw); } catch { return null; }
            try {
                const prefs = JSON.parse(localStorage.getItem(PREFS_PREFIX + userId));
                if (prefs && state) Object.assign(state, prefs);
            } catch { /* An intact account snapshot still works on its own. */ }
            return state;
        }

        function recordRecentAccount(userId) {
            let list = [];
            try { list = JSON.parse(localStorage.getItem(RECENT_USERS_KEY) || '[]'); } catch (e) { list = []; }
            list = [userId, ...list.filter(id => id !== userId)].slice(0, 5);
            localStorage.setItem(RECENT_USERS_KEY, JSON.stringify(list));
            renderRecentAccounts();
        }

        function renderRecentAccounts() {
            let list = [];
            try { list = JSON.parse(localStorage.getItem(RECENT_USERS_KEY) || '[]'); } catch (e) { list = []; }
            const box = document.getElementById('recent-accounts-box');
            const container = document.getElementById('recent-accounts-list');
            if (!box || !container) return;

            if (list.length === 0) {
                box.classList.add('hidden');
                return;
            }
            box.classList.remove('hidden');
            container.innerHTML = '';
            list.forEach(id => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'px-2.5 py-1 rounded-lg bg-[#F4F5F6] hover:bg-[#E7E8EA] text-[#363A40] text-xs font-medium border border-[#D5D7DA] transition';
                btn.innerText = id;
                btn.onclick = () => {
                    document.getElementById('login-id-input').value = id;

                };
                container.appendChild(btn);
            });
        }

        function openLoginView() {
            renderRecentAccounts();
            switchView('login');
        }

        function handleDashboardEntry() {
            const savedActiveId = localStorage.getItem(ACTIVE_USER_KEY);
            if (savedActiveId) {
                completeLoginSession(savedActiveId, true);
            } else {
                openLoginView();
            }
        }

        function submitLogin(event) {
            event.preventDefault();
            const enteredId = document.getElementById('login-id-input').value.trim();
            if (!enteredId) return;
            completeLoginSession(enteredId, false);
        }

        function completeLoginSession(userId, isAutoRestore) { cloudReset();
            if (userId !== currentUserId) {
                resetVoice();
                person.value = '';
                voice('browser').checked = false;
            }
            currentUserId = userId;activeFollowupTab='pending';reportDay=day();period='일간';
            localStorage.setItem(ACTIVE_USER_KEY, userId);
            recordRecentAccount(userId);

            const saved = loadAccountState(userId);
            if (saved) {
                managerProfile = saved.profile || { name: userId, role: '안부 확인 전담 사회복지사', org: '부산 남구 복지관' };
                currentLogs = Array.isArray(saved.localLogs) ? saved.localLogs : JSON.parse(JSON.stringify(DEFAULT_LOGS));
                currentTargets = Array.isArray(saved.localTargets) ? saved.localTargets : JSON.parse(JSON.stringify(DEFAULT_TARGETS));
                deletedTargetIds = Array.isArray(saved.deletedTargetIds) ? saved.deletedTargetIds : [];
                deletedFollowupLogs = Array.isArray(saved.deletedFollowupLogs) ? saved.deletedFollowupLogs : [];
                activeLogFilter = saved.lastFilter || 'ALL';

                if (saved.customTheme) customThemeConfig = saved.customTheme;
                const mappedThemeKey = (saved.themeKey === 'dark') ? 'dark' : (saved.themeKey === 'custom' ? 'custom' : 'light');
                const mappedThemeLabel = mappedThemeKey === 'dark' ? '다크 모드' : (mappedThemeKey === 'custom' ? '사용자 설정' : '라이트 모드');
                applyProfileToUI();
                applyTheme(mappedThemeKey, mappedThemeLabel, false);
                applyFontSize(saved.fontSize || 16, false);
                applyResolution(saved.resolution || '1920x1080', false);

                // 로그인 직후 기기 선택 화면으로 이동
                switchView('device-select', false);
                activeMenuName = saved.lastMenu || 'dashboard';

                const badge = document.getElementById('session-badge');
                if (badge) {
                    badge.innerText = isAutoRestore
                        ? `이전 세션 자동 복원 (${userId})`
                        : `'${userId}' 마지막 화면 복원됨`;
                }
            } else {
                managerProfile = {
                    name: userId,
                    role: '안부 확인 전담 사회복지사',
                    org: '부산 남구 복지관'
                };
                currentLogs = JSON.parse(JSON.stringify(DEFAULT_LOGS)).map((l,i)=>({...l,contact_time:new Date(Date.now()-[0,1,3,5][i]*86400000).toISOString(),demo:true}));
                currentTargets = JSON.parse(JSON.stringify(DEFAULT_TARGETS));
                deletedTargetIds = [];
                deletedFollowupLogs = [];
                activeLogFilter = 'ALL';

                applyProfileToUI();
                applyTheme('light', '라이트 모드', false);
                applyFontSize(16, false);
                applyResolution('1920x1080', false);

                // 로그인 직후 기기 선택 화면으로 이동
                switchView('device-select', false);
                activeMenuName = 'dashboard';

                const badge = document.getElementById('session-badge');
                if (badge) badge.innerText = `신규 세션 시작 (${userId})`;
            }

            persistAccountState();
            fetchAllData();connect2(true);
        }

        function logoutAccount() { cloudReset(true);
            resetVoice();
            persistAccountState();
            localStorage.removeItem(ACTIVE_USER_KEY);
            currentUserId = null;
            document.getElementById('profile-dropdown').classList.add('hidden');
            document.getElementById('login-id-input').value = '';
            document.getElementById('login-pw-input').value = '';
            openLoginView();
        }

        function applyProfileToUI() {
            document.getElementById('avatar-bg').innerText = (managerProfile.name || '김').charAt(0);
            document.getElementById('header-profile-name').innerText = managerProfile.name;
            document.getElementById('header-profile-org').innerText = managerProfile.org;

            document.getElementById('dropdown-account-id').innerText = currentUserId || '-';
            document.getElementById('info-modal-id').innerText = currentUserId || '-';
            document.getElementById('info-modal-name').innerText = managerProfile.name;
            document.getElementById('info-modal-role').innerText = managerProfile.role;
            document.getElementById('info-modal-org').innerText = managerProfile.org;

            document.getElementById('current-profile-summary').innerText = `${managerProfile.name} · ${managerProfile.org}`;
        }

        function saveProfileChanges() {
            const newName = document.getElementById('edit-profile-name').value.trim();
            const newRole = document.getElementById('edit-profile-role').value.trim();
            const newOrg = document.getElementById('edit-profile-org').value.trim();

            if (!newName || !newRole || !newOrg) {
                showLumiAlert('성명, 직책, 소속 기관을 모두 입력해 주세요.', '입력 확인');
                return;
            }

            managerProfile = { name: newName, role: newRole, org: newOrg };
            applyProfileToUI();
            persistAccountState();
            showSettingsSubView('menu');
        }

        function showSettingsSubView(viewName) {
            for (const name of ['menu','theme','fontsize','resolution','profile']) {
                document.getElementById('settings-view-' + name).classList.toggle('hidden', name !== viewName);
            }
            const backBtn = document.getElementById('settings-back-btn');
            const titleEl = document.getElementById('settings-modal-title');

            if (viewName === 'menu') {
                backBtn.classList.add('hidden');
                titleEl.firstElementChild.classList.remove('hidden');
                titleEl.lastElementChild.textContent = '설정';
            } else {
                backBtn.classList.remove('hidden');
                const subTitles = {
                    theme: '테마',
                    fontsize: '텍스트 크기',
                    resolution: '해상도',
                    profile: '개인정보'
                };
                titleEl.firstElementChild.classList.add('hidden');
                titleEl.lastElementChild.textContent = subTitles[viewName] || '설정';
                if (viewName === 'profile') {
                    document.getElementById('edit-profile-name').value = managerProfile.name;
                    document.getElementById('edit-profile-role').value = managerProfile.role;
                    document.getElementById('edit-profile-org').value = managerProfile.org;
                }
            }

        }

        async function fetchAllData() {
            renderAllSections();
        }

        function renderActiveSection() {
            if (activeMenuName === 'dashboard') renderDashboardLogs();
            else if (activeMenuName === 'targets') renderTargetsTable();
            else if (activeMenuName === 'logs') renderAllLogsTable();
            else if (activeMenuName === 'followups') renderFollowupsSection();
            else if (activeMenuName === 'reports') renderReportsSection();
        }

        function renderAllSections() {const n=currentLogs.filter(pending).length;document.querySelectorAll('[data-menu=followups]').forEach(btn=>{btn.dataset.count=n||'';btn.title='미처리 '+n+'건'});
            renderActiveSection();
        }

        function getBadgeHtml(status) {
            if (status === '도움 요청') return `<span class="inline-block whitespace-nowrap px-3 py-1 rounded-full text-sm font-bold bg-rose-100 text-rose-700">${status}</span>`;
            if (status === '미응답') return `<span class="inline-block whitespace-nowrap px-3 py-1 rounded-full text-sm font-bold bg-amber-100 text-amber-800">${status}</span>`;
            if (status === '연결 오류') return `<span class="inline-block whitespace-nowrap px-3 py-1 rounded-full text-sm font-bold bg-gray-200 text-gray-700">${status}</span>`;
            return `<span class="inline-block whitespace-nowrap px-3 py-1 rounded-full text-sm font-bold bg-emerald-100 text-emerald-700">${status}</span>`;
        }

        function getFollowupColor(followupStatus) {
            if (followupStatus === '완료') return 'text-emerald-600 font-medium';
            if (followupStatus && followupStatus.includes('미처리')) return 'font-bold text-rose-600';
            return 'font-medium text-amber-700';
        }

const el=id=>document.getElementById(id), esc=v=>escapeHtml(String(v??'')), statuses=['응답 완료','미응답','도움 요청','연결 오류'];
const now=()=>new Date().toISOString(), day=(d=new Date())=>new Date(+new Date(d)+32400000).toISOString().slice(0,10), shift=(s,n)=>day(Date.parse(s)+86400000*n);
const when=l=>l.contact_time||(Number(l.log_id)>1e12?new Date(+l.log_id).toISOString():'');
function stamp(l){let s=when(l);return s?day(s)+' '+new Date(Date.parse(s)+32400000).toISOString().slice(11,16):'날짜 미상'}
const pending=l=>l.result_status!=='응답 완료'&&l.followup_status!=='완료';
const historyFor=t=>currentLogs.filter(l=>l.target_id===t.target_id).sort((a,b)=>when(b).localeCompare(when(a)));
let toastId;
function notice(text){let x=el('toast2');x.textContent=text;x.hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>x.hidden=true,2700)}
const blank=text=>'<p class="quiet">'+esc(text)+'</p>';
function due(t,date){
 const s=t.contact_schedule||'',d=new Date(date).getUTCDay(),m=s.match(/(?:오전|오후)?\s*(\d{1,2})(?::(\d{1,2})|시(?:\s*(\d+)분)?)/);
 if(!m)return '';
 let h=+m[1],mm=+(m[2]||m[3]||0);
 if(/오후/.test(s)&&h<12)h+=12;if(/오전/.test(s)&&h===12)h=0;
 if(h>23||mm>59)return '';
 const fixed=s.match(/\d{4}-\d\d-\d\d/),days=s.replace(/요일|매주|매일|오전|오후|평일|주말/g,'').split(/\d/)[0].match(/[월화수목금토일]/g);
 if(fixed?fixed[0]!==date:s.includes('평일')?d===0||d===6:s.includes('주말')?d>0&&d<6:!s.includes('매일')&&days&&!days.includes(DAYS_KO[d]))return '';
 return [h,mm].map(v=>String(v).padStart(2,'0')).join(':')
}
function summary7(){
 const date=day(),series=Array.from({length:7},(_,i)=>({date:shift(date,i-6),count:0})),seen=new Set();
 for(const l of currentLogs){if(!when(l))continue;const k=day(when(l)),v=series.find(x=>x.date===k);if(v)v.count++;if(k===date)seen.add(l.target_id)}
 const schedule=currentTargets.map((t,i)=>({t,i,time:due(t,date),done:seen.has(t.target_id)})).filter(x=>x.time).sort((a,b)=>a.time.localeCompare(b.time));
 const done=schedule.filter(x=>x.done).length,total=schedule.length;
 return {series,schedule,done,total,percent:total?Math.round(done*100/total):0}
}
function renderDashboardLogs(){
 const {series,schedule,done,total,percent}=summary7(),peak=Math.max(1,...series.map(x=>x.count)),queue=currentLogs.filter(pending).sort((a,b)=>Number(b.result_status==='도움 요청')-Number(a.result_status==='도움 요청')),urgent=queue.filter(x=>x.result_status==='도움 요청');
 const row=l=>`<button class="vrow" onclick="logDetail(${currentLogs.indexOf(l)})"><span><b>${esc(l.target_name)}</b><small>${l.demo?"예시 · ":""}${esc(stamp(l))} · ${esc(l.manager_name)}</small><span class="cut">${esc(l.memo)}</span></span>${getBadgeHtml(l.result_status)}</button>`;
 el('section-dashboard').innerHTML=`<div class="v2">
 <div class="vhead"><div><small>${day().replaceAll('-','.')} · ${esc(managerProfile.org)}</small><h1>오늘의 업무</h1></div><button class="action" onclick="selectMenu('logs')">＋ 안부 기록</button></div>
 <div class="vgrid">
 <section class="vbox"><h2>우선 확인 <em>도움 요청 ${urgent.length}건 · ${queue.length}건 미처리</em></h2>${queue.slice(0,3).map(row).join('')||blank('미처리 요청이 없어요.')}<button class="go" onclick="activeFollowupTab='pending';selectMenu('followups')">후속 조치 전체 보기 →</button></section>
 <section class="vbox"><h2>정기 연락 진행률 <em>예정자 중 기록한 인원</em></h2>
 <div class="meter"><div style="--p:${percent}%"><b>${total?percent+'%':'—'}</b></div><div><strong>${done} / ${total}명</strong><small>${total-done}명 연락 전</small></div></div>
 <div class="metrics"><button onclick="selectMenu('targets')">관리 대상 <b>${currentTargets.length}명</b></button><button onclick="selectMenu('reports')">오늘 기록 <b>${series[6].count}건</b></button></div></section>
 <section class="vbox"><h2>오늘의 연락 일정 <em>서울 기준</em></h2>
 ${schedule.map(({t,i,time,done})=>`<button class="vrow" onclick="profile2(${i})"><span><b class="clock2">${time}</b> ${esc(t.name)}</span><small>${done?'기록 완료':'연락 전'}  ›</small></button>`).join('')||blank('오늘 예정된 정기 연락이 없어요.')}
 <button class="go" onclick="selectMenu('targets')">대상자별 일정 관리 →</button></section>
 <section class="vbox"><h2>최근 7일 통화 기록 <em>총 ${series.reduce((s,x)=>s+x.count,0)}건</em></h2><div class="bars">${series.map(x=>`<span><b>${x.count}</b><i style="height:${x.count*90/peak+2}px"></i>${x.date.slice(5).replace('-','/')}</span>`).join('')}</div><button class="go" onclick="period='주간';reportDay=day();selectMenu('reports')">주간 보고서 →</button></section></div>
 <section class="vbox"><h2>최근 통화 <em>최근 5건</em></h2>${currentLogs.slice(0,5).map(row).join('')||blank('첫 안부 기록을 작성해 보세요.')}</section></div>`
}
function card(title,content){
 const d=el('sheet2');d.innerHTML=`<div class="v2"><div class="vhead"><h2>${esc(title)}</h2><button class="plain" onclick="el('sheet2').close()">닫기</button></div>${content}</div>`;
 if(!d.open)d.showModal();d.scrollTop=0
}
function profile2(i){
 const t=currentTargets[i],logs=historyFor(t);
 card(t.name+' · '+t.target_id,`<small>최근 연락 ${logs.length?stamp(logs[0]):'없음'}</small>
 <form class="profile2" id="profileForm">${Object.entries({name:'이름',phone:'연락처',address:'주소',guardian:'보호자 연락처',contact_schedule:'정기 연락 일정',manager_name:'담당자',notes:'특이사항'}).map(([key,label])=>`<label>${label}<input name="${key}" maxlength="240" ${key==='name'?'required':''} value="${esc(t[key])}"></label>`).join('')}<small>일정 예시 · 매주 월·수·금 오전 09:30 / 매일 14:00</small><button class="action">변경 저장</button></form>
 <h2>통화 이력 · ${logs.length}건</h2>${logs.map(l=>`<button class="vrow" onclick="logDetail(${currentLogs.indexOf(l)})"><span><small>${stamp(l)}</small>${esc(l.memo)}</span>${getBadgeHtml(l.result_status)}</button>`).join('')||blank('아직 기록이 없어요.')}`);
 el('profileForm').onsubmit=e=>{e.preventDefault();const change=Object.fromEntries(new FormData(e.target));if(!change.name.trim())return;Object.assign(t,change);finish2('대상자 정보를 저장했어요.')}
}
function finish2(msg){persistAccountState();el('sheet2').close();renderAllSections();notice(msg)}
function logDetail(i){
 const l=currentLogs[i];if(!l)return;
 card(l.target_name+' · '+stamp(l),`<form class="profile2" id="logForm"><label>녹취<textarea rows="6" id="editedRaw">${esc(l.transcript)}</textarea></label>
 <button type="button" class="plain" onclick="const q=summarizeCall(el('editedRaw').value);el('editedMemo').value=q.summary;el('editedStatus').value=q.status">녹취 다시 분석</button>
 <label>안부 결과<select required id="editedStatus"><option value="">직접 선택</option>${statuses.map(s=>`<option ${s===l.result_status?'selected':''}>${s}</option>`).join('')}</select></label>
 <label>요약<textarea required id="editedMemo" rows="4">${esc(l.memo)}</textarea></label><label>후속 조치 메모<input id="actionNote" value="${esc(l.followup_memo)}"></label>
 <button class="action">수정 저장</button></form>${pending(l)?`<button id="finishCase" form="logForm" class="plain">메모 저장 및 조치 완료</button>`:''}<small>${esc(l.manager_name)} · ${esc(l.followup_status)} ${l.completed_at?stamp({contact_time:l.completed_at}):''}</small>`);
 el('logForm').onsubmit=e=>{e.preventDefault();const next=el('editedStatus').value,closed=e.submitter?.id==='finishCase'||next==='응답 완료'||(next===l.result_status&&!pending(l));
 Object.assign(l,{result_status:next,transcript:el('editedRaw').value,memo:el('editedMemo').value,followup_memo:el('actionNote').value,followup_status:closed?'완료':next==='도움 요청'?'미처리 (확인 대기)':'재연락 필요',completed_at:closed?(l.completed_at||now()):null});finish2('통화 기록을 수정했어요.')}
}
function deleteLogByIndex(i){
 if(!confirm('기록을 후속 조치의 삭제됨 목록으로 옮길까요?'))return;
 deletedFollowupLogs.unshift({...currentLogs.splice(i,1)[0],deleted_at:now()});persistAccountState();renderAllSections();notice('삭제됨 목록에서 복구할 수 있어요.')
}
function recover2(i){const l=deletedFollowupLogs.splice(i,1)[0];delete l.deleted_at;currentLogs.unshift(l);persistAccountState();renderAllSections()}
function clearDeletedFollowups(){if(confirm('삭제된 기록을 모두 비울까요? 복구할 수 없습니다.')){deletedFollowupLogs=[];persistAccountState();renderAllSections()}}
function setFollowupTab(s){activeFollowupTab=s;renderFollowupsSection()}
function renderFollowupsSection(){
 const tab=activeFollowupTab,bin=tab==='deleted',items=bin?deletedFollowupLogs:currentLogs.filter(l=>l.result_status!=='응답 완료'&&(tab==='all'||pending(l)===(tab==='pending')));
 document.querySelectorAll('[data-ftab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ftab===tab)));
 el('followup-pending-badge').textContent='미완료 '+currentLogs.filter(pending).length+'건';
 el('followup-deleted-count').textContent=deletedFollowupLogs.length;el('empty-deleted-followups-btn').classList.toggle('hidden',!bin||!items.length);
 el('followup-cards-grid').innerHTML=items.map((l,j)=>{let i=currentLogs.indexOf(l);return `<section class="v2 vbox"><h2>${esc(l.target_name)} ${getBadgeHtml(l.result_status)}</h2><small>${stamp(l)} · ${esc(l.followup_status)}</small><p>${marked(l.memo)}</p><small>${esc(l.followup_memo|| (pending(l)?suggest(l.result_status,l.transcript):'처리 완료'))}</small><div class="vhead">${bin?`<button class="plain" onclick="recover2(${j})">복구</button>`:`<button class="plain" onclick="logDetail(${i})">녹취 · 수정</button>${pending(l)?`<button class="action" onclick="completeFollowupSimple(${i})">조치 완료</button>`:''}`}</div></section>`}).join('')||blank('표시할 조치 내역이 없어요.')
}
function completeFollowupSimple(i){Object.assign(currentLogs[i],{followup_status:'완료',completed_at:now()});finish2('후속 조치를 완료했어요.')}
function debouncedRenderTargets(){clearTimeout(debouncedRenderTargets.id);debouncedRenderTargets.id=setTimeout(renderTargetsTable,120)}


const terms2=/도움\s*요청|도와\s*주|넘어졌|다쳤|어지러|어지럼|통증|아파|아프|못\s*먹|끼니|수신\s*불량|응답\s*없|안\s*들려|동행|혼자.{0,5}어려|연락\s*두절|약이\s*없/g;
function marked(s){return esc(s).replace(terms2,'<mark>$&</mark>')}
function suggest(status,text=''){
 if(status==='연결 오류')return '통화 품질과 연락처를 확인하고 다시 연락하세요.';
 if(status==='미응답')return '재연락 일정을 정하고 이전 미응답 이력을 확인하세요.';
 if(status==='응답 완료')return '다음 정기 연락 일정을 확인하세요.';
 if(/식사|끼니|먹을/.test(text))return '식사 지원이 필요한지 확인하고 담당자에게 전달하세요.';
 if(/동행|같이 가/.test(text))return '희망 일정과 동행 지원 가능 여부를 확인하세요.';
 return status==='도움 요청'?'요청 내용을 우선 확인하고 담당자와 조치 계획을 기록하세요.':'녹취와 분류를 직접 확인하세요.'
}
function hints(){
 const raw=transcriptBox.value,box=el('cues2');box.hidden=!raw;
 const words=[...new Set(raw.match(terms2)||[])];
 box.innerHTML=(words.length?'확인 표현 · '+words.map(x=>'<mark>'+esc(x)+'</mark>').join(' '):'분류 검토')+'<p>'+esc(suggest(outcome.value,raw))+'</p>'
}
let waveContext,frame2;
function stopWave(){cancelAnimationFrame(frame2);waveContext?.close().catch(()=>{});waveContext=null;el('wave2').hidden=true}
function startWave(stream){
 try{
 const ctx=waveContext=new (window.AudioContext||window.webkitAudioContext)(),a=ctx.createAnalyser(),c=el('wave2'),pen=c.getContext('2d');
 ctx.createMediaStreamSource(stream).connect(a);a.fftSize=512;
 const buf=new Uint8Array(a.fftSize);c.hidden=false;let before=-80;
 function paint(t){if(waveContext!==ctx)return;frame2=requestAnimationFrame(paint);if(t-before<50)return;before=t;
 a.getByteTimeDomainData(buf);pen.clearRect(0,0,512,80);pen.strokeStyle='#d65765';pen.lineWidth=2;pen.beginPath();
 buf.forEach((v,i)=>pen.lineTo(i,Math.max(1,Math.min(79,40+(v-128)*1.8))));pen.stroke()}
 paint(0)
 }catch{stopWave()}
}
function logs2(filtered){el('logs-total-count').textContent='총 '+filtered.length+'건';
 el('logs2').innerHTML=filtered.map(({item:l,index:i})=>`<section class="vbox"><h2>${esc(l.target_name)} · ${esc(l.target_id)} ${getBadgeHtml(l.result_status)}</h2><small>${stamp(l)} · ${esc(l.manager_name)}</small>
 <p>${marked(l.memo)}</p>${l.transcript?'<details><summary>녹취 보기</summary><p style="white-space:pre-wrap">'+marked(l.transcript)+'</p></details>':''}
 <div class="vhead"><small>${esc(l.followup_status)}</small><div class="actions"><button class="plain" onclick="logDetail(${i})">수정</button><button class="plain" onclick="deleteLogByIndex(${i})">삭제</button></div></div></section>`).join('')||blank('해당하는 기록이 없어요.')
}



let period='일간',reportDay=day();
function report2(){
 const date=new Date(reportDay),start=period==='일간'?reportDay:period==='주간'?shift(reportDay,-((date.getUTCDay()+6)%7)):reportDay.slice(0,7)+'-01';
 const end=period==='일간'?start:period==='주간'?shift(start,6):day(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0));
 const logs=currentLogs.filter(l=>when(l)&&day(when(l))>=start&&day(when(l))<=end);
 const counts=statuses.map(k=>logs.filter(l=>l.result_status===k).length),staff=new Map(),open=logs.filter(pending).length;
 for(const l of logs){
  const k=l.manager_name||'미지정',row=staff.get(k)||[k,0,0,0];
  row[1]++;if(pending(l))row[3]++;else if(l.result_status!=='응답 완료')row[2]++;staff.set(k,row)
 }
 const range=start===end?start:start+' ~ '+end,title=period+' 안부 확인 보고서';
 const rows=[[title,range],['작성자',managerProfile.name,managerProfile.org],['전체 기록',logs.length,'미처리',open],...statuses.map((s,i)=>[s,counts[i]]),[],['담당자','전체','후속 완료','미처리'],...staff.values(),[],['통화 일시','대상자','결과','요약','담당자','후속 상태','조치 메모'],...logs.map(l=>[stamp(l),l.target_name,l.result_status,l.memo,l.manager_name,l.followup_status,l.followup_memo||''])];
 const text=[title,range,managerProfile.org+' · '+managerProfile.name,'전체 '+logs.length+'건  /  미처리 '+open+'건',statuses.map((s,i)=>s+' '+counts[i]+'건').join(' · '),'',...[...staff.values()].map(([n,a,b,c])=>n+'  |  총 '+a+'건 · 후속 완료 '+b+'건 · 미처리 '+c+'건')].join('\n');
 return {title,range,logs,counts,staff,open,rows,text}
}
function renderReportsSection(){
 const r=report2(),undated=currentLogs.filter(l=>!when(l)).length;
 el('section-reports').innerHTML=`<div class="v2"><div class="vhead"><h1>요약 보고</h1><div class="actions"><button class="plain" onclick="copyReportSummary()">요약 복사</button><button class="plain" onclick="downloadX()">엑셀</button><button class="action" onclick="downloadPDF(this)">PDF 다운로드</button></div></div>
 <div class="vhead"><div class="actions">${['일간','주간','월간'].map(s=>`<button class="${period===s?'action':'plain'}" onclick="period='${s}';renderReportsSection()">${s}</button>`).join('')}</div><input aria-label="보고서 기준일" type="date" value="${reportDay}" onchange="if(this.value){reportDay=this.value;renderReportsSection()}"></div>
 <div class="vgrid"><section class="vbox"><h2>${r.title}<em>총 ${r.logs.length}건</em></h2><small>${r.range} · 서울 기준</small>${statuses.map((s,i)=>`<div class="vhead"><b>${s}</b>${r.counts[i]}건</div><div class="track"><i style="width:${100*r.counts[i]/(r.logs.length||1)}%"></i></div>`).join('')}</section>
 <section class="vbox"><h2>업무 보고 초안</h2><pre id="report-text-preview">${esc(r.text)}</pre></section></div>
 ${undated?blank('날짜 미상 '+undated+'건은 기간 집계에서 제외됩니다.'):''}
 <section class="vbox"><h2>기간 내 기록 <em>미처리 ${r.open}건</em></h2>${r.logs.map(l=>`<button class="vrow" onclick="logDetail(${currentLogs.indexOf(l)})"><span><b>${esc(l.target_name)}</b><small>${stamp(l)} · ${esc(l.manager_name)}</small>${esc(l.memo)}</span>${getBadgeHtml(l.result_status)}</button>`).join('')||blank('선택한 기간에 기록이 없어요.')}</section></div>`
}
function saveFile(blob,ext){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='LUMI_'+period+'_'+reportDay+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function zip2(files){
 const enc=new TextEncoder(),parts=[],index=[];let offset=0;
 const le=(...ns)=>Uint8Array.from(ns.flatMap(n=>[n&255,(n>>>8)&255])),long=n=>[n,n>>>16];
 for(const [path,body] of Object.entries(files)){
 const b=enc.encode(body),name=enc.encode(path);let c=-1;
 for(let n of b){c^=n;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}
 const info=[20,0,0,0,33,...long(~c),...long(b.length),...long(b.length),name.length,0];
 const head=le(0x4b50,0x0403,...info);
 parts.push(head,name,b);index.push(le(0x4b50,0x0201,20,...info,0,0,0,0,0,...long(offset)),name);
 offset+=head.length+b.length+name.length
 }
 const n=index.length/2;
 return new Blob([...parts,...index,le(0x4b50,0x0605,0,0,n,n,...long(index.reduce((s,b)=>s+b.length,0)),...long(offset),0)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
function downloadX(){
 const r=report2(),ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',main=ns+'spreadsheetml/2006/main';
 const link=(type,path)=>`<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${rel}/${type}" Target="${path}"/></Relationships>`;
 const sheet=r.rows.map((row,i)=>`<row r="${i+1}">${row.map((x,j)=>`<c r="${String.fromCharCode(65+j)}${i+1}" `+(typeof x==='number'?`t="n"><v>${x}</v>`:`t="inlineStr"><is><t xml:space="preserve">${esc(x).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').slice(0,32767)}</t></is>`)+'</c>').join('')}</row>`).join('');
 saveFile(zip2({'[Content_Types].xml':`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`,
 '_rels/.rels':link('officeDocument','xl/workbook.xml'),'xl/_rels/workbook.xml.rels':link('worksheet','worksheets/sheet1.xml'),
 'xl/workbook.xml':`<workbook xmlns="${main}" xmlns:r="${rel}"><sheets><sheet name="안부 확인" sheetId="1" r:id="rId1"/></sheets></workbook>`,
 'xl/worksheets/sheet1.xml':`<worksheet xmlns="${main}"><cols>${[28,30,17,76,18,25,42].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${sheet}</sheetData></worksheet>`}),'xlsx')
}
async function downloadPDF(button){
 button.disabled=true;button.textContent='문서 만드는 중…';
 try{
 const r=report2(),c=document.createElement('canvas');c.width=1240;c.height=1754;
 const ctx=c.getContext('2d'),pages=[];let y=0;
 const font=(sz,w=500)=>ctx.font=w+' '+sz+'px "Pretendard","Malgun Gothic",sans-serif';
 const label=(str,x,y,color='#202724')=>{ctx.fillStyle=color;ctx.fillText(str,x,y,1050)};
 function start(){ctx.fillStyle='white';ctx.fillRect(0,0,1240,1754);font(27,700);label('LUMI    /    안부 확인',90,100,'#346359');label(String(pages.length+1).padStart(2,'0'),1080,100);ctx.fillRect(90,128,1060,2);font(45,700);label(r.title,90,212);font(24);label(r.range,90,260);y=340}
 async function finish(){pages.push(new Uint8Array(await (await new Promise(ok=>c.toBlob(ok,'image/jpeg',.92))).arrayBuffer()))}
 async function line(text,bold=false){
 for(let para of String(text).split('\n')){
 let s='';font(26,bold?700:400);
 for(let ch of [...para,null]){
 if(ch===null||ctx.measureText(s+ch).width>1040){if(y>1640){await finish();start();font(26,bold?700:400)}label(s,90,y,bold?'#285748':'#313636');y+=43;s=''}
 if(ch!==null)s+=ch
 }
 }}
 await document.fonts.ready;start();
 for(let row of r.rows.slice(1,r.rows.length-r.logs.length-1))await line(row.join('     '),row.length===4&&typeof row[1]==='string');
 for(let l of r.logs){if(y>1510){await finish();start()}y+=25;await line([stamp(l),l.target_name,l.result_status,l.manager_name].join('   /   '),true);await line(l.memo);await line(l.followup_status+'  '+(l.followup_memo||''))}
 await finish();
 const parts=[],offsets=[0],enc=new TextEncoder();let size=0;
 function write(chunk){const b=typeof chunk==='string'?enc.encode(chunk):chunk;parts.push(b);size+=b.length}
 function obj(n,txt){offsets[n]=size;write(n+' 0 obj\n'+txt)}
 write('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(i*3+3)+' 0 R').join(' ')+'] >>\nendobj\n');
 pages.forEach((jpeg,i)=>{const n=i*3+3,draw='q 595 0 0 842 0 0 cm /Im Do Q\n';obj(n,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im ${n+2} 0 R >> >> /Contents ${n+1} 0 R >>\nendobj\n`);obj(n+1,'<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream\nendobj\n');obj(n+2,'<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n');write(jpeg);write('\nendstream\nendobj\n')});
 const x=size;write('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF');
 saveFile(new Blob(parts,{type:'application/pdf'}),'pdf')
 }catch{notice('PDF 생성 실패 · 브라우저에서 다시 시도하세요.')}finally{button.disabled=false;button.textContent='PDF 다운로드'}
}































        function renderTargetsTable() {
            const tbody = document.getElementById('targets-table-body');
            if (!tbody) return;
            const keyword = (document.getElementById('target-search-input')?.value || '').trim().toLowerCase();
            const filtered = currentTargets.filter((t, i) =>
                (t.target_id || '').toLowerCase().includes(keyword) ||
                (t.name || '').toLowerCase().includes(keyword) ||
                getTargetPhone(t, i).includes(keyword) ||
                (t.address || '').toLowerCase().includes(keyword)
            );
            tbody.replaceChildren(...filtered.map(t => {
                const entry = document.createElement('li');
                const line = (tag, value) => {
                    const node = document.createElement(tag);
                    node.textContent = value;
                    return node;
                };
                const heading = document.createElement('header');
                const link=line('button',t.name+'  ›');link.onclick=()=>profile2(currentTargets.indexOf(t));heading.append(link, line('small', '관리번호 ' + t.target_id));
                const details = document.createElement('dl');
                for (const [label,value] of [['연락처',getTargetPhone(t,currentTargets.indexOf(t))],['주소',t.address],['정기 연락',t.contact_schedule],['최근 연락',historyFor(t).length?stamp(historyFor(t)[0]):'기록 없음']]) {
                    details.append(line('dt',label),line('dd',value || '—'));
                }
                const button = line('button','결과 입력');
                button.type = 'button';
                button.onclick = () => openInputModalWithTarget(t.target_id,t.name);
                entry.append(heading,details,button);
                return entry;
            }));
            if (!filtered.length) {
                const empty = document.createElement('li');
                empty.textContent = keyword ? '검색 결과가 없습니다.' : '등록된 대상자가 없습니다.';
                tbody.append(empty);
            }        }

        function setLogFilter(filter) {
            activeLogFilter = filter;
            renderAllLogsTable();
        }

        function renderAllLogsTable() {
            const tbody=el('logs2');
            const countEl = document.getElementById('logs-total-count');
            document.querySelectorAll('.log-filter-btn').forEach(button=>{
                button.setAttribute('aria-pressed',String(button.dataset.filter === activeLogFilter));
            });
            const sel = document.getElementById('voice-target-select');
            if (sel) {
                const selected = draftTarget ?? sel.value;
                sel.replaceChildren(...currentTargets.map(t=>new Option(t.name+' ('+t.target_id+')',String(t.target_id))));
                if (selected && (draftTarget !== null && draftTarget !== undefined || currentTargets.some(t=>String(t.target_id)===selected))) sel.value = selected;
                syncVoiceTargetFields();
            }
            if (!tbody) return;
            const filtered = currentLogs.map((item,index)=>({item,index})).filter(({item})=>activeLogFilter === 'ALL' || item.result_status === activeLogFilter);
logs2(filtered);
}






















































































        function copyReportSummary() {
            const text = document.getElementById('report-text-preview').innerText;
            navigator.clipboard.writeText(text).then(() => {
                showLumiAlert('보고서 요약 내용이 클립보드에 복사되었습니다.', '복사 완료');
            });
        }

        function saveContactLog() {
            const target_id = document.getElementById('input-target-id').value.trim();
            const target_name = document.getElementById('input-target-name').value.trim();
            const result_status = document.querySelector('input[name="result_status"]:checked').value;
            const memo = document.getElementById('input-memo').value.trim();
            const transcript = document.getElementById('input-transcript').value.trim();
            if(!target_name||!target_id||!memo)return alert('관리번호, 이름, 요약을 확인하세요.');const followup_status = el('input-followup-status').value!=='AUTO'?el('input-followup-status').value:result_status === '응답 완료' ? '완료' : (result_status === '도움 요청' ? '미처리 (확인 대기)' : '재연락 필요');
            currentLogs.unshift({ log_id: Date.now(),contact_time:now(), target_id, target_name, result_status, memo, transcript, manager_name: managerProfile.name, followup_status });
            persistAccountState();
            closeModals();
            renderAllSections();
        }

        function saveNewTarget() {
            let target_id = el('new-target-id').value.trim();const used=new Set([...currentTargets,...currentLogs,...deletedFollowupLogs].map(t=>t.target_id));if(!target_id){let n=1;while(used.has(String(n)))n++;target_id=String(n)}if(used.has(target_id))return alert('이미 사용한 관리번호입니다.');
            const name = document.getElementById('new-target-name').value.trim();
            const phone = document.getElementById('new-target-phone').value.trim();
            const address = document.getElementById('new-target-address').value.trim();
            scheduleForm();if(!el('new-target-schedule').value)return alert('연락 요일과 시각을 선택하세요.');const contact_schedule = document.getElementById('new-target-schedule').value.trim();
            if (!name) return;
            notice('대상자를 추가했어요.');currentTargets.push({ target_id: target_id || String(currentTargets.length + 1), name, phone, address, contact_schedule, manager_name: managerProfile.name, status: '완료' });
            persistAccountState();
            closeModals();
            renderAllSections();
        }

        function renderManageDeleteList() {
            const container = document.getElementById('manage-delete-list');
            if (!container) return;
            container.innerHTML = currentTargets.map((t, idx) => `
                <div class="flex items-center justify-between px-4 py-3">
                    <span class="font-bold text-sm">${escapeHtml(t.target_id)} · ${escapeHtml(t.name)}</span>
                    <button type="button" onclick="if(!confirm('명단에서 제외할까요? 기존 통화 기록은 유지됩니다.'))return;currentTargets.splice(${idx}, 1); persistAccountState(); renderManageDeleteList(); renderAllSections();" class="px-3 py-1 rounded-lg bg-rose-50 text-rose-600 text-xs font-bold">삭제</button>
                </div>
            `).join('');
        }

        function replayAnimClass(el, className) {
            if (!el) return;
            el.classList.add(className);
        }

        function switchView(view) {
            if (view !== 'dashboard' && (recorder || acquiring)) resetVoice();
            const landing = document.getElementById('landing-view');
            const login = document.getElementById('login-view');
            const deviceSel = document.getElementById('device-select-view');
            const dashboard = document.getElementById('dashboard-view');

            landing.classList.add('hidden');
            login.classList.add('hidden');
            if (deviceSel) deviceSel.classList.add('hidden');
            dashboard.classList.add('hidden');

            if (view === 'dashboard') {
                dashboard.classList.remove('hidden');
                replayAnimClass(document.getElementById('main-container') || dashboard, 'lumi-view-anim');
                updateRealtimeClock();
            } else if (view === 'login') {
                login.classList.remove('hidden');
                replayAnimClass(login.firstElementChild || login, 'lumi-view-anim');
            } else if (view === 'device-select' && deviceSel) {
                deviceSel.classList.remove('hidden');
                replayAnimClass(deviceSel.firstElementChild || deviceSel, 'lumi-view-anim');
            } else {
                landing.classList.remove('hidden');
                replayAnimClass(landing, 'lumi-view-anim');
            }
            window.scrollTo(0, 0);
        }

        const themes = {
            light: {"wrapper":"#D4D4D4","mainBg":"#E6E6E6","mainText":"#303030","sidebarBg":"#DDDDDD","border":"#C4C4C4","accent":"#515151","cardBg":"#F1F1F1"},
            dark: {"wrapper":"#313131","mainBg":"#404040","mainText":"#F1F1F1","sidebarBg":"#464646","border":"#656565","accent":"#D2D2D2","cardBg":"#4D4D4D"}
        };
        let currentAccent = '#17181A';

        function applyTheme(key, label, shouldSave = true) {
            const normalizedKey = (key === 'dark') ? 'dark' : 'light';
            const t = themes[normalizedKey];
            currentAccent = t.accent;
            currentThemeKey = normalizedKey;
            currentThemeLabel = label || (normalizedKey === 'dark' ? '다크 모드' : '라이트 모드');

            const rootStyle = document.documentElement.style;
            rootStyle.setProperty('--lumi-wrapper', t.wrapper);
            rootStyle.setProperty('--lumi-main-bg', t.mainBg);
            rootStyle.setProperty('--lumi-main-text', t.mainText);
            rootStyle.setProperty('--lumi-sidebar-bg', t.sidebarBg);
            rootStyle.setProperty('--lumi-border', t.border);
            rootStyle.setProperty('--lumi-accent', t.accent);
            rootStyle.setProperty('--lumi-accent-fg', normalizedKey === 'dark' ? '#303030' : '#FAFAFA');
            rootStyle.setProperty('--lumi-card-bg', t.cardBg);

            const dashEl = document.getElementById('dashboard-view');
            dashEl.classList.toggle('theme-dark', normalizedKey === 'dark');
            document.body.classList.toggle('theme-dark', normalizedKey === 'dark');
            for (const mode of ['light','dark']) {
                document.getElementById('theme-opt-' + mode).setAttribute('aria-pressed', String(mode === normalizedKey));
                document.getElementById('theme-check-' + mode).textContent = mode === normalizedKey ? '선택됨' : '';
            }
            if (shouldSave) savePreferences();
        }

        function updateCustomThemeColors() {}

        function applyFontSize(sizePx, shouldSave = true) {
            currentFontSize = Number(sizePx) || 16;
            document.documentElement.style.fontSize = `${currentFontSize}px`;
            if (shouldSave) savePreferences();
        }

        function applyResolution(res, shouldSave = true) {
            currentResolution = res || '1920x1080';
            if (shouldSave) savePreferences();
        }

        function selectMenu(menuName, shouldSave = true) {
            if (menuName !== 'logs' && (recorder || acquiring)) {
                if (recorder) toggleVoiceRecording();
                else resetVoice();
            }
            activeMenuName = menuName;
            document.querySelectorAll('.menu-btn').forEach(btn => {
                btn.setAttribute('aria-current', btn.dataset.menu === menuName ? 'page' : 'false');
                if (btn.dataset.menu === menuName) {
                    btn.classList.add('font-bold', 'shadow-sm');
                    btn.classList.remove('opacity-75');
                    btn.style.backgroundColor = 'var(--lumi-accent)';
                    btn.style.color = 'var(--lumi-accent-fg)';
                } else {
                    btn.classList.remove('font-bold', 'shadow-sm');
                    btn.classList.add('opacity-75');
                    btn.style.backgroundColor = 'transparent';
                    btn.style.color = 'inherit';
                }
            });
            ['dashboard', 'targets', 'logs', 'followups', 'reports'].forEach(sec => {
                document.getElementById(`section-${sec}`).classList.add('hidden');
            });
            document.getElementById(`section-${menuName}`).classList.remove('hidden');document.querySelector('#dashboard-view main').scrollTop=0;
            if (shouldSave) savePreferences();
            renderAllSections();
        }

        function toggleProfileDropdown() { document.getElementById('profile-dropdown').classList.toggle('hidden'); }
        function openInputModal() {el("input-memo").value=el("input-transcript").value="";el("input-followup-status").value="AUTO";el("input-target-id").value=currentTargets[0]?.target_id||"";el("input-target-name").value=currentTargets[0]?.name||""; document.getElementById('input-modal').classList.remove('hidden'); }
        function openInputModalWithTarget(id, name) {
            openInputModal();
            document.getElementById('input-target-id').value = id;
            document.getElementById('input-target-name').value = name;
        }
        function switchManageTab(tab) {
            const addPanel = document.getElementById('manage-panel-add');
            const delPanel = document.getElementById('manage-panel-delete');
            if (tab === 'delete') {
                addPanel.classList.add('hidden');
                delPanel.classList.remove('hidden');
                renderManageDeleteList();
            } else {
                delPanel.classList.add('hidden');
                addPanel.classList.remove('hidden');
            }
        }
function toggleScheduleDay(b,d){
 const all=document.querySelectorAll('#schedule-days-group [data-day]');
 b.classList.toggle('active');
 all.forEach(x=>{if(x!==b&&(x.dataset.day==='매일'||d==='매일'))x.classList.remove('active')});
 scheduleForm()
}
function scheduleForm(){
 const ds=[...document.querySelectorAll('#schedule-days-group .active')].map(x=>x.dataset.day),time=el('time2').value;
 const value=ds.length&&time?(ds.includes('매일')?'매일':'매주 '+ds.join('·'))+' '+time:'';
 el('schedule-preview-badge').textContent=value||'요일과 시각 선택';el('new-target-schedule').value=value
}



        function openManageModal() {['id','name','phone','address'].forEach(k=>el('new-target-'+k).value='');
            switchManageTab('add');scheduleForm();
            document.getElementById('manage-modal').classList.remove('hidden');
        }
        function openSettingsModal() {
            document.getElementById('profile-dropdown').classList.add('hidden');
            showSettingsSubView('menu');
            document.getElementById('settings-modal').classList.remove('hidden');
        }
        function openInfoModal() {
            document.getElementById('profile-dropdown').classList.add('hidden');
            document.getElementById('info-modal').classList.remove('hidden');
        }
        function openConsultModal() { document.getElementById('consult-modal').classList.remove('hidden'); }
        function toggleGovPhoneWidget() { openInputModal(); }
const voice = id => document.getElementById('voice-' + id);
const transcriptBox = voice('transcript-input');
const memoBox = voice('summary-output');
const outcome = voice('detected-status');
const person = voice('target-select');
let audioClip, recorder, ticker, recognizing, draftTarget;
let acquiring = false;
let generation = 0;

function feedback(message) { voice('feedback').textContent = message; }
function syncVoiceTargetFields() { hints();
    const busy = Boolean(recorder || acquiring);
    const draft = Boolean(audioClip || transcriptBox.value || memoBox.value);
    if (!busy && !draft) draftTarget = null;
    if ((busy || draft) && draftTarget == null) draftTarget = person.value;
    person.disabled = busy || draft;
    voice('record-btn').disabled = acquiring || (!recorder && (draft || !person.value));
    voice('record-label').textContent = recorder ? '녹음 종료' : acquiring ? '권한 확인 중' : '실시간 녹음';
    voice('record-btn').classList.toggle('is-recording', Boolean(recorder));
    voice('save').disabled = busy || !person.value || !memoBox.value.trim() || !outcome.value;
    voice('analyze').disabled = busy || !transcriptBox.value.trim();
    voice('sample').disabled = busy || Boolean(audioClip) || !person.value;
    voice('browser').disabled = busy || !(window.SpeechRecognition || window.webkitSpeechRecognition);
    for (const box of [transcriptBox,memoBox,outcome]) box.disabled = busy || !person.value;

}

function resetVoice() { stopWave();
    generation++;

    clearInterval(ticker);
    acquiring = false;
    if (recorder) {
        recorder.onstop = null;
        if (recorder.state !== 'inactive') recorder.stop();
        recorder.stream.getTracks().forEach(track=>track.stop());
        recorder = null;
    }
    recognizing?.abort();
    recognizing = null;
    const player = voice('playback');
    if (player.src) URL.revokeObjectURL(player.src);
    player.removeAttribute('src');
    player.hidden = true;
    audioClip = null;
    transcriptBox.value = memoBox.value = outcome.value = '';
    voice('rec-indicator').textContent = '대기 중';
    feedback('');
    syncVoiceTargetFields();
}

const samples = {
 '식사 지원':'담당자: 오늘 식사는 하셨나요?\n대상자: 먹을 게 없어서 아침을 못 먹었어요. 식사 지원이 필요해요.\n담당자: 식사 지원을 요청하겠습니다.',
 '방문 요청':'대상자: 어제 집에서 넘어졌어요. 혼자 움직이기 어려워요. 방문해 주세요.\n담당자: 방문 일정을 확인하겠습니다.',
 '외출 후 귀가':'대상자: 시장에서 돌아왔어요. 별일 없어요.\n담당자: 다음 주에 연락드릴게요.',
 '통신 장애':'시스템: 통신 장애로 통화가 끊어졌습니다.' ,
    '응답 완료': '담당자: 오늘 아침 식사는 하셨어요?\n대상자: 네, 아침 먹고 혈압약도 챙겨 먹었어요. 몸도 괜찮아요.\n담당자: 다음 주에 다시 전화드릴게요.',
    '미응답': '담당자: 오전 10시 정기 안부 전화 발신.\n시스템: 연결음이 지속되었으나 응답 없음.\n담당자: 오후 2시에 다시 전화하겠습니다.',
    '도움 요청': '담당자: 오늘 몸은 좀 어떠세요?\n대상자: 허리가 아파서 병원에 가야 하는데 혼자 가기 어려워요. 병원에 같이 가주실 수 있나요?\n담당자: 담당자에게 병원 동행을 요청하겠습니다.',
    '연결 오류': '담당자: 복지관입니다. 잘 들리세요?\n대상자: 소리가 자꾸 끊기고 잘 안 들려요.\n시스템: 수신 불량으로 통화 종료.'
};

function summarizeCall(text) {
    const lines = text.replace(/\[\d{1,2}:\d{2}(?::\d{2})?\]/g,'').split(/\n+/)
        .map(line=>line.trim()).filter(Boolean);
    const statements = lines.filter(line=>!/^담당자\s*[:：]/.test(line))
        .map(line=>line.replace(/^(대상자|어르신|시스템)\s*[:：]\s*/,''));
    const speech = statements.join(' ').replace(/\s/g,'');
    const note = lines.join(' ').replace(/\s/g,'');
    const helpText = speech.replace(/(?:도움|지원|동행)(?:은|이|는|도)?(?:지금은)?(?:필요(?:가)?없|필요하지않|괜찮|원하지않)[가-힣]*/g,'');
    const noAnswer = /부재중|미응답|응답(이)?(없|오지않)|전화를?(안받|받지않)|연결이?되지않|음성사서함/.test(note);
    const badLine = /수신불량|연결오류|통신(장애|오류)|(?:전화|통화|연결|소리).{0,8}끊|안들려|들리지않|잡음이심/.test(note);
    const help = /도움(이|을)?(좀)?(필요|요청|부탁|주)|도와(주|줘)|같이(가|와)주|동행(을|이)?(부탁|요청|필요)|방문해주|지원(을|이)?(요청|필요)|혼자.{0,8}(어려|힘들)|살려주/.test(helpText);
    const concern = /못먹|못챙|안먹|안좋|좋지않|괜찮지않|아파|아프|어지러|넘어졌|다쳤/.test(speech);
    const well = /괜찮|잘지내|잘있|이상없|먹었|먹고|식사(했|마쳤)|복용했|별일없/.test(speech);
    let status = '';
    let summary = '';
    if (help) {
        status = '도움 요청';
        const detail = statements.find(line=>/도움|동행|혼자|도와|같이|지원|방문/.test(line));
        summary = /병원|진료/.test(speech) && /동행|같이가주|같이와주/.test(helpText)
            ? '병원 동행 요청. 담당자의 지원 가능 여부 확인 필요.'
            : '지원 요청 · ' + (detail || statements[0]);
    } else if (badLine) {
        status = '연결 오류';
        summary = '통화 연결 또는 음성 수신 문제로 안부 확인이 어려움. 재연락 필요.';
    } else if (noAnswer && !well) {
        status = '미응답';
        summary = '안부 전화에 응답이 없어 재연락 필요.';
    } else if (well && !concern && !noAnswer) {
        status = '응답 완료';
        const facts = [];
        if (/(아침|밥|식사).{0,6}(먹었|먹고|했|마쳤)/.test(speech)) facts.push('식사');
        if (/약.{0,8}(먹었|복용했|챙겼)/.test(speech)) facts.push('복약');
        summary = facts.length ? facts.join(' 및 ') + ' 확인.' : '안부 확인. ' + statements[0];
        if (facts.length && /괜찮|잘지내|이상없/.test(speech)) summary += ' 몸 상태가 괜찮다고 응답함.';
    } else {
        summary = (statements.length ? statements : lines).slice(0,2).join(' ');
    }
    const plan = lines.find(line=>/^담당자[:：].*(전화|연락|방문|요청).*(겠|드릴|예정)/.test(line));
    if (plan) summary += '\n' + plan;
    return {status,summary:summary.slice(0,400)};
}

function processVoiceTranscriptAuto() {
    const text = transcriptBox.value.trim();
    const result = summarizeCall(text);
    memoBox.value = result.summary;
    outcome.value = result.status;
    feedback(!text ? '' : result.status ? '규칙 기반 초안 · 내용과 분류를 확인한 뒤 저장하세요.' : '분류를 직접 선택하고 요약을 확인하세요.');
    syncVoiceTargetFields();
}

function loadSample() {
    const key = voice('sample').value;
    voice('sample').value = '';
    if (!Object.hasOwn(samples,key)) return;
    if ((transcriptBox.value || memoBox.value) && !confirm('작성 중인 녹취와 요약을 예시로 바꿀까요?')) return;
    transcriptBox.value = samples[key];
    processVoiceTranscriptAuto();
}



async function toggleVoiceRecording() {
    if (recorder) {
        if (recorder.state !== 'inactive') recorder.stop();
        return;
    }
    if (acquiring || !person.value) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return feedback('HTTPS 또는 localhost에서 Chrome이나 Edge로 열어 주세요.');
    const token = ++generation;
    let stream;
    acquiring = true;
    syncVoiceTargetFields();
    try {
        stream = await navigator.mediaDevices.getUserMedia({audio:true});
        if (generation !== token) { stream.getTracks().forEach(track=>track.stop()); return; }
        const chunks = [];
        const capture = new MediaRecorder(stream,{audioBitsPerSecond:48000});
        recorder = capture;
        capture.ondataavailable = event=>{ if (event.data.size) chunks.push(event.data); };
        capture.onerror = ()=>{ if (generation === token) { resetVoice(); feedback('녹음 장치를 확인해 주세요.'); } };
        capture.onstop = ()=>{stopWave();
            stream.getTracks().forEach(track=>track.stop());
            if (token !== generation) return;
            clearInterval(ticker);
            recorder = null;
            recognizing?.stop();
            recognizing = null;
            voice('rec-indicator').textContent = '녹음 종료';
            audioClip = new Blob(chunks,{type:capture.mimeType || chunks[0]?.type || 'audio/webm'});
            if (!audioClip.size) { resetVoice(); feedback('녹음된 소리가 없습니다.'); return; }
            voice('playback').src = URL.createObjectURL(audioClip);
            voice('playback').hidden = false;
            syncVoiceTargetFields();
            if (transcriptBox.value.trim()) processVoiceTranscriptAuto();
            else feedback('녹음을 재생하며 녹취를 입력하면 자동으로 분석됩니다.');
        };
        capture.start();startWave(stream);
        voice('rec-indicator').textContent = '녹음 중 00:00';
        feedback('마이크 녹음 중 · 최대 5분');
        const start = Date.now();
        ticker = setInterval(()=>{
            const elapsed = Math.floor((Date.now()-start)/1000);
            voice('rec-indicator').textContent = '녹음 중 ' + [Math.floor(elapsed/60),elapsed%60].map(n=>String(n).padStart(2,'0')).join(':');
            if (elapsed >= 300 && capture.state === 'recording') capture.stop();
        },500);
        if (voice('browser').checked) {
            try {
                const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
                recognizing = recognition;
                recognition.lang = 'ko-KR';
                recognition.continuous = true;
                recognition.interimResults = true;
                recognition.onresult = event=>{
                    if (token !== generation || recorder !== capture) return;
                    transcriptBox.value = Array.from(event.results,r=>r[0].transcript).join(' ');hints();
                };
                recognition.onerror = ()=>{ if (recorder === capture) feedback('브라우저 인식 중단 · 녹음은 계속됩니다.'); };
                recognition.start();
            } catch { feedback('브라우저 인식을 사용할 수 없어 녹음만 진행합니다.'); }
        }
    } catch {
        stream?.getTracks().forEach(track=>track.stop());
        if (generation === token) {resetVoice(); feedback('마이크 권한과 입력 장치를 확인하세요.');}
    } finally {
        if (generation === token) {acquiring = false;syncVoiceTargetFields();}
    }
}

function saveVoiceAutoLog() {
    if (voice('save').disabled) return;
    const target = currentTargets.find(t=>String(t.target_id)===person.value);
    if (!target || draftTarget !== person.value || !currentUserId) return feedback('대상자를 다시 확인하세요.');
    const status = outcome.value;
    const followup = status === '응답 완료' ? '완료' : status === '도움 요청' ? '미처리 (확인 대기)' : '재연락 필요';
    currentLogs.unshift({log_id:Date.now(),contact_time:now(),target_id:target.target_id,target_name:target.name,
        result_status:status,followup_status:followup,manager_name:managerProfile.name,
        transcript:transcriptBox.value.trim(),memo:memoBox.value.trim()});
    const previous = activeLogFilter;
    activeLogFilter = 'ALL';
    try {persistAccountState();}
    catch {currentLogs.shift(); activeLogFilter = previous; feedback('저장 실패. 브라우저 저장 공간을 확인하세요.');return;}
    resetVoice();
    renderAllSections();
    feedback(target.name + ' · ' + status + ' 저장 완료');
}
window.addEventListener('pagehide',resetVoice);
voice('sample').onchange = loadSample;
memoBox.oninput = outcome.onchange = syncVoiceTargetFields;
if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) {
    voice('notice').textContent = '현재 브라우저에서는 녹음 후 직접 입력하거나 예시 대화를 선택하세요.';
}
syncVoiceTargetFields();

        function closeModals() { cloudEl('password').value='';
            document.getElementById('input-modal').classList.add('hidden');
            document.getElementById('manage-modal').classList.add('hidden');
            document.getElementById('settings-modal').classList.add('hidden');
            document.getElementById('info-modal').classList.add('hidden');
            document.getElementById('consult-modal').classList.add('hidden');
        }
        function escapeHtml(str) {
            return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        }
    