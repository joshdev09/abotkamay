interface GmailDraft {
  to: string;
  subject: string;
  body: string;
}

/** Gmail's own compose page. It works on any device, signed in to Gmail. */
export function gmailWebLink({ to, subject, body }: GmailDraft): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** How long to wait for the Gmail app before opening the website instead. */
const APP_WAIT = 2000;

/**
 * On phones, opens the draft in the Gmail app. Returns false on computers, so
 * the link opens the Gmail website as usual.
 */
export function openGmailApp(draft: GmailDraft): boolean {
  const agent = navigator.userAgent;
  const isAndroid = /Android/i.test(agent);
  // iPads say "Macintosh", but unlike Macs they have a touch screen.
  const isApple =
    /iPhone|iPad|iPod/i.test(agent) ||
    (/Macintosh/i.test(agent) && navigator.maxTouchPoints > 1);
  if (!isAndroid && !isApple) {
    return false;
  }

  const query = `subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
  const webLink = gmailWebLink(draft);
  const appLink = isAndroid
    ? // Chrome opens the Gmail app, or the website if it isn't installed.
      `intent:${draft.to}?${query}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(webLink)};end`
    : `googlegmail:///co?to=${encodeURIComponent(draft.to)}&${query}`;

  // When the app opens, this page is hidden. If it is still showing, the app
  // didn't open (not installed, or a browser that blocks app links).
  const timer = window.setTimeout(() => {
    if (document.visibilityState === "visible") {
      window.location.assign(webLink);
    }
  }, APP_WAIT);
  document.addEventListener(
    "visibilitychange",
    () => window.clearTimeout(timer),
    { once: true }
  );
  window.location.assign(appLink);
  return true;
}
