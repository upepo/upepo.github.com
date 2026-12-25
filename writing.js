// 글 목록 — 새 글을 쓰면 여기에 한 줄 추가하세요. 날짜순 정렬은 자동입니다.
// Writing list — add one entry per post. Sorted by date automatically.
//
// date:   "YYYY-MM-DD"
// title:  글 제목 / post title
// url:    글이 있는 곳 (Notion, 블로그 등) / where the post lives
// lang:   "ko" | "en"  (선택 / optional)
// source: 플랫폼 이름 (선택) / platform name (optional), e.g. "Notion"
window.WRITING = [
  // { date: "2026-10-22", title: "첫 번째 글", url: "https://example.com", lang: "ko", source: "Notion" },
];

(function () {
  var list = document.getElementById("writing");
  if (!list) return;

  var pageLang = document.documentElement.lang;
  var posts = window.WRITING.slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });

  if (posts.length === 0) {
    var empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = pageLang === "ko" ? "아직 글이 없습니다." : "Nothing here yet.";
    list.appendChild(empty);
    return;
  }

  posts.forEach(function (post) {
    var li = document.createElement("li");

    var time = document.createElement("time");
    time.dateTime = post.date;
    time.textContent = post.date.replace(/-/g, ".");

    var body = document.createElement("span");
    var a = document.createElement("a");
    a.href = post.url;
    a.textContent = post.title;
    if (post.lang) a.hreflang = post.lang;
    body.appendChild(a);

    var tags = [];
    if (post.lang && post.lang !== pageLang) tags.push(post.lang.toUpperCase());
    if (post.source) tags.push(post.source);
    if (tags.length) {
      var meta = document.createElement("span");
      meta.className = "meta";
      meta.textContent = tags.join(" · ");
      body.appendChild(meta);
    }

    li.appendChild(time);
    li.appendChild(body);
    list.appendChild(li);
  });
})();
