(() => {
    'use strict';

    // Static project illustrations. The animated accents are optional and decorative.
    let nextId = 0;
    const row = (count, render) => Array.from({length: count}, (_, index) => render(index)).join('');
    const label = (x, y, text, size, color, weight = 500, anchor = 'start') =>
        `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}">${text}</text>`;

    function swipewear(id, t) {
        const heart = 'M0 9C-17 -2 -7 -13 0 -5C7 -13 17 -2 0 9Z';
        const device = content => `
            <rect x="-2" y="103" width="6" height="22" rx="2" fill="#5c534e"/>
            <rect x="-2" y="145" width="6" height="38" rx="2" fill="#5c534e"/>
            <rect x="-2" y="192" width="6" height="38" rx="2" fill="#5c534e"/>
            <rect x="251" y="153" width="7" height="57" rx="3" fill="#443938"/>
            <rect width="256" height="513" rx="43" fill="#332c2c" stroke="#483e3c" stroke-width="1.4"/>
            <rect x="1.5" y="1.5" width="253" height="510" rx="42" fill="#0e0d10" stroke="url(#${id}edge)" stroke-width="2.3"/>
            <rect x="8" y="8" width="240" height="497" rx="36" fill="#fffaf6"/>
            <rect x="92" y="15" width="72" height="20" rx="10" fill="#0d0d0d"/>
            <circle cx="153" cy="25" r="4" fill="#232530"/>
            <circle cx="152" cy="24" r="1.4" fill="#515176"/>
            ${label(34, 29, '9:41', 10, '#19161a', 700)}
            <path d="M185 27v-2m3.5 2v-4m3.5 4v-6m3.5 6v-8" stroke="#161617" stroke-width="2.5"/>
            <path d="M199 22q6 -5 12 0l-6 6Z" fill="#161617"/>
            <rect x="214" y="20" width="15" height="7" rx="2" fill="none" stroke="#777"/>
            <rect x="215" y="21" width="12" height="5" rx="1" fill="#141414"/>
            <path d="M65 497H191" stroke="#121212" stroke-width="3.4" stroke-linecap="round"/>
            ${content}`;

        const tile = (x, y, photo, mode, caption) => `
            <g transform="translate(${x} ${y})">
                <image href="assets/swipewear-${photo}.jpg" width="105" height="139" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}tile)"/>
                <circle cx="89" cy="16" r="10" fill="#fffaf6" fill-opacity=".92"/>
                <path transform="translate(89 16) scale(.56)" d="${heart}" stroke="${mode ? '#f45b56' : '#231b1c'}" fill="${mode ? '#f45b56' : 'none'}" stroke-width="1.8"/>
                ${label(1, 153, caption, 10, '#272027', 650)}
            </g>`;
        const browse = `
            ${label(21, 65, t('Your picks', 'Ta sélection', 'Para ti'), 20, '#1e1719', 750)}
            <path d="M211 52h17m-17 6h17m-17 6h17" stroke="#1f1516" stroke-width="1.5" stroke-linecap="round"/>
            <g stroke="#1f1516" stroke-width="1.4" fill="#fffaf6"><circle cx="216" cy="52" r="2"/><circle cx="223" cy="58" r="2"/><circle cx="218" cy="64" r="2"/></g>
            <rect x="19" y="80" width="53" height="22" rx="11" fill="#20191c"/>
            <rect x="77" y="80" width="76" height="22" rx="11" fill="#efe9e6"/>
            <rect x="158" y="80" width="72" height="22" rx="11" fill="#efe9e6"/>
            ${label(45, 95, t('All', 'Tout', 'Todo'), 10, '#fff', 650, 'middle')}
            ${label(115, 95, 'Streetwear', 10, '#282024', 600, 'middle')}
            ${label(194, 95, 'Minimal', 10, '#282024', 600, 'middle')}
            ${tile(19, 114, 'minimalist', true, t('Linen shirt', 'Chemise en lin', 'Camisa de lino'))}
            ${tile(132, 114, 'vintage', false, t('Vintage jacket', 'Veste vintage', 'Chaqueta vintage'))}
            ${tile(19, 281, 'techwear', false, t('Utility jacket', 'Veste technique', 'Chaqueta técnica'))}
            ${tile(132, 281, 'streetwear', true, t('Denim jacket', 'Veste en jean', 'Chaqueta vaquera'))}
            <path d="M23 446H233" stroke="#e8dfde"/>
            <g stroke="#251e20" fill="none" stroke-width="1.8" stroke-linejoin="round">
                <path d="M40 466l9-8 9 8v9H40Z" fill="#251e20"/>
                <circle cx="99" cy="465" r="6"/><path d="M103 470l6 6"/>
                <path d="${heart}" transform="translate(154 466)"/>
                <circle cx="205" cy="462" r="4"/><path d="M197 475c0-9 16-9 16 0"/>
            </g>`;
        const profile = `
            <path d="M23 52h11l-6 12H17Zm12 0h10l-6 12H29Z" fill="#f35e55"/>
            ${label(49, 65, 'SwipeWear', 18, '#21191b', 750)}
            <circle cx="219" cy="57" r="13" fill="#f8e8df"/>
            <path transform="translate(219 57) scale(.67)" d="${heart}" fill="#e55047"/>
            <g clip-path="url(#${id}feed)">
                <image href="assets/swipewear-streetwear.jpg" x="17" y="80" width="222" height="320" preserveAspectRatio="xMidYMin slice"/>
                <rect x="17" y="215" width="222" height="185" fill="url(#${id}fade)"/>
            </g>
            <path d="M31 95H92m7 0h61m7 0h58" stroke="#fff" opacity=".6" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M31 95H92" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
            ${label(32, 321, t('Denim jacket', 'Veste en jean', 'Chaqueta vaquera'), 18, '#fff', 700)}
            ${label(32, 341, 'Streetwear  ·  M', 11, '#fff', 500)}
            <circle cx="72" cy="369" r="18" fill="#fffaf6"/>
            <path d="M66 363l12 12m0-12-12 12" stroke="#261c1b" stroke-width="2" stroke-linecap="round"/>
            <circle cx="128" cy="369" r="18" fill="#fffaf6"/>
            <path d="M122 377v-16h12v16l-6-4Z" fill="none" stroke="#261c1b" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="184" cy="369" r="18" fill="#fa645a"/>
            <path transform="translate(184 369)" d="${heart}" fill="#fff"/>`;
        return `
            <defs>
                <linearGradient id="${id}bg" x1="0" y1="0" x2="1" y2="1">
                    <stop stop-color="#f7b498"/><stop offset=".45" stop-color="#ffe2ce"/><stop offset="1" stop-color="#efa490"/>
                </linearGradient>
                <linearGradient id="${id}edge" x1="0" y1="0" x2=".6" y2="1">
                    <stop stop-color="#fff3df"/><stop offset=".14" stop-color="#786665"/><stop offset=".34" stop-color="#c0b1a7"/><stop offset=".85" stop-color="#514642"/><stop offset="1" stop-color="#f7e6dc"/>
                </linearGradient>
                <linearGradient id="${id}fade" x1="0" y1="0" x2="0" y2="1">
                    <stop stop-color="#1c1318" stop-opacity="0"/><stop offset="1" stop-color="#0f090d" stop-opacity=".86"/>
                </linearGradient>
                <clipPath id="${id}feed"><rect x="17" y="80" width="222" height="320" rx="21"/></clipPath>
                <clipPath id="${id}tile"><rect width="105" height="139" rx="12"/></clipPath>
            </defs>
            <rect width="720" height="436" fill="url(#${id}bg)"/>
            <g class="cover-handset cover-secondary">
                <g transform="translate(399 -20) rotate(9 128 256)">${device(browse)}</g>
            </g>
            <g class="cover-handset cover-primary">
                <g transform="translate(109 39) rotate(-10 128 256)">${device(profile)}</g>
            </g>`;
    }

    function eventalpha(id, t) {
        // Deterministic illustrative candles, with no performance or live market claims.
        const trace = [243,238,245,225,210,221,219,232,223,239,229,230,220,226,216,204,184,205,188,193,177,148,169,151,165,176,185,178,190,186,199,209,197,208,194,204,197,176,186,167,156,160,142,131,148,138,156,145,152,141,131,106,122,112,101,108,99,96];
        const candles = row(trace.length - 1, i => {
            const x = 56 + i * 10.15;
            const open = trace[i], close = trace[i + 1];
            const hi = Math.min(open, close), lo = Math.max(open, close);
            const ink = open > close ? '#4be5c1' : '#f0808a';
            const volume = 6 + (lo - hi) * 1.4 + (i * 53) % 18;
            return `
                <path d="M${x} ${hi - 4 - i * 7 % 11}V${lo + 3 + i * 9 % 13}" stroke="${ink}" stroke-width="1.7"/>
                <rect x="${x - 3.25}" y="${hi}" width="6.5" height="${Math.max(3, lo - hi)}" fill="${ink}" rx=".7"/>
                <rect x="${x - 3.25}" y="${328 - volume}" width="6.5" height="${volume}" rx="1" fill="${ink}" opacity=".34"/>`;
        });
        const marker = (x, y, text, color) => `
            <path d="M${x} 82V328" stroke="${color}" stroke-dasharray="4 5" stroke-width="1.5" opacity=".67"/>
            <circle cx="${x}" cy="${y}" r="8" fill="${color}" stroke="#101723" stroke-width="3.5"/>
            <circle class="cover-ping" cx="${x}" cy="${y}" r="12" fill="none" stroke="${color}" opacity=".55"/>
            <g transform="translate(${x} ${y - 58})">
                <rect x="-52" width="104" height="32" rx="9" fill="#0e1e2c" stroke="${color}" stroke-opacity=".67"/>
                ${label(0, 21, text, 14, color, 650, 'middle')}
            </g>`;
        return `
            <defs>
                <linearGradient id="${id}bg" x2=".95" y2="1">
                    <stop stop-color="#16263c"/><stop offset=".6" stop-color="#091521"/><stop offset="1" stop-color="#143942"/>
                </linearGradient>
                <linearGradient id="${id}bar" x2="1" y2=".4">
                    <stop stop-color="#233449"/><stop offset="1" stop-color="#152738"/>
                </linearGradient>
            </defs>
            <rect width="720" height="436" fill="url(#${id}bg)"/>
            <rect x="26" y="29" width="668" height="378" rx="19" fill="#0d1927" stroke="#3b4b5a"/>
            <path d="M27 82V49q0-19 19-19H674q19 0 19 19v33Z" fill="url(#${id}bar)"/>
            <path d="M27 82H693" stroke="#39495c"/>
            <path d="M49 65l11-18h6L55 65Zm10 0 9-15 9 15h-6l-3-5-3 5Z" fill="#5ae5c5"/>
            ${label(88, 64, 'EventAlpha', 21, '#f8fafc', 700)}
            <path d="M228 48v17" stroke="#687789"/>
            ${label(247, 62, t('Market replay', 'Historique', 'Historial'), 15, '#b0becf')}
            <rect x="533" y="42" width="139" height="29" rx="14" fill="#143636" stroke="#326362"/>
            <path d="M550 51l8 5-8 5Z" fill="#63e7c0"/>
            ${label(612, 61, t('Demo data', 'Démo', 'Ejemplo'), 14, '#8af2d7', 600, 'middle')}
            <g stroke="#8eacc4" stroke-opacity=".13">
                ${row(5, i => `<path d="M46 ${110 + 40*i}H633"/><path d="M${92 + i*124} 82V328"/>`)}
            </g>
            ${row(5, i => label(672, 115 + 40*i, 108 - 2*i, 13, '#a0b0c1', 500, 'end'))}
            ${row(5, i => label(92 + i*124, 352, `${9+i}:30`, 13, '#a0b0c1', 500, 'middle'))}
            <path d="M46 328H673" stroke="#304054"/>
            ${candles}
            <path class="cover-trend" d="M56 252C91 248 100 229 124 232S180 246 206 222S241 213 258 190S284 171 310 187S365 217 397 205S426 185 448 174S488 143 524 159S561 140 580 136S611 111 625 114" stroke="#8fbaff" stroke-width="2.3" stroke-linecap="round" fill="none"/>
            ${marker(218.4, 204, 'RSS', '#72c6ff')}
            ${marker(391, 194, t('SEC filing', 'Dépôt SEC', 'Informe SEC'), '#f5bb6b')}
            <path d="M46 370H673" stroke="#2b3949"/>
            <circle cx="57" cy="387" r="4.5" fill="#55e7c1"/>
            ${label(70, 392, t('Price', 'Cours', 'Precio'), 14, '#c0cddd')}
            <path d="M157 387h19" stroke="#8fbaff" stroke-width="3"/>
            ${label(186, 392, t('Moving average', 'Moyenne mobile', 'Media móvil'), 14, '#c0cddd')}
            <path d="M355 391v-6m5 6v-12m5 12v-8" stroke="#85a2b9" stroke-width="3"/>
            ${label(379, 392, t('Volume', 'Volume', 'Volumen'), 14, '#c0cddd')}
            ${label(672, 392, 'UTC', 13, '#94a7bb', 600, 'end')}`;
    }

    function damage(id, t) {
        const target = (x, y, w, h, ink) => `
            <rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${ink}" stroke-width="2" stroke-opacity=".8" fill="none"/>
            <path d="M${x+21} ${y}h-21v21M${x+w-21} ${y}h21v21M${x} ${y+h-21}v21h21M${x+w} ${y+h-21}v21h-21" fill="none" stroke="${ink}" stroke-width="5"/>`;
        return `
            <defs>
                <linearGradient id="${id}scan" x2="0" y2="1">
                    <stop stop-color="#9bffea" stop-opacity="0"/>
                    <stop offset="1" stop-color="#9bffea" stop-opacity=".3"/>
                </linearGradient>
            </defs>
            <g transform="scale(.72) translate(0 -31)">
                <image width="1000" height="668" href="assets/car-damage-sample.jpg"/>
                <rect width="1000" height="668" fill="#04152c" opacity=".22"/>
                <path d="M27 131L158 152L166 196L154 236L165 286L153 294L132 268L59 234L42 192Z" fill="#f5b44e" fill-opacity=".42" stroke="#ffcf68" stroke-width="2"/>
                ${target(19, 124, 158, 181, '#ffda7d')}
                <rect x="19" y="84" width="158" height="40" rx="3" fill="#ffda7d"/>
                ${label(98, 111, t('Dent', 'Bosse', 'Abolladura'), 22, '#201914', 700, 'middle')}
                <path d="M416 250L510 280L602 302L588 354L565 365L512 362L469 339L430 318Z" fill="#23f3d8" fill-opacity=".31" stroke="#62ffe7" stroke-width="2"/>
                ${target(402, 236, 214, 144, '#62ffe7')}
                <rect x="402" y="194" width="214" height="42" rx="3" fill="#62ffe7"/>
                ${label(509, 223, t('Broken lamp', 'Phare cassé', 'Faro roto'), 22, '#002e37', 700, 'middle')}
                <g class="cover-scan" opacity="0">
                    <rect width="1000" height="90" fill="url(#${id}scan)"/>
                    <path d="M0 90H1000" stroke="#88ffdd" stroke-width="2"/>
                </g>
                <rect x="38" y="548" width="252" height="55" rx="10" fill="#04111f" fill-opacity=".88" stroke="white" stroke-opacity=".32"/>
                <g transform="translate(56 563)" fill="none" stroke="#81ffed" stroke-width="2.1">
                    <path d="M8 0H0v8M16 0h8v8M0 16v8h8M16 24h8v-8"/>
                    <circle cx="12" cy="12" r="6"/>
                </g>
                ${label(96, 583, 'YOLOv8', 21, '#fff', 700)}
                ${label(194, 583, t('Demo', 'Démo', 'Demo'), 21, '#9de8d8', 550)}
            </g>`;
    }

    function supply(id, t) {
        const units = [68,72,74,89,83,78,96,124,104,89,98,103,91,97,112,135,142,126,102,132,134,152,149,166,149,162,179,152,129,133,156,173,193,188,181,191];
        const bars = row(units.length, i => {
            const projected = i >= 24;
            const color = projected ? '#ace7e8' : '#d6d7ff';
            return `<rect x="${125 + i*14.55}" y="${351 - units[i]*.85}" width="9.8" height="${units[i]*.85}" rx="3" fill="${color}"/>`;
        });
        return `
            <defs>
                <linearGradient id="${id}bg" x2=".64" y2="1">
                    <stop stop-color="#c8cdff"/><stop offset=".53" stop-color="#aab4f4"/><stop offset="1" stop-color="#7a7fe2"/>
                </linearGradient>
                <linearGradient id="${id}glow" x2="0" y2="1">
                    <stop stop-color="#676ae9" stop-opacity=".28"/><stop offset="1" stop-color="#676ae9" stop-opacity=".03"/>
                </linearGradient>
            </defs>
            <rect width="720" height="436" fill="url(#${id}bg)"/>
            <g class="cover-inventory">
                <rect x="43" y="40" width="634" height="357" rx="19" fill="#fff" stroke="#edf0ff" stroke-width="2"/>
                <rect x="72" y="69" width="35" height="35" rx="10" fill="#5c5af2"/>
                <g transform="translate(89 86)" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round">
                    <path d="M0-11l10 5v11L0 11l-10-6V-6ZM0 11V0l10-6M0 0l-10-6m5-2.5 10 5.9"/>
                </g>
                ${label(120, 95, t('Demand forecast', 'Prévision de la demande', 'Previsión de demanda'), 24, '#1c2140', 730)}
                <rect x="528" y="70" width="119" height="32" rx="8" fill="#f0effc"/>
                ${label(588, 91, t('Demo data', 'Démo', 'Ejemplo'), 15, '#514ab0', 650, 'middle')}
                <circle cx="79" cy="135" r="5" fill="#aaaefa"/>
                ${label(92, 140, t('Units', 'Unités', 'Unidades'), 14, '#4a5368', 550)}
                <path d="M200 135h20" stroke="#5550e7" stroke-width="3.5" stroke-linecap="round"/>
                ${label(230, 140, t('Sales history', 'Historique des ventes', 'Historial de ventas'), 14, '#4a5368', 550)}
                <path d="M425 135h20" stroke="#00969f" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="4 6"/>
                ${label(455, 140, t('Forecast', 'Prévisions', 'Previsión'), 14, '#4a5368', 550)}
                ${row(5, i => `<path d="M119 ${351-i*45}H649" stroke="#e1e4f4"/>${label(102, 356-i*45, i*50, 14, '#737991', 550, 'end')}`)}
                ${bars}
                <path d="M130 291C168 292 172 280 198 281S222 240 244 247S264 274 289 266S320 268 340 239S372 218 388 248S427 199 463 207V351H130Z" fill="url(#${id}glow)"/>
                <path d="M130 291C168 292 172 280 198 281S222 240 244 247S264 274 289 266S320 268 340 239S372 218 388 248S427 199 463 207" fill="none" stroke="#5550e7" stroke-width="4.5" stroke-linecap="round"/>
                <path d="M463 207C495 191 506 175 518 178S538 237 568 219S605 177 642 186" fill="none" stroke="#00969f" stroke-width="4.5" stroke-dasharray="7 9" stroke-linecap="round"/>
                <path d="M463 171V351" stroke="#6363cb" stroke-dasharray="4 5" stroke-width="1.5"/>
                <circle cx="463" cy="207" r="15" fill="#6664ef" fill-opacity=".17"/>
                <circle cx="463" cy="207" r="7" fill="#5654e8" stroke="#fff" stroke-width="2.5"/>
                <circle cx="642" cy="186" r="6" fill="#00969f" stroke="#fff" stroke-width="2.5"/>
                ${row(7, i => label(131 + i*84, 376, ['01','06','11','16','21','26','31'][i], 14, '#737991', 550, 'middle'))}
            </g>`;
    }

    const illustrations = new Map([
        ['swipewear', swipewear],
        ['eventalpha', eventalpha],
        ['car-damage', damage],
        ['smart-supply-chain', supply]
    ]);

    window.makeCover = (projectId, lang = 'en') => {
        const illustrate = illustrations.get(projectId);
        if (!illustrate) return '';
        const t = (en, fr, es) => lang === 'fr' ? fr : lang === 'es' ? es : en;
        // Separate paint servers and masks when a cover is reused in a dialog.
        const art = illustrate(`cover-${++nextId}-`, t);
        return `<svg class="cover-art" viewBox="0 0 720 436" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" font-family="Arial, sans-serif">${art}</svg>`;
    };
})();
