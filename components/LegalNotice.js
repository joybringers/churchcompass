import { COMPANY, TRADEMARK_LINE, REGISTERED_LINE } from "@/lib/company";

// Trademark + registration notice used in footers. Inherits the footer's colour and size.
//   <LegalNotice />              -> trademark sentence + "Registered in United Kingdom (...) and Nigeria (...)."
//   <LegalNotice trademark={false} />  -> registration sentence only
export default function LegalNotice({ trademark = true, registered = true, className, style }) {
  return (
    <span className={className} style={style} title={`${COMPANY.name} registrations`}>
      {trademark && TRADEMARK_LINE}
      {trademark && registered && " "}
      {registered && REGISTERED_LINE}
    </span>
  );
}
