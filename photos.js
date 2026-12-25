// 사진 목록 — 사진을 img/photos/ 에 넣고 여기에 한 줄 추가하세요. 최신 날짜가 위로 옵니다.
// Photo list — put the file in img/photos/ and add one entry. Newest first.
//
// file:   img/photos/ 안의 파일 이름 / file name
// date:   "YYYY-MM-DD"
// width, height: 픽셀 크기 / size in pixels
// ko, en: 사진 설명 (선택) / caption (optional)
window.PHOTOS = [
  // { file: "2026-12-25.jpg", date: "2026-12-25", width: 1600, height: 1200, ko: "제주", en: "Jeju" },
];

(function () {
  var list = document.getElementById("photos");
  if (!list) return;

  var base = document.currentScript.src.replace(/photos\.js.*$/, "img/photos/");
  var lang = document.documentElement.lang;

  window.PHOTOS.slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  }).forEach(function (photo, i) {
    var caption = photo[lang] || "";
    var date = photo.date.replace(/-/g, ".");

    var figure = document.createElement("figure");
    var img = document.createElement("img");
    if (i > 0) img.loading = "lazy";
    if (photo.width) img.width = photo.width;
    if (photo.height) img.height = photo.height;
    img.alt = caption || date;
    img.src = base + encodeURIComponent(photo.file);
    figure.appendChild(img);

    var text = document.createElement("figcaption");
    var time = document.createElement("time");
    time.dateTime = photo.date;
    time.textContent = date;
    text.appendChild(time);
    if (caption) text.appendChild(document.createTextNode(" " + caption));
    figure.appendChild(text);

    list.appendChild(figure);
  });
})();
