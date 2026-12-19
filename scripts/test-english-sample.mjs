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
check('12 licoes + entrevista + mapa100', (course.match(/"n":/g)||[]).length>=112 && course.includes('ENGLISH_INTERVIEW') && course.includes('ENGLISH_RECAPS'));
check('audios 1-12', [1,2,3,4,5,6,7,8,9,10,11,12].every(n=>fs.existsSync(`public/english/lesson${n}-dialogue.mp3`)));
check('imagens 1-12', ['first-day','lesson2-buddy','lesson3-coffee','lesson4-where','tools-names','lesson6-toolcrib','lesson7-repeat','lesson8-shifts','walkaround','lesson10-ppe','lesson11-supervisor','lesson12-hand'].every(f=>fs.existsSync(`public/english/${f}.webp`)));
check('curso gated app', fs.existsSync('src/app/app/english/page.tsx') && fs.existsSync('src/app/app/english/interview/page.tsx'));
check('recap fim modulo', read('src/app/app/english/page.tsx').includes('o que você já sabe dizer'));
check('graveyard shift entrevista+turnos', course.includes('In Brazil, I worked the graveyard shift.') && course.includes('I worked the graveyard shift.'));
check('difficult fault entrevista', course.includes('Tell me about a difficult fault you solved recently.'));

check('precos aprovados', read('src/lib/checkoutClient.ts').includes("english: 'C$39.90'") && read('src/lib/checkoutClient.ts').includes("out['english-bundle'] = 'C$14.90'"));
check('stripe envs', read('src/lib/stripe.ts').includes('STRIPE_PRICE_ENGLISH') && read('src/lib/stripe.ts').includes('STRIPE_PRICE_ENGLISH_BUNDLE_MONTHLY'));
check('grant targets', read('src/lib/purchaseRules.ts').includes("['m', 'english']"));
check('gating niveis pagos', read('src/lib/englishAccess.ts').includes('ENGLISH_FREE_MAX_LESSON = 20') && read('src/app/app/english/[n]/page.tsx').includes('lessonNeedsEnglish'));
process.exit(failures?1:0);
