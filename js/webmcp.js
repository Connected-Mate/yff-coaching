/*
 * YFF Coaching — WebMCP tools (read-only).
 *
 * When the browser exposes the WebMCP API (document.modelContext, Chrome origin
 * trial / chrome://flags/#enable-webmcp-testing; navigator.modelContext on
 * Chrome < 152), this file registers three tools that let an AI assistant read
 * the public facts of the site. In every other browser it does nothing.
 *
 * Rules kept here on purpose:
 *  - read-only: no tool sends, books, stores or fetches anything;
 *  - get_contact_link only RETURNS a WhatsApp link: the visitor opens it and
 *    presses "send" himself;
 *  - only facts that are visible on the site (same sheet as /llms.txt);
 *  - the home street address is never published.
 *
 * Keep the FACTS below in step with /llms.txt and /llms-full.txt.
 * Doc: /_partials/README-agents.md
 */
(function () {
    'use strict';

    if (window.__yffWebmcp) { return; }
    window.__yffWebmcp = true;

    var SITE = 'https://www.yffcoaching.com';
    var WA_NUMBER = '33750355310';
    var WHATSAPP = '+33 7 50 35 53 10';
    var EMAIL = 'yff.coaching@gmail.com';
    var PHONE = WHATSAPP; // same number for WhatsApp and calls (Yohan, 06/12/2026)
    var INSTAGRAM = 'https://www.instagram.com/yofirefit';

    // TODO-ALEX: (optional) WebMCP origin-trial token for https://www.yffcoaching.com.
    // Without it the tools only show up for people who switched the Chrome flag on.
    var ORIGIN_TRIAL_TOKEN = '';

    var FACTS = {
        fr: {
            coach: {
                name: 'Yohan Plier',
                business: 'YFF Coaching (Your Functional Fitness, #YFFACADEMY)',
                role: 'Coach HYROX et coach sportif à Toulouse. Coaching 100 % personnalisé, construit sur les objectifs et le profil de chaque personne.',
                location: 'Toulouse 31400, France',
                areas_served: ['Toulouse', 'Toulouse Est', 'Balma', 'Montaudran', 'Côte Pavée'],
                online: 'En ligne, il coache des athlètes dans le monde entier, notamment au Canada.',
                works_at: {
                    name: 'F45 Training Balma-Gramont',
                    address: '19 avenue Prat Gimont, 31130 Balma',
                    note: 'Yohan y encadre des cours collectifs. C’est son lieu de travail, pas sa salle. YFF Coaching est indépendant de F45 Training. F45 est une marque de F45 Training.',
                    page: SITE + '/coach-f45-balma-gramont/'
                },
                credentials: [
                    'Coach HYROX certifié',
                    'Ambassadeur HYROX Canada/USA, saisons 2024/25 et 25/26',
                    'STAPS, Université Paris Descartes',
                    'Licence Professionnelle Métiers de la Forme',
                    'CrossFit Level 1'
                ],
                track_record: ['20+ courses HYROX réalisées en tant qu’athlète', '100+ athlètes accompagnés sur des courses HYROX'],
                personal_record: '1h03',
                latest_races: ['HYROX Barcelona – Double mixte', 'HYROX Bordeaux – Solo Open'],
                own_race_results: SITE + '/resultats-athletes/',
                profile_page: SITE + '/yohan/',
                own_races_checked: '2026-12-05',
                own_races: [
                    { race: 'HYROX Paris 2023', format: 'Double hommes', time: '1:13:11', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI89CD7&lang=EN_CAP&event=HD_JGDMS4JI579' },
                    { race: 'HYROX New York 2024', format: 'Solo Open', time: '1:17:28', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1246C3&lang=EN_CAP&event=H_JGDMS4JI7E7' },
                    { race: 'HYROX Toronto 2024', format: 'Solo Open', time: '1:12:34', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI181727&lang=EN_CAP&event=H_JGDMS4JI89A' },
                    { race: 'HYROX Chicago 2024', format: 'Double mixte', time: '1:09:51', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1E89F2&lang=EN_CAP&event=HD_JGDMS4JI918' },
                    { race: 'HYROX Washington D.C. 2025', format: 'Solo Open', time: '1:09:17', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2CAC17&lang=EN_CAP&event=H_LR3MS4JIA40' },
                    { race: 'HYROX Miami Beach 2025', format: 'Solo Pro', time: '1:17:55', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2ECE0E&lang=EN_CAP&event=HPRO_LR3MS4JIAA3' },
                    { race: 'HYROX Vancouver 2025', format: 'Solo Pro', time: '1:09:30', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI44CC75&lang=EN_CAP&event=HPRO_LR3MS4JI120E' },
                    { race: 'HYROX Lyon 2026', format: 'Solo Pro', time: '1:14:16', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI51FBA4&lang=EN_CAP&event=HPRO_LR3MS4JI162D' }
                ],
                languages: ['français', 'anglais'],
                availability: 'Sur rendez-vous',
                whatsapp: WHATSAPP,
                phone: PHONE,
                email: EMAIL,
                instagram: INSTAGRAM,
                website: SITE + '/'
            },
            services: {
                currency: 'EUR',
                booking: 'Sur rendez-vous, par WhatsApp ou par e-mail (voir get_contact_link).',
                approach: 'Uniquement du coaching personnalisé : pas de programme générique.',
                overview_page: SITE + '/coaching-hyrox-personnalise/',
                services: [
                    {
                        name: 'Préparation HYROX à Toulouse',
                        description: 'Préparation personnalisée à une course HYROX, dont HYROX Toulouse 2027 : en individuel, en petit groupe ou à distance.',
                        price: 'Séances individuelles à Toulouse : sur demande. Petit groupe : 15 € par personne et par séance (4 personnes minimum). En ligne : 315 € les 3 mois.',
                        page: SITE + '/preparation-hyrox-toulouse/'
                    },
                    {
                        name: 'Coach HYROX en ligne',
                        description: 'Suivi individuel à distance : programme HYROX écrit pour la personne, analyse de course et plan de course.',
                        price: '315 € les 3 mois, 595 € les 6 mois (mois de test : 110 €)',
                        prices: [
                            { duration: '1 mois (test)', amount: 110 },
                            { duration: '3 mois', amount: 315 },
                            { duration: '6 mois', amount: 595 }
                        ],
                        page: SITE + '/coach-hyrox-en-ligne/'
                    },
                    {
                        name: 'Coaching personnel à Toulouse',
                        description: 'Coaching individuel à domicile, en extérieur ou en salle, à Toulouse Est, Balma, Montaudran et la Côte Pavée, en français ou en anglais.',
                        price: 'Sur demande',
                        page: SITE + '/coach-sportif-toulouse/'
                    }
                ],
                event: {
                    name: 'HYROX Toulouse 2027',
                    dates: '3 au 7 février 2027',
                    venue: 'MEETT, Toulouse',
                    source: 'https://hyrox.com/event/hyrox-toulouse/',
                    guide: SITE + '/hyrox-toulouse-2027/'
                },
                hyrox_guide: {
                    page: SITE + '/guide-hyrox/',
                    format: '1 km de course puis un atelier, huit fois : 8 km de course et 8 ateliers, toujours dans le même ordre.',
                    stations: ['SkiErg 1 000 m', 'Sled Push 50 m', 'Sled Pull 50 m', 'Burpee Broad Jumps 80 m', 'Rameur 1 000 m', 'Farmers Carry 200 m', 'Sandbag Lunges 100 m', 'Wall Balls 100 répétitions'],
                    divisions_page: SITE + '/guide-hyrox/pro-open-doubles-relay/',
                    preparation_page: SITE + '/guide-hyrox/preparation-semaines/',
                    pacing_calculator: SITE + '/guide-hyrox/allure-pacing/',
                    faq: SITE + '/faq-hyrox/',
                    sources: ['https://hyrox.com/the-fitness-race/', 'https://hyrox.com/rulebook'],
                    checked: '2026-12-06'
                }
            },
            subjects: {
                general: 'Bonjour Yohan, je viens du site YFF',
                hyrox: 'Bonjour Yohan, je viens du site YFF (Préparation HYROX)',
                personal_training: 'Bonjour Yohan, je viens du site YFF (Coaching personnel)',
                online_coaching: 'Bonjour Yohan, je viens du site YFF (Coaching en ligne)'
            },
            contactNote: 'Ce lien ouvre WhatsApp avec un message pré-rempli. Rien n’est envoyé tant que la personne n’appuie pas elle-même sur Envoyer.'
        },
        en: {
            coach: {
                name: 'Yohan Plier',
                business: 'YFF Coaching (Your Functional Fitness, #YFFACADEMY)',
                role: 'HYROX coach and personal trainer in Toulouse, France. Fully personalised coaching, built on each person’s goals and profile.',
                location: 'Toulouse 31400, France',
                areas_served: ['Toulouse', 'East Toulouse', 'Balma', 'Montaudran', 'Côte Pavée'],
                online: 'Online, he coaches athletes around the world, notably in Canada.',
                works_at: {
                    name: 'F45 Training Balma-Gramont',
                    address: '19 avenue Prat Gimont, 31130 Balma, France',
                    note: 'Yohan coaches group classes there. It’s where he works, not his gym. YFF Coaching is independent of F45 Training. F45 is a trademark of F45 Training.',
                    page: SITE + '/coach-f45-balma-gramont/'
                },
                credentials: [
                    'Certified HYROX coach',
                    'HYROX Ambassador Canada/USA, 2024/25 and 25/26 seasons',
                    'Sport science degree (STAPS), Université Paris Descartes',
                    'Licence Professionnelle Métiers de la Forme (professional fitness degree)',
                    'CrossFit Level 1'
                ],
                track_record: ['20+ HYROX races as an athlete', '100+ athletes coached through HYROX races'],
                personal_record: '1h03',
                latest_races: ['HYROX Barcelona – Mixed Doubles', 'HYROX Bordeaux – Solo Open'],
                own_race_results: SITE + '/resultats-athletes/',
                profile_page: SITE + '/en/about-yohan/',
                own_races_checked: '2026-12-05',
                own_races: [
                    { race: 'HYROX Paris 2023', format: 'Men’s Doubles', time: '1:13:11', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI89CD7&lang=EN_CAP&event=HD_JGDMS4JI579' },
                    { race: 'HYROX New York 2024', format: 'Solo Open', time: '1:17:28', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1246C3&lang=EN_CAP&event=H_JGDMS4JI7E7' },
                    { race: 'HYROX Toronto 2024', format: 'Solo Open', time: '1:12:34', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI181727&lang=EN_CAP&event=H_JGDMS4JI89A' },
                    { race: 'HYROX Chicago 2024', format: 'Mixed Doubles', time: '1:09:51', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1E89F2&lang=EN_CAP&event=HD_JGDMS4JI918' },
                    { race: 'HYROX Washington D.C. 2025', format: 'Solo Open', time: '1:09:17', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2CAC17&lang=EN_CAP&event=H_LR3MS4JIA40' },
                    { race: 'HYROX Miami Beach 2025', format: 'Solo Pro', time: '1:17:55', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2ECE0E&lang=EN_CAP&event=HPRO_LR3MS4JIAA3' },
                    { race: 'HYROX Vancouver 2025', format: 'Solo Pro', time: '1:09:30', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI44CC75&lang=EN_CAP&event=HPRO_LR3MS4JI120E' },
                    { race: 'HYROX Lyon 2026', format: 'Solo Pro', time: '1:14:16', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI51FBA4&lang=EN_CAP&event=HPRO_LR3MS4JI162D' }
                ],
                languages: ['French', 'English'],
                availability: 'By appointment',
                whatsapp: WHATSAPP,
                phone: PHONE,
                email: EMAIL,
                instagram: INSTAGRAM,
                website: SITE + '/en/'
            },
            services: {
                currency: 'EUR',
                booking: 'By appointment, over WhatsApp or email (see get_contact_link).',
                approach: 'Personalised coaching only: no generic programmes.',
                overview_page: SITE + '/en/hyrox-coaching/',
                services: [
                    {
                        name: 'HYROX preparation in Toulouse',
                        description: 'Personalised preparation for a HYROX race, including HYROX Toulouse 2027: one-to-one, small group or remote.',
                        price: 'One-to-one sessions in Toulouse: on request. Small group: €15 per person per session (4 people minimum). Online: €315 for 3 months.',
                        page: SITE + '/en/hyrox-coach-toulouse/'
                    },
                    {
                        name: 'Online HYROX coach',
                        description: 'One-to-one remote coaching: a HYROX programme written for you, race analysis and a race plan.',
                        price: '€315 for 3 months, €595 for 6 months (1-month trial: €110)',
                        prices: [
                            { duration: '1 month (trial)', amount: 110 },
                            { duration: '3 months', amount: 315 },
                            { duration: '6 months', amount: 595 }
                        ],
                        page: SITE + '/en/hyrox-coaching/'
                    },
                    {
                        name: 'Personal training in Toulouse',
                        description: 'One-to-one coaching at home, outdoors or in a gym, in East Toulouse, Balma, Montaudran and Côte Pavée, in English or French.',
                        price: 'On request',
                        page: SITE + '/en/personal-trainer-toulouse/'
                    }
                ],
                event: {
                    name: 'HYROX Toulouse 2027',
                    dates: '3 to 7 February 2027',
                    venue: 'MEETT, Toulouse',
                    source: 'https://hyrox.com/event/hyrox-toulouse/',
                    guide: SITE + '/hyrox-toulouse-2027/'
                },
                hyrox_guide: {
                    page: SITE + '/blog/hyrox-what-is-it.html',
                    full_guide_in_french: SITE + '/guide-hyrox/',
                    format: '1 km of running then one station, eight times: 8 km of running and 8 stations, always in the same order.',
                    stations: ['SkiErg 1,000 m', 'Sled Push 50 m', 'Sled Pull 50 m', 'Burpee Broad Jumps 80 m', 'Row 1,000 m', 'Farmers Carry 200 m', 'Sandbag Lunges 100 m', 'Wall Balls 100 reps'],
                    sources: ['https://hyrox.com/the-fitness-race/', 'https://hyrox.com/rulebook'],
                    checked: '2026-12-06'
                }
            },
            subjects: {
                general: 'Hello Yohan, I found you on the YFF website',
                hyrox: 'Hello Yohan, I found you on the YFF website (HYROX preparation)',
                personal_training: 'Hello Yohan, I found you on the YFF website (Personal training)',
                online_coaching: 'Hello Yohan, I found you on the YFF website (Online coaching)'
            },
            contactNote: 'This link opens WhatsApp with a pre-filled message. Nothing is sent until the person presses Send themselves.'
        }
    };

    var SUBJECTS = ['general', 'hyrox', 'personal_training', 'online_coaching'];
    var MAX_MESSAGE = 300;

    function pageLang() {
        var l = (document.documentElement.getAttribute('lang') || 'fr').toLowerCase();
        return l.indexOf('en') === 0 ? 'en' : 'fr';
    }

    // Loose in the schema, strict here: anything unexpected falls back to the page language.
    function pickLang(input) {
        var l = input && typeof input.lang === 'string' ? input.lang.toLowerCase().slice(0, 2) : '';
        return l === 'en' || l === 'fr' ? l : pageLang();
    }

    function copy(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function contactLink(input) {
        var lang = pickLang(input);
        var f = FACTS[lang];
        var subject = input && SUBJECTS.indexOf(input.subject) !== -1 ? input.subject : 'general';
        var text = f.subjects[subject];
        if (input && typeof input.message === 'string') {
            // cut by code point so an emoji is never split in two
            var extra = Array.from(input.message.replace(/\s+/g, ' ').trim()).slice(0, MAX_MESSAGE).join('');
            if (extra) { text += '. ' + extra; }
        }
        // drop lone surrogates: encodeURIComponent throws on them
        text = text.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '$1');
        var encoded;
        try { encoded = encodeURIComponent(text); } catch (e) { text = f.subjects[subject]; encoded = encodeURIComponent(text); }
        return {
            whatsapp_url: 'https://wa.me/' + WA_NUMBER + '?text=' + encoded,
            prefilled_message: text,
            subject: subject,
            whatsapp_number: WHATSAPP,
            phone_number: PHONE,
            email: EMAIL,
            email_url: 'mailto:' + EMAIL,
            instagram: INSTAGRAM,
            sent: false,
            note: f.contactNote
        };
    }

    var LANG_PROP = {
        type: 'string',
        'enum': ['fr', 'en'],
        description: 'Language of the answer: "fr" (French) or "en" (English). Defaults to the language of the page.'
    };
    var READ_ONLY = { readOnlyHint: true };

    var TOOLS = [
        {
            name: 'get_coach_info',
            description: 'Returns who Yohan Plier (YFF Coaching) is: HYROX coach and personal trainer in Toulouse, France. Gives his qualifications, track record, areas served (including online coaching worldwide), the studio where he works, languages and contact details. Use it for any question about the coach himself.',
            inputSchema: { type: 'object', properties: { lang: LANG_PROP } },
            annotations: READ_ONLY,
            execute: function (input) { return copy(FACTS[pickLang(input)].coach); }
        },
        {
            name: 'get_services_and_prices',
            description: 'Returns the YFF Coaching services (HYROX preparation, one-to-one online HYROX coaching, personal training in Toulouse), all personalised, with the published prices in euros and the page of each service, plus the HYROX race format and guide pages. A price marked "on request" is not published: use get_contact_link to ask.',
            inputSchema: { type: 'object', properties: { lang: LANG_PROP } },
            annotations: READ_ONLY,
            execute: function (input) { return copy(FACTS[pickLang(input)].services); }
        },
        {
            name: 'get_contact_link',
            description: 'Builds a WhatsApp link (wa.me) to Yohan Plier with a pre-filled opening line, plus his email address and Instagram. It only returns the link: the user opens it and sends the message themselves. Use it when the user wants to book or ask a price.',
            inputSchema: {
                type: 'object',
                properties: {
                    subject: {
                        type: 'string',
                        'enum': SUBJECTS,
                        description: 'What the user wants to talk about. Sets the opening line. Defaults to "general".'
                    },
                    message: {
                        type: 'string',
                        description: 'Optional sentence from the user to add after the opening line, in the user\'s own words (300 characters at most).'
                    },
                    lang: LANG_PROP
                }
            },
            annotations: READ_ONLY,
            execute: function (input) { return contactLink(input); }
        }
    ];

    function addTrialToken() {
        if (!ORIGIN_TRIAL_TOKEN) { return; }
        var meta = document.createElement('meta');
        meta.httpEquiv = 'origin-trial';
        meta.content = ORIGIN_TRIAL_TOKEN;
        document.head.appendChild(meta);
    }

    function modelContext() {
        var mc = null;
        try { mc = document.modelContext || navigator.modelContext || null; } catch (e) { mc = null; }
        return mc && typeof mc.registerTool === 'function' ? mc : null;
    }

    function register() {
        var mc = modelContext();
        if (!mc) { return; }
        TOOLS.forEach(function (tool) {
            try {
                var result = mc.registerTool(tool);
                if (result && typeof result.then === 'function') {
                    result.then(null, function () { /* a refused tool must never break the page */ });
                }
            } catch (e) { /* same */ }
        });
    }

    try {
        addTrialToken();
        register();
    } catch (e) { /* never break the page */ }
})();
