const FEEDS = {
  "/podcast/bbc.php": {
    channelTitle: "BBC News",
    itemPrefix: "BBC",
    fileSuffix: "BBC",
  },
  "/podcast/voa.php": {
    channelTitle: "VOA News",
    itemPrefix: "VOA",
    fileSuffix: "VOA",
  },
  "/podcast/npr.php": {
    channelTitle: "NPRNEWS News",
    itemPrefix: "NPRNEWS",
    fileSuffix: "NPRNEWS",
  },
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function pad2(n) {
  return String(n).padStart(2, "0");
}

// Compute date parts in Asia/Shanghai (UTC+8, no DST), matching old server TZ.
function shanghaiParts(ms) {
  const d = new Date(ms + 8 * 3600 * 1000);
  return {
    year: d.getUTCFullYear(),
    month: pad2(d.getUTCMonth() + 1),
    day: pad2(d.getUTCDate()),
    hour: pad2(d.getUTCHours()),
    minute: pad2(d.getUTCMinutes()),
    second: pad2(d.getUTCSeconds()),
    dow: DAYS_OF_WEEK[d.getUTCDay()],
    monName: MONTHS[d.getUTCMonth()],
  };
}

function formatRfc2822Shanghai(ms) {
  const p = shanghaiParts(ms);
  return `${p.dow}, ${p.day} ${p.monName} ${p.year} ${p.hour}:${p.minute}:${p.second} +0800`;
}

function renderPutclubRss(feed, nowMs = Date.now()) {
  const pubDate = formatRfc2822Shanghai(nowMs);
  const items = [];
  for (let offset = 0; offset < 8; offset++) {
    const p = shanghaiParts(nowMs - offset * 86400 * 1000);
    const ymd = `${p.year}${p.month}${p.day}`;
    const ymDay = `${p.year}${p.month}/${p.day}`;
    items.push(
      `<item>\n` +
      `<title>${feed.itemPrefix} - ${ymd}</title>\n` +
      `<enclosure url="http://download.putclub.com/newupdate/sest/${ymDay}/putclub.com_${ymd}${feed.fileSuffix}.mp3" type="audio/mpeg" />\n` +
      `<pubDate>${pubDate}</pubDate>\n` +
      `</item>`
    );
  }
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss xmlns:itunes="http://www.itunes.com/DTDs/Podcast-1.0.dtd" version="2.0">\n` +
    `<channel>\n` +
    `<title>${feed.channelTitle}</title>\n` +
    `${items.join("\n")}\n` +
    `</channel>\n` +
    `</rss>\n`
  );
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const feed = FEEDS[path];
    if (feed) {
      const xml = renderPutclubRss(feed);
      return new Response(request.method === "HEAD" ? null : xml, {
        status: 200,
        headers: {
          "Content-Type": "application/rss+xml; charset=utf-8",
          "Cache-Control": "public, max-age=1800",
        },
      });
    }

    if (path === "/podcast/90sotv.php") {
      const target = new URL("/podcast/90sotv.rss", url.origin);
      const upstream = await fetch(target.toString(), {
        method: request.method,
      });
      if (!upstream.ok) {
        return new Response("Not Found", { status: upstream.status });
      }
      return new Response(request.method === "HEAD" ? null : upstream.body, {
        status: 200,
        headers: {
          "Content-Type": "application/rss+xml; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
        },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};
