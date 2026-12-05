/*
 * YFF Coaching — WebMCP tools (read-only).
 *
 * When the browser exposes the WebMCP API (document.modelContext, Chrome origin
 * trial / chrome://flags/#enable-webmcp-testing; navigator.modelContext on
 * Chrome < 152), this file registers four tools that let an AI assistant read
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
    var PHONE = '+33 7 50 35 53 10';
    var INSTAGRAM = 'https://www.instagram.com/yofirefit';

    // TODO-ALEX: (optional) WebMCP origin-trial token for https://www.yffcoaching.com.
    // Without it the tools only show up for people who switched the Chrome flag on.
    var ORIGIN_TRIAL_TOKEN = '';

    var FACTS = {
        fr: {
            coach: {
                name: 'Yohan Plier',
                business: 'YFF Coaching (Your Functional Fitness, #YFFACADEMY)',
                role: 'Coach HYROX et coach sportif à Toulouse',
                location: 'Toulouse 31400, France',
                areas_served: ['Toulouse', 'Toulouse Est', 'Balma', 'Montaudran', 'Côte Pavée'],
                works_at: {
                    name: 'F45 Training Balma-Gramont',
                    address: '19 avenue Prat Gimont, 31130 Balma',
                    note: 'Yohan y coache des cours collectifs. YFF Coaching est indépendant de F45 Training. F45 est une marque de F45 Training.',
                    page: SITE + '/coach-f45-balma-gramont/'
                },
                credentials: [
                    'Coach HYROX certifié',
                    'Ambassadeur HYROX Canada/USA, saisons 2024/25 et 25/26',
                    'STAPS, Université Paris Descartes',
                    'CrossFit Level 1'
                ],
                track_record: '20+ courses HYROX avec ses athlètes',
                own_race_results: SITE + '/resultats-athletes/',
                languages: ['français', 'anglais'],
                availability: 'Sur rendez-vous',
                instagram: INSTAGRAM,
                website: SITE + '/'
            },
            services: {
                currency: 'EUR',
                booking: 'Sur rendez-vous, par WhatsApp (voir get_contact_link).',
                services: [
                    {
                        name: 'Préparation HYROX à Toulouse',
                        description: 'Préparation à une course HYROX avec un coach certifié : en individuel, en petit groupe ou à distance.',
                        price: 'Séances individuelles à Toulouse : sur demande. Petit groupe : 15 € par personne et par séance (4 personnes minimum). En ligne : 315 € les 3 mois.',
                        page: SITE + '/preparation-hyrox-toulouse/'
                    },
                    {
                        name: 'Coach HYROX en ligne',
                        description: 'Programme spécifique HYROX suivi à distance, avec analyse de course et plan de course.',
                        price: '315 € les 3 mois, 595 € les 6 mois (mois de test : 110 €)',
                        prices: [
                            { duration: '1 mois (test)', amount: 110 },
                            { duration: '3 mois', amount: 315 },
                            { duration: '6 mois', amount: 595 }
                        ],
                        page: SITE + '/coach-hyrox-en-ligne/'
                    },
                    {
                        name: 'Programme en ligne',
                        description: 'Programme d’entraînement personnalisé suivi à distance, 1 à 3 séances par semaine.',
                        price: '250 € les 3 mois, 485 € les 6 mois',
                        prices: [
                            { duration: '3 mois', amount: 250 },
                            { duration: '6 mois', amount: 485 }
                        ],
                        page: SITE + '/coach-hyrox-en-ligne/'
                    },
                    {
                        name: 'Coaching personnel à Toulouse',
                        description: 'Coaching individuel sur-mesure à domicile, en extérieur ou en salle, à Toulouse Est, Balma, Montaudran et la Côte Pavée, en français ou en anglais.',
                        price: 'Sur demande',
                        page: SITE + '/coach-sportif-toulouse/'
                    },
                    {
                        name: 'Running Club du lundi',
                        description: 'Sortie running en groupe tous les lundis, côté Toulouse Est / Balma.',
                        price: 'Communiqué par WhatsApp ou Instagram',
                        page: SITE + '/running-club-toulouse/'
                    }
                ],
                event: {
                    name: 'HYROX Toulouse 2027',
                    dates: '3 au 7 février 2027',
                    venue: 'MEETT, Toulouse',
                    source: 'https://hyrox.com/event/hyrox-toulouse/',
                    guide: SITE + '/hyrox-toulouse-2027/'
                }
            },
            // TODO-ALEX: Q2 Running Club — heure, point de rendez-vous, prix, ouvert à tous ? Compléter ici, dans /llms.txt et /llms-full.txt.
            running: {
                name: 'Running Club du lundi',
                day: 'Tous les lundis',
                area: 'Toulouse Est / Balma',
                led_by: 'Yohan Plier',
                time: 'Horaire communiqué sur Instagram ou par WhatsApp',
                meeting_point: 'Point de rendez-vous communiqué sur Instagram ou par WhatsApp',
                price: 'Communiqué sur Instagram ou par WhatsApp',
                how_to_join: 'Envoyer un message WhatsApp à Yohan (get_contact_link avec subject "running_club").',
                page: SITE + '/running-club-toulouse/'
            },
            subjects: {
                general: 'Bonjour Yohan, je viens du site YFF',
                hyrox: 'Bonjour Yohan, je viens du site YFF (Préparation HYROX)',
                running_club: 'Bonjour Yohan, je viens du site YFF (Running Club du lundi)',
                personal_training: 'Bonjour Yohan, je viens du site YFF (Coaching personnel)',
                online_coaching: 'Bonjour Yohan, je viens du site YFF (Coaching en ligne)'
            },
            contactNote: 'Ce lien ouvre WhatsApp avec un message pré-rempli. Rien n’est envoyé tant que la personne n’appuie pas elle-même sur Envoyer.'
        },
        en: {
            coach: {
                name: 'Yohan Plier',
                business: 'YFF Coaching (Your Functional Fitness, #YFFACADEMY)',
                role: 'HYROX coach and personal trainer in Toulouse, France',
                location: 'Toulouse 31400, France',
                areas_served: ['Toulouse', 'East Toulouse', 'Balma', 'Montaudran', 'Côte Pavée'],
                works_at: {
                    name: 'F45 Training Balma-Gramont',
                    address: '19 avenue Prat Gimont, 31130 Balma, France',
                    note: 'Yohan coaches group classes there. YFF Coaching is independent of F45 Training. F45 is a trademark of F45 Training.',
                    page: SITE + '/coach-f45-balma-gramont/'
                },
                credentials: [
                    'Certified HYROX coach',
                    'HYROX Ambassador Canada/USA, 2024/25 and 25/26 seasons',
                    'Sport science degree (STAPS), Université Paris Descartes',
                    'CrossFit Level 1'
                ],
                track_record: '20+ HYROX races with his athletes',
                own_race_results: SITE + '/resultats-athletes/',
                languages: ['French', 'English'],
                availability: 'By appointment',
                instagram: INSTAGRAM,
                website: SITE + '/en/'
            },
            services: {
                currency: 'EUR',
                booking: 'By appointment, over WhatsApp (see get_contact_link).',
                services: [
                    {
                        name: 'HYROX preparation in Toulouse',
                        description: 'Preparation for a HYROX race with a certified coach: one-to-one, small group or remote.',
                        price: 'One-to-one sessions in Toulouse: on request. Small group: €15 per person per session (4 people minimum). Online: €315 for 3 months.',
                        page: SITE + '/preparation-hyrox-toulouse/'
                    },
                    {
                        name: 'Online HYROX coach',
                        description: 'HYROX-specific programme followed remotely, with race analysis and a race plan.',
                        price: '€315 for 3 months, €595 for 6 months (1-month trial: €110)',
                        prices: [
                            { duration: '1 month (trial)', amount: 110 },
                            { duration: '3 months', amount: 315 },
                            { duration: '6 months', amount: 595 }
                        ],
                        page: SITE + '/coach-hyrox-en-ligne/'
                    },
                    {
                        name: 'Online programme',
                        description: 'Personalised training programme followed remotely, 1 to 3 sessions a week.',
                        price: '€250 for 3 months, €485 for 6 months',
                        prices: [
                            { duration: '3 months', amount: 250 },
                            { duration: '6 months', amount: 485 }
                        ],
                        page: SITE + '/coach-hyrox-en-ligne/'
                    },
                    {
                        name: 'Personal training in Toulouse',
                        description: 'Tailored one-to-one coaching at home, outdoors or in a gym, in East Toulouse, Balma, Montaudran and Côte Pavée, in English or French.',
                        price: 'On request',
                        page: SITE + '/en/personal-trainer-toulouse/'
                    },
                    {
                        name: 'Monday Running Club',
                        description: 'Group run every Monday on the east side of Toulouse / Balma.',
                        price: 'Shared over WhatsApp or Instagram',
                        page: SITE + '/en/running-club-toulouse/'
                    }
                ],
                event: {
                    name: 'HYROX Toulouse 2027',
                    dates: '3 to 7 February 2027',
                    venue: 'MEETT, Toulouse',
                    source: 'https://hyrox.com/event/hyrox-toulouse/',
                    guide: SITE + '/hyrox-toulouse-2027/'
                }
            },
            running: {
                name: 'Monday Running Club',
                day: 'Every Monday',
                area: 'East Toulouse / Balma',
                led_by: 'Yohan Plier',
                time: 'Time shared on Instagram or over WhatsApp',
                meeting_point: 'Meeting point shared on Instagram or over WhatsApp',
                price: 'Shared on Instagram or over WhatsApp',
                how_to_join: 'Send Yohan a WhatsApp message (get_contact_link with subject "running_club").',
                page: SITE + '/en/running-club-toulouse/'
            },
            subjects: {
                general: 'Hello Yohan, I found you on the YFF website',
                hyrox: 'Hello Yohan, I found you on the YFF website (HYROX preparation)',
                running_club: 'Hello Yohan, I found you on the YFF website (Monday Running Club)',
                personal_training: 'Hello Yohan, I found you on the YFF website (Personal training)',
                online_coaching: 'Hello Yohan, I found you on the YFF website (Online coaching)'
            },
            contactNote: 'This link opens WhatsApp with a pre-filled message. Nothing is sent until the person presses Send themselves.'
        }
    };

    var SUBJECTS = ['general', 'hyrox', 'running_club', 'personal_training', 'online_coaching'];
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
            phone: PHONE,
            phone_url: 'tel:+' + WA_NUMBER,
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
            description: 'Returns who Yohan Plier (YFF Coaching) is: HYROX coach and personal trainer in Toulouse, France. Gives his qualifications, track record, areas served, the studio where he coaches, languages and links. Use it for any question about the coach himself.',
            inputSchema: { type: 'object', properties: { lang: LANG_PROP } },
            annotations: READ_ONLY,
            execute: function (input) { return copy(FACTS[pickLang(input)].coach); }
        },
        {
            name: 'get_services_and_prices',
            description: 'Returns the list of YFF Coaching services (HYROX preparation, online HYROX coaching, online programme, personal training in Toulouse, Monday Running Club) with the published prices in euros and the page of each service. A price marked "on request" is not published: use get_contact_link to ask.',
            inputSchema: { type: 'object', properties: { lang: LANG_PROP } },
            annotations: READ_ONLY,
            execute: function (input) { return copy(FACTS[pickLang(input)].services); }
        },
        {
            name: 'get_running_club',
            description: 'Returns the practical details of the Monday Running Club led by Yohan Plier on the east side of Toulouse / Balma: day, area, how to join and the page. Time, meeting point and price are shared by the coach over WhatsApp or Instagram.',
            inputSchema: { type: 'object', properties: { lang: LANG_PROP } },
            annotations: READ_ONLY,
            execute: function (input) { return copy(FACTS[pickLang(input)].running); }
        },
        {
            name: 'get_contact_link',
            description: 'Builds a WhatsApp link (wa.me) to Yohan Plier with a pre-filled opening line, plus his phone number and Instagram. It only returns the link: the user opens it and sends the message themselves. Use it when the user wants to book, ask a price or join the Running Club.',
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
