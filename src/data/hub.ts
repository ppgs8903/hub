export const projects = [
  { name: 'POW! ARCADE', cat: 'Games', desc: 'A mini-game collection, led by the fruit-smashing POW! FRUIT.', url: 'https://ppgs8903.github.io/pow-arcade/', img: '/hub/assets/project-pow-arcade.jpg', alt: 'POW! ARCADE mini-game collection preview' },
  { name: 'POW! FRUIT', cat: 'Games', desc: 'The first game in POW! ARCADE: round-faced, candy-colored fruit smashing.', url: 'https://ppgs8903.github.io/pow-arcade/', img: '/hub/assets/project-pow-fruit.jpg', alt: 'POW! FRUIT cover: dark green gradient with the game name and tagline' },
  { name: 'PostLingo', cat: 'Browser extension', desc: 'A Chrome extension that translates Reddit posts in place — visible content only, no new tabs.', url: 'https://ppgs8903.github.io/postlingo/', img: '/hub/assets/project-postlingo.jpg', alt: 'PostLingo Reddit translation extension preview' },
  { name: 'md2x-articles', cat: 'Writing tool', desc: 'Import Markdown drafts into X Articles without re-doing formatting by hand.', url: 'https://ppgs8903.github.io/md2x-articles/', img: '/hub/assets/project-md2x.jpg', alt: 'md2x-articles editor screenshot showing Markdown editing and precheck' },
  { name: 'LogicOracly', cat: 'iPhone app', desc: 'An iPhone app for Chinese metaphysics, with an official site and PC console.', url: 'https://ppgs8903.github.io/LogicOraclyOrganizer/', img: '/hub/assets/project-logicoracly.jpg', alt: 'LogicOracly cover: dark green gradient with the app name' },
  { name: 'Certfolio', cat: 'Showcase site', desc: 'Certificates, websites, and a learning blog in one static showcase.', url: 'https://ppgs8903.github.io/certfolio/', img: '/hub/assets/project-certfolio.jpg', alt: 'Certfolio certificates and websites showcase preview' },
  { name: '世界有點料', cat: 'YouTube channel', desc: 'Traditional-Chinese videos about the stories behind anime, games, and brands.', url: 'https://www.youtube.com/@%E4%B8%96%E7%95%8C%E6%9C%89%E9%BB%9E%E6%96%99', img: '/hub/assets/project-youtube.jpg', alt: '世界有點料 YouTube thumbnail for the MapleStory episode' },
  { name: '创作者选题雷达', cat: 'Creator tool', desc: 'A free topic radar scanning Japanese YouTube and X trends for creators.', url: 'https://github.com/ppgs8903', img: '/hub/assets/project-radar.jpg', alt: 'Creator topic radar cover: dark green gradient with the tool name' },
  { name: 'Hub (this site)', cat: 'Personal hub', desc: 'This page: every project, blog post, and video collected in one place.', url: 'https://ppgs8903.github.io/hub/', img: '/hub/assets/project-hub.jpg', alt: 'ppgs8903 Hub cover: dark green gradient with the hub name' },
] as const

export type Post = { slug: string; title: string; desc: string; date: string; tags: string[]; sections: [string, string[]][] }
export const posts: Post[] = [
  { slug: 'ai-coding-agents-claude-code-codex-mcp-workflow', title: 'My AI Coding Agent Workflow: Claude Code, Codex, and MCP', desc: 'A full-stack developer workflow with AI coding agents: Claude Code and Codex for implementation, MCP for connecting tools, TypeScript, Java, Docker, and Cloudflare for shipping.', date: '2026-12-28', tags: ['AI coding agents', 'Claude Code', 'Codex', 'MCP'], sections: [
    ['Agents do implementation, I do direction', ['AI coding agents changed how I build small products. The split that works: I decide the product, the constraints, and what done looks like; the agent writes and revises code against that brief.', 'Verification stays human — rendered pages, screenshots, and real runs, not just a green build.']],
    ['MCP connects the tools', ['MCP (Model Context Protocol) is the protocol layer that lets an agent reach browsers, files, and APIs in a structured way. Instead of pasting context by hand, tools expose capabilities the agent can call, which keeps long tasks coherent.']],
    ['Shipping stack', ['TypeScript and React for web front ends. Java and Python where they fit the job. Docker and Kubernetes for repeatable environments. Cloudflare for DNS, CDN, and edge deployment.']],
  ]},
  { slug: 'md2x-articles-import-markdown-to-x', title: 'Importing Markdown into X Articles with md2x-articles', desc: 'How md2x-articles helps import Markdown drafts into X Articles: a small browser tool for writers who draft in Markdown and publish long-form posts on X.', date: '2026-12-28', tags: ['Markdown', 'X Articles', 'writing tool'], sections: [
    ['Why Markdown first', ['Writing long-form posts usually starts in a Markdown editor, but publishing them on X Articles means re-doing the formatting by hand. md2x-articles closes that gap: draft in Markdown, then import instead of copy-pasting and fixing headings, lists, and links one by one.', 'Markdown keeps the source portable. The same draft can become a blog post, a README, or an X Article.']],
    ['What the tool does', ['It reads a Markdown draft and maps headings, lists, quotes, and links to the X Articles editor, keeps the workflow in the browser, and never auto-publishes: the final review and publish click stay with the author.']],
  ]},
  { slug: 'postlingo-translate-reddit-in-place', title: 'PostLingo: Translating Reddit Posts in Place', desc: 'PostLingo is a Chrome extension that translates Reddit posts inline, in place, without opening new tabs or calling the Reddit API.', date: '2026-12-28', tags: ['Chrome extension', 'Reddit', 'translation'], sections: [
    ['Design rules', ['Visible content only: PostLingo translates what is on the page. It does not call the Reddit API and does not read hidden or spoiler text.', 'No new tabs: translation happens inline, so the reading flow never breaks. If you bring your own AI provider, the key is stored locally in your browser.']],
    ['Why build it', ['Reading Reddit in a second language usually means copying text into a translator tab and losing your place. A translator that respects the page layout removes friction dozens of times a day.']],
  ]},
  { slug: 'pow-arcade-mini-game-collection', title: 'POW! ARCADE: Building a Mini-Game Collection', desc: 'POW! ARCADE is a mini-game collection led by POW! FRUIT, built as an original, candy-colored arcade with algorithmic difficulty.', date: '2026-12-28', tags: ['games', 'POW! ARCADE', 'POW! FRUIT'], sections: [
    ['One collection, many small games', ['POW! ARCADE collects small games under one roof instead of shipping each one alone. POW! FRUIT, the first featured game, sets the tone: a round-faced character, candy colors, and motion-driven feedback.']],
    ['Design rules', ['Effects never cover the hit area. Difficulty is algorithmic, so runs stay tense without hand-tuned walls. The site promotes the collection itself, with promo media from real rendering.']],
  ]},
  { slug: 'logicoracly-iphone-app-and-console', title: 'LogicOracly: an iPhone App with a PC Console', desc: 'LogicOracly is an iPhone app for Chinese metaphysics, with an official site and a PC console that copies the app components.', date: '2026-12-28', tags: ['iPhone app', 'LogicOracly'], sections: [
    ['App first, console second', ['LogicOracly runs on iPhone. The PC console exists for a bigger screen, and it copies the app web components directly instead of reinventing them — top tabs, no bottom bar, no glow effects.']],
    ['One source of truth', ['The official site, the console, and the app describe the same product. Anything uncertain — versions, platform support — gets confirmed before it is written anywhere public.']],
  ]},
  { slug: 'certfolio-static-showcase-tanstack-start', title: 'Certfolio: a Static Showcase with TanStack Start', desc: 'Certfolio collects certificates, websites, and a blog as a statically prerendered TanStack Start site with Magic UI and shadcn/ui.', date: '2026-12-28', tags: ['TanStack Start', 'Magic UI', 'SEO'], sections: [
    ['Static, prerendered, real paths', ['Certfolio is built with TanStack Start static prerendering: every route is a real HTML page, which keeps SEO and GEO simple — semantic markup, per-page meta, sitemap, robots, and llms.txt.']],
    ['Template effects, not invented ones', ['The hero, marquee, and carousel follow Magic UI templates as-is, with shadcn/ui components and a Vercel DESIGN.md theme. This hub reuses the same architecture with a green style.']],
  ]},
  { slug: 'youtube-behind-the-scenes-storytelling', title: 'Making 世界有點料: Behind-the-Scenes Storytelling', desc: '世界有點料 is a Traditional-Chinese YouTube channel telling the stories behind anime, games, and brands, produced with AI tools.', date: '2026-12-28', tags: ['YouTube', 'video', 'storytelling'], sections: [
    ['The question, not the plot', ['Each episode starts from a question — why a classic nearly got cancelled, how a toy company nearly went bankrupt — and spends most of its time behind the scenes rather than retelling the plot.']],
    ['AI as production tool', ['Scripting, narration, music, and editing use AI tools, but the angle, structure, and verification stay human. Every frame needs a real base image; no slide-like cards.']],
  ]},
  { slug: 'creator-topic-radar-japan-trends', title: '创作者选题雷达: Scanning Japan Trends for Topics', desc: 'A free creator topic radar that scans Japanese YouTube and X trends daily, with real counts, source links, and adaptation angles.', date: '2026-12-28', tags: ['creator tool', 'trends', 'YouTube'], sections: [
    ['Real counts, source links', ['The radar refreshes daily with trending topics from Japanese YouTube and X. Every entry carries real view counts and a source link, plus why it is hot and how it could be adapted.']],
    ['Free and simple', ['It is a single free page: no registration, no paywall. Favorites are saved locally so a topic shortlist survives between sessions.']],
  ]},
  { slug: 'hub-architecture-tanstack-magic-ui', title: 'This Hub: TanStack Start, Magic UI, and Green', desc: 'How this hub is built: the Certfolio architecture — TanStack Start prerender, React, shadcn/ui, Magic UI marquee and carousel — restyled green.', date: '2026-12-28', tags: ['TanStack Start', 'Magic UI', 'architecture'], sections: [
    ['Same architecture, different style', ['This hub copies the Certfolio stack: TanStack Start static prerender, React, shadcn/ui, Magic UI components (marquee, bento grid, magic card, border beam, blur fade), React Bits BlurText, Zustand, and i18n. The style is restyled: light background with a green theme.']],
    ['SEO and GEO by construction', ['Every page is prerendered HTML with its own title, description, canonical, Open Graph, and JSON-LD. A sitemap, robots.txt, llms.txt, and RSS feed ship alongside, and projects and posts interlink.']],
  ]},
]
export const videos = [
  ['《楓之谷》經典版開服就封2萬，外掛為什麼20年殺不死？', 'https://www.youtube.com/watch?v=jVDVmvBVB2w'],
  ['《海賊王》導演怒了：不要用AI做還沒播的動畫', 'https://www.youtube.com/watch?v=6leXreThgD8'],
  ['《美少女戰士》差點被腰斬，卻救了東映', 'https://www.youtube.com/watch?v=Cla6ZbcqTJI'],
] as const
