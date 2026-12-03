// STRATA tasks: serves your open Google Tasks to the desktop Expedition skin.
// One task per line: due date (YYYY-MM-DD, empty if none) | list name | title
// Setup: script.google.com > New project > paste this > Services (+) > Tasks API > Add
//        Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone > Deploy
//        Copy the web app URL into Rainmeter\Skins\Strata\@Resources\Tasks.inc after TasksURL=
function doGet() {
  const out = [];
  const lists = (Tasks.Tasklists.list({ maxResults: 100 }).items) || [];
  lists.forEach(function (l) {
    let pageToken;
    do {
      const r = Tasks.Tasks.list(l.id, { showCompleted: false, showHidden: false, maxResults: 100, pageToken: pageToken });
      (r.items || []).forEach(function (t) {
        if (!t.title || t.status === 'completed') return;
        const due = t.due ? t.due.substring(0, 10) : '';
        out.push([due, l.title, t.title].map(function (s) { return String(s).replace(/[\r\n|]+/g, ' '); }).join('|'));
      });
      pageToken = r.nextPageToken;
    } while (pageToken);
  });
  return ContentService.createTextOutput(out.join('\n')).setMimeType(ContentService.MimeType.TEXT);
}
