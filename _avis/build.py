#!/usr/bin/env python3
"""Pose les avis Google (fichier avis-google.json) sur les pages du site.

Usage : python3 _avis/build.py
Le bloc est écrit entre <!-- BEGIN avis-google --> et <!-- END avis-google -->.
S'il n'existe pas encore sur une page, il est inséré avant l'ancre indiquée.
Pour mettre à jour les avis : modifier avis-google.json (texte recopié tel quel
depuis Google, jamais retouché), puis relancer ce script.
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((Path(__file__).parent / "avis-google.json").read_text(encoding="utf-8"))

BEGIN, END = "<!-- BEGIN avis-google -->", "<!-- END avis-google -->"
FAQ_ANCHOR = re.compile(r'\n[ \t]*<section class="page-section(?: alt)?" id="faq"')
HOME_ANCHOR = re.compile(r"\n[ \t]*<!-- About -->")

PAGES = {
    "index.html": ("fr", HOME_ANCHOR),
    "en/index.html": ("en", HOME_ANCHOR),
    "coach-sportif-toulouse/index.html": ("fr", FAQ_ANCHOR),
    "coaching-hyrox-personnalise/index.html": ("fr", FAQ_ANCHOR),
    "coach-hyrox-en-ligne/index.html": ("fr", FAQ_ANCHOR),
    "preparation-10km-semi-marathon/index.html": ("fr", FAQ_ANCHOR),
    "preparation-hyrox-toulouse/index.html": ("fr", FAQ_ANCHOR),
    "entreprises/index.html": ("fr", FAQ_ANCHOR),
    "yohan/index.html": ("fr", FAQ_ANCHOR),
    "resultats-athletes/index.html": ("fr", FAQ_ANCHOR),
    "en/personal-trainer-toulouse/index.html": ("en", FAQ_ANCHOR),
    "en/hyrox-coaching/index.html": ("en", FAQ_ANCHOR),
    "en/hyrox-coach-toulouse/index.html": ("en", FAQ_ANCHOR),
    "en/10k-half-marathon-training/index.html": ("en", FAQ_ANCHOR),
    "en/corporate/index.html": ("en", FAQ_ANCHOR),
    "en/about-yohan/index.html": ("en", FAQ_ANCHOR),
}

MONTHS = {
    "fr": ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août",
           "septembre", "octobre", "novembre", "décembre"],
    "en": ["January", "February", "March", "April", "May", "June", "July", "August",
           "September", "October", "November", "December"],
}
SERVICE_EN = {
    "Small group training": "Small group training",
    "Coaching personnalisé": "Personal coaching",
    "Coaching privé en salle": "Private gym coaching",
    "Coaching à domicile": "Home coaching",
    "Programme avec suivi": "Programme with follow-up",
    "Coaching personnalisé en salle": "Personal gym coaching",
    "Préparation concours gendarmerie": "Police entrance test preparation",
    "Coaching privé en extérieur": "Private outdoor coaching",
    "Group training": "Group training",
    "Personal training": "Personal training",
}
SERVICE_FR = {"Group training": "Cours collectifs", "Personal training": "Coaching personnalisé"}

T = {
    "fr": {
        "tag": "Avis Google",
        "title": 'Ce qu’en disent mes <em class="text-accent">athlètes</em>',
        "score": "{n} avis sur Google",
        "note": "5,0",
        "stars": "5 étoiles sur 5",
        "list": "Avis Google de mes athlètes, défilement automatique : survolez ou touchez pour arrêter",
        "all": "Voir les {n} avis sur Google →",
        "write": "Laisser un avis →",
        "visit": "{m} {y}",
    },
    "en": {
        "tag": "Google reviews",
        "title": 'What my <em class="text-accent">athletes</em> say',
        "score": "{n} reviews on Google",
        "note": "5.0",
        "stars": "5 out of 5 stars",
        "list": "Google reviews from my athletes, scrolling on its own: hover or touch to stop",
        "all": "See all {n} reviews on Google →",
        "write": "Leave a review →",
        "visit": "{m} {y}",
    },
}


# Pages entreprises : le titre et le libellé parlent des participants, pas des athlètes.
# Seuls ces deux libellés changent ; le texte des avis reste celui de Google.
B2B_PAGES = {"entreprises/index.html", "en/corporate/index.html"}
T_B2B = {
    "fr": {
        "title": 'Ce qu’en disent les <em class="text-accent">participants</em>',
        "list": "Avis Google des participants, défilement automatique : survolez ou touchez pour arrêter",
    },
    "en": {
        "title": 'What <em class="text-accent">participants</em> say',
        "list": "Google reviews from participants, scrolling on its own: hover or touch to stop",
    },
}


def card(a, lang, hidden=False):
    t = T[lang]
    y, m = a["visite"].split("-")
    when = t["visit"].format(m=MONTHS[lang][int(m) - 1], y=y)
    service = a.get("prestation")
    if service:
        service = SERVICE_EN.get(service, service) if lang == "en" else SERVICE_FR.get(service, service)
    meta = f"{html.escape(service)} · {when}" if service else when
    text = "<br>".join(html.escape(line.strip()) for line in a["texte"].split("\n") if line.strip())
    initial = html.escape(a["auteur"].strip()[0].upper())
    lang_attr = f' lang="{a["langue"]}"' if a["langue"] != lang else ""
    hid = ' aria-hidden="true"' if hidden else ""
    return (
        f'<li class="avis-card"{hid}>'
        f'<span class="avis-card-stars" role="img" aria-label="{t["stars"]}">★★★★★</span>'
        f'<blockquote{lang_attr}><p>{text}</p></blockquote>'
        f'<p class="avis-card-author"><span class="avis-avatar" aria-hidden="true">{initial}</span>'
        f'<span><strong>{html.escape(a["auteur"])}</strong><small>{meta}</small></span></p>'
        f"</li>"
    )


def block(lang, rel=""):
    t = {**T[lang], **T_B2B[lang]} if rel in B2B_PAGES else T[lang]
    n = DATA["nombre_avis"]
    shown = [a for a in DATA["avis"] if "remarque" not in a]
    shown.sort(key=lambda a: (a["langue"] != lang, a["visite"]), reverse=False)
    # Most recent first inside each language group
    same = sorted([a for a in shown if a["langue"] == lang], key=lambda a: a["visite"], reverse=True)
    other = sorted([a for a in shown if a["langue"] != lang], key=lambda a: a["visite"], reverse=True)
    shown = same + other
    cards = "\n".join("                " + card(a, lang) for a in shown)
    copies = "\n".join("                " + card(a, lang, hidden=True) for a in shown)
    link = html.escape(DATA["lien"])
    review = html.escape(DATA["lien_avis"])
    return f"""{BEGIN}
    <!-- Généré par _avis/build.py depuis _avis/avis-google.json (relevé du {DATA["releve_le"]}) : ne pas modifier à la main -->
    <section class="page-section avis-google" id="avis" aria-labelledby="avis-heading">
        <div class="container">
            <header class="section-header animate-on-scroll">
                <span class="section-tag">{t["tag"]}</span>
                <h2 id="avis-heading" class="section-title">{t["title"]}</h2>
                <p class="avis-score"><span class="avis-note">{t["note"]}</span><span class="avis-stars" role="img" aria-label="{t["stars"]}">★★★★★</span><a class="text-link" href="{link}" target="_blank" rel="noopener noreferrer">{t["score"].format(n=n)}</a></p>
            </header>
        </div>
        <div class="avis-rail" tabindex="0" role="region" aria-label="{t["list"]}">
            <ul class="avis-track">
{cards}
{copies}
            </ul>
        </div>
        <div class="container">
            <p class="proof-links avis-links"><a class="text-link" href="{link}" target="_blank" rel="noopener noreferrer">{t["all"].format(n=n)}</a> <a class="text-link" href="{review}" target="_blank" rel="noopener noreferrer">{t["write"]}</a></p>
        </div>
        <script defer src="/js/avis.js?v={DATA["releve_le"].replace("-", "")}"></script>
    </section>
    {END}"""


def main():
    for rel, (lang, anchor) in PAGES.items():
        path = ROOT / rel
        src = path.read_text(encoding="utf-8")
        new_block = block(lang, rel)
        if BEGIN in src:
            out = re.sub(re.escape(BEGIN) + r".*?" + re.escape(END), lambda _: new_block, src, flags=re.S)
        else:
            m = anchor.search(src)
            if not m:
                raise SystemExit(f"Ancre introuvable dans {rel}")
            out = src[: m.start()] + "\n    " + new_block + src[m.start():]
        if out != src:
            path.write_text(out, encoding="utf-8")
            print("mis à jour :", rel)


if __name__ == "__main__":
    main()
