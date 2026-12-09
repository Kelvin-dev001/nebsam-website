'use client';

import { ButtonLink } from '@/components/ui/button';
import { useBottomBar } from '@/components/ui/use-bottom-bar';
import { ESEAL_DESK, telHref, whatsappUrl } from '@/lib/company';
import { EVENTS } from '@/lib/constants';
import { track } from '@/lib/analytics';

/**
 * THE eSEALS CALL BAR — phones only (Sprint 17), the page's one client island.
 *
 * Readers here are drivers and agents on a phone at a yard, so the desk has to
 * be one tap away all the way down a long page. The bar slides up once the
 * hero's buttons have gone above the screen and leaves when they are back,
 * like the product page's buy bar, and it uses that bar's CSS (`.buy-bar`,
 * `.glass-bar`: 96% navy, no blur) and its behaviour (useBottomBar), including
 * the WCAG 2.4.11 focus clearance. While it is open the floating WhatsApp
 * button steps aside: the bar already offers WhatsApp.
 *
 * It duplicates the hero's buttons; the server-rendered hero and closing
 * section stay the full version. With JavaScript off the bar never opens.
 */
export function EsealsCallBar() {
  const open = useBottomBar('eseal-actions', 'whatsapp');
  const [desk] = ESEAL_DESK;

  return (
    <div
      className="buy-bar glass-bar md:hidden"
      data-open={open ? 'true' : 'false'}
      data-section="dark"
      role="region"
      aria-label="Call or WhatsApp the eSeal desk"
    >
      <div className="mx-auto grid w-full max-w-shell grid-cols-[auto_1fr] gap-3 px-5 py-3">
        <ButtonLink
          href={whatsappUrl()}
          variant="primary"
          size="md"
          onClick={() =>
            track(EVENTS.whatsappClick, {
              source: window.location.pathname,
              context: 'eseal_call_bar',
            })
          }
        >
          WhatsApp
        </ButtonLink>
        <ButtonLink
          href={telHref(desk)}
          variant="secondary"
          size="md"
          className="whitespace-nowrap"
          onClick={() =>
            track(EVENTS.phoneClick, {
              source: window.location.pathname,
              context: 'eseal_call_bar',
            })
          }
        >
          Call {desk.display}
        </ButtonLink>
      </div>
    </div>
  );
}
