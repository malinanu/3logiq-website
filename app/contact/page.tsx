import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact 3logiq in Colombo, Sri Lanka: email, phone, WhatsApp and address.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  const tel = business.phone.replace(/\s/g, "");
  return (
    <article className="page">
      <div className="wrap">
        <p className="t-label muted">Contact</p>
        <h1>Contact 3logiq</h1>
        <p className="t-lead">We reply {business.replyTime}, from Colombo, Sri Lanka (GMT+5:30).</p>
        <ul className="rows page-list">
          <li><span className="rows__name">Email</span><p><a className="link" href={`mailto:${business.email}`}>{business.email}</a></p></li>
          <li><span className="rows__name">Phone</span><p><a className="link" href={`tel:${tel}`}>{business.phone}</a></p></li>
          <li><span className="rows__name">WhatsApp</span><p><a className="link" href={business.whatsapp} rel="noopener">Message us on WhatsApp</a></p></li>
          <li><span className="rows__name">Address</span><p>{business.legalName}, {business.address}</p></li>
          <li><span className="rows__name">Hours</span><p>Monday to Friday, Sri Lanka time</p></li>
        </ul>
        <div className="btn-row" style={{ marginTop: "var(--s-7)" }}>
          <a className="btn btn--primary" href="/#start">Start a project</a>
        </div>
      </div>
    </article>
  );
}
