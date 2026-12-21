import fs from 'node:fs';
let failures=0; const check=(l,c)=>{console.log(`${c?'  ok ':'FAIL '} ${l}`); if(!c)failures++;};
const read=p=>fs.readFileSync(p,'utf8');
const page=read('src/app/english-for-mechanics/page.tsx');
// 21/dez/2026 (dono: "nada de graça mais"): as 3 lições de amostra
// saíram da landing — a amostra da casa é a demo (HF1). A landing
// apresenta o curso e NÃO serve conteúdo de lição nenhum; os assets
// continuam no disco porque pertencem ao curso dentro da app.
check('landing sem licoes servidas (amostra=demos, 21/dez/2026)', !page.includes('First Day at the Hangar') && !page.includes('Tools: The Names') && !page.includes('Walkaround: Small Aircraft') && !page.includes('/english/lesson1-dialogue.mp3') && !page.includes('/english/lesson9-dialogue.mp3') && !page.includes('WalkaroundDiagram') && !page.includes('dent found here') && !page.includes('Gabarito'));
check('landing sem promessa de licao gratis', !/lições completas grátis|lições grátis|lessons free/i.test(page) && page.includes('/demo/human-factors-one'));
check('assets do curso intactos no disco', fs.existsSync('public/english/lesson1-dialogue.mp3') && fs.existsSync('public/english/lesson9-dialogue.mp3') && fs.existsSync('public/english/first-day.webp') && fs.existsSync('public/english/tools-names.webp') && fs.existsSync('public/english/walkaround.webp'));
check('cta source', page.includes('/auth/register?source=english_sample'));
check('allowlist', read('src/app/api/auth/register/route.ts').includes("'english_sample'"));
check('sitemap', read('src/app/sitemap.ts').includes("'/english-for-mechanics'"));
check('linha honesta antes do cta', page.includes('Built on evidence. Driven by practice.') && page.indexOf('Built on evidence') < page.indexOf('Criar conta grátis'));
check('sem nome Assimil', !/assimil/i.test(page));

const course=read('src/lib/english-course.ts');
check('100 licoes + entrevista + mapa100', (course.match(/"n":/g)||[]).length>=200 && course.includes('ENGLISH_INTERVIEW') && course.includes('ENGLISH_RECAPS'));
check('audios 1-100', Array.from({length:100},(_,i)=>i+1).every(n=>fs.existsSync(`public/english/lesson${n}-dialogue.mp3`)));
check('sem indicacao de palco no dialogo EN (audio nao le parenteses)', ![...course.matchAll(/"en":\s*"((?:[^"\\]|\\.)*)"/g)].some(m=>/[()[\]]/.test(m[1])));
check('imagens 1-30', ['first-day','lesson2-buddy','lesson3-coffee','lesson4-where','tools-names','lesson6-toolcrib','lesson7-repeat','lesson8-shifts','walkaround','lesson10-ppe','lesson11-supervisor','lesson12-hand','lesson13-weather','lesson14-lunch','lesson15-phone','lesson16-badge','lesson17-locker','lesson18-endshift','lesson19-bus','lesson20-fullday','lesson21-briefing','lesson22-jobcard','lesson23-panel','lesson24-torque','lesson25-crack','lesson26-inspector','lesson27-parts','lesson28-fueling','lesson29-towing','lesson30-deicing'].every(f=>fs.existsSync(`public/english/${f}.webp`)));
check('imagens 31-100', Array.from({length:70},(_,i)=>i+31).every(n=>fs.readdirSync('public/english').some(f=>f.startsWith(`lesson${n}-`)&&f.endsWith('.webp'))));
check('english na secção de preços da landing nova (tabela final 21/dez/2026)', read('src/components/home/HomePage.tsx').includes('English for Mechanics') && read('src/components/home/HomePage.tsx').includes('PR.skill') && read('src/lib/i18n.tsx').includes('100 lições, completo'));
check('curso gated app', fs.existsSync('src/app/app/english/page.tsx') && fs.existsSync('src/app/app/english/interview/page.tsx'));
check('recap fim modulo', read('src/app/app/english/page.tsx').includes('o que você já sabe dizer') && course.includes('"1":'));
check('licoes 21-100', Array.from({length:80},(_,i)=>i+21).every(n=>course.includes(`"n": ${n}`)) && read('src/app/app/english/[n]/page.tsx').includes('lesson.level'));
check('graveyard shift entrevista+turnos', course.includes('In Brazil, I worked the graveyard shift.') && course.includes('I worked the graveyard shift.'));
check('difficult fault entrevista', course.includes('Tell me about a difficult fault you solved recently.'));
check('elenco fixo Rafael/Mike/Sarah', [...course.matchAll(/"who":\s*"([^"]+)"/g)].every(m=>['Rafael','Mike','Sarah'].includes(m[1])));

check('precos aprovados', read('src/lib/checkoutClient.ts').includes("english: 'C$39.90'") && read('src/lib/checkoutClient.ts').includes("out['english-bundle'] = 'C$14.90'"));
check('stripe envs', read('src/lib/stripe.ts').includes('STRIPE_PRICE_ENGLISH') && read('src/lib/stripe.ts').includes('STRIPE_PRICE_ENGLISH_BUNDLE_MONTHLY'));
check('grant targets', read('src/lib/purchaseRules.ts').includes("['m', 'english']"));
check('gating niveis pagos', read('src/lib/englishAccess.ts').includes('ENGLISH_FREE_MAX_LESSON = 20') && read('src/app/app/english/[n]/page.tsx').includes('lessonNeedsEnglish'));
check('dono/admin destrava english (sem comprar o proprio produto)', read('src/lib/englishAccess.ts').includes('isSiteAdmin(user.email)') && read('src/lib/englishAccess.ts').includes("grantScope.kind === 'blanket'") && read('src/lib/serverAuth.ts').includes("'regs', 'english', 'math', 'faa-general'"));
check('drill em todas as licoes (bloco partilhado), sem mic extra em baixo', read('src/components/english/LessonBlock.tsx').includes('RepeatDrill') && !fs.existsSync('src/components/english/VoiceMission.tsx'));
check('srs intervalos+fila', read('src/lib/english-srs.ts').includes('[1, 3, 7, 14, 30]') && read('src/app/app/english/page.tsx').includes('ReviewQueue'));
check('instructions drill+progresso+srs 4 idiomas', (read('src/lib/i18n.tsx').match(/1→3→7→14→30/g)||[]).length>=4 && !/missão de voz|voice mission|misión de voz|mission vocale/.test(read('src/lib/i18n.tsx')));
const prog=read('src/lib/english-progress.ts');
check('tracking progresso: tentativas, lição concluída 80%, streak, seed do SRS antigo', prog.includes('recordAttempt') && prog.includes('CHUNK_DONE_PCT = 0.8') && prog.includes('streakDays') && prog.includes('loadSrs') && prog.includes('hangar-english-progress-v1'));
check('dashboard Meu progresso + mapa com selos no curso', read('src/app/app/english/page.tsx').includes('EnglishProgress') && read('src/app/app/english/page.tsx').includes('EnglishLessonMap') && read('src/components/english/EnglishProgress.tsx').includes('Meu progresso') && read('src/components/english/EnglishLessonMap.tsx').includes('Concluída'));
const vm=read('src/components/english/LessonBlock.tsx');

const rd=read('src/components/english/RepeatDrill.tsx');
check('drill say-what-you-hear palavra a palavra', vm.includes('RepeatDrill') && rd.includes('SAY WHAT YOU HEAR') && rd.includes('Words to polish') && rd.includes('Words said') && rd.includes('Pronunciation') && rd.includes('Fluency') && rd.includes('Next sentence') && rd.includes('decoration-wavy'));
check('drill layout modelo: ouvir+gravar cartoes, mic grande centro, skip largo', rd.includes('Listen, then say the sentence.') && rd.includes('Tap the microphone and say the sentence.') && rd.includes('Find a quiet place. Background noise lowers the score.') && rd.includes('Play the sentence again') && rd.includes('Replay') && rd.includes('Slow') && rd.includes('>Skip</button>') && (rd.match(/h-24 w-24/g)||[]).length>=2 && rd.includes('Combo {combo}'));
check('sem segundo microfone em baixo (drill e o unico passo falado)', !vm.includes('Missão de voz') && (rd.match(/Tap the microphone/g)||[]).length>=1 && rd.includes('recordAttempt') && rd.includes('Progresso guardado') && rd.includes('Lição concluída'));
check('drill sem sucesso antes de gravar (done so com fala transcrita, erro visivel)', rd.includes('if (heardRef.current.trim())') && rd.includes('Não ouvi fala. Toque no microfone') && !rd.includes('setDone(true); };') && rd.includes('Keep going —') && rd.includes('pct >= 0.8'));
check('drill voz natural (pontua vozes, evita robotica, pre-carrega, prosodia)', rd.includes('pickNaturalVoice') && rd.includes('google us english') && rd.includes('microsoft aria') && rd.includes('espeak') && rd.includes('voiceschanged') && !rd.includes("getVoices().find((x) => x.lang.startsWith('en'))"));
check('drill replay no feedback (ouvir outra vez antes de regravar)', rd.includes('Ouça outra vez para ajustar a fala') && rd.includes('aria-label="Replay the sentence"') && (rd.match(/>Replay<\/button>/g)||[]).length>=2 && (rd.match(/>Slow<\/button>/g)||[]).length>=2 && rd.indexOf('Ouça outra vez') < rd.indexOf('Next sentence'));

check('drill regravar no lugar (sem voltar a tela anterior nem salto)', rd.includes('const retry = done;') && rd.includes('if (!retry) { setHeard(\'\'); setDone(false);') && rd.includes('you stay right here') && rd.includes('setAttempt((a) => a + 1)') && rd.includes('[done, attempt]') && rd.includes('overflow-anchor:none') && (rd.match(/rec \? stopRec : record/g)||[]).length>=2);
check('drill paciente com fala calma (continuous+reinicio, silencio equilibrado 3,5s/8s, tap to stop)', rd.includes('r.continuous = true') && rd.includes('SILENCE_AFTER_SPEECH_MS = 3500') && rd.includes('SILENCE_BEFORE_SPEECH_MS = 8000') && rd.includes('MAX_RECORD_MS = 60000') && rd.includes('base = heardRef.current') && rd.includes('later(startInstance, 250)') && rd.includes('take your time, speak calmly') && rd.includes('wantStopRef.current = true'));
check('drill numeros falados=escritos (two=2, compostos, ordinais, horas, decimais)', read('src/lib/english-srs.ts').includes('normSpeechParts') && read('src/lib/english-srs.ts').includes('twenty-one = 21') && rd.includes('normSpeech(heard)') && rd.includes('tokenWord[k]'));
check('drill siglas soletradas (FOD=f o d=eff oh dee, MEL, PPE) + nota metodo licao 10', read('src/lib/english-srs.ts').includes('mergeSpelledAcronyms') && course.includes('ef-ou-di') && course.includes('sigla no hangar soletra-se'));
check('notas metodo+conclusao+captura no curso e amostras, instructions 4 idiomas', read('src/components/english/MethodNotes.tsx').includes('releitura dos') && read('src/components/english/MethodNotes.tsx').includes('80% ou mais') && read('src/components/english/MethodNotes.tsx').includes('f o d') && read('src/app/app/english/page.tsx').includes('<MethodNotes />') && page.includes('<MethodNotes />') && (read('src/lib/i18n.tsx').match(/shadowing/g)||[]).length>=4);
process.exit(failures?1:0);
