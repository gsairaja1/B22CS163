export function saveUrl(code, url) {
  const urls = JSON.parse(localStorage.getItem("urls")) || [];
  urls.push({
    code,
    originalUrl: url,
    createdAt: Date.now()
  });
  localStorage.setItem("urls", JSON.stringify(urls));
}

export function getUrls() {
  return JSON.parse(localStorage.getItem("urls")) || [];
}
