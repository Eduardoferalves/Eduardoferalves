#!/usr/bin/env node
/**
 * Custom SVG Design System Generator for Eduardo Fernandes Alves' GitHub Profile README.
 * Zero external runtime dependencies — produces self-contained, GitHub-safe Dark & Light SVGs.
 *
 * Usage: node scripts/generate-assets.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";

const THEMES = {
  dark: {
    mode: 'dark',
    cardTop: '#131a26',
    cardBottom: '#0d121b',
    cardSolid: '#0f1520',
    surfaceElevated: '#161f2e',
    pillBg: '#121926',
    pillBorder: '#243044',
    border: '#222d3f',
    borderSubtle: '#1a2333',
    accent: '#38bdf8',
    accentDeep: '#0ea5e9',
    accentSoft: 'rgba(56, 189, 248, 0.11)',
    accentBorder: 'rgba(56, 189, 248, 0.30)',
    emerald: '#34d399',
    emeraldSoft: 'rgba(52, 211, 153, 0.11)',
    emeraldBorder: 'rgba(52, 211, 153, 0.30)',
    indigo: '#818cf8',
    indigoSoft: 'rgba(129, 140, 248, 0.12)',
    indigoBorder: 'rgba(129, 140, 248, 0.30)',
    textPrimary: '#f0f6fc',
    textSecondary: '#94a3b8',
    textBody: '#cbd5e1',
    textMuted: '#6e7b8f',
    dotGrid: '#475569',
    dotOpacity: '0.22',
    glowOpacity: '0.16',
    specularColor: '#38bdf8',
    specularOpacity: '0.55',
    watermark: 'rgba(148, 163, 184, 0.08)',
    tagBg: '#141c2a',
    tagBorder: '#243145',
    tagText: '#cbd5e1',
    monogramBg: '#162235',
    monogramBorder: '#293c59',
    monogramText: '#38bdf8',
    ctaPrimaryBgTop: '#12263a',
    ctaPrimaryBgBottom: '#0e1d2e',
    ctaPrimaryBorder: '#285578',
    ctaBgTop: '#151c29',
    ctaBgBottom: '#101621',
    ctaBorder: '#263245',
    terminalBg: '#080c13',
    terminalBar: '#0d131f',
    terminalBorder: '#1f2b3d',
  },
  light: {
    mode: 'light',
    cardTop: '#ffffff',
    cardBottom: '#f6f9fc',
    cardSolid: '#fafcff',
    surfaceElevated: '#ffffff',
    pillBg: '#ffffff',
    pillBorder: '#dce4ef',
    border: '#d6e0ec',
    borderSubtle: '#e5ecf4',
    accent: '#0284c7',
    accentDeep: '#0369a1',
    accentSoft: 'rgba(2, 132, 199, 0.08)',
    accentBorder: 'rgba(2, 132, 199, 0.25)',
    emerald: '#059669',
    emeraldSoft: 'rgba(5, 150, 105, 0.09)',
    emeraldBorder: 'rgba(5, 150, 105, 0.28)',
    indigo: '#4f46e5',
    indigoSoft: 'rgba(79, 70, 229, 0.08)',
    indigoBorder: 'rgba(79, 70, 229, 0.24)',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textBody: '#334155',
    textMuted: '#64748b',
    dotGrid: '#94a3b8',
    dotOpacity: '0.24',
    glowOpacity: '0.11',
    specularColor: '#0284c7',
    specularOpacity: '0.45',
    watermark: 'rgba(15, 23, 42, 0.06)',
    tagBg: '#f1f5f9',
    tagBorder: '#d8e1ec',
    tagText: '#334155',
    monogramBg: '#e0f2fe',
    monogramBorder: '#bae6fd',
    monogramText: '#0369a1',
    ctaPrimaryBgTop: '#f0f9ff',
    ctaPrimaryBgBottom: '#e0f2fe',
    ctaPrimaryBorder: '#7dd3fc',
    ctaBgTop: '#ffffff',
    ctaBgBottom: '#f8fafc',
    ctaBorder: '#cbd5e1',
    terminalBg: '#0c1220',
    terminalBar: '#121a2d',
    terminalBorder: '#1e293b',
  },
};

// Official vector paths (Simple Icons / Devicon / MDI / Codicon) + Lucide-style UI vectors
const BRAND_ICONS = {
  php: {
    vb: 24,
    dark: '#8b93d6',
    light: '#5b61a8',
    d: 'M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z',
  },
  cakephp: {
    vb: 24,
    dark: '#f87171',
    light: '#d33c43',
    d: 'M0 13.875v3.745c0 2.067 5.37 3.743 12 3.743V17.62c-6.63 0-12-1.68-12-3.743v-.002zm21.384 2.333L12 13.875v3.745l9.384 2.333C23.02 19.313 24 18.503 24 17.62v-3.745c0 .882-.98 1.692-2.616 2.333zM12 10.133v3.742c-6.627 0-12-1.677-12-3.744V6.38c0-2.064 5.37-3.743 12-3.743 6.625 0 12 1.68 12 3.744v3.75c0 .883-.98 1.69-2.616 2.334L12 10.13v.003z',
  },
  python: {
    vb: 24,
    dark: '#60a5fa',
    light: '#2b6cb0',
    d: 'M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z',
  },
  flask: {
    vb: 24,
    dark: '#38bdf8',
    light: '#0f172a',
    d: 'M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.35 19.35 0 0 1-1.81-2.83l8.24-3.689Zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178 2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.302.302 0 0 1 .342.086l.748-.288a.306.306 0 0 1 .341.086l.583.89Z',
  },
  javascript: {
    vb: 24,
    dark: '#facc15',
    light: '#ca8a04',
    d: 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z',
  },
  typescript: {
    vb: 24,
    dark: '#38bdf8',
    light: '#2563eb',
    d: 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z',
  },
  html5: {
    vb: 24,
    dark: '#fb923c',
    light: '#e34f26',
    d: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z',
  },
  css3: {
    vb: 128,
    dark: '#38bdf8',
    light: '#1572b6',
    d: 'm8.76 1l10.055 112.883l45.118 12.58l45.244-12.626L119.24 1zm89.591 25.862l-3.347 37.605l.01.203l-.014.467v-.004l-2.378 26.294l-.262 2.336L64 101.607v.001l-.022.019l-28.311-7.888L33.75 72h13.883l.985 11.054l15.386 4.17l-.004.008v-.002l15.443-4.229L81.075 65H48.792l-.277-3.043l-.631-7.129L47.553 51h34.749l1.264-14H30.64l-.277-3.041l-.63-7.131L29.401 23h69.281z',
  },
  jquery: {
    vb: 24,
    dark: '#38bdf8',
    light: '#0769ad',
    d: 'M1.525 5.87c-2.126 3.054-1.862 7.026-.237 10.269.037.079.078.154.118.229.023.052.049.1.077.15.013.027.031.056.047.082.026.052.054.102.081.152l.157.266c.03.049.057.097.09.146.056.094.12.187.178.281.026.04.05.078.079.117a6.368 6.368 0 00.31.445c.078.107.156.211.24.315.027.038.058.076.086.115l.22.269c.028.03.055.067.084.099.098.118.202.233.306.35l.005.006a3.134 3.134 0 00.425.44c.08.083.16.165.245.245l.101.097c.111.105.223.209.34.309.002 0 .003.002.005.003l.057.05c.102.089.205.178.31.26l.125.105c.085.068.174.133.26.2l.137.105c.093.07.192.139.287.207.035.025.07.05.106.073l.03.023.28.185.12.08c.148.094.294.184.44.272.041.02.084.044.123.068.108.062.22.125.329.183.06.034.122.063.184.094.075.042.153.083.234.125a.324.324 0 01.056.023c.033.015.064.031.096.047.12.06.245.118.375.175.024.01.05.02.076.034.144.063.289.123.438.182.034.01.07.027.105.04.135.051.274.103.411.152l.05.018c.154.052.305.102.46.15.036.01.073.023.111.033.16.048.314.105.474.137 10.273 1.872 13.258-6.177 13.258-6.177-2.508 3.266-6.958 4.127-11.174 3.169-.156-.036-.312-.086-.47-.132a13.539 13.539 0 01-.567-.182l-.062-.024c-.136-.046-.267-.097-.4-.148a1.615 1.615 0 00-.11-.04c-.148-.06-.29-.121-.433-.184-.031-.01-.057-.024-.088-.036a23.44 23.44 0 01-.362-.17 1.485 1.485 0 01-.106-.052c-.094-.044-.188-.095-.28-.143a3.947 3.947 0 01-.187-.096c-.114-.06-.227-.125-.34-.187-.034-.024-.073-.044-.112-.066a15.922 15.922 0 01-.439-.27 2.107 2.107 0 01-.118-.078 6.01 6.01 0 01-.312-.207c-.035-.023-.067-.048-.103-.073a9.553 9.553 0 01-.295-.212c-.042-.034-.087-.066-.132-.1-.088-.07-.177-.135-.265-.208l-.118-.095a10.593 10.593 0 01-.335-.28.258.258 0 00-.037-.031l-.347-.316-.1-.094c-.082-.084-.166-.164-.25-.246l-.098-.1a9.081 9.081 0 01-.309-.323l-.015-.016c-.106-.116-.21-.235-.313-.355-.027-.03-.053-.064-.08-.097l-.227-.277a21.275 21.275 0 01-.34-.449C2.152 11.79 1.306 7.384 3.177 3.771m4.943-.473c-1.54 2.211-1.454 5.169-.254 7.508a9.111 9.111 0 00.678 1.133c.23.33.484.721.793.988.107.122.223.24.344.36l.09.09c.114.11.232.217.35.325l.016.013a9.867 9.867 0 00.414.342c.034.023.063.05.096.073.14.108.282.212.428.316l.015.009c.062.045.128.086.198.13.028.018.06.042.09.06.106.068.21.132.318.197.017.007.032.016.048.023.09.055.188.108.282.157.033.02.065.035.1.054.066.033.132.068.197.102l.032.014c.135.067.273.129.408.19.034.014.063.025.092.039.111.048.224.094.336.137.05.017.097.037.144.052.102.038.21.073.31.108l.14.045c.147.045.295.104.449.13C22.164 17.206 24 11.098 24 11.098c-1.653 2.38-4.852 3.513-8.261 2.628a8.04 8.04 0 01-.449-.13c-.048-.014-.09-.029-.136-.043-.104-.036-.211-.07-.312-.109l-.144-.054c-.113-.045-.227-.087-.336-.135-.034-.015-.065-.025-.091-.04-.14-.063-.281-.125-.418-.192l-.206-.107-.119-.06a5.673 5.673 0 01-.265-.15.62.62 0 01-.062-.035c-.106-.066-.217-.13-.318-.198-.034-.019-.065-.042-.097-.062l-.208-.136c-.144-.1-.285-.208-.428-.313-.032-.029-.063-.053-.094-.079-1.499-1.178-2.681-2.79-3.242-4.613-.59-1.897-.46-4.023.56-5.75m4.292-.147c-.909 1.334-.996 2.99-.37 4.46.665 1.563 2.024 2.79 3.608 3.37.065.025.128.046.196.07l.088.027c.092.03.185.063.28.084 4.381.845 5.567-2.25 5.886-2.704-1.043 1.498-2.792 1.857-4.938 1.335a4.85 4.85 0 01-.516-.16 6.352 6.352 0 01-.618-.254 6.53 6.53 0 01-1.082-.66c-1.922-1.457-3.113-4.236-1.859-6.5',
  },
  mysql: {
    vb: 24,
    dark: '#38bdf8',
    light: '#0369a1',
    d: 'M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z',
  },
  playwright: {
    vb: 128,
    dark: '#4ade80',
    light: '#16a34a',
    d: 'm72.086 86.132l-.594-.144c-13.125-3.844-15.15-14.311-15.15-14.311l18.182 5.082L84.15 39.77l-.116-.031c-11.807-3.162-19.64-8.692-22.744-11.292c-4.4-3.685-6.335-6.246-8.24-2.372c-1.682 3.417-3.836 8.977-5.92 16.762c-4.516 16.857-7.892 52.429 20.027 59.914l.572.129zm-18.807-30.85s4.4-6.843 11.862-4.722c7.467 2.121 8.045 10.376 8.045 10.376zm-8.517 23.451L31.787 82.41s1.41-8.029 10.968-11.212l-7.347-27.573l-.635.193c-9.111 2.457-16.476 1.805-19.55 1.273c-4.357-.751-6.636-1.708-6.422 1.606c.186 2.923.882 7.454 2.477 13.44c3.45 12.961 14.854 37.937 36.405 32.132l.635-.199zM19.548 60.315l15.316-4.035s-.446 5.892-6.188 7.405c-5.743 1.512-9.128-3.371-9.128-3.371zm89.824-18.979c-3.981.698-13.532 1.567-25.336-1.596c-11.807-3.162-19.64-8.692-22.744-11.292c-4.4-3.685-6.335-6.246-8.24-2.372c-1.684 3.417-3.837 8.977-5.921 16.762c-4.516 16.857-7.892 52.429 20.027 59.914c27.912 7.479 42.772-25.017 47.289-41.875c2.084-7.783 2.998-13.676 3.25-17.476c.287-4.305-2.67-3.055-8.324-2.064zM53.28 55.282s4.4-6.843 11.862-4.722c7.467 2.121 8.045 10.376 8.045 10.376zm18.215 30.706c-13.125-3.845-15.15-14.311-15.15-14.311l35.259 9.858c0-.002-7.117 8.25-20.109 4.453m12.466-21.51s4.394-6.838 11.854-4.711c7.46 2.124 8.048 10.379 8.048 10.379zM51.732 83.935v-7.179l-19.945 5.656s1.474-8.563 11.876-11.514c3.155-.894 5.846-.888 8.069-.459V40.995h9.987c-1.087-3.36-2.139-5.947-3.023-7.744c-1.461-2.975-2.96-1.003-6.361 1.842c-2.396 2.001-8.45 6.271-17.561 8.726c-9.111 2.457-16.476 1.805-19.55 1.273c-4.357-.752-6.636-1.708-6.422 1.605c.186 2.923.882 7.455 2.477 13.44c3.45 12.962 14.854 37.937 36.405 32.132c5.629-1.517 9.603-4.515 12.357-8.336h-8.309Zm-32.185-23.62l15.316-4.035s-.446 5.892-6.188 7.405c-5.743 1.512-9.128-3.371-9.128-3.371z',
  },
  git: {
    vb: 24,
    dark: '#fb7185',
    light: '#e04f33',
    d: 'M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z',
  },
  github: {
    vb: 24,
    dark: '#f0f6fc',
    light: '#0f172a',
    d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  azuredevops: {
    vb: 16,
    dark: '#38bdf8',
    light: '#0078d7',
    d: 'M15 3.622v8.512L11.5 15l-5.425-1.975v1.957l-3.071-4.01l8.951.698V4.006zm-2.984.428L6.994 1v2.001L2.383 4.356L1 6.13v4.029l1.978.874V5.868z',
  },
  jira: {
    vb: 24,
    dark: '#60a5fa',
    light: '#0052cc',
    d: 'M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z',
  },
  postman: {
    vb: 24,
    dark: '#fb923c',
    light: '#ea580c',
    d: 'M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-4.863 4.861l4.44-4.44a.62.62 0 1 1 .847.903l-4.699 4.125-.588-.588zm.33.694l-1.1.238a.06.06 0 0 1-.067-.032.06.06 0 0 1 .01-.073l.645-.645.512.512zm-2.803-.459l1.172-1.172.879.878-1.979.426a.074.074 0 0 1-.085-.039.072.072 0 0 1 .013-.093zm-3.646 6.058a.076.076 0 0 1-.069-.083.077.077 0 0 1 .022-.046h.002l.946-.946 1.222 1.222-2.123-.147zm2.425-1.256a.228.228 0 0 0-.117.256l.203.865a.125.125 0 0 1-.211.117h-.003l-.934-.934-.294-.295 3.762-3.758 1.82-.393.874.874c-1.255 1.102-2.971 2.201-5.1 3.268zm5.279-3.428h-.002l-.839-.839 4.699-4.125a.952.952 0 0 0 .119-.127c-.148 1.345-2.029 3.245-3.977 5.091zm3.657-6.46l-.003-.002a1.822 1.822 0 0 1 2.459-2.684l-1.61 1.613a.119.119 0 0 0 0 .169l1.247 1.247a1.817 1.817 0 0 1-2.093-.343zm2.578 0a1.714 1.714 0 0 1-.271.218h-.001l-1.207-1.207 1.533-1.533c.661.72.637 1.832-.054 2.522z',
  },
  supabase: {
    vb: 24,
    dark: '#34d399',
    light: '#059669',
    d: 'M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z',
  },
  linkedin: {
    vb: 24,
    dark: '#38bdf8',
    light: '#0a66c2',
    d: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z',
  },
  gmail: {
    vb: 24,
    dark: '#f87171',
    light: '#dc2626',
    d: 'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z',
  },
};

// Crisp Lucide-style 24x24 stroke icons for technical concepts & UI
function strokeIcon(name, x, y, size, color, strokeWidth = 1.9) {
  const scale = size / 24;
  const shapes = {
    code: `<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>`,
    shieldCheck: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>`,
    checkCircle: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`,
    layers: `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
    database: `<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>`,
    arrowUpRight: `<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>`,
    ajax: `<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>`,
    pdo: `<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/>`,
    sql: `<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>`,
  };
  return `<g transform="translate(${x}, ${y}) scale(${scale.toFixed(4)})" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</g>`;
}

function brandIcon(key, x, y, size, mode) {
  const icon = BRAND_ICONS[key];
  const color = mode === 'dark' ? icon.dark : icon.light;
  const scale = size / icon.vb;
  return `<g transform="translate(${x}, ${y}) scale(${scale.toFixed(4)})"><path fill="${color}" d="${icon.d}"/></g>`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sectionHeader(t, num, label, rightLabel = '') {
  const safeLabel = escapeXml(label);
  const safeRight = escapeXml(rightLabel);
  const lineStart = Math.round(48 + label.length * 7.8 + 16);
  const lineEnd = rightLabel ? Math.round(878 - rightLabel.length * 7.3 - 18) : 878;
  return `
    <g>
      <text x="2" y="15" font-family="${FONT_MONO}" font-size="11" font-weight="600" letter-spacing="1.4" fill="${t.accent}">${num}</text>
      <text x="26" y="15" font-family="${FONT_MONO}" font-size="11" font-weight="600" letter-spacing="1.4" fill="${t.textMuted}">//</text>
      <text x="48" y="15" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="1.3" fill="${t.textSecondary}">${safeLabel}</text>
      <line x1="${lineStart}" y1="11.5" x2="${lineEnd}" y2="11.5" stroke="${t.border}" stroke-width="1"/>
      ${rightLabel ? `<text x="878" y="15" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" font-weight="500" letter-spacing="0.8" fill="${t.textMuted}">${safeRight}</text>` : ''}
    </g>`;
}

/**
 * 1. HERO — Architectural Command Header (880 x 304)
 */
function buildHero(t) {
  const W = 880;
  const H = 304;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eduardo Fernandes Alves — Software Developer, Web Engineering &amp; Quality-First Development">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <radialGradient id="heroGlow" cx="76%" cy="18%" r="54%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="${t.glowOpacity}"/>
      <stop offset="55%" stop-color="${t.indigo}" stop-opacity="${t.mode === 'dark' ? '0.05' : '0.03'}"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="gridFade" cx="55%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <mask id="gridMask">
      <rect width="${W}" height="${H}" fill="url(#gridFade)"/>
    </mask>
    <pattern id="dotPattern" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1" fill="${t.dotGrid}" opacity="${t.dotOpacity}"/>
    </pattern>
    <linearGradient id="topSpecular" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.specularColor}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.specularColor}" stop-opacity="${t.specularOpacity}"/>
      <stop offset="100%" stop-color="${t.specularColor}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="termTopGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
      <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="heroClip">
      <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18"/>
    </clipPath>
    <clipPath id="termClip">
      <rect x="526" y="72" width="326" height="206" rx="12"/>
    </clipPath>
  </defs>

  <style>
    .pulse-dot { animation: pulse 2.6s ease-in-out infinite; transform-origin: 41px 31px; }
    .pulse-ring { animation: ring 2.6s ease-out infinite; transform-origin: 41px 31px; }
    .cursor { animation: blink 1.15s steps(1, end) infinite; }
    .shimmer { animation: sweep 7s ease-in-out infinite; }
    .term-dot { animation: pulse 2.2s ease-in-out infinite; }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.45; }
    }
    @keyframes ring {
      0% { opacity: 0.65; transform: scale(0.9); }
      70%, 100% { opacity: 0; transform: scale(2.2); }
    }
    @keyframes blink {
      0%, 52% { opacity: 1; }
      53%, 100% { opacity: 0; }
    }
    @keyframes sweep {
      0%, 100% { transform: translateX(-140px); opacity: 0.35; }
      50% { transform: translateX(140px); opacity: 0.9; }
    }
    @media (prefers-reduced-motion: reduce) {
      .pulse-dot, .pulse-ring, .cursor, .shimmer, .term-dot { animation: none; }
    }
  </style>

  <!-- Main Card Base -->
  <g clip-path="url(#heroClip)">
    <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="url(#heroBg)"/>
    <rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="url(#dotPattern)" mask="url(#gridMask)"/>
    <rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="url(#heroGlow)"/>
    <rect class="shimmer" x="210" y="1" width="460" height="2" fill="url(#topSpecular)"/>
  </g>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="none" stroke="${t.border}" stroke-width="1"/>

  <!-- Top Chrome Status Bar -->
  <g>
    <rect x="28" y="19" width="274" height="24" rx="12" fill="${t.emeraldSoft}" stroke="${t.emeraldBorder}" stroke-width="1"/>
    <circle class="pulse-ring" cx="41" cy="31" r="4.5" fill="none" stroke="${t.emerald}" stroke-width="1.2"/>
    <circle class="pulse-dot" cx="41" cy="31" r="3.4" fill="${t.emerald}"/>
    <text x="53" y="34.7" font-family="${FONT_MONO}" font-size="10.2" font-weight="600" letter-spacing="0.6" fill="${t.emerald}">ACTIVE</text>
    <text x="98" y="34.7" font-family="${FONT_MONO}" font-size="10.2" fill="${t.textMuted}">·</text>
    <text x="109" y="34.7" font-family="${FONT_MONO}" font-size="10.2" font-weight="500" letter-spacing="0.35" fill="${t.textSecondary}">DUAL DEV TRACK · BRASÍLIA, DF</text>

    <text x="852" y="34.5" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" font-weight="500" letter-spacing="0.4" fill="${t.textMuted}">ADS · CEUB '27   /   @Eduardoferalves</text>
    <line x1="28" y1="56" x2="852" y2="56" stroke="${t.borderSubtle}" stroke-width="1"/>
  </g>

  <!-- Left Editorial Identity -->
  <g>
    <text x="30" y="88" font-family="${FONT_MONO}" font-size="11" font-weight="700" letter-spacing="1.6" fill="${t.accent}">SOFTWARE DEVELOPER  //  WEB ENGINEERING</text>

    <text x="30" y="129" font-family="${FONT_SANS}" font-size="34" font-weight="800" letter-spacing="-0.8" fill="${t.textPrimary}">Eduardo Fernandes Alves</text>

    <text x="30" y="160" font-family="${FONT_SANS}" font-size="14.5" fill="${t.textSecondary}">
      Construindo aplicações web em <tspan font-weight="600" fill="${t.textPrimary}">MVC</tspan>, <tspan font-weight="600" fill="${t.textPrimary}">APIs RESTful</tspan> e bancos
    </text>
    <text x="30" y="182" font-family="${FONT_SANS}" font-size="14.5" fill="${t.textSecondary}">
      relacionais com foco em <tspan font-weight="600" fill="${t.textPrimary}">POO</tspan>, <tspan font-weight="600" fill="${t.textPrimary}">AppSec (XSS)</tspan> e <tspan font-weight="600" fill="${t.textPrimary}">Playwright E2E</tspan>.
    </text>

    <!-- Informational Engineering Chips (distinct from clickable CTAs) -->
    <g transform="translate(30, 206)">
      <rect x="0" y="0" width="114" height="29" rx="8" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      ${strokeIcon('code', 11, 7.5, 14, t.accent, 2)}
      <text x="31" y="18.5" font-family="${FONT_MONO}" font-size="10.8" font-weight="600" fill="${t.textBody}">MVC &amp; REST</text>

      <rect x="124" y="0" width="128" height="29" rx="8" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      ${strokeIcon('shieldCheck', 135, 7.5, 14, t.indigo, 2)}
      <text x="155" y="18.5" font-family="${FONT_MONO}" font-size="10.8" font-weight="600" fill="${t.textBody}">XSS &amp; AppSec</text>

      <rect x="262" y="0" width="142" height="29" rx="8" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      ${strokeIcon('checkCircle', 273, 7.5, 14, t.emerald, 2)}
      <text x="293" y="18.5" font-family="${FONT_MONO}" font-size="10.8" font-weight="600" fill="${t.textBody}">Playwright E2E</text>
    </g>

    <!-- Bottom Signature Line -->
    <text x="30" y="271" font-family="${FONT_MONO}" font-size="10.8" fill="${t.textMuted}">
      G4F Soluções Corporativas  ·  Grupo Cevicom  ·  Quality-First Craft
    </text>
  </g>

  <!-- Right Live Code Inspector Window (Dark Obsidian in both themes for Stripe/Vercel contrast) -->
  <g>
    <g clip-path="url(#termClip)">
      <rect x="526" y="72" width="326" height="206" rx="12" fill="${t.terminalBg}"/>
      <rect x="526" y="72" width="326" height="29" fill="${t.terminalBar}"/>
      <rect x="546" y="72.5" width="286" height="1.5" fill="url(#termTopGlow)"/>
      <line x1="526" y1="101" x2="852" y2="101" stroke="#1b2638" stroke-width="1"/>

      <!-- Terminal Window Dots -->
      <circle cx="543" cy="86.5" r="4" fill="#ef4444" opacity="0.82"/>
      <circle cx="556" cy="86.5" r="4" fill="#f59e0b" opacity="0.82"/>
      <circle cx="569" cy="86.5" r="4" fill="#22c55e" opacity="0.82"/>
      <text x="689" y="90" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.2" font-weight="500" fill="#94a3b8">profile.config.ts</text>
      <rect x="822" y="78.5" width="20" height="16" rx="4" fill="rgba(56,189,248,0.14)"/>
      <text x="832" y="90" text-anchor="middle" font-family="${FONT_MONO}" font-size="9" font-weight="700" fill="#38bdf8">TS</text>

      <!-- Code Lines (explicit column x-alignment for cross-browser precision) -->
      <g font-family="${FONT_MONO}" font-size="11.1">
        <text x="539" y="122" fill="#475569">1</text>
        <text x="556" y="122"><tspan fill="#c084fc">const</tspan> <tspan fill="#e2e8f0">engineer</tspan> <tspan fill="#64748b">=</tspan> <tspan fill="#94a3b8">{</tspan></text>

        <text x="539" y="140" fill="#475569">2</text>
        <text x="566" y="140"><tspan fill="#7dd3fc">role</tspan><tspan fill="#64748b">:</tspan></text>
        <text x="618" y="140"><tspan fill="#86efac">"Web Developer"</tspan><tspan fill="#64748b">,</tspan></text>

        <text x="539" y="158" fill="#475569">3</text>
        <text x="566" y="158"><tspan fill="#7dd3fc">teams</tspan><tspan fill="#64748b">:</tspan></text>
        <text x="618" y="158"><tspan fill="#94a3b8">[</tspan><tspan fill="#86efac">"G4F"</tspan><tspan fill="#64748b">, </tspan><tspan fill="#86efac">"Cevicom"</tspan><tspan fill="#94a3b8">]</tspan><tspan fill="#64748b">,</tspan></text>

        <text x="539" y="176" fill="#475569">4</text>
        <text x="566" y="176"><tspan fill="#7dd3fc">core</tspan><tspan fill="#64748b">:</tspan></text>
        <text x="618" y="176"><tspan fill="#94a3b8">[</tspan><tspan fill="#86efac">"PHP"</tspan><tspan fill="#64748b">, </tspan><tspan fill="#86efac">"CakePHP"</tspan><tspan fill="#64748b">, </tspan><tspan fill="#86efac">"TS"</tspan><tspan fill="#94a3b8">]</tspan><tspan fill="#64748b">,</tspan></text>

        <text x="539" y="194" fill="#475569">5</text>
        <text x="566" y="194"><tspan fill="#7dd3fc">data</tspan><tspan fill="#64748b">:</tspan></text>
        <text x="618" y="194"><tspan fill="#94a3b8">[</tspan><tspan fill="#86efac">"MySQL"</tspan><tspan fill="#64748b">, </tspan><tspan fill="#86efac">"PDO"</tspan><tspan fill="#64748b">, </tspan><tspan fill="#86efac">"SQL"</tspan><tspan fill="#94a3b8">]</tspan><tspan fill="#64748b">,</tspan></text>

        <text x="539" y="212" fill="#475569">6</text>
        <text x="566" y="212"><tspan fill="#7dd3fc">appsec</tspan><tspan fill="#64748b">:</tspan></text>
        <text x="618" y="212"><tspan fill="#86efac">"XSS &amp; Zero Regressions"</tspan><tspan fill="#64748b">,</tspan></text>

        <text x="539" y="230" fill="#475569">7</text>
        <text x="566" y="230"><tspan fill="#7dd3fc">e2e</tspan><tspan fill="#64748b">:</tspan></text>
        <text x="618" y="230"><tspan fill="#86efac">"Playwright"</tspan></text>

        <text x="539" y="247" fill="#475569">8</text>
        <text x="556" y="247"><tspan fill="#94a3b8">}</tspan> <tspan fill="#c084fc">as const</tspan><tspan fill="#64748b">;</tspan></text>
        <rect class="cursor" x="639" y="237" width="6.5" height="12.5" rx="1.2" fill="#38bdf8"/>
      </g>

      <!-- Terminal Footer Status Bar -->
      <line x1="526" y1="255" x2="852" y2="255" stroke="#182234" stroke-width="1"/>
      <rect x="526" y="255" width="326" height="23" fill="#0b101b"/>
      <circle class="term-dot" cx="541" cy="266.5" r="3" fill="#34d399"/>
      <text x="550" y="270" font-family="${FONT_MONO}" font-size="9.6" font-weight="500" fill="#34d399">quality-gates: passing</text>
      <text x="840" y="270" text-anchor="end" font-family="${FONT_MONO}" font-size="9.4" fill="#64748b">main · UTF-8</text>
    </g>
    <rect x="526" y="72" width="326" height="206" rx="12" fill="none" stroke="${t.terminalBorder}" stroke-width="1"/>
  </g>
</svg>`;
}

/**
 * 2. CLICKABLE CTA PILLS (LinkedIn, Email, Repositories)
 */
function buildCtaButton(t, { id, label, iconKey, width, primary = false }) {
  const H = 40;
  const bgTop = primary ? t.ctaPrimaryBgTop : t.ctaBgTop;
  const bgBottom = primary ? t.ctaPrimaryBgBottom : t.ctaBgBottom;
  const border = primary ? t.ctaPrimaryBorder : t.ctaBorder;
  const textColor = primary ? t.accent : t.textPrimary;
  const arrowColor = primary ? t.accent : t.textMuted;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${H}" viewBox="0 0 ${width} ${H}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="cta_${id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${bgTop}"/>
      <stop offset="100%" stop-color="${bgBottom}"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="${width - 2}" height="${H - 2}" rx="10" fill="url(#cta_${id})" stroke="${border}" stroke-width="1"/>
  ${brandIcon(iconKey, 16, 12, 16, t.mode)}
  <text x="41" y="24.5" font-family="${FONT_SANS}" font-size="13" font-weight="600" fill="${textColor}">${label}</text>
  ${strokeIcon('arrowUpRight', width - 27, 13, 14, arrowColor, 2)}
</svg>`;
}

/**
 * 3. BENTO ABOUT + ENGINEERING PIPELINE (880 x 240)
 */
function buildBentoAbout(t) {
  const W = 880;
  const H = 240;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Perfil Técnico e Fluxo de Engenharia">
  <defs>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="pipeFlow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.accent}"/>
      <stop offset="50%" stop-color="${t.indigo}"/>
      <stop offset="100%" stop-color="${t.emerald}"/>
    </linearGradient>
  </defs>

  <style>
    .flow-dash {
      stroke-dasharray: 6 10;
      animation: flowDown 2.2s linear infinite;
    }
    @keyframes flowDown {
      from { stroke-dashoffset: 32; }
      to { stroke-dashoffset: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      .flow-dash { animation: none; }
    }
  </style>

  <!-- Left Tile: Perfil Técnico (516 x 238) -->
  <g>
    <rect x="1" y="1" width="516" height="238" rx="16" fill="url(#cardGrad)" stroke="${t.border}" stroke-width="1"/>
    <rect x="26" y="24" width="22" height="3" rx="1.5" fill="${t.accent}"/>
    <text x="56" y="29" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="${t.accent}">01 // PERFIL TÉCNICO</text>

    <text x="26" y="61" font-family="${FONT_SANS}" font-size="18.5" font-weight="700" letter-spacing="-0.3" fill="${t.textPrimary}">Engenharia Web orientada à qualidade</text>

    <g font-family="${FONT_SANS}" font-size="13.2" fill="${t.textSecondary}">
      <text x="26" y="92">Desenvolvedor de software e graduando em <tspan font-weight="600" fill="${t.textPrimary}">Análise e Desenvolvimento</tspan></text>
      <text x="26" y="112"><tspan font-weight="600" fill="${t.textPrimary}">de Sistemas</tspan> no <tspan font-weight="600" fill="${t.textPrimary}">CEUB</tspan> (4º semestre · conclusão Jul/2027), atuando</text>
      <text x="26" y="132">simultaneamente na <tspan font-weight="600" fill="${t.textPrimary}">G4F Soluções Corporativas</tspan> e no <tspan font-weight="600" fill="${t.textPrimary}">Grupo Cevicom</tspan>.</text>

      <text x="26" y="164">Atuação centrada em aplicações web <tspan font-weight="600" fill="${t.textPrimary}">MVC</tspan>, <tspan font-weight="600" fill="${t.textPrimary}">APIs RESTful</tspan> e bancos</text>
      <text x="26" y="184">relacionais — com código orientado a <tspan font-weight="600" fill="${t.textPrimary}">POO</tspan>, <tspan font-weight="600" fill="${t.textPrimary}">manutenibilidade</tspan>,</text>
      <text x="26" y="204"><tspan font-weight="600" fill="${t.textPrimary}">mitigação de XSS</tspan> e cultura prática de <tspan font-weight="600" fill="${t.textPrimary}">testes automatizados E2E</tspan>.</text>
    </g>
  </g>

  <!-- Right Tile: Engineering Pipeline Visual (346 x 238) -->
  <g transform="translate(533, 0)">
    <rect x="0" y="1" width="346" height="238" rx="16" fill="url(#cardGrad)" stroke="${t.border}" stroke-width="1"/>
    <text x="24" y="29" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="${t.textMuted}">02 // CICLO DE ENGENHARIA</text>

    <!-- Animated Vertical Connector Rail (aligned to exact center x=48 of icon badges) -->
    <line x1="48" y1="86" x2="48" y2="184" stroke="${t.border}" stroke-width="2"/>
    <line class="flow-dash" x1="48" y1="86" x2="48" y2="184" stroke="url(#pipeFlow)" stroke-width="2.2" stroke-linecap="round"/>

    <!-- Node 1: Architecture -->
    <g transform="translate(24, 48)">
      <rect x="0" y="0" width="298" height="48" rx="11" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <rect x="10" y="10" width="28" height="28" rx="7" fill="${t.accentSoft}" stroke="${t.accentBorder}" stroke-width="1"/>
      ${strokeIcon('layers', 16.5, 16.5, 15, t.accent, 2)}
      <text x="48" y="22" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.textPrimary}">Arquitetura Web &amp; APIs</text>
      <text x="48" y="38" font-family="${FONT_MONO}" font-size="10.2" fill="${t.textMuted}">MVC · POO · PHP · CakePHP · Flask · TS</text>
    </g>

    <!-- Node 2: Data & AppSec -->
    <g transform="translate(24, 108)">
      <rect x="0" y="0" width="298" height="48" rx="11" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <rect x="10" y="10" width="28" height="28" rx="7" fill="${t.indigoSoft}" stroke="${t.indigoBorder}" stroke-width="1"/>
      ${strokeIcon('database', 16.5, 16.5, 15, t.indigo, 2)}
      <text x="48" y="22" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.textPrimary}">Integridade &amp; AppSec</text>
      <text x="48" y="38" font-family="${FONT_MONO}" font-size="10.2" fill="${t.textMuted}">MySQL · PDO · Sanitização XSS</text>
    </g>

    <!-- Node 3: Quality & E2E -->
    <g transform="translate(24, 168)">
      <rect x="0" y="0" width="298" height="48" rx="11" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <rect x="10" y="10" width="28" height="28" rx="7" fill="${t.emeraldSoft}" stroke="${t.emeraldBorder}" stroke-width="1"/>
      ${strokeIcon('shieldCheck', 16.5, 16.5, 15, t.emerald, 2)}
      <text x="48" y="22" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.textPrimary}">Qualidade &amp; Automação E2E</text>
      <text x="48" y="38" font-family="${FONT_MONO}" font-size="10.2" fill="${t.textMuted}">Playwright · Prevenção de Regressões</text>
    </g>
  </g>
</svg>`;
}

/**
 * 4. DUAL-TRACK EXPERIENCE CARDS (880 x 320)
 */
function buildExperience(t) {
  const W = 880;
  const H = 320;

  function renderCard(x, data) {
    const bulletsSvg = data.bullets
      .map((lines, idx) => {
        const baseY = 142 + idx * 45;
        return `
          <text x="24" y="${baseY}" font-family="${FONT_MONO}" font-size="12" font-weight="700" fill="${t.accent}">▸</text>
          <text x="39" y="${baseY}" font-family="${FONT_SANS}" font-size="12.5" fill="${t.textBody}">${lines[0]}</text>
          <text x="39" y="${baseY + 17.5}" font-family="${FONT_SANS}" font-size="12.5" fill="${t.textBody}">${lines[1]}</text>`;
      })
      .join('');

    let tagX = 24;
    const tagsSvg = data.tags
      .map((tag) => {
        const w = Math.round(tag.length * 6.5 + 22);
        const curX = tagX;
        tagX += w + 8;
        return `
          <rect x="${curX}" y="276" width="${w}" height="24" rx="6" fill="${t.tagBg}" stroke="${t.tagBorder}" stroke-width="1"/>
          <text x="${curX + w / 2}" y="291.8" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.2" font-weight="500" fill="${t.tagText}">${escapeXml(tag)}</text>`;
      })
      .join('');

    return `
      <g transform="translate(${x}, 0)">
        <rect x="0" y="34" width="431" height="284" rx="16" fill="url(#expCard)" stroke="${t.border}" stroke-width="1"/>
        <rect x="24" y="34.5" width="120" height="2" rx="1" fill="url(#expAccent)"/>

        <!-- Header Row -->
        <rect x="24" y="54" width="40" height="40" rx="10" fill="${t.monogramBg}" stroke="${t.monogramBorder}" stroke-width="1"/>
        <text x="44" y="78.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="12.5" font-weight="800" fill="${t.monogramText}">${data.monogram}</text>

        <text x="76" y="70" font-family="${FONT_SANS}" font-size="15.5" font-weight="700" fill="${t.textPrimary}">${data.company}</text>
        <text x="76" y="89" font-family="${FONT_SANS}" font-size="12.8" font-weight="600" fill="${t.accent}">${data.role}</text>

        <!-- Active Pill -->
        <rect x="342" y="56" width="66" height="21" rx="10.5" fill="${t.emeraldSoft}" stroke="${t.emeraldBorder}" stroke-width="1"/>
        <circle cx="354" cy="66.5" r="2.8" fill="${t.emerald}"/>
        <text x="362" y="70" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" letter-spacing="0.5" fill="${t.emerald}">ATUAL</text>

        <!-- Meta Row -->
        <text x="24" y="114" font-family="${FONT_MONO}" font-size="10.8" fill="${t.textMuted}">${data.period}   •   Brasília, DF</text>
        <line x1="24" y1="124" x2="407" y2="124" stroke="${t.borderSubtle}" stroke-width="1"/>

        <!-- Bullets -->
        ${bulletsSvg}

        <!-- Tags -->
        ${tagsSvg}
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Atuação Atual em Desenvolvimento: G4F Soluções Corporativas e Grupo Cevicom">
  <defs>
    <linearGradient id="expCard" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="expAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
  </defs>

  ${sectionHeader(t, '03', 'ATUAÇÃO ATUAL EM DESENVOLVIMENTO', 'DUAL TRACK · BRASÍLIA')}

  ${renderCard(1, {
    monogram: 'G4F',
    company: 'G4F Soluções Corporativas',
    role: 'Auxiliar em Programação',
    period: 'Nov/2026 – Atual',
    bullets: [
      ['Desenvolvimento de software, estruturação lógica e', 'boas práticas de engenharia em ambiente corporativo.'],
      ['Implementação, leitura e manutenção de código com', `<tspan font-weight="600" fill="${t.textPrimary}">Git</tspan> e padrões de qualidade de equipe.`],
      ['Participação ativa em fluxos colaborativos de', 'entrega técnica e documentação de soluções.'],
    ],
    tags: ['Engenharia de Software', 'Git', 'Code Quality'],
  })}

  ${renderCard(448, {
    monogram: 'GC',
    company: 'Grupo Cevicom',
    role: 'Estagiário em Desenvolvimento Web',
    period: 'Out/2026 – Atual',
    bullets: [
      [`Desenvolvimento evolutivo e corretivo em <tspan font-weight="600" fill="${t.textPrimary}">MVC</tspan>`, '(PHP, CakePHP, JS, jQuery e Ajax).'],
      [`Persistência relacional com <tspan font-weight="600" fill="${t.textPrimary}">MySQL</tspan> e <tspan font-weight="600" fill="${t.textPrimary}">PDO</tspan>,`, 'garantindo integridade em regras clínicas e hospitalares.'],
      [`Código orientado à segurança, mitigação de <tspan font-weight="600" fill="${t.textPrimary}">XSS</tspan>`, 'e prevenção de regressões em fluxos críticos.'],
    ],
    tags: ['PHP / CakePHP', 'MySQL / PDO', 'MVC & AppSec'],
  })}
</svg>`;
}

/**
 * 5. TECH STACK 2x2 BENTO MATRIX (880 x 398)
 */
function buildStack(t) {
  const W = 880;
  const H = 398;

  const groups = [
    {
      x: 1,
      y: 34,
      index: '01',
      title: 'BACK-END & LINGUAGENS',
      cols: 3,
      items: [
        { label: 'PHP', type: 'brand', key: 'php' },
        { label: 'CakePHP', type: 'brand', key: 'cakephp' },
        { label: 'Python', type: 'brand', key: 'python' },
        { label: 'Flask', type: 'brand', key: 'flask' },
        { label: 'JavaScript', type: 'brand', key: 'javascript' },
        { label: 'TypeScript', type: 'brand', key: 'typescript' },
      ],
    },
    {
      x: 448,
      y: 34,
      index: '02',
      title: 'FRONT-END & WEB',
      cols: 2,
      items: [
        { label: 'HTML5', type: 'brand', key: 'html5' },
        { label: 'CSS3', type: 'brand', key: 'css3' },
        { label: 'jQuery', type: 'brand', key: 'jquery' },
        { label: 'AJAX', type: 'stroke', key: 'ajax', color: t.accent },
      ],
    },
    {
      x: 1,
      y: 222,
      index: '03',
      title: 'BANCO DE DADOS & QA',
      cols: 2,
      items: [
        { label: 'MySQL', type: 'brand', key: 'mysql' },
        { label: 'PDO', type: 'stroke', key: 'pdo', color: t.indigo },
        { label: 'SQL', type: 'stroke', key: 'sql', color: t.accent },
        { label: 'Playwright', type: 'brand', key: 'playwright' },
      ],
    },
    {
      x: 448,
      y: 222,
      index: '04',
      title: 'FERRAMENTAS & WORKFLOW',
      cols: 3,
      items: [
        { label: 'Git', type: 'brand', key: 'git' },
        { label: 'GitHub', type: 'brand', key: 'github' },
        { label: 'Azure DevOps', type: 'brand', key: 'azuredevops', small: true },
        { label: 'Jira', type: 'brand', key: 'jira' },
        { label: 'Postman', type: 'brand', key: 'postman' },
        { label: 'Supabase', type: 'brand', key: 'supabase' },
      ],
    },
  ];

  const cardsSvg = groups
    .map((g) => {
      const cardW = 431;
      const cardH = 172;
      const padX = 20;
      const gapX = g.cols === 3 ? 10 : 13;
      const pillW = Math.floor((cardW - padX * 2 - gapX * (g.cols - 1)) / g.cols);
      const pillH = 44;
      const gapY = 12;

      const pillsSvg = g.items
        .map((item, i) => {
          const col = i % g.cols;
          const row = Math.floor(i / g.cols);
          const px = padX + col * (pillW + gapX);
          const py = 54 + row * (pillH + gapY);
          const isWideIcon = item.key === 'php' || item.key === 'mysql';
          const iconSize = isWideIcon ? 21 : 17;
          const iconX = px + (isWideIcon ? 10 : 12);
          const iconY = py + (pillH - iconSize) / 2;
          const iconSvg =
            item.type === 'brand'
              ? brandIcon(item.key, iconX, iconY, iconSize, t.mode)
              : strokeIcon(item.key, iconX, iconY, iconSize, item.color, 1.9);
          const fontSize = item.small ? 10.5 : 12.2;
          const textX = item.small ? px + 34 : px + 38;
          return `
            <rect x="${px}" y="${py}" width="${pillW}" height="${pillH}" rx="10" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
            ${iconSvg}
            <text x="${textX}" y="${py + 26.2}" font-family="${FONT_SANS}" font-size="${fontSize}" font-weight="600" fill="${t.textPrimary}">${escapeXml(item.label)}</text>`;
        })
        .join('');

      return `
        <g transform="translate(${g.x}, ${g.y})">
          <rect x="0" y="0" width="${cardW}" height="${cardH}" rx="16" fill="url(#stackCard)" stroke="${t.border}" stroke-width="1"/>
          <text x="20" y="30" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${t.accent}">${g.index}</text>
          <text x="40" y="30" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" letter-spacing="1.2" fill="${t.textSecondary}">${escapeXml(g.title)}</text>
          <text x="${cardW - 20}" y="30" text-anchor="end" font-family="${FONT_MONO}" font-size="10" fill="${t.textMuted}">${g.items.length} techs</text>
          <line x1="20" y1="41" x2="${cardW - 20}" y2="41" stroke="${t.borderSubtle}" stroke-width="1"/>
          ${pillsSvg}
        </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Stack Tecnológica: PHP, CakePHP, Python, Flask, JavaScript, TypeScript, HTML5, CSS3, jQuery, AJAX, MySQL, PDO, SQL, Playwright, Git, GitHub, Azure DevOps, Jira, Postman e Supabase">
  <defs>
    <linearGradient id="stackCard" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
  </defs>

  ${sectionHeader(t, '04', 'STACK TECNOLÓGICA', '20 CORE TECHNOLOGIES')}
  ${cardsSvg}
</svg>`;
}

/**
 * 6. ENGINEERING PILLARS TRIPTYCH (880 x 240)
 */
function buildPillars(t) {
  const W = 880;
  const H = 240;

  const pillars = [
    {
      num: '01',
      icon: 'layers',
      accent: t.accent,
      soft: t.accentSoft,
      border: t.accentBorder,
      title: 'Arquitetura & Código Limpo',
      lines: [
        `Desenvolvimento estruturado em <tspan font-weight="600" fill="${t.textPrimary}">MVC</tspan>,`,
        `<tspan font-weight="600" fill="${t.textPrimary}">POO</tspan> e <tspan font-weight="600" fill="${t.textPrimary}">APIs RESTful</tspan>, com separação`,
        'clara de responsabilidades, legibilidade',
        'e evolução contínua sem dívida técnica.',
      ],
    },
    {
      num: '02',
      icon: 'database',
      accent: t.indigo,
      soft: t.indigoSoft,
      border: t.indigoBorder,
      title: 'Integridade de Dados',
      lines: [
        'Modelagem e consultas relacionais',
        `seguras em <tspan font-weight="600" fill="${t.textPrimary}">MySQL</tspan> e <tspan font-weight="600" fill="${t.textPrimary}">PDO</tspan>, assegurando`,
        'consistência transacional e validação',
        'rigorosa de regras de negócio.',
      ],
    },
    {
      num: '03',
      icon: 'shieldCheck',
      accent: t.emerald,
      soft: t.emeraldSoft,
      border: t.emeraldBorder,
      title: 'Qualidade & AppSec',
      lines: [
        'Prevenção de defeitos desde o código:',
        `sanitização contra <tspan font-weight="600" fill="${t.textPrimary}">XSS</tspan>, validação de`,
        'contratos de API e automação de fluxos',
        `críticos com <tspan font-weight="600" fill="${t.textPrimary}">Playwright</tspan>.`,
      ],
    },
  ];

  const cardsSvg = pillars
    .map((p, idx) => {
      const cardW = 282;
      const x = 1 + idx * (cardW + 16);
      const linesSvg = p.lines
        .map((line, li) => `<text x="22" y="${132 + li * 19}" font-family="${FONT_SANS}" font-size="12.2" fill="${t.textSecondary}">${line}</text>`)
        .join('');

      return `
        <g transform="translate(${x}, 34)">
          <rect x="0" y="0" width="${cardW}" height="204" rx="16" fill="url(#pillarCard)" stroke="${t.border}" stroke-width="1"/>
          <rect x="22" y="0.5" width="72" height="2" rx="1" fill="${p.accent}" opacity="0.85"/>

          <!-- Icon Tile -->
          <rect x="22" y="22" width="38" height="38" rx="10" fill="${p.soft}" stroke="${p.border}" stroke-width="1"/>
          ${strokeIcon(p.icon, 32, 32, 18, p.accent, 2)}

          <!-- Editorial Index Watermark -->
          <text x="${cardW - 22}" y="52" text-anchor="end" font-family="${FONT_MONO}" font-size="28" font-weight="800" fill="${t.watermark}">${p.num}</text>

          <!-- Title -->
          <text x="22" y="96" font-family="${FONT_SANS}" font-size="15" font-weight="700" fill="${t.textPrimary}">${escapeXml(p.title)}</text>
          <line x1="22" y1="108" x2="${cardW - 22}" y2="108" stroke="${t.borderSubtle}" stroke-width="1"/>

          <!-- Body -->
          ${linesSvg}
        </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pilares de Engenharia: Arquitetura e Código Limpo, Integridade de Dados, Qualidade e AppSec">
  <defs>
    <linearGradient id="pillarCard" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
  </defs>

  ${sectionHeader(t, '05', 'PILARES DE ENGENHARIA', 'ENGINEERING PRINCIPLES')}
  ${cardsSvg}
</svg>`;
}

/**
 * 7. CLOSING SIGNATURE FOOTER (880 x 78)
 */
function buildFooter(t) {
  const W = 880;
  const H = 78;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Aberto a conexões técnicas e troca de experiências em engenharia de software.">
  <defs>
    <linearGradient id="footerBg" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.cardBottom}"/>
      <stop offset="50%" stop-color="${t.cardTop}"/>
      <stop offset="100%" stop-color="${t.cardBottom}"/>
    </linearGradient>
    <linearGradient id="footerGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="${t.emerald}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="url(#footerBg)" stroke="${t.border}" stroke-width="1"/>
  <rect x="200" y="${H - 2.5}" width="480" height="2" rx="1" fill="url(#footerGlow)"/>

  <text x="440" y="34" text-anchor="middle" font-family="${FONT_SANS}" font-size="13.5" font-weight="600" fill="${t.textPrimary}">
    Aberto a conexões técnicas e troca de experiências em engenharia de software.
  </text>
  <text x="440" y="55" text-anchor="middle" font-family="${FONT_MONO}" font-size="10.8" letter-spacing="0.6" fill="${t.textMuted}">
    EDUARDO FERNANDES ALVES  ·  BRASÍLIA, DF  ·  WEB ENGINEERING &amp; QUALITY-FIRST
  </text>
</svg>`;
}

// Generate all Dark & Light SVG assets
for (const mode of ['dark', 'light']) {
  const theme = THEMES[mode];
  const outDir = path.join(ASSETS_DIR, mode);
  fs.mkdirSync(outDir, { recursive: true });

  const files = {
    'hero.svg': buildHero(theme),
    'cta-linkedin.svg': buildCtaButton(theme, { id: 'li', label: 'LinkedIn', iconKey: 'linkedin', width: 152, primary: true }),
    'cta-email.svg': buildCtaButton(theme, { id: 'em', label: 'Enviar E-mail', iconKey: 'gmail', width: 174, primary: false }),
    'cta-github.svg': buildCtaButton(theme, { id: 'gh', label: 'Repositórios', iconKey: 'github', width: 170, primary: false }),
    'bento-about.svg': buildBentoAbout(theme),
    'experience.svg': buildExperience(theme),
    'stack.svg': buildStack(theme),
    'pillars.svg': buildPillars(theme),
    'footer.svg': buildFooter(theme),
  };

  for (const [name, content] of Object.entries(files)) {
    const output = content.trim() + '\n';
    const withoutComments = output.replace(/<!--[\s\S]*?-->/g, '');
    const badAmp = withoutComments.match(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/);
    if (badAmp) {
      throw new Error(`Invalid unescaped '&' in ${mode}/${name}`);
    }
    fs.writeFileSync(path.join(outDir, name), output, 'utf8');
  }
}

console.log('Generated 18 Dark & Light SVG assets in ./assets/{dark,light}/');
