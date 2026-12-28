#!/usr/bin/env python3
"""Hub static site, built on the podx-seo base.

Same architecture as ppgs8903/podx-seo: pure static HTML, Tailwind CDN
with the Podxero Enterprise GEO design tokens (MongoDB-style green),
Material Symbols + Inter, tools/build_site.py generating site/.
Hub content (profile, projects, blog, videos) is integrated into that base.
"""
import html
import json
import os
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, "site")
sys.path.insert(0, os.path.join(ROOT, "tools"))
from podx_head import STYLE, TWCONFIG  # verbatim from podx-seo site/index.html

DATA = json.load(open(os.path.join(ROOT, "tools", "data.json")))
PROJECTS, POSTS, VIDEOS = DATA["projects"], DATA["posts"], DATA["videos"]
BASE = "https://ppgs8903.github.io/hub"
SKILLS = ["Claude Code", "Cursor", "GitHub Copilot", "AI Agents", "LLM", "RAG",
          "Python", "PyTorch", "Hugging Face", "TypeScript", "JavaScript", "React",
          "HTML5", "CSS3", "Node.js", "Java", "Cloudflare", "Docker", "Kubernetes",
          "Linux", "PostgreSQL", "Redis", "Nginx", "Git", "GitHub", "Codex", "MCP"]
ICONS = {"Games": "sports_esports", "Browser extension": "extension",
         "Writing tool": "edit_note", "iPhone app": "phone_iphone",
         "Showcase site": "workspace_premium", "YouTube channel": "play_circle",
         "Creator tool": "radar", "Personal hub": "hub"}
NAV = [("home", "Home", "index.html"), ("projects", "Projects", "projects.html"),
       ("blog", "Blog", "blog.html")]


def esc(s):
    return html.escape(str(s), quote=True)


def head(title, desc, path, jsonld, prefix=""):
    url = f"{BASE}/{path}" if path else f"{BASE}/"
    return f"""<!DOCTYPE html>
<html lang="en"><head><title>{esc(title)}</title><meta name="description" content="{esc(desc)}"/><link rel="canonical" href="{url}"/><meta property="og:type" content="website"/><meta property="og:site_name" content="ppgs8903 Hub"/><meta property="og:locale" content="en_US"/><meta property="og:title" content="{esc(title)}"/><meta property="og:description" content="{esc(desc)}"/><meta property="og:url" content="{url}"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="{esc(title)}"/><meta name="twitter:description" content="{esc(desc)}"/><script type="application/ld+json">{json.dumps(jsonld, ensure_ascii=False)}</script><meta charset="utf-8"/><meta content="width=device-width, initial-scale=1.0" name="viewport"/><link rel="icon" href="{prefix}assets/favicon.svg" type="image/svg+xml"/><link rel="icon" sizes="32x32" href="{prefix}assets/favicon-32.png" type="image/png"/><link rel="icon" sizes="16x16" href="{prefix}assets/favicon-16.png" type="image/png"/><link rel="apple-touch-icon" sizes="180x180" href="{prefix}assets/apple-touch-icon.png"/><link rel="manifest" href="{prefix}manifest.webmanifest"/><meta name="theme-color" content="#001e2b"/><link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet"/><link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&amp;display=swap" rel="stylesheet"/>{STYLE}<style>body{{font-family:Inter,-apple-system,'Segoe UI','Noto Sans',sans-serif}}.animate-marquee:hover{{animation-play-state:paused}}.lift{{transition:transform .25s ease,box-shadow .25s ease}}.lift:hover{{transform:translateY(-4px);box-shadow:0 14px 28px -10px rgba(0,30,43,.22)}}.carousel-track{{scrollbar-width:none}}.carousel-track::-webkit-scrollbar{{display:none}}</style><script src="https://cdn.tailwindcss.com"></script>{TWCONFIG}</head>"""


def header(active, prefix=""):
    def link(key, label, href, mobile=False):
        on = key == active
        if mobile:
            cls = ("px-3 py-1.5 rounded-full text-caption font-button-md bg-surface-soft text-[#001e2b] font-semibold"
                   if on else "px-3 py-1.5 rounded-full text-caption font-button-md text-on-surface-variant")
        else:
            cls = ("px-4 py-2 rounded-full font-button-md text-button-md transition-all text-[#001e2b] font-semibold bg-surface-soft"
                   if on else "px-4 py-2 rounded-full font-button-md text-button-md transition-all text-on-surface-variant hover:text-on-surface hover:bg-surface-soft")
        cur = ' aria-current="page"' if on else ""
        return f'<a class="{cls}" data-path="{key}" href="{prefix}{href}"{cur}>{label}</a>'
    nav = "".join(link(*n) for n in NAV)
    mnav = "".join(link(*n, mobile=True) for n in NAV)
    return f"""<body class="bg-surface-container-lowest font-body-md text-on-surface antialiased selection:bg-primary-container selection:text-on-tertiary-fixed"><header class="fixed top-0 left-0 right-0 w-full z-50 bg-surface-container-lowest/90 backdrop-blur-lg shadow-[0_1px_8px_rgba(0,30,43,0.06)]"><aside class="w-full bg-[#001e2b] py-2 px-margin text-center"><div class="w-full flex items-center justify-center gap-2"><a class="text-[#00ed64] font-caption text-caption hover:underline inline-flex items-center gap-1.5 transition-colors" href="{prefix}blog.html"><span>★ New on the blog: AI coding agents, Markdown to X Articles, and every project collected in one hub →</span></a></div></aside><div class="h-20 w-full px-gutter flex items-center justify-between"><div class="flex items-center gap-space-lg"><a class="flex items-center gap-space-sm group" data-path="home" href="{prefix}index.html"><div class="w-8 h-8 rounded-lg bg-[#001e2b] flex items-center justify-center text-primary-container font-heading-4 font-bold shadow-sm"><span class="material-symbols-outlined text-[20px] text-primary-container">hub</span></div><span class="font-heading-4 text-heading-4 font-bold tracking-tight text-on-surface">ppgs8903 Hub</span></a><span class="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-feature text-[#00684a] text-caption font-semibold"><span class="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></span>Full-Stack Developer</span></div><nav class="hidden xl:flex items-center gap-1 bg-surface-container-lowest p-1 rounded-full">{nav}</nav><div class="flex items-center gap-space-md"><a class="relative overflow-hidden inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary-container text-on-tertiary-fixed font-button-md text-button-md shadow-[0_2px_8px_rgba(0,237,100,0.35)] hover:bg-[#00b545] active:bg-[#008c34] transition-all group" href="https://github.com/ppgs8903"><span class="relative z-10 flex items-center gap-1.5">GitHub<span class="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span></span><div class="absolute inset-0 animate-shimmer pointer-events-none"></div></a><div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center"><span class="material-symbols-outlined text-on-primary text-[18px]">person</span></div></div></div><nav class="xl:hidden w-full overflow-x-auto border-t border-hairline bg-surface-container-lowest"><div class="flex items-center gap-1 px-4 py-2 whitespace-nowrap">{mnav}</div></nav></header><main class="w-full pt-28 bg-surface-container-lowest min-h-screen"><div class="flex flex-col w-full">"""


def footer(prefix=""):
    proj = "".join(f'<li><a class="hover:text-primary transition-colors" href="{esc(p["url"])}">{esc(p["name"])}</a></li>' for p in PROJECTS[:5])
    posts = "".join(f'<li><a class="hover:text-primary transition-colors" href="{prefix}blog/{p["slug"]}.html">{esc(p["title"])}</a></li>' for p in POSTS[:4])
    return f"""</div></main><footer class="w-full bg-surface-subtle py-16 shadow-[0_-1px_0_rgba(0,30,43,0.06)]"><div class="w-full px-gutter max-w-[1280px] mx-auto"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter mb-12"><div class="lg:col-span-2 space-y-4"><div class="flex items-center gap-2"><div class="w-7 h-7 rounded-md bg-[#001e2b] flex items-center justify-center text-primary-container"><span class="material-symbols-outlined text-[18px] text-primary-container">hub</span></div><span class="font-heading-4 text-heading-4 font-bold text-on-surface">ppgs8903 Hub</span></div><p class="font-body-sm text-body-sm text-text-secondary">Full-Stack Developer, Game Maker, and YouTuber. Every project, blog post, and video collected in one place, built with AI coding agents.</p><span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-feature text-[#00684a] text-caption font-semibold"><span class="w-1.5 h-1.5 rounded-full bg-primary-container"></span>Claude Code · Codex · MCP</span></div><div class="space-y-3"><h3 class="font-button-md text-button-md text-on-surface">Projects</h3><ul class="space-y-2 font-body-sm text-body-sm text-text-secondary">{proj}</ul></div><div class="lg:col-span-2 space-y-3"><h3 class="font-button-md text-button-md text-on-surface">Latest Blog Posts</h3><ul class="space-y-2 font-body-sm text-body-sm text-text-secondary">{posts}</ul></div><div class="space-y-3"><h3 class="font-button-md text-button-md text-on-surface">Elsewhere</h3><ul class="space-y-2 font-body-sm text-body-sm text-text-secondary"><li><a class="hover:text-primary transition-colors" href="https://github.com/ppgs8903">GitHub</a></li><li><a class="hover:text-primary transition-colors" href="https://www.youtube.com/@%E4%B8%96%E7%95%8C%E6%9C%89%E9%BB%9E%E6%96%99">YouTube 世界有點料</a></li><li><a class="hover:text-primary transition-colors" href="{prefix}rss.xml">RSS</a></li><li><a class="hover:text-primary transition-colors" href="{prefix}llms.txt">llms.txt</a></li></ul></div></div><div class="border-t border-hairline pt-6 flex flex-wrap gap-4 items-center justify-between font-caption text-caption text-text-muted"><span>© 2026 ppgs8903. Built as a pure static HTML site.</span><span>TypeScript · Java · Docker · Cloudflare</span></div></div></footer></body></html>"""


def project_card(p, prefix=""):
    img = ""
    if p["img"]:
        src = prefix + "assets/" + os.path.basename(p["img"])
        img = f'<img class="w-full h-44 object-cover" src="{src}" alt="{esc(p["alt"])}" loading="lazy"/>'
    else:
        img = (f'<div class="w-full h-44 bg-surface-feature flex items-center justify-center">'
               f'<span class="material-symbols-outlined text-[56px] text-primary">{ICONS.get(p["cat"], "apps")}</span></div>')
    return f"""<article class="lift bg-surface-container-lowest rounded-xl border border-hairline overflow-hidden flex flex-col h-full">{img}<div class="p-space-lg flex flex-col gap-2 flex-1"><div class="flex items-center justify-between"><span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-feature text-[#00684a] text-caption font-semibold">{esc(p["cat"])}</span><span class="material-symbols-outlined text-[20px] text-primary">{ICONS.get(p["cat"], "apps")}</span></div><h3 class="font-heading-4 text-heading-4 text-[#001e2b]">{esc(p["name"])}</h3><p class="font-body-sm text-body-sm text-text-secondary flex-1">{esc(p["desc"])}</p><a class="inline-flex items-center gap-1 font-button-md text-button-md text-[#00684a] hover:underline" href="{esc(p["url"])}">Open project<span class="material-symbols-outlined text-[16px]">arrow_forward</span></a></div></article>"""


POST_IMG = {"ai-coding-agents-claude-code-codex-mcp-workflow": "blog-ai-agents.jpg",
 "md2x-articles-import-markdown-to-x": "blog-md2x.jpg",
 "postlingo-translate-reddit-in-place": "blog-postlingo.jpg",
 "pow-arcade-mini-game-collection": "blog-pow.jpg",
 "logicoracly-iphone-app-and-console": "blog-logicoracly.jpg",
 "certfolio-static-showcase-tanstack-start": "blog-certfolio.jpg",
 "youtube-behind-the-scenes-storytelling": "blog-youtube.jpg",
 "creator-topic-radar-japan-trends": "blog-radar.jpg",
 "hub-architecture-tanstack-magic-ui": "blog-hub.jpg"}


def post_card(p, prefix=""):
    tags = "".join(f'<span class="px-2.5 py-0.5 rounded-full bg-surface-soft text-text-secondary text-caption font-semibold">{esc(t)}</span>' for t in p["tags"])
    img = POST_IMG.get(p["slug"], "blog-hub.jpg")
    return f"""<article class="lift bg-surface-container-lowest rounded-xl border border-hairline overflow-hidden flex flex-col h-full"><a href="{prefix}blog/{p["slug"]}.html"><img class="w-full h-40 object-cover" src="{prefix}assets/{img}" alt="Cover image for blog post: {esc(p["title"])}" loading="lazy"/></a><div class="p-space-lg flex flex-col gap-3 flex-1"><div class="flex items-center gap-2 font-caption text-caption text-text-muted"><span class="material-symbols-outlined text-[16px] text-primary">article</span><time datetime="{p["date"]}">{p["date"]}</time></div><h3 class="font-heading-4 text-heading-4 text-[#001e2b]"><a class="hover:text-primary transition-colors" href="{prefix}blog/{p["slug"]}.html">{esc(p["title"])}</a></h3><p class="font-body-sm text-body-sm text-text-secondary flex-1">{esc(p["desc"])}</p><div class="flex flex-wrap gap-1.5">{tags}</div></div></article>"""


def section_head(kicker, title, sub=""):
    s = f'<p class="font-subtitle text-subtitle text-text-secondary max-w-2xl mx-auto">{esc(sub)}</p>' if sub else ""
    return f"""<div class="text-center space-y-2 mb-7"><span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-feature shadow-sm"><span class="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span><span class="font-micro-uppercase text-micro-uppercase text-[#00684a] tracking-wider font-semibold">{esc(kicker)}</span></span><h2 class="font-heading-2 text-heading-2 text-[#001e2b]">{esc(title)}</h2>{s}</div>"""


def index_page():
    person = {"@context": "https://schema.org", "@graph": [
        {"@type": "Person", "@id": f"{BASE}/#person", "name": "ppgs8903",
         "url": f"{BASE}/", "jobTitle": "Full-Stack Developer",
         "description": "Full-Stack Developer, Game Maker, and YouTuber building with AI coding agents: Claude Code, Codex, and MCP.",
         "knowsAbout": SKILLS, "sameAs": ["https://github.com/ppgs8903",
         "https://www.youtube.com/@%E4%B8%96%E7%95%8C%E6%9C%89%E9%BB%9E%E6%96%99"]},
        {"@type": "WebSite", "@id": f"{BASE}/#website", "url": f"{BASE}/",
         "name": "ppgs8903 Hub", "inLanguage": "en",
         "publisher": {"@id": f"{BASE}/#person"}},
        {"@type": "ProfilePage", "url": f"{BASE}/", "mainEntity": {"@id": f"{BASE}/#person"}}]}
    marquee_items = "".join(
        f'<span class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-primary-container"></span>{esc(p["name"])} · {esc(p["cat"])}</span><span class="opacity-30">/</span>'
        for p in PROJECTS)
    skill_items = "".join(
        f'<span class="flex items-center gap-2 font-button-md text-button-md text-text-secondary"><span class="material-symbols-outlined text-[20px] text-primary">check_circle</span>{esc(s)}</span>'
        for s in SKILLS)
    cards = "".join(f'<div class="snap-start shrink-0 w-[85%] sm:w-[46%] lg:w-[31.5%]">{project_card(p)}</div>' for p in PROJECTS)
    grid = "".join(project_card(p) for p in PROJECTS)
    posts = "".join(post_card(p) for p in POSTS[:3])
    def vid(t, u):
        vid_id = u.split("v=")[-1]
        return (f'<a class="lift block rounded-xl bg-surface-container-lowest border border-hairline overflow-hidden" href="{esc(u)}">'
                f'<span class="relative block"><img class="w-full h-44 object-cover" src="https://i.ytimg.com/vi/{vid_id}/hqdefault.jpg" alt="YouTube thumbnail: {esc(t)}" loading="lazy"/>'
                f'<span class="absolute inset-0 flex items-center justify-center"><span class="w-12 h-12 rounded-full bg-[#001e2b]/85 flex items-center justify-center"><span class="material-symbols-outlined text-primary-container text-[28px]">play_arrow</span></span></span></span>'
                f'<span class="block p-space-lg font-body-md text-body-md text-[#001e2b]">{esc(t)}</span></a>')
    vids = "".join(vid(t, u) for t, u in VIDEOS)
    skill_rows = "".join(
        f'<div class="flex items-center justify-between py-2 border-b border-hairline last:border-0"><span class="font-body-sm text-body-sm text-text-secondary">{esc(k)}</span><span class="font-button-md text-button-md text-[#001e2b]">{esc(v)}</span></div>'
        for k, v in [("AI coding agents", "Claude Code · Codex · MCP"),
                     ("Web stack", "TypeScript · React · Node.js"),
                     ("Backend & infra", "Java · Docker · Cloudflare"),
                     ("Projects collected", str(len(PROJECTS))),
                     ("Blog posts", str(len(POSTS)))])
    body = f"""
<section class="relative w-full overflow-hidden bg-surface-container-lowest pt-4 pb-12">
<div class="absolute inset-0 pointer-events-none opacity-40"><div class="absolute -top-32 right-10 w-[580px] h-[580px] rounded-full bg-gradient-to-br from-secondary-fixed/20 via-surface-feature/10 to-transparent blur-lg"></div><div class="absolute top-80 -left-20 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-primary-container/15 via-tertiary-fixed/15 to-transparent blur-lg"></div></div>
<div class="w-full max-w-[1280px] mx-auto px-gutter relative z-10">
<div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-feature shadow-sm mb-6"><span class="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span><span class="font-micro-uppercase text-micro-uppercase text-[#00684a] tracking-wider font-semibold">★ ppgs8903 · Personal Hub · Projects, Blog &amp; Videos</span></div>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
<div class="lg:col-span-7 flex flex-col space-y-6">
<h1 class="font-hero-display text-hero-display text-[#001e2b] tracking-tight">Building small products.<br/><span class="relative inline-block text-primary">Full-Stack Developer<svg class="absolute left-0 -bottom-2 w-full h-3 text-primary-container -z-10" fill="none" preserveAspectRatio="none" viewBox="0 0 260 12"><path d="M2 9.5C65 2.5 178 3 258 8" stroke="currentColor" stroke-linecap="round" stroke-width="6"></path></svg></span>, Game Maker, and YouTuber.</h1>
<p class="font-subtitle text-subtitle text-text-secondary leading-relaxed max-w-2xl">I ship games, browser extensions, an iPhone app, and a Traditional-Chinese YouTube channel, built with AI coding agents — Claude Code, Codex, and MCP — on TypeScript, Java, Docker, and Cloudflare. Everything lives here.</p>
<div class="flex flex-wrap items-center gap-4 pt-2">
<a class="relative overflow-hidden inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary-container text-on-tertiary-fixed font-button-md text-button-md shadow-[0_4px_16px_rgba(0,237,100,0.35)] hover:bg-[#00b545] active:bg-[#008c34] transition-all group" href="projects.html"><span class="relative z-10 flex items-center gap-2 font-bold">Explore all projects<span class="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span></span><div class="absolute inset-0 animate-shimmer pointer-events-none"></div></a>
<a class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest text-[#001e2b] font-button-md text-button-md shadow-sm hover:shadow-md hover:bg-surface-soft transition-all" href="blog.html"><span class="material-symbols-outlined text-[18px] text-primary">article</span><span>Read the blog</span></a>
</div>
<div class="pt-4 flex flex-wrap items-center gap-6 font-caption text-caption text-text-muted">
<div class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-primary">verified_user</span><span>Verified by screenshots and real runs</span></div>
<div class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-primary">bolt</span><span>Static HTML, fast everywhere</span></div>
</div>
</div>
<div class="lg:col-span-5"><div class="bg-surface-container-lowest rounded-xl border border-hairline shadow-[0px_12px_24px_-4px_rgba(0,30,43,0.12)] p-space-lg">
<div class="flex items-center justify-between mb-4"><span class="font-button-md text-button-md text-[#001e2b]">Builder Scorecard</span><span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#001e2b] text-[#00ed64] text-caption font-semibold">LIVE</span></div>
{skill_rows}
<img class="w-full mt-4 rounded-lg" src="https://github-stats-extended.vercel.app/api?username=ppgs8903&amp;show_icons=true&amp;bg_color=001e2b&amp;title_color=00ed64&amp;icon_color=00ed64&amp;text_color=ffffff&amp;border_color=001e2b&amp;disable_animations=true" alt="ppgs8903 GitHub stats card" loading="lazy"/>
</div></div>
</div></div></section>
<section class="w-full bg-[#001e2b] text-on-tertiary py-3 overflow-hidden shadow-inner"><div class="w-full overflow-hidden flex items-center"><div class="animate-marquee flex items-center gap-8 whitespace-nowrap text-caption font-caption text-tertiary-fixed">{marquee_items}{marquee_items}</div></div></section>
<section class="w-full bg-surface-subtle py-6 overflow-hidden"><div class="w-full overflow-hidden flex items-center"><div class="animate-marquee flex items-center gap-12 whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity">{skill_items}{skill_items}</div></div></section>
<section class="w-full py-14 bg-surface-container-lowest"><div class="w-full max-w-[1280px] mx-auto px-gutter">
{section_head("Featured Projects", "Carousel: every project, one swipe", "Games, extensions, an iPhone app, a showcase site, and a YouTube channel.")}
<div class="flex items-center justify-end gap-2 mb-4"><button id="car-prev" aria-label="Previous projects" class="w-10 h-10 rounded-full bg-surface-container-lowest border border-hairline-strong text-[#001e2b] flex items-center justify-center hover:bg-surface-soft transition-colors"><span class="material-symbols-outlined">arrow_back</span></button><button id="car-next" aria-label="Next projects" class="w-10 h-10 rounded-full bg-primary-container text-on-tertiary-fixed flex items-center justify-center hover:bg-[#00b545] transition-colors"><span class="material-symbols-outlined">arrow_forward</span></button></div>
<div id="carousel" class="carousel-track flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2">{cards}</div>
<div class="h-1.5 rounded-full bg-surface-soft mt-3 overflow-hidden"><div id="car-bar" class="h-full bg-primary-container rounded-full" style="width:12%"></div></div>
<script>const c=document.getElementById('carousel'),bar=document.getElementById('car-bar');const step=()=>c.clientWidth*0.8;document.getElementById('car-next').onclick=()=>c.scrollBy({{left:step(),behavior:'smooth'}});document.getElementById('car-prev').onclick=()=>c.scrollBy({{left:-step(),behavior:'smooth'}});c.onscroll=()=>{{const m=c.scrollWidth-c.clientWidth;bar.style.width=(12+88*(m?c.scrollLeft/m:0))+'%'}};let auto=setInterval(()=>{{if(c.scrollLeft>=c.scrollWidth-c.clientWidth-8)c.scrollTo({{left:0,behavior:'smooth'}});else c.scrollBy({{left:step(),behavior:'smooth'}})}},4200);c.onpointerenter=()=>clearInterval(auto);</script>
</div></section>
<section class="w-full py-10 bg-surface-subtle"><div class="w-full max-w-[1280px] mx-auto px-gutter"><div class="grid grid-cols-2 lg:grid-cols-4 gap-gutter text-center">
<div class="bg-surface-container-lowest border border-hairline rounded-xl py-6 px-4"><div class="font-heading-1 text-heading-1 text-primary">{len(PROJECTS)}</div><p class="font-body-sm text-body-sm text-text-secondary">Projects collected</p></div>
<div class="bg-surface-container-lowest border border-hairline rounded-xl py-6 px-4"><div class="font-heading-1 text-heading-1 text-primary">{len(POSTS)}</div><p class="font-body-sm text-body-sm text-text-secondary">Blog posts</p></div>
<div class="bg-surface-container-lowest border border-hairline rounded-xl py-6 px-4"><div class="font-heading-1 text-heading-1 text-primary">{len(SKILLS)}</div><p class="font-body-sm text-body-sm text-text-secondary">Skills in the stack</p></div>
<div class="bg-surface-container-lowest border border-hairline rounded-xl py-6 px-4"><div class="font-heading-1 text-heading-1 text-primary">1</div><p class="font-body-sm text-body-sm text-text-secondary">Hub for everything</p></div>
</div></div></section>
<section class="w-full py-14 bg-surface-container-lowest"><div class="w-full max-w-[1280px] mx-auto px-gutter">
{section_head("All Projects", "The full collection", "Each project keeps its own site; this hub is the index.")}
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{grid}</div>
</div></section>
<section class="w-full py-14 bg-surface-subtle"><div class="w-full max-w-[1280px] mx-auto px-gutter">
{section_head("Latest Blog Posts", "Notes on building with AI agents", "Real projects, real workflows, no invented numbers.")}
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">{posts}</div>
<div class="text-center mt-10"><a class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest text-[#001e2b] font-button-md text-button-md shadow-sm hover:shadow-md hover:bg-surface-soft transition-all" href="blog.html"><span>All blog posts</span><span class="material-symbols-outlined text-[18px] text-primary">arrow_forward</span></a></div>
</div></section>
<section class="w-full py-14 bg-surface-container-lowest"><div class="w-full max-w-[1280px] mx-auto px-gutter">
{section_head("YouTube · 世界有點料", "Latest videos", "Traditional-Chinese stories behind anime, games, and brands.")}
<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">{vids}</div>
</div></section>
<section class="w-full py-14 bg-surface-subtle"><div class="w-full max-w-[1280px] mx-auto px-gutter"><div class="rounded-xl bg-[#001e2b] px-gutter py-16 text-center relative overflow-hidden">
<h2 class="font-heading-1 text-heading-1 text-white max-w-2xl mx-auto">See everything in one place.</h2>
<p class="font-subtitle text-subtitle text-tertiary-fixed max-w-xl mx-auto mt-4">Projects, blog posts, and videos — collected, indexed, and kept current.</p>
<div class="flex flex-wrap justify-center gap-4 mt-8"><a class="relative overflow-hidden inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary-container text-on-tertiary-fixed font-button-md text-button-md shadow-[0_4px_16px_rgba(0,237,100,0.35)] hover:bg-[#00b545] transition-all" href="projects.html"><span class="relative z-10 font-bold">Browse projects</span><div class="absolute inset-0 animate-shimmer pointer-events-none"></div></a><a class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-transparent border border-tertiary-fixed-dim text-white font-button-md text-button-md hover:bg-white/10 transition-all" href="https://github.com/ppgs8903">GitHub profile</a></div>
</div></div></section>"""
    return head("ppgs8903 Hub | Full-Stack Developer, Game Maker, YouTuber",
                "Personal hub of ppgs8903: full-stack developer building games, browser extensions, an iPhone app, and a YouTube channel with AI coding agents Claude Code, Codex, and MCP. Projects, blog, and videos in one place.",
                "", person) + header("home") + body + footer()


def projects_page():
    ld = {"@context": "https://schema.org", "@type": "CollectionPage",
          "name": "Projects | ppgs8903 Hub", "url": f"{BASE}/projects.html",
          "hasPart": [{"@type": "CreativeWork", "name": p["name"], "url": p["url"],
                       "description": p["desc"]} for p in PROJECTS]}
    grid = "".join(project_card(p) for p in PROJECTS)
    body = f"""<section class="w-full py-14 bg-surface-container-lowest"><div class="w-full max-w-[1280px] mx-auto px-gutter">
{section_head("All Projects", "Every project, collected", "Games, browser extensions, an iPhone app, showcase sites, and a YouTube channel.")}
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{grid}</div>
</div></section>"""
    return head("Projects | ppgs8903 Hub — Games, Extensions, Apps, YouTube",
                "All projects by ppgs8903: POW! ARCADE, POW! FRUIT, PostLingo, md2x-articles, LogicOracly, Certfolio, 世界有點料 YouTube, and the creator topic radar.",
                "projects.html", ld) + header("projects") + body + footer()


def blog_page():
    ld = {"@context": "https://schema.org", "@type": "Blog", "name": "Blog | ppgs8903 Hub",
          "url": f"{BASE}/blog.html",
          "blogPost": [{"@type": "BlogPosting", "headline": p["title"],
                        "url": f"{BASE}/blog/{p['slug']}.html", "datePublished": p["date"]}
                       for p in POSTS]}
    grid = "".join(post_card(p) for p in POSTS)
    body = f"""<section class="w-full py-14 bg-surface-container-lowest"><div class="w-full max-w-[1280px] mx-auto px-gutter">
{section_head("Blog", "Notes on building with AI coding agents", "Claude Code, Codex, MCP, TypeScript, Java, Docker, and Cloudflare — from real projects.")}
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{grid}</div>
</div></section>"""
    return head("Blog | ppgs8903 Hub — AI Coding Agents, Claude Code, Codex, MCP",
                "Blog by ppgs8903 on AI coding agents, Claude Code, Codex, MCP, and shipping small products with TypeScript, Java, Docker, and Cloudflare.",
                "blog.html", ld) + header("blog") + body + footer()


def post_page(p):
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "headline": p["title"], "description": p["desc"],
         "datePublished": p["date"], "url": f"{BASE}/blog/{p['slug']}.html",
         "author": {"@type": "Person", "name": "ppgs8903", "url": f"{BASE}/"},
         "keywords": ", ".join(p["tags"])},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{BASE}/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": f"{BASE}/blog.html"},
            {"@type": "ListItem", "position": 3, "name": p["title"]}]}]}
    secs = "".join(
        f'<h2 class="font-heading-3 text-heading-3 text-[#001e2b] mt-10 mb-4">{esc(h)}</h2>' +
        "".join(f'<p class="font-body-md text-body-md text-text-secondary mb-4">{esc(t)}</p>' for t in paras)
        for h, paras in p["sections"])
    tags = "".join(f'<span class="px-2.5 py-0.5 rounded-full bg-surface-feature text-[#00684a] text-caption font-semibold">{esc(t)}</span>' for t in p["tags"])
    others = "".join(post_card(o, prefix="../") for o in POSTS if o["slug"] != p["slug"])[:0]
    rel = "".join(post_card(o, prefix="../") for o in [x for x in POSTS if x["slug"] != p["slug"]][:3])
    body = f"""<section class="w-full py-14 bg-surface-container-lowest"><article class="w-full max-w-[800px] mx-auto px-gutter">
<nav class="font-caption text-caption text-text-muted mb-6"><a class="hover:text-primary" href="../index.html">Home</a> / <a class="hover:text-primary" href="../blog.html">Blog</a> / <span class="text-[#001e2b]">{esc(p["title"])}</span></nav>
<h1 class="font-heading-1 text-heading-1 text-[#001e2b]">{esc(p["title"])}</h1>
<div class="flex flex-wrap items-center gap-3 mt-5"><time class="font-caption text-caption text-text-muted" datetime="{p["date"]}">{p["date"]}</time>{tags}</div>
<p class="font-subtitle text-subtitle text-text-secondary mt-6">{esc(p["desc"])}</p>
{secs}
<div class="mt-12 rounded-xl bg-surface-subtle border border-hairline p-space-lg flex flex-wrap items-center justify-between gap-4"><span class="font-body-md text-body-md text-[#001e2b]">More from the hub: projects, posts, and videos in one place.</span><a class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-container text-on-tertiary-fixed font-button-md text-button-md hover:bg-[#00b545] transition-all" href="../projects.html">Browse projects</a></div>
</article></section>
<section class="w-full py-16 bg-surface-subtle"><div class="w-full max-w-[1280px] mx-auto px-gutter">
{section_head("Keep Reading", "More blog posts")}
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">{rel}</div>
</div></section>"""
    return head(f"{p['title']} | ppgs8903 Hub", p["desc"], f"blog/{p['slug']}.html", ld,
                prefix="../") + header("blog", prefix="../") + body + footer(prefix="../")


def not_found():
    body = """<section class="w-full py-14 bg-surface-container-lowest"><div class="w-full max-w-[800px] mx-auto px-gutter text-center space-y-6">
<h1 class="font-heading-1 text-heading-1 text-[#001e2b]">Page not found</h1>
<p class="font-subtitle text-subtitle text-text-secondary">This page does not exist. Head back to the hub for projects, blog posts, and videos.</p>
<a class="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary-container text-on-tertiary-fixed font-button-md text-button-md hover:bg-[#00b545] transition-all" href="index.html">Back to hub</a>
</div></section>"""
    return head("404 | ppgs8903 Hub", "Page not found on ppgs8903 Hub.", "404.html",
                {"@context": "https://schema.org", "@type": "WebPage", "name": "404"}) \
        + header("") + body + footer()


def main():
    if os.path.isdir(SITE):
        shutil.rmtree(SITE)
    os.makedirs(os.path.join(SITE, "blog"))
    shutil.copytree(os.path.join(ROOT, "src", "assets"), os.path.join(SITE, "assets"))
    pages = {"index.html": index_page(), "projects.html": projects_page(),
             "blog.html": blog_page(), "404.html": not_found()}
    for p in POSTS:
        pages[f"blog/{p['slug']}.html"] = post_page(p)
    for rel, content in pages.items():
        fp = os.path.join(SITE, rel)
        os.makedirs(os.path.dirname(fp), exist_ok=True)
        open(fp, "w").write(content)
    open(os.path.join(SITE, ".nojekyll"), "w").write("")
    manifest = {"name": "ppgs8903 Hub", "short_name": "Hub", "start_url": "/hub/",
                "display": "standalone", "background_color": "#001e2b", "theme_color": "#001e2b",
                "icons": [{"src": "assets/icon-192.png", "sizes": "192x192", "type": "image/png"},
                          {"src": "assets/icon-512.png", "sizes": "512x512", "type": "image/png"}]}
    open(os.path.join(SITE, "manifest.webmanifest"), "w").write(json.dumps(manifest))
    urls = ["", "projects.html", "blog.html"] + [f"blog/{p['slug']}.html" for p in POSTS]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u in urls:
        sm.append(f"<url><loc>{BASE}/{u}</loc><changefreq>weekly</changefreq></url>")
    sm.append("</urlset>")
    open(os.path.join(SITE, "sitemap.xml"), "w").write("\n".join(sm))
    open(os.path.join(SITE, "robots.txt"), "w").write(
        f"User-agent: *\nAllow: /\nSitemap: {BASE}/sitemap.xml\n")
    llms = ["# ppgs8903 Hub", "",
            "> Personal hub of ppgs8903, Full-Stack Developer, Game Maker, and YouTuber. "
            "Projects, blog, and videos built with AI coding agents (Claude Code, Codex, MCP).",
            "", "## Projects"]
    llms += [f"- [{p['name']}]({p['url']}): {p['desc']}" for p in PROJECTS]
    llms += ["", "## Blog"]
    llms += [f"- [{p['title']}]({BASE}/blog/{p['slug']}.html): {p['desc']}" for p in POSTS]
    open(os.path.join(SITE, "llms.txt"), "w").write("\n".join(llms) + "\n")
    items = "".join(
        f"<item><title>{esc(p['title'])}</title><link>{BASE}/blog/{p['slug']}.html</link>"
        f"<guid>{BASE}/blog/{p['slug']}.html</guid><pubDate>{p['date']}</pubDate>"
        f"<description>{esc(p['desc'])}</description></item>" for p in POSTS)
    open(os.path.join(SITE, "rss.xml"), "w").write(
        '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>'
        f"<title>ppgs8903 Hub Blog</title><link>{BASE}/blog.html</link>"
        f"<description>AI coding agents and small products</description>{items}</channel></rss>")
    print("built", len(pages), "pages ->", SITE)


if __name__ == "__main__":
    main()
