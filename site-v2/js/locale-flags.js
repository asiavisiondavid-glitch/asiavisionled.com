/* Asia Vision — draft locale gates (es / pt-BR / de).
   Source of truth: /i18n/locales.json
   All three feature flags default to false.
   This file does not add hreflang, sitemap URLs, or indexing unless the
   matching flag is the boolean true. A failed fetch fails closed. */
(function (root) {
  "use strict";

  var ORIGIN = "https://asiavisionled.com";

  function features(cfg) {
    return (cfg && cfg.features) || {};
  }

  function hreflangUnlocked(cfg) {
    return features(cfg).draftLocaleHreflang === true;
  }

  function sitemapUnlocked(cfg) {
    return features(cfg).draftLocaleSitemap === true;
  }

  function indexingUnlocked(cfg) {
    return features(cfg).draftLocaleIndexing === true;
  }

  function joinPublic(prefix, shellPath) {
    var base = prefix.charAt(prefix.length - 1) === "/" ? prefix : prefix + "/";
    if (!shellPath) return base;
    return base + shellPath;
  }

  function pagePath(shellPath) {
    if (!shellPath) return "/";
    return "/" + shellPath;
  }

  /* Full alternate set for a shell path.
     Draft locales are included only when draftLocaleHreflang is true.
     Callers that render tags must also keep EN/ZH static tags unchanged
     until that flag is on. */
  function hreflangLinks(cfg, shellPath) {
    if (!cfg) return [];
    var links = [];
    (cfg.indexedLocales || []).forEach(function (loc) {
      links.push({
        hreflang: loc.hreflang,
        href: ORIGIN + joinPublic(loc.publicPath, shellPath)
      });
      if (loc.xDefault) {
        links.push({
          hreflang: "x-default",
          href: ORIGIN + joinPublic(loc.publicPath, shellPath)
        });
      }
    });
    /* Enable path: set features.draftLocaleHreflang to true.
       Leave it false until the checklist in locales.json enablement is done. */
    if (!hreflangUnlocked(cfg)) return links;
    (cfg.draftLocales || []).forEach(function (loc) {
      links.push({
        hreflang: loc.hreflang,
        href: ORIGIN + joinPublic(loc.publicPath, shellPath)
      });
    });
    return links;
  }

  /* Enable path for sitemap.xml: flip draftLocaleSitemap, then set each
     draft locale sitemap:true and clear noindex/notForIndexing, then append
     the returned URLs. Any earlier state returns []. */
  function sitemapEntries(cfg) {
    if (!sitemapUnlocked(cfg)) return [];
    var out = [];
    (cfg.draftLocales || []).forEach(function (loc) {
      if (loc.sitemap !== true || loc.noindex === true || loc.notForIndexing === true) return;
      (cfg.shellPaths || []).forEach(function (shellPath) {
        out.push(ORIGIN + joinPublic(loc.publicPath, shellPath));
      });
    });
    return out;
  }

  function shellFromLocation(pathname) {
    var path = pathname || "/";
    var prefixes = ["/", "/zh/", "/es/", "/pt/", "/de/"];
    var i;
    for (i = 0; i < prefixes.length; i++) {
      var prefix = prefixes[i];
      if (prefix === "/") continue;
      if (path === prefix.slice(0, -1) || path === prefix) return "";
      if (path.indexOf(prefix) === 0) return path.slice(prefix.length);
    }
    if (path === "/") return "";
    return path.replace(/^\//, "");
  }

  function apply(cfg) {
    if (typeof document === "undefined") return;
    /* Indexing and hreflang stay off unless each flag is boolean true.
       noindex meta written in the HTML is left in place either way:
       removing it is a separate content change, not a side effect of this file. */
    if (!hreflangUnlocked(cfg)) return;
    var shellPath = shellFromLocation(window.location.pathname);
    hreflangLinks(cfg, shellPath).forEach(function (item) {
      if (document.querySelector('link[rel="alternate"][hreflang="' + item.hreflang + '"]')) return;
      var el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = item.hreflang;
      el.href = item.href;
      document.head.appendChild(el);
    });
  }

  root.AVLocale = {
    hreflangUnlocked: hreflangUnlocked,
    sitemapUnlocked: sitemapUnlocked,
    indexingUnlocked: indexingUnlocked,
    hreflangLinks: hreflangLinks,
    sitemapEntries: sitemapEntries,
    shellFromLocation: shellFromLocation,
    pagePath: pagePath,
    apply: apply
  };

  if (typeof document === "undefined" || typeof fetch !== "function") return;

  fetch("/i18n/locales.json", { credentials: "same-origin" })
    .then(function (res) {
      if (!res.ok) throw new Error("locales");
      return res.json();
    })
    .then(apply)
    .catch(function () {
      /* Fail closed: leave the document head unchanged. */
    });
})(typeof window !== "undefined" ? window : globalThis);
