import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
export const languages = [
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
  { code: 'zh', label: '中文' },
] as const
const en = { nav:{home:'Home',projects:'Projects',blog:'Blog',certificates:'Certificates'}, hero:{title:'Everything I build, in one place.',sub:'Full-Stack Developer, Game Maker, and YouTuber — building small products with AI coding agents such as Claude Code and Codex, connecting tools through MCP.',ctaProjects:'View projects',ctaBlog:'Read the blog'}, sections:{featured:'Featured projects',featuredDesc:'Games, extensions, apps, sites, and a YouTube channel — swipe through the highlights.',all:'All projects',blog:'From the blog',videos:'Latest videos',skills:'AI stack and tools'}, footer:{tagline:'Projects, blog, and videos collected in one place.',explore:'Explore',sites:'Projects',legal:'Legal',privacy:'Privacy Policy',terms:'Terms of Use',rights:'Static site. No tracking, no accounts.'} }
const ja = { nav:{home:'ホーム',projects:'プロジェクト',blog:'ブログ',certificates:'証明書'}, hero:{title:'作ったもの、全部ここに。',sub:'フルスタック開発者・ゲーム制作者・YouTuber。Claude CodeやCodexなどのAIコーディングエージェントと小さなプロダクトを作っています。',ctaProjects:'プロジェクトを見る',ctaBlog:'ブログを読む'}, sections:{featured:'注目のプロジェクト',featuredDesc:'ゲーム、拡張機能、アプリ、サイト、YouTubeチャンネル。',all:'すべてのプロジェクト',blog:'ブログから',videos:'最新の動画',skills:'AIスタックとツール'}, footer:{tagline:'プロジェクト、ブログ、動画を一か所に。',explore:'探索',sites:'プロジェクト',legal:'法的情報',privacy:'プライバシーポリシー',terms:'利用規約',rights:'静的サイト。トラッキングなし。'} }
const zh = { nav:{home:'首頁',projects:'項目',blog:'博客',certificates:'證書'}, hero:{title:'我做的東西，都在這裡。',sub:'全棧開發、遊戲製作者、YouTuber。用 Claude Code、Codex 等 AI coding agents 做小產品，用 MCP 連接工具。',ctaProjects:'看項目',ctaBlog:'讀博客'}, sections:{featured:'精選項目',featuredDesc:'遊戲、擴展、App、網站和 YouTube 頻道，滑動查看。',all:'全部項目',blog:'博客文章',videos:'最新視頻',skills:'AI 技能與工具'}, footer:{tagline:'項目、博客、視頻收集在一處。',explore:'探索',sites:'項目',legal:'法律',privacy:'隱私政策',terms:'使用條款',rights:'靜態站點，無追蹤，無帳號。'} }
void i18n.use(initReactI18next).init({ lng:'en', fallbackLng:'en', interpolation:{escapeValue:false}, resources:{ en:{translation:en}, ja:{translation:ja}, zh:{translation:zh} } })
export default i18n
