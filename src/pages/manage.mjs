import { cfg, icon, B, esc, phoneHtml } from '../lib.mjs';
import { head } from '../ui.mjs';

/**
 * /manage-booking/#t=<token> — Palmquay-branded "cancel or reschedule" page.
 * Linked only from booking emails (never in menus or the sitemap). The token stays in the
 * URL fragment, so it is never sent to the web server. Changes are made in the CRM by the
 * n8n "Manage Booking" workflow, using the CRM's own rules (24-hour cutoff, no double booking).
 */
const S = cfg.session;
const URL_ = S.manageWebhookUrl;
if (URL_ && !/^https:\/\/[^\s"'<>]+$/.test(URL_)) throw new Error('session.manageWebhookUrl must be an https:// URL');

export default URL_ ? {
  path: '/manage-booking/',
  title: `Manage Your Booking | ${B.publicName}`,
  description: `Reschedule or cancel your ${B.publicName} ${S.name}.`,
  noindex: true,
  standalone: true,
  bodyClass: 'is-session',
  body: () => `
<section class="section section--sand" aria-labelledby="mb-h">
  <div class="container-wide book">
    <div class="book__intro">
      ${head({ kicker: 'Your booking', title: `Manage your ${esc(S.name)}`, id: 'mb-h' })}
      <p>Reschedule or cancel online up to 24 hours before your session. Within 24 hours, please reply to your confirmation email or call ${phoneHtml()}.</p>
    </div>
    <div class="wiz mbk" data-manage data-manage-url="${esc(URL_)}" data-open-days="${(S.openDays || [1, 2, 3, 4, 5]).map(Number).join(',')}" data-tz-label="${esc(S.slotsTimeZoneLabel || B.timeZoneLabel)}" aria-live="polite">
      <p class="mbk__loading" data-mb-loading>Loading your booking…</p>
      <div class="wiz__err" role="alert" data-mb-err hidden></div>

      <div data-mb-view hidden>
        <h2 class="wiz__legend" tabindex="-1">Your ${esc(S.name)}</h2>
        <dl class="review" data-mb-details></dl>
        <p class="wiz__hint" data-mb-note></p>
        <div class="wiz__actions" data-mb-actions><button type="button" class="btn btn--ghost" data-mb-cancel>Cancel booking</button><button type="button" class="btn btn--ink" data-mb-resched>Reschedule</button></div>
      </div>

      <div data-mb-pick hidden>
        <h2 class="wiz__legend" tabindex="-1">Pick a new day and time</h2>
        <div class="wiz__cal">
          <div class="cal">
            <div class="cal__bar"><button type="button" class="cal__nav" data-cal-prev aria-label="Previous month">‹</button><p class="cal__month" data-cal-month aria-live="polite"></p><button type="button" class="cal__nav" data-cal-next aria-label="Next month">›</button></div>
            <div class="cal__dow" aria-hidden="true"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div>
            <div class="cal__grid" data-cal-grid role="group" aria-label="Available days"></div>
          </div>
          <div class="slots">
            <p class="slots__h" data-slots-h>Choose a day to see times</p>
            <div class="slots__grid" data-slots role="radiogroup" aria-label="Available times"></div>
          </div>
        </div>
        <p class="wiz__hint">Times shown in ${esc(S.slotsTimeZoneLabel || B.timeZoneLabel)}. Your payment carries over to the new time.</p>
        <div class="wiz__actions"><button type="button" class="btn btn--ghost" data-mb-back>Back</button><button type="button" class="btn btn--mango" data-mb-confirm>Confirm new time</button></div>
      </div>

      <div data-mb-cancelbox hidden>
        <h2 class="wiz__legend" tabindex="-1">Cancel this booking?</h2>
        <p data-mb-cancel-when></p>
        <div class="field"><label for="mb-reason">Reason (optional)</label><textarea id="mb-reason" rows="3" maxlength="500" data-mb-reason></textarea></div>
        <p class="wiz__hint">Would a different time work better? You can reschedule instead.</p>
        <div class="wiz__actions"><button type="button" class="btn btn--ghost" data-mb-back>Keep my booking</button><button type="button" class="btn btn--ink" data-mb-cancel-go>Yes, cancel it</button></div>
      </div>

      <div class="wiz__done" data-mb-done tabindex="-1" hidden>
        ${icon('check', 'wiz__done-icon')}
        <h3 data-mb-done-h></h3>
        <p data-mb-done-p></p>
        <p data-mb-done-more></p>
      </div>
      <noscript><p class="wiz__off">This page needs JavaScript. Please reply to your confirmation email or call ${phoneHtml()}.</p></noscript>
    </div>
  </div>
</section>`,
} : null;
