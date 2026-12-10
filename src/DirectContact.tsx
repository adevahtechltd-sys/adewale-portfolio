import { emailEnquiry, publicContact, whatsappEnquiry } from "./contact";

export function DirectContact({ compact = false }: { compact?: boolean }) {
  const email = emailEnquiry(publicContact.email);
  const whatsapp = whatsappEnquiry(publicContact.whatsapp);
  return (
    <div className={compact ? "direct-contact compact" : "direct-contact"}>
      {email && (
        <a href={email}>
          {compact ? "Email" : "Send an Email"}
          {!compact && <span>{publicContact.email}</span>}
        </a>
      )}
      {whatsapp && (
        <a href={whatsapp}>
          {compact ? "WhatsApp" : "Chat on WhatsApp"}
          {!compact && (
            <span>
              {publicContact.whatsapp?.replace(
                /^(\+234)(\d{3})(\d{3})(\d{4})$/,
                "$1 $2 $3 $4",
              )}
            </span>
          )}
        </a>
      )}
    </div>
  );
}
