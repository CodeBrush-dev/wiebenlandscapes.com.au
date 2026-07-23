// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.wiebenlandscapes.com.au",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.wiebenlandscapes.com.au/","title_tag":"Landscape Design Melbourne & Construction | Wieben Landscapes","meta_description":"Landscape design and construction in Melbourne’s eastern suburbs. Expert stonework, paving, decks, irrigation, lighting, planting and concreting services."},{"page_url":"https://www.wiebenlandscapes.com.au/about","title_tag":"Landscape Design Melbourne Specialists | Wieben Landscapes","meta_description":"About Wieben Landscapes in Melbourne’s eastern suburbs. Over 25 years’ experience in landscape design, stonework, paving and construction for residential projects."},{"page_url":"https://www.wiebenlandscapes.com.au/services","title_tag":"Landscape Construction & Design Melbourne | Wieben Landscapes","meta_description":"Comprehensive landscape construction in Melbourne: stonework, paving, decks, pergolas, irrigation systems, garden lighting, retaining walls, planting and concreting."},{"page_url":"https://www.wiebenlandscapes.com.au/projects","title_tag":"Landscape Construction Melbourne Projects | Wieben Landscapes","meta_description":"View Melbourne landscaping projects featuring stonework, paving, retaining walls, planting, decks and irrigation. Quality landscape construction across eastern suburbs."},{"page_url":"https://www.wiebenlandscapes.com.au/gallery","title_tag":"Landscape Design & Stonework Melbourne Gallery | Wieben Landscapes","meta_description":"Photo gallery of Melbourne landscape design and construction: stonework, paving, decks, pergolas, planting, garden lighting, irrigation systems and concreting work."}],"keywords":["landscape design melbourne","landscape construction melbourne","stonework services melbourne","paving installation melbourne","decks and pergolas melbourne","irrigation systems melbourne","garden lighting melbourne","retaining walls melbourne","planting services melbourne","concreting services melbourne"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.wiebenlandscapes.com.au/#localbusiness",
  "url": "https://www.wiebenlandscapes.com.au/",
  "name": "Wieben Landscapes",
  "description": "Wieben Landscapes provides professional landscape design and construction services in the eastern suburbs of Melbourne, including stonework, paving, decks, concrete work, irrigation, lighting, and planting.",
  "image": [
    "https://static.wixstatic.com/media/752193_6d918f5c3ded41e79ba8587e0411f619~mv2_d_2592_1936_s_2.jpg/v1/fill/w_288,h_215,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/752193_6d918f5c3ded41e79ba8587e0411f619~mv2_d_2592_1936_s_2.jpg",
    "https://static.wixstatic.com/media/752193_9d7ed049491f4815813a1414c151cf75~mv2_d_2592_1936_s_2.jpg/v1/fill/w_146,h_109,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/752193_9d7ed049491f4815813a1414c151cf75~mv2_d_2592_1936_s_2.jpg",
    "https://static.wixstatic.com/media/752193_8e658be5a03b4401b0925c54300198aa~mv2.jpg/v1/fill/w_298,h_198,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/752193_8e658be5a03b4401b0925c54300198aa~mv2.jpg",
    "https://static.wixstatic.com/media/752193_1e327db2df7143cfac0d64ff63f49d7a~mv2.jpg/v1/fill/w_983,h_368,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_3583%2520(002)_edited.jpg",
    "https://static.wixstatic.com/media/752193_935b308b95fd473d8c79fb41ee10d048%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/752193_935b308b95fd473d8c79fb41ee10d048%7Emv2.png"
  ],
  "logo": "https://static.wixstatic.com/media/752193_935b308b95fd473d8c79fb41ee10d048%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/752193_935b308b95fd473d8c79fb41ee10d048%7Emv2.png",
  "email": "mailto:wiebenlandscapes@bigpond.com",
  "telephone": "+61-417-829-194",
  "areaServed": [
    {
      "@type": "City",
      "name": "Burwood East"
    },
    {
      "@type": "City",
      "name": "Melbourne"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Burwood East",
    "addressRegion": "VIC",
    "addressCountry": "AU"
  },
  "sameAs": [],
  "founder": {
    "@type": "Person",
    "name": "Ingo Wieben",
    "description": "Founder and principal of Wieben Landscapes, with nearly 30 years of experience in civil and residential landscape design and construction in Australia and Germany."
  },
  "foundingDate": "2010",
  "serviceType": "Landscape design and construction",
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Landscape design and construction",
        "description": "A comprehensive landscape design and construction service including consultation, CAD design, permits, and full project execution.",
        "areaServed": [
          {
            "@type": "City",
            "name": "Burwood East"
          },
          {
            "@type": "City",
            "name": "Melbourne"
          }
        ]
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Stonework",
        "description": "Installation of all types of stone for feature or retaining walls, planter boxes, and cladding, with a speciality in dry stack stone walls using locally sourced natural stones."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Paving",
        "description": "Supply and installation of all types of paving stone in various patterns, including bluestone, sandstone, concrete pavers, granite cobblestones, and exposed aggregate concrete driveways."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Decks, gates and timberwork",
        "description": "Design and construction of decks, pergolas, gates, fences, seats and other timber structures using a wide variety of locally sourced timbers."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Concrete work",
        "description": "Reinforced concrete slabs and footings for masonry walls, paving, driveways and footpaths, including exposed aggregate finishes."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Tanks and irrigation",
        "description": "Installation of irrigation systems for planted areas and water tanks of various sizes, connected to roofs and automated with quality pumps and controllers."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Garden lighting",
        "description": "Design and installation of low and high voltage outdoor lighting to enhance garden atmosphere, especially at night."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Planting",
        "description": "Development and implementation of planting schemes aligned with the construction plan, using drought-resistant and locally sourced plants."
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
