import { ButtonLink } from '@/components/ui/button';
import { ESEAL_DESK, telHref, whatsappUrl } from '@/lib/company';

/**
 * WhatsApp first, then the two desk numbers — the conversion order, and the
 * brief's "Primary button" / "Secondary button". One primary per view.
 *
 * The WhatsApp link is the bare wa.me URL the brief gives, with no prefilled
 * message. Each call button carries its full number in the label, because on
 * a border yard the number IS the information: someone may dial it from
 * another phone.
 */
export function ContactButtons({ id, context }: { id?: string; context: 'hero' | 'closing' }) {
  return (
    <div
      id={id}
      className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      data-context={context}
    >
      <ButtonLink href={whatsappUrl()} variant="primary" size="lg" className="w-full sm:w-auto">
        WhatsApp us
      </ButtonLink>
      {ESEAL_DESK.map((phone) => (
        <ButtonLink
          key={phone.e164}
          href={telHref(phone)}
          variant="secondary"
          size="lg"
          className="w-full sm:w-auto"
        >
          Call {phone.display}
        </ButtonLink>
      ))}
    </div>
  );
}
