(function () {
  "use strict";

  var STORAGE_KEY = "masalbooks_cookie_consent";
  var KLAVIYO_COMPANY_ID = "VzzqVC";
  var KLAVIYO_SCRIPT_URL =
    "https://static.klaviyo.com/onsite/js/" +
    KLAVIYO_COMPANY_ID +
    "/klaviyo.js?company_id=" +
    KLAVIYO_COMPANY_ID;
  var KLAVIYO_SUBSCRIBE_URL =
    "https://manage.kmail-lists.com/subscriptions/subscribe?a=" +
    KLAVIYO_COMPANY_ID +
    "&g=Rs5tmV";

  var form = document.querySelector(".klaviyo-form-W4MZFr");
  var fallback = null;
  var banner = null;
  var lastTrigger = null;
  var klaviyoLoaded = false;
  var choice = readChoice();

  function readChoice() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function saveChoice(value) {
    choice = value;
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      // Storage can be blocked; the current page still respects the choice.
    }
  }

  function getPrivacyUrl() {
    var script =
      document.currentScript ||
      document.querySelector('script[src*="consent.js"]');
    if (script && script.src) {
      try {
        return new URL(
          "../../pages/privacy/index.html#cookies",
          script.src
        ).href;
      } catch (error) {
        // Fall through to the live URL.
      }
    }
    return "https://masalbooks.com/pages/privacy/#cookies";
  }

  function createFallback() {
    if (!form || fallback) return;
    fallback = document.createElement("div");
    fallback.className = "signup-fallback";
    fallback.setAttribute("data-consent-fallback", "");
    fallback.innerHTML =
      '<p class="signup-fallback__text">Our signup form uses optional cookies. You can <a href="' +
      KLAVIYO_SUBSCRIBE_URL.replace(/&/g, "&amp;") +
      '" target="_blank" rel="noopener">subscribe on our signup page</a> instead.</p>';
    form.parentNode.insertBefore(fallback, form);
  }

  function setFormState(enabled) {
    if (!form) return;
    form.hidden = !enabled;
    if (fallback) fallback.hidden = enabled;
  }

  function initKlaviyo() {
    if (klaviyoLoaded || !form) return;
    klaviyoLoaded = true;

    if (!window.klaviyo) {
      window._klOnsite = window._klOnsite || [];
      try {
        window.klaviyo = new Proxy(
          {},
          {
            get: function (target, property) {
              if (property === "push") {
                return function () {
                  window._klOnsite.push.apply(window._klOnsite, arguments);
                };
              }
              return function () {
                var args = Array.prototype.slice.call(arguments);
                var callback =
                  typeof args[args.length - 1] === "function"
                    ? args.pop()
                    : undefined;
                var promise = new Promise(function (resolve) {
                  window._klOnsite.push(
                    [property].concat(args, [
                      function (result) {
                        if (callback) callback(result);
                        resolve(result);
                      },
                    ])
                  );
                });
                return promise;
              };
            },
          }
        );
      } catch (error) {
        window.klaviyo = window.klaviyo || [];
        window.klaviyo.push = function () {
          window._klOnsite.push.apply(window._klOnsite, arguments);
        };
      }
    }

    var script = document.createElement("script");
    script.async = true;
    script.type = "text/javascript";
    script.src = KLAVIYO_SCRIPT_URL;
    script.setAttribute("data-klaviyo-loader", "");
    document.head.appendChild(script);
  }

  function createBanner() {
    banner = document.createElement("aside");
    banner.className = "cookie-banner";
    banner.setAttribute("aria-label", "Cookie notice");
    banner.setAttribute("tabindex", "-1");
    banner.hidden = true;
    banner.innerHTML =
      '<button type="button" class="cookie-banner__close" data-cookie-close aria-label="Close cookie settings" hidden>&times;</button>' +
      '<p class="cookie-banner__title">Cookies</p>' +
      '<p class="cookie-banner__text">We use an email service provider to show our newsletter form and measure signups. It may set optional cookies if you accept. Essential storage remembers your choice. <a href="' +
      getPrivacyUrl() +
      '">Privacy policy</a></p>' +
      '<div class="cookie-banner__actions">' +
      '<button type="button" class="cookie-banner__btn cookie-banner__btn--primary" data-cookie-accept>Accept</button>' +
      '<button type="button" class="cookie-banner__btn" data-cookie-reject>Essential only</button>' +
      "</div>";
    document.body.appendChild(banner);
  }

  function openBanner(showClose, trigger) {
    if (!banner) createBanner();
    lastTrigger = trigger || null;
    var closeButton = banner.querySelector("[data-cookie-close]");
    closeButton.hidden = !showClose;
    banner.hidden = false;
    if (showClose) banner.focus();
  }

  function closeBanner() {
    if (!banner) return;
    banner.hidden = true;
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  function clearKlaviyoData() {
    ["__kla_id", "_kx"].forEach(function (name) {
      document.cookie = name + "=; Max-Age=0; path=/";
      document.cookie =
        name + "=; Max-Age=0; path=/; domain=" + window.location.hostname;
      document.cookie =
        name + "=; Max-Age=0; path=/; domain=." + window.location.hostname;
    });
    try {
      for (var i = window.localStorage.length - 1; i >= 0; i--) {
        var key = window.localStorage.key(i);
        if (
          key &&
          (key.indexOf("klaviyo") !== -1 ||
            key.indexOf("__kl") === 0 ||
            key === "$referrer" ||
            key === "$last_referrer" ||
            key.indexOf("kl-") === 0)
        ) {
          window.localStorage.removeItem(key);
        }
      }
    } catch (error) {
      // Ignore storage errors.
    }
    try {
      window.sessionStorage.removeItem("klaviyoPagesVisitCountV2");
    } catch (error) {
      // Ignore storage errors.
    }
  }

  function acceptCookies() {
    saveChoice("accepted");
    closeBanner();
    if (form) {
      setFormState(true);
      initKlaviyo();
    }
  }

  function rejectCookies() {
    var wasAccepted = choice === "accepted";
    saveChoice("rejected");
    closeBanner();
    if (wasAccepted) {
      clearKlaviyoData();
      if (klaviyoLoaded) {
        window.location.reload();
        return;
      }
    }
    setFormState(false);
  }

  document.addEventListener("click", function (event) {
    var target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    var acceptButton = target.closest("[data-cookie-accept]");
    if (acceptButton) {
      event.preventDefault();
      acceptCookies();
      return;
    }

    var rejectButton = target.closest("[data-cookie-reject]");
    if (rejectButton) {
      event.preventDefault();
      rejectCookies();
      return;
    }

    var closeButton = target.closest("[data-cookie-close]");
    if (closeButton) {
      event.preventDefault();
      closeBanner();
      return;
    }

    var settingsLink = target.closest("[data-cookie-settings]");
    if (settingsLink) {
      event.preventDefault();
      openBanner(true, settingsLink);
    }
  });

  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      window.location.reload();
    }
  });

  createFallback();

  if (form) {
    if (choice === "accepted") {
      setFormState(true);
      initKlaviyo();
    } else {
      setFormState(false);
      if (choice !== "rejected") {
        openBanner(false);
      }
    }
  }
})();
