# upepo.net

빌드 도구 없는 순수 HTML/CSS 개인 홈페이지.

```
index.html      한국어 (/)
en/index.html   영어 (/en/)
photos/         사진 탭 (/photos/), 영어는 en/photos/
style.css       공통 스타일 (다크 모드 자동)
writing.js      글 목록 데이터 — 두 언어 페이지가 함께 사용
photos.js       사진 목록 데이터 — 두 언어 페이지가 함께 사용
favicon.svg
img/            첫 화면 사진, img/photos/ 는 사진 탭용
2014/           2014년 옛 사이트 (홈에서 링크하지 않음)
```

## 미리보기

`index.html`을 브라우저로 바로 열면 됩니다. 또는:

```sh
python3 -m http.server 8000   # http://localhost:8000
```

## 글 추가

글은 어디에 써도 됩니다. `writing.js`의 `WRITING` 배열에 한 줄을 추가하세요.
지금은 글 목록을 페이지에서 빼 둔 상태입니다. 다시 넣으려면 `<ul class="writing" id="writing"></ul>`과 `writing.js` 스크립트를 페이지에 추가하세요.

```js
{ date: "2026-10-22", title: "글 제목", url: "https://...", lang: "ko", source: "Notion" },
```

## 사진 추가

`img/photos/`에 파일을 넣고 `photos.js`의 `PHOTOS` 배열에 한 줄을 추가하세요. 올리기 전에 크기를 줄이고 위치 정보를 지우세요.

## 배포

GitHub Pages. `upepo/upepo.github.com` 저장소의 `master`에 올리면 upepo.net에 반영됩니다.
옛 사이트 원본은 `archive-2014` 브랜치에 있습니다.
