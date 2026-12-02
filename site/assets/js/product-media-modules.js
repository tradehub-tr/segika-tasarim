/* Modül sayfalarındaki tanıtım videoları: aynı anda tek video oynar.
   Videolar preload="none" ile gelir; ağ yükü yalnız kullanıcı oynatınca başlar. */
(function () {
  "use strict";
  var videos = document.querySelectorAll("video[data-sg-video]");
  if (!videos.length) return;
  document.addEventListener("play", function (event) {
    var current = event.target;
    if (!current || !current.matches || !current.matches("video[data-sg-video]")) return;
    for (var i = 0; i < videos.length; i++) {
      if (videos[i] !== current && !videos[i].paused) videos[i].pause();
    }
  }, true);
  /* Kaynak oynatılamazsa (ör. tarayıcı WebM desteklemiyor) resmi bağlantıyı görünür kıl */
  for (var j = 0; j < videos.length; j++) {
    var sources = videos[j].querySelectorAll("source");
    var last = sources[sources.length - 1];
    if (!last) continue;
    last.addEventListener("error", function (event) {
      var figure = event.target.closest("figure");
      if (figure) figure.classList.add("sg-pm-video-failed");
    });
  }
})();
