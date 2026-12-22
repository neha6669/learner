// Track Telegram join-button clicks. The link remains usable if Pixel is blocked.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-subscribe]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Subscribe");
      }
    });
  });
});
