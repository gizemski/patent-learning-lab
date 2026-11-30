/* ---------- line icons ----------
   Our own simple outline icons, drawn for this project (no third-party icon set) (24px grid, 1.75 stroke, currentColor).
   Icons are decorative: the text next to them always carries the meaning,
   so they are hidden from assistive technology. */
const ICONS={
  book:'<rect x="3" y="4" width="8" height="16" rx="1"/><rect x="13" y="4" width="8" height="16" rx="1"/><path d="M6 8.5h2M6 12h2M16 8.5h2M16 12h2"/>',
  quiz:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
  chat:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 17v4l4-4"/>',
  chart:'<path d="M4 20h16"/><rect x="5.5" y="12" width="3" height="8"/><rect x="10.5" y="7" width="3" height="13"/><rect x="15.5" y="4" width="3" height="16"/>',
  file:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
  award:'<circle cx="12" cy="9" r="5.5"/><path d="M9 14v7l3-2 3 2v-7"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.3"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x:'<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>',
  chevron:'<path d="m7 10 5 5 5-5"/>',
  turn:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
  grip:'<circle cx="9" cy="6" r=".8"/><circle cx="15" cy="6" r=".8"/><circle cx="9" cy="12" r=".8"/><circle cx="15" cy="12" r=".8"/><circle cx="9" cy="18" r=".8"/><circle cx="15" cy="18" r=".8"/>'
};
const ic=name=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
