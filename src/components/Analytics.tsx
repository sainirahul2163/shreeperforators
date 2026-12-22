import Script from "next/script";

/** Loads Google Tag Manager only when NEXT_PUBLIC_GTM_ID is set, and pushes a dataLayer event for every [data-lead] click. */
export function Analytics() {
  const gtm = process.env.NEXT_PUBLIC_GTM_ID;
  return (
    <>
      <Script id="lead-clicks" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        document.addEventListener('click', function (e) {
          var el = e.target && e.target.closest ? e.target.closest('[data-lead]') : null;
          if (el) window.dataLayer.push({ event: 'lead_click', lead_type: el.getAttribute('data-lead'), page: location.pathname });
        });
      `}</Script>
      {gtm && (
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}</Script>
      )}
    </>
  );
}
