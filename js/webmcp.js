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
    var WHATSAPP = 'https://wa.me/yofirefit'; // WhatsApp username link, no phone number anywhere (Yohan, 07/12/2026)
    var INSTAGRAM_DM = 'https://ig.me/m/yofirefit';
    var EMAIL = 'yff.coaching@gmail.com';
    var INSTAGRAM = 'https://www.instagram.com/yofirefit';

    // TODO-ALEX: (optional) WebMCP origin-trial token for https://www.yffcoaching.com.
    // Without it the tools only show up for people who switched the Chrome flag on.
    var ORIGIN_TRIAL_TOKEN = '';

    var FACTS = {
        fr: {
            coach: {
                name: 'Yohan Plier',
                business: 'YFF Coaching (Your Functional Fitness, #YFFACADEMY)',
                role: 'Coach sportif à Toulouse et en ligne, coach HYROX certifié. Fitness fonctionnel (Your Functional Fitness) : préparation HYROX, course à pied, remise en forme, santé, prise de masse musculaire ; pour les particuliers et les entreprises. Coaching 100 % personnalisé, construit sur les objectifs et le profil de chaque personne.',
                location: 'Toulouse 31400, France',
                areas_served: ['Tout Toulouse', 'Villes voisines (comme Balma ou L’Union) : à demander par message', 'En ligne : partout'],
                opening_hours: 'Tous les jours de 6 h à 22 h, sur rendez-vous',
                google_business_profile: {
                    name: 'YFF Coaching - Yohan Coach Toulouse',
                    category: 'Coach particulier',
                    service_area: 'Toulouse Métropole (activité qui se déplace, pas d’adresse publique)',
                    rating: '5,0/5 (27 avis, relevé du 14/12/2026)',
                    url: 'https://g.page/r/CXt-1-FeUc_aEBM',
                    maps_url: 'https://maps.google.com/?cid=15766910288405167739',
                    review_url: 'https://g.page/r/CXt-1-FeUc_aEBM/review'
                },
                online: 'En ligne, il coache des athlètes dans le monde entier.',
                credentials: [
                    'Coach HYROX certifié',
                    'Ambassadeur HYROX Canada/USA, saisons 2024/25 et 2025/26',
                    'STAPS, Université Paris Descartes',
                    'Licence Professionnelle Métiers de la Forme',
                    'CrossFit Level 1'
                ],
                track_record: ['20+ courses HYROX réalisées en tant qu’athlète', '100+ athlètes accompagnés sur des courses HYROX', 'Juge et bénévole sur plus d’une dizaine d’événements HYROX'],
                personal_record: '1h03 (1:03:55, HYROX Bordeaux 2026, Solo Open)',
                latest_races: ['HYROX Barcelona – Double mixte', 'HYROX Bordeaux – Solo Open'],
                own_race_results: SITE + '/resultats-athletes/',
                profile_page: SITE + '/yohan/',
                own_races_checked: '2026-12-07',
                own_races: [
                    { race: 'HYROX Paris 2023', format: 'Double hommes', time: '1:13:11', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI89CD7&lang=EN_CAP&event=HD_JGDMS4JI579' },
                    { race: 'HYROX New York 2024', format: 'Solo Open', time: '1:17:28', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1246C3&lang=EN_CAP&event=H_JGDMS4JI7E7' },
                    { race: 'HYROX Toronto 2024', format: 'Solo Open', time: '1:12:34', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI181727&lang=EN_CAP&event=H_JGDMS4JI89A' },
                    { race: 'HYROX Chicago 2024', format: 'Double mixte', time: '1:09:51', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1E89F2&lang=EN_CAP&event=HD_JGDMS4JI918' },
                    { race: 'HYROX Washington D.C. 2025', format: 'Solo Open', time: '1:09:17', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2CAC17&lang=EN_CAP&event=H_LR3MS4JIA40' },
                    { race: 'HYROX Washington D.C. 2025', format: 'Double hommes', time: '1:02:55', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2CA6A8&lang=EN_CAP&event=HD_LR3MS4JIA40' },
                    { race: 'HYROX Miami Beach 2025', format: 'Solo Pro', time: '1:17:55', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2ECE0E&lang=EN_CAP&event=HPRO_LR3MS4JIAA3' },
                    { race: 'HYROX Toronto 2025', format: 'Solo Open', time: '1:05:37', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI3DAB86&lang=EN_CAP&event=H_LR3MS4JICD5' },
                    { race: 'HYROX Toronto 2025', format: 'Double mixte', time: '1:06:05', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI3DBEA8&lang=EN_CAP&event=HD_LR3MS4JICD6' },
                    { race: 'HYROX Toronto 2025', format: 'Relais mixte, 2e place', time: '58:27', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI3ED3EC&lang=EN_CAP&event=HMR_LR3MS4JICD7' },
                    { race: 'HYROX Vancouver 2025', format: 'Solo Pro', time: '1:09:30', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI44CC75&lang=EN_CAP&event=HPRO_LR3MS4JI120E' },
                    { race: 'HYROX Turin 2026', format: 'Double mixte', time: '1:02:18', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI462693&lang=EN_CAP&event=HD_LR3MS4JI12AE' },
                    { race: 'HYROX Nice 2026', format: 'Double mixte', time: '1:01:03', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI46B6D4&lang=EN_CAP&event=HD_LR3MS4JI1313' },
                    { race: 'HYROX Paris 2026', format: 'Double Pro hommes', time: '58:06', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI4F1CE9&lang=EN_CAP&event=HDP_LR3MS4JI1559' },
                    { race: 'HYROX Lyon 2026', format: 'Solo Pro', time: '1:14:16', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI51FBA4&lang=EN_CAP&event=HPRO_LR3MS4JI162D' },
                    { race: 'HYROX Rimini 2026', format: 'Double mixte', time: '1:01:40', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI52B5AF&lang=EN_CAP&event=HD_LR3MS4JI1698' },
                    { race: 'HYROX Bordeaux 2026', format: 'Solo Open', time: '1:03:55', url: 'https://results.hyrox.com/season-9/?content=detail&fpid=list&pid=list&idp=LR3MS4JI5930F9&lang=EN_CAP&event=H_LR3MS4JI17D7' },
                    { race: 'HYROX Barcelona 2026', format: 'Double mixte', time: '1:00:32', url: 'https://results.hyrox.com/season-9/?content=detail&fpid=list&pid=list&idp=LR3MS4JI5BD31C&lang=EN_CAP&event=HD_LR3MS4JI19B6' }
                ],
                languages: ['français', 'anglais'],
                availability: 'Sur rendez-vous',
                whatsapp: WHATSAPP,
                instagram_dm: INSTAGRAM_DM,
                email: EMAIL,
                instagram: INSTAGRAM,
                website: SITE + '/'
            },
            services: {
                currency: 'EUR',
                booking: 'Sur rendez-vous, par WhatsApp, message Instagram ou e-mail (voir get_contact_link). Premier bilan offert.',
                approach: 'Uniquement du coaching personnalisé : pas de programme générique.',
                overview_page: SITE + '/coaching-hyrox-personnalise/',
                services: [
                    {
                        name: 'Préparation HYROX à Toulouse',
                        description: 'Préparation personnalisée à une course HYROX, dont HYROX Toulouse 2027 : en individuel, en petit groupe ou à distance.',
                        price: 'Séances individuelles à Toulouse : packs de 5, 10 ou 20 séances à 65, 60 ou 55 € la séance (325 €, 600 €, 1 100 €), séances de 50 min à 1 h 05. Petit groupe en extérieur à Toulouse : sur devis. En ligne : 315 € pour 3 mois (105 € par mois).',
                        page: SITE + '/preparation-hyrox-toulouse/'
                    },
                    {
                        name: 'Coach HYROX en ligne',
                        description: 'Suivi individuel à distance : programme HYROX écrit pour la personne, analyse de course et plan de course.',
                        price: '315 € pour 3 mois (soit 105 € par mois) ou 595 € pour 6 mois (soit environ 99 € par mois). Pour essayer : un seul mois d’essai à 110 € (ce n’est pas un tarif mensuel).',
                        prices: [
                            { duration: '1 mois d’essai, une seule fois', amount: 110 },
                            { duration: '3 mois (prix total, soit 105 € par mois)', amount: 315 },
                            { duration: '6 mois (prix total, soit environ 99 € par mois)', amount: 595 }
                        ],
                        page: SITE + '/coach-hyrox-en-ligne/'
                    },
                    {
                        name: 'Coaching personnel à Toulouse',
                        description: 'Coaching individuel en un-à-un, en présentiel : à domicile, en extérieur ou en salle, dans tout Toulouse, en français ou en anglais. Villes voisines (comme Balma ou L’Union) : à demander par message.',
                        price: 'Packs de 5, 10 ou 20 séances à 65, 60 ou 55 € la séance (325 €, 600 €, 1 100 €), séances de 50 min à 1 h 05. Tarifs indicatifs.',
                        page: SITE + '/coach-sportif-toulouse/'
                    },
                    {
                        name: 'Coaching perte de poids, remise en forme, prise de masse musculaire',
                        description: 'Coaching et programme 100 % personnalisés pour l’objectif de la personne, en séances à Toulouse ou en ligne.',
                        price: 'Sur devis, selon le nombre de séances. Tarif toujours personnalisé.',
                        page: SITE + '/coach-sportif-toulouse/#objectifs'
                    },
                    {
                        name: 'Préparation 10 km et semi-marathon',
                        description: 'Plan 100 % personnalisé pour un 10 km ou un semi-marathon, à Toulouse ou en ligne. Chronos 2026 de Yohan : 38:38 au 10 km de Toulouse, 1:29:30 au semi-marathon de Paris.',
                        price: 'À Toulouse : packs de 5, 10 ou 20 séances (55 à 65 € la séance). En ligne : 315 € pour 3 mois (105 € par mois) ou 595 € pour 6 mois (environ 99 € par mois), un seul mois d’essai à 110 €. Tarifs indicatifs.',
                        page: SITE + '/preparation-10km-semi-marathon/'
                    },
                    {
                        name: 'Entreprises et événements',
                        description: 'Séances de sport en entreprise, team-building, défi sportif par équipes et événements privés, à Toulouse et dans sa métropole. Tous niveaux, groupes jusqu’à 25 personnes, en français ou en anglais.',
                        price: 'Sur devis. Devis offert.',
                        page: SITE + '/entreprises/'
                    }
                ],
                event: {
                    name: 'HYROX Toulouse 2027',
                    dates: 'du mercredi 3 au dimanche 7 février 2027 (3e édition à Toulouse)',
                    tickets: 'Billetterie pas encore ouverte au 7 décembre 2026 (liste d’attente sur hyrox.com).',
                    venue: 'MEETT Parc des Expositions, avenue Concorde, 31840 Aussonne (Toulouse)',
                    source: 'https://hyrox.com/event/hyrox-toulouse-s26-27/',
                    guide: SITE + '/hyrox-toulouse-2027/'
                },
                hyrox_guide: {
                    page: SITE + '/guide-hyrox/',
                    format: '1 km de course puis un atelier, huit fois : 8 km de course et 8 ateliers, toujours dans le même ordre.',
                    stations: ['SkiErg 1 000 m', 'Sled Push 50 m', 'Sled Pull 50 m', 'Burpee Broad Jumps 80 m', 'Rameur 1 000 m', 'Farmers Carry 200 m', 'Sandbag Lunges 100 m', 'Wall Balls 100 répétitions'],
                    divisions_page: SITE + '/guide-hyrox/pro-open-doubles-relay/',
                    pacing_calculator: SITE + '/guide-hyrox/allure-pacing/',
                    first_race: SITE + '/guide-hyrox/premiere-hyrox/',
                    doubles_strategy: SITE + '/guide-hyrox/doubles-strategie/',
                    race_week_checklist: SITE + '/guide-hyrox/semaine-de-course/',
                    faq: SITE + '/faq-hyrox/',
                    sources: ['https://hyrox.com/the-fitness-race/', 'https://hyrox.com/rulebook'],
                    checked: '2026-12-07'
                }
            },
            subjects: {
                general: 'Bonjour Yohan, je viens du site YFF',
                hyrox: 'Bonjour Yohan, je viens du site YFF (Préparation HYROX)',
                personal_training: 'Bonjour Yohan, je viens du site YFF (Coaching personnel)',
                online_coaching: 'Bonjour Yohan, je viens du site YFF (Coaching en ligne)'
            },
            contactNote: 'Ce lien ouvre WhatsApp avec un message prérempli (ou Instagram en second choix). Rien n’est envoyé tant que la personne n’appuie pas elle-même sur Envoyer.'
        },
        en: {
            coach: {
                name: 'Yohan Plier',
                business: 'YFF Coaching (Your Functional Fitness, #YFFACADEMY)',
                role: 'Personal trainer in Toulouse, France, and online; certified HYROX coach. Functional fitness (Your Functional Fitness): HYROX preparation, running, getting fit, health, muscle gain; for individuals and companies. Fully personalised coaching, built on each person’s goals and profile.',
                location: 'Toulouse 31400, France',
                areas_served: ['Anywhere in Toulouse', 'Nearby towns (such as Balma or L’Union): ask by message', 'Online: anywhere'],
                opening_hours: 'Every day, 6 am to 10 pm, by appointment',
                google_business_profile: {
                    name: 'YFF Coaching - Yohan Coach Toulouse',
                    category: 'Personal trainer',
                    service_area: 'Toulouse Métropole (service-area business, no public address)',
                    rating: '5.0/5 (27 reviews, as of 14 December 2026)',
                    url: 'https://g.page/r/CXt-1-FeUc_aEBM',
                    maps_url: 'https://maps.google.com/?cid=15766910288405167739',
                    review_url: 'https://g.page/r/CXt-1-FeUc_aEBM/review'
                },
                online: 'Online, he coaches athletes in France and internationally.',
                credentials: [
                    'Certified HYROX coach',
                    'HYROX Ambassador Canada/USA, 2024/25 and 2025/26 seasons',
                    'Sports science degree (STAPS), Université Paris Descartes',
                    'Licence Professionnelle Métiers de la Forme (professional fitness degree)',
                    'CrossFit Level 1'
                ],
                track_record: ['20+ HYROX races as an athlete', '100+ athletes coached through HYROX races', 'Judge and volunteer at more than ten HYROX events'],
                personal_record: '1h03 (1:03:55, HYROX Bordeaux 2026, Solo Open)',
                latest_races: ['HYROX Barcelona – Mixed Doubles', 'HYROX Bordeaux – Solo Open'],
                own_race_results: SITE + '/resultats-athletes/',
                profile_page: SITE + '/en/about-yohan/',
                own_races_checked: '2026-12-07',
                own_races: [
                    { race: 'HYROX Paris 2023', format: 'Men’s Doubles', time: '1:13:11', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI89CD7&lang=EN_CAP&event=HD_JGDMS4JI579' },
                    { race: 'HYROX New York 2024', format: 'Solo Open', time: '1:17:28', url: 'https://results.hyrox.com/season-6/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1246C3&lang=EN_CAP&event=H_JGDMS4JI7E7' },
                    { race: 'HYROX Toronto 2024', format: 'Solo Open', time: '1:12:34', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI181727&lang=EN_CAP&event=H_JGDMS4JI89A' },
                    { race: 'HYROX Chicago 2024', format: 'Mixed Doubles', time: '1:09:51', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=JGDMS4JI1E89F2&lang=EN_CAP&event=HD_JGDMS4JI918' },
                    { race: 'HYROX Washington D.C. 2025', format: 'Solo Open', time: '1:09:17', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2CAC17&lang=EN_CAP&event=H_LR3MS4JIA40' },
                    { race: 'HYROX Washington D.C. 2025', format: 'Men’s Doubles', time: '1:02:55', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2CA6A8&lang=EN_CAP&event=HD_LR3MS4JIA40' },
                    { race: 'HYROX Miami Beach 2025', format: 'Solo Pro', time: '1:17:55', url: 'https://results.hyrox.com/season-7/?content=detail&fpid=list&pid=list&idp=LR3MS4JI2ECE0E&lang=EN_CAP&event=HPRO_LR3MS4JIAA3' },
                    { race: 'HYROX Toronto 2025', format: 'Solo Open', time: '1:05:37', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI3DAB86&lang=EN_CAP&event=H_LR3MS4JICD5' },
                    { race: 'HYROX Toronto 2025', format: 'Mixed Doubles', time: '1:06:05', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI3DBEA8&lang=EN_CAP&event=HD_LR3MS4JICD6' },
                    { race: 'HYROX Toronto 2025', format: 'Mixed Relay, 2nd place', time: '58:27', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI3ED3EC&lang=EN_CAP&event=HMR_LR3MS4JICD7' },
                    { race: 'HYROX Vancouver 2025', format: 'Solo Pro', time: '1:09:30', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI44CC75&lang=EN_CAP&event=HPRO_LR3MS4JI120E' },
                    { race: 'HYROX Turin 2026', format: 'Mixed Doubles', time: '1:02:18', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI462693&lang=EN_CAP&event=HD_LR3MS4JI12AE' },
                    { race: 'HYROX Nice 2026', format: 'Mixed Doubles', time: '1:01:03', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI46B6D4&lang=EN_CAP&event=HD_LR3MS4JI1313' },
                    { race: 'HYROX Paris 2026', format: 'Men’s Pro Doubles', time: '58:06', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI4F1CE9&lang=EN_CAP&event=HDP_LR3MS4JI1559' },
                    { race: 'HYROX Lyon 2026', format: 'Solo Pro', time: '1:14:16', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI51FBA4&lang=EN_CAP&event=HPRO_LR3MS4JI162D' },
                    { race: 'HYROX Rimini 2026', format: 'Mixed Doubles', time: '1:01:40', url: 'https://results.hyrox.com/season-8/?content=detail&fpid=list&pid=list&idp=LR3MS4JI52B5AF&lang=EN_CAP&event=HD_LR3MS4JI1698' },
                    { race: 'HYROX Bordeaux 2026', format: 'Solo Open', time: '1:03:55', url: 'https://results.hyrox.com/season-9/?content=detail&fpid=list&pid=list&idp=LR3MS4JI5930F9&lang=EN_CAP&event=H_LR3MS4JI17D7' },
                    { race: 'HYROX Barcelona 2026', format: 'Mixed Doubles', time: '1:00:32', url: 'https://results.hyrox.com/season-9/?content=detail&fpid=list&pid=list&idp=LR3MS4JI5BD31C&lang=EN_CAP&event=HD_LR3MS4JI19B6' }
                ],
                languages: ['French', 'English'],
                availability: 'By appointment',
                whatsapp: WHATSAPP,
                instagram_dm: INSTAGRAM_DM,
                email: EMAIL,
                instagram: INSTAGRAM,
                website: SITE + '/en/'
            },
            services: {
                currency: 'EUR',
                booking: 'By appointment, over WhatsApp, Instagram message or email (see get_contact_link). The first assessment is free.',
                approach: 'Personalised coaching only: no generic programmes.',
                overview_page: SITE + '/en/hyrox-coaching/',
                services: [
                    {
                        name: 'HYROX preparation in Toulouse',
                        description: 'Personalised preparation for a HYROX race, including HYROX Toulouse 2027: one-to-one, small group or remote.',
                        price: 'One-to-one sessions in Toulouse: packs of 5, 10 or 20 sessions at €65, €60 or €55 per session (€325, €600, €1,100), sessions of 50 min to 1 h 05. Small group outdoors in Toulouse: price on request. Online: €315 for 3 months (€105 a month).',
                        page: SITE + '/en/hyrox-coach-toulouse/'
                    },
                    {
                        name: 'Online HYROX coach',
                        description: 'One-to-one remote coaching: a HYROX programme written for you, race analysis and a race plan.',
                        price: '€315 for 3 months (i.e. €105 a month) or €595 for 6 months (about €99 a month). To try it first: a single trial month at €110 (not a monthly rate).',
                        prices: [
                            { duration: 'single trial month', amount: 110 },
                            { duration: '3 months (total price, €105 a month)', amount: 315 },
                            { duration: '6 months (total price, about €99 a month)', amount: 595 }
                        ],
                        page: SITE + '/en/hyrox-coaching/'
                    },
                    {
                        name: 'Personal training in Toulouse',
                        description: 'One-to-one, in-person coaching at home, outdoors or in a gym, anywhere in Toulouse, in English or French. Nearby towns (such as Balma or L’Union): ask by message.',
                        price: 'Packs of 5, 10 or 20 sessions at €65, €60 or €55 per session (€325, €600, €1,100), sessions of 50 min to 1 h 05. Indicative prices.',
                        page: SITE + '/en/personal-trainer-toulouse/'
                    },
                    {
                        name: 'Corporate coaching and events',
                        description: 'On-site fitness sessions for company teams, team building, team challenges and private events, in Toulouse and the surrounding area. All levels, groups of up to 25 people, in English or French.',
                        price: 'On request. Free quote.',
                        page: SITE + '/en/corporate/'
                    }
                ],
                event: {
                    name: 'HYROX Toulouse 2027',
                    dates: 'Wednesday 3 to Sunday 7 February 2027 (third edition in Toulouse)',
                    tickets: 'Ticket sales not yet open on 7 December 2026 (waitlist on hyrox.com).',
                    venue: 'MEETT Parc des Expositions, avenue Concorde, 31840 Aussonne (Toulouse)',
                    source: 'https://hyrox.com/event/hyrox-toulouse-s26-27/',
                    guide: SITE + '/hyrox-toulouse-2027/'
                },
                hyrox_guide: {
                    page: SITE + '/blog/hyrox-what-is-it.html',
                    full_guide_in_french: SITE + '/guide-hyrox/',
                    format: '1 km of running then one station, eight times: 8 km of running and 8 stations, always in the same order.',
                    stations: ['SkiErg 1,000 m', 'Sled Push 50 m', 'Sled Pull 50 m', 'Burpee Broad Jumps 80 m', 'Row 1,000 m', 'Farmers Carry 200 m', 'Sandbag Lunges 100 m', 'Wall Balls 100 reps'],
                    sources: ['https://hyrox.com/the-fitness-race/', 'https://hyrox.com/rulebook'],
                    checked: '2026-12-07'
                }
            },
            subjects: {
                general: 'Hello Yohan, I found you on the YFF website',
                hyrox: 'Hello Yohan, I found you on the YFF website (HYROX preparation)',
                personal_training: 'Hello Yohan, I found you on the YFF website (Personal training)',
                online_coaching: 'Hello Yohan, I found you on the YFF website (Online coaching)'
            },
            contactNote: 'This link opens WhatsApp with a pre-filled message (Instagram as a second choice). Nothing is sent until the person presses Send themselves.'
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
            whatsapp_url: WHATSAPP + '?text=' + encoded,
            instagram_dm_url: INSTAGRAM_DM,
            prefilled_message: text,
            subject: subject,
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
            description: 'Returns who Yohan Plier (YFF Coaching) is: HYROX coach and personal trainer in Toulouse, France. Gives his qualifications, track record, areas served (including online coaching worldwide), languages and contact details. Use it for any question about the coach himself.',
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
            description: 'Builds a WhatsApp link (wa.me/yofirefit, username link, no phone number) to Yohan Plier with a pre-filled opening line, plus his Instagram direct-message link, plus his email address and Instagram. It only returns the link: the user opens it and sends the message themselves. Use it when the user wants to book or ask a price.',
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
