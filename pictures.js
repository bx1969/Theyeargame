// Finds a free-to-use picture for each question on Wikipedia / Wikimedia Commons.
const PIC = {};
const freePic = (t) => (t && t.source && t.source.includes('/wikipedia/commons/') ? t.source : null);
async function loadPictures() {
  const all = [...new Set([...Object.values(Q).flat().map((q) => q.page), ...(typeof DECADES === 'undefined' ? [] : Object.values(DECADES).flat())].filter(Boolean))];
  await Promise.all([loadPages(all.filter((p) => !p.startsWith('File:'))), loadFiles(all.filter((p) => p.startsWith('File:')))]);
}
async function loadFiles(files) {
  if (!files.length) return;
  try {
    const u = new URLSearchParams({ action: 'query', prop: 'imageinfo', iiprop: 'url', iiurlwidth: 960, format: 'json', formatversion: 2, origin: '*', titles: files.slice(0, 50).join('|') });
    const { query } = await (await fetch(`https://commons.wikimedia.org/w/api.php?${u}`)).json();
    query.pages.forEach((p) => { if (p.imageinfo) PIC[p.title] = { url: p.imageinfo[0].thumburl || p.imageinfo[0].url, file: p.title.slice(5) }; });
  } catch (e) { console.log('Pictures: some could not be loaded.', e.message); }
}
async function loadPages(pages) {
  const groups = []; while (pages.length) groups.push(pages.splice(0, 50));
  await Promise.all(groups.map(async (titles) => {
    try {
      const u = new URLSearchParams({ action: 'query', prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: 960, pilimit: 50, pilicense: 'free', redirects: 1, format: 'json', formatversion: 2, origin: '*', titles: titles.join('|') });
      const { query } = await (await fetch(`https://en.wikipedia.org/w/api.php?${u}`)).json();
      const follow = {}; [...(query.normalized || []), ...(query.redirects || [])].forEach((r) => { follow[r.from] = r.to; });
      const found = {}; query.pages.forEach((p) => { const url = freePic(p.thumbnail); if (url) found[p.title] = { url, file: p.pageimage }; });
      titles.forEach((t) => { let x = t; for (let i = 0; i < 4 && follow[x]; i++) x = follow[x]; if (found[x]) PIC[t] = found[x]; });
    } catch (e) { console.log('Pictures: some could not be loaded.', e.message); }
  }));
}
// Who made the picture and its license, shown with the answer.
async function pictureCredit(file) {
  if (!file) return 'Picture: Wikimedia Commons';
  try {
    const u = new URLSearchParams({ action: 'query', prop: 'imageinfo', iiprop: 'extmetadata', iiextmetadatafilter: 'Artist|LicenseShortName', format: 'json', formatversion: 2, origin: '*', titles: `File:${file}` });
    const m = (await (await fetch(`https://commons.wikimedia.org/w/api.php?${u}`)).json()).query.pages[0].imageinfo[0].extmetadata;
    const plain = (x) => (x ? new DOMParser().parseFromString(x.value, 'text/html').body.textContent.replace(/\s+/g, ' ').trim() : '');
    return ['Picture: ' + (plain(m.Artist).slice(0, 70) || 'Unknown'), plain(m.LicenseShortName), 'Wikimedia Commons'].filter(Boolean).join(', ');
  } catch { return 'Picture: Wikimedia Commons'; }
}
