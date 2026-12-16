(function () {
  function detectOS() {
    var ua = (navigator.userAgent || "").toLowerCase();
    if (ua.indexOf("mac") !== -1) return { key: "mac", label: "macOS" };
    if (ua.indexOf("linux") !== -1 && ua.indexOf("android") === -1) {
      return { key: "linux", label: "Linux" };
    }
    return { key: "windows", label: "Windows" };
  }

  var os = detectOS();
  var primaryLabel = document.getElementById("primaryDownloadLabel");
  if (primaryLabel) {
    primaryLabel.textContent = "Download for " + os.label;
  }

  var matchingCard = document.querySelector('.platform-card[data-os="' + os.key + '"]');
  if (matchingCard) {
    matchingCard.classList.add("is-recommended");
    var tag = matchingCard.querySelector(".os-tag");
    if (tag) {
      tag.textContent = "Recommended";
    }
  }

  var notice = document.getElementById("downloadNotice");
  var closeBtn = document.getElementById("closeNoticeBtn");
  var triggers = document.querySelectorAll(".js-download-trigger");

  triggers.forEach(function (el) {
    el.addEventListener("click", function () {
      if (notice) {
        notice.hidden = false;
      }
    });
  });

  if (closeBtn && notice) {
    closeBtn.addEventListener("click", function () {
      notice.hidden = true;
    });
  }
})();
