(() => {
  const root = document.documentElement;
  const theme = document.querySelector("#switch-theme");
  const dialog = document.querySelector("#search");
  const input = document.querySelector("#query");
  const results = dialog.querySelector(".results");
  const status = dialog.querySelector(".search-status");
  const open = document.querySelector("#show-search");
  const labelTheme = () => {
    const label = root.dataset.theme === "day" ? "切换到深色模式" : "切换到浅色模式";
    theme.title = label;
    theme.setAttribute("aria-label", label);
  };
  const giscusTheme = () => (root.dataset.theme === "day" ? "light" : "transparent_dark");
  const syncGiscusTheme = () => {
    const frame = document.querySelector("iframe.giscus-frame");
    if (!frame) return;
    frame.contentWindow?.postMessage(
      { giscus: { setConfig: { theme: giscusTheme() } } },
      "https://giscus.app"
    );
  };
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "day" ? "night" : "day";
    try { localStorage.setItem("shawphy-theme", root.dataset.theme); } catch {}
    labelTheme();
    syncGiscusTheme();
  });
  labelTheme();
  document.querySelector(".tools").hidden = false;

  const giscusMount = document.querySelector(".giscus-mount");
  if (giscusMount) {
    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.dataset.repo = giscusMount.dataset.repo;
    script.dataset.repoId = giscusMount.dataset.repoId;
    script.dataset.category = giscusMount.dataset.category;
    script.dataset.categoryId = giscusMount.dataset.categoryId;
    script.dataset.mapping = "specific";
    script.dataset.term = giscusMount.dataset.term;
    script.dataset.strict = "1";
    script.dataset.reactionsEnabled = "1";
    script.dataset.emitMetadata = "0";
    script.dataset.inputPosition = "top";
    script.dataset.theme = giscusTheme();
    script.dataset.lang = giscusMount.dataset.lang || "zh-CN";
    script.dataset.loading = "lazy";
    giscusMount.append(script);
  }

  // A tiny runnable example on the desktop in the illustration.
  const monitor = document.querySelector(".monitor");
  if (monitor) {
    monitor.hidden = false;
    let timer;
    const reset = () => {
      monitor.classList.remove("running");
      monitor.querySelector("output").textContent = "";
    };
    monitor.addEventListener("click", () => {
      clearTimeout(timer);
      if (monitor.classList.contains("running")) return reset();
      const message = "Hello, world!";
      console.log(message);
      monitor.classList.add("running");
      monitor.querySelector("output").textContent = message;
      timer = setTimeout(reset, 5000);
    });
  }

  let posts, loading;
  function filter() {
    if (!posts) return;
    const query = input.value.toLowerCase().trim();
    const terms = query.split(/\s+/);
    const matches = query ? posts.filter(post => terms.every(term => post.search.includes(term))) : posts.slice(0, 8);
    status.textContent = !query ? "最近发布" : matches.length ? "找到 " + matches.length + " 篇文章" : "没有找到相关文章，试试其他关键词";
    results.replaceChildren(...matches.map(post => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const time = document.createElement("time");
      time.textContent = time.dateTime = post.date;
      link.href = post.url;
      link.append(time, post.title);
      item.append(link);
      return item;
    }));
    results.scrollTop = 0;
  }
  async function loadIndex() {
    status.textContent = "正在加载文章索引…";
    try {
      const response = await fetch(dialog.dataset.src);
      if (!response.ok) throw new Error();
      posts = (await response.json()).map(post => ({
        ...post,
        search: [post.title, post.topics, post.date].join(" ").toLowerCase()
      }));
      filter();
    } catch {
      status.textContent = "文章索引加载失败，请关闭后重试。";
    } finally {
      loading = null;
    }
  }
  function showSearch() {
    dialog.showModal();
    input.focus();
    input.select();
    if (!posts && !loading) loading = loadIndex();
  }
  open.addEventListener("click", showSearch);
  input.addEventListener("input", filter);
  dialog.querySelector("#close-search").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener("keydown", async event => {
    if (event.isComposing || event.defaultPrevented) return;
    if (!dialog.open) {
      if (event.target.matches("input,textarea,select,[contenteditable]")) return;
      if (event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k")) {
        event.preventDefault();
        showSearch();
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    } else if (event.key === "Enter" && event.target === input) {
      event.preventDefault();
      const submitted = input.value;
      if (loading) await loading;
      if (dialog.open && input.value === submitted) results.querySelector("a")?.click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const links = Array.from(results.querySelectorAll("a"));
      const current = links.indexOf(document.activeElement);
      event.preventDefault();
      const next = current + (event.key === "ArrowDown" ? 1 : -1);
      (links[next] || input).focus();
    }
  });
})();
