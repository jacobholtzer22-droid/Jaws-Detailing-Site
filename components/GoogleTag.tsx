import { site } from "@/site.config";

/**
 * Google Ads tag (gtag.js) plus the two conversion events, rendered from the
 * root layout. Server component with plain script tags so it adds no client JS.
 *
 *   call  a click on any tel: link (one delegated listener on the document)
 *   form  the contact form, on a 2xx from the CRM (ContactForm calls
 *         window.gtag itself after a successful POST)
 *
 * IDs come from site.tracking. Renders nothing when googleAdsId is empty.
 */
export default function GoogleTag() {
  const t = site.tracking;
  if (!t.googleAdsId) return null;
  const js = [
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
    "gtag('js',new Date());",
    `gtag('config',${JSON.stringify(t.googleAdsId)});`,
    `(function(){var call=${JSON.stringify(t.conversions.call)};`,
    "if(call)document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^=\"tel:\"]');if(a)gtag('event','conversion',{send_to:call});},true);",
    "})();",
  ].join("");
  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${t.googleAdsId}`}
      />
      <script id="google-tag" dangerouslySetInnerHTML={{ __html: js }} />
    </>
  );
}
