import fs from 'node:fs';
let failures=0; const check=(l,c)=>{console.log(`${c?'  ok ':'FAIL '} ${l}`); if(!c)failures++;};
const read=p=>fs.readFileSync(p,'utf8');
const page=read('src/app/english-for-mechanics/page.tsx');
check('3 licoes', page.includes('First Day at the Hangar') && page.includes('Tools: The Names') && page.includes('Walkaround: Small Aircraft'));
check('walkaround audio+img+diagrama', page.includes('/english/lesson9-dialogue.mp3') && fs.existsSync('public/english/lesson9-dialogue.mp3') && fs.existsSync('public/english/walkaround.webp') && page.includes('WalkaroundDiagram') && page.includes('dent found here'));
check('audio licao1', page.includes('/english/lesson1-dialogue.mp3') && fs.existsSync('public/english/lesson1-dialogue.mp3'));
check('imagens', fs.existsSync('public/english/first-day.webp') && fs.existsSync('public/english/tools-names.webp'));
check('chunks+missao+gabarito', page.includes('Os 5 chunks') && page.includes('Missão no hangar') && page.includes('Gabarito'));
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
check('hero english', read('src/components/home/HomePage.tsx').includes('hmEnglishT') && read('src/lib/i18n.tsx').includes('100 lições, completo'));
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
check('missao de voz em todas as licoes (bloco partilhado)', read('src/components/english/LessonBlock.tsx').includes('VoiceMission') && read('src/app/english-for-mechanics/page.tsx').includes('VoiceMission') && fs.existsSync('src/components/english/VoiceMission.tsx'));
check('srs intervalos+fila', read('src/lib/english-srs.ts').includes('[1, 3, 7, 14, 30]') && read('src/app/app/english/page.tsx').includes('ReviewQueue'));
check('instructions voz+srs 4 idiomas', (read('src/lib/i18n.tsx').match(/1→3→7→14→30/g)||[]).length>=4);
const vm=read('src/components/english/VoiceMission.tsx');
check('feedback voz sempre ao parar (sem transcrição = 0/5 + aviso, nunca nada)', vm.includes("state === 'done' && (") && vm.includes('Não consegui transcrever') && !vm.includes("state === 'done' && transcript.trim() && ("));
check('erros de microfone mostrados, não engolidos', vm.includes('SR_ERRORS') && vm.includes('not-allowed') && !vm.includes('r.onerror = () => {}'));
check('sem disputa de microfone (MediaRecorder só sem transcrição)', vm.indexOf('if (SR) {') < vm.indexOf('new MediaRecorder') && vm.includes('startRecognition();'));
check('reconhecimento reinicia após pausa e caixa manual sempre ao parar', vm.includes('r.onend') && vm.includes('O que você disse (pode corrigir ou escrever aqui)'));

const rd=read('src/components/english/RepeatDrill.tsx');
check('drill say-what-you-hear palavra a palavra', vm.includes('RepeatDrill') && rd.includes('SAY WHAT YOU HEAR') && rd.includes('Words to polish') && rd.includes('Words said') && rd.includes('Pronunciation') && rd.includes('Fluency') && rd.includes('Next sentence') && rd.includes('decoration-wavy'));
check('drill layout modelo: ouvir+gravar cartoes, mic grande centro, skip largo', rd.includes('Listen, then say the sentence.') && rd.includes('Tap the microphone and say the sentence.') && rd.includes('Find a quiet place. Background noise lowers the score.') && rd.includes('Play the sentence again') && rd.includes('Replay') && rd.includes('Slow') && rd.includes('>Skip</button>') && (rd.match(/h-24 w-24/g)||[]).length>=2 && rd.includes('Combo {combo}'));
check('missao cartao proprio mic grande (sem botao pequeno confuso)', vm.includes('Toque no microfone e responda à missão.') && vm.includes('h-24 w-24') && !vm.includes('● Gravar'));

process.exit(failures?1:0);
