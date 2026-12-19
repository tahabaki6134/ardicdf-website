"use client";

import type { FormEvent } from "react";

const quoteEmail = "epslamyusuf@gmail.com";
const phone = "+905327438441";

function openQuoteEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const read = (name: string) => String(data.get(name) ?? "").trim();
  const subject = encodeURIComponent("EPSLAM | Teklif talebi");
  const body = encodeURIComponent(
    ["Ad soyad: " + read("ad"), "Telefon: " + read("telefon"),
     "E-posta: " + read("email"), "", "Proje açıklaması:", read("mesaj")].join("\n")
  );
  window.location.href = `mailto:${quoteEmail}?subject=${subject}&body=${body}`;
}

export default function ContactBlock() {
  return (
<section id="iletisim" className="section soft">
          <div className="wrap contact-grid">
            <div>
              <div className="eyebrow">Teklif alın</div>
              <h2>Bir fikriniz mi var?</h2>
              <p className="contact-lead">Ölçü, adet ve varsa çizim veya model bilgilerini iletin. Projenizi üretim yöntemi açısından değerlendirelim.</p>
              <div className="contact-info">
                <p><b>Adres</b><br/>Ferhatpaşa Mah., Karadeniz Cad. No: 131<br/>34779 Ataşehir / İstanbul</p>
                <p><a href="https://www.google.com/maps/search/?api=1&amp;query=EPSLAM%20Yap%C4%B1&amp;query_place_id=ChIJWZfCyWDPyhQRZ6XABhDOoZQ" target="_blank" rel="noopener noreferrer">Google Haritalar’da aç</a></p>
                <p><b>E-posta</b><br/><a href={`mailto:${quoteEmail}`}>{quoteEmail}</a></p>
                <p><b>Telefon</b><br/><a href={`tel:${phone}`}>+90 532 743 84 41</a></p>
              </div>
            </div>
            <form className="form" onSubmit={openQuoteEmail} aria-describedby="quote-note">
              <label>Ad Soyad<input required autoComplete="name" name="ad" placeholder="Adınız" /></label>
              <label>Telefon<input type="tel" autoComplete="tel" name="telefon" placeholder="05xx xxx xx xx" /></label>
              <label className="full">E-posta<input type="email" autoComplete="email" required name="email" placeholder="ornek@firma.com" /></label>
              <label className="full">Proje Açıklaması<textarea required name="mesaj" placeholder="Ölçü, adet, kullanım alanı ve projenizi kısaca anlatın." /></label>
              <button className="button submit full" type="submit">E-posta taslağını aç</button>
              <p id="quote-note" className="full">Göndermeden önce teklif talebinizi e-posta uygulamanızda kontrol edebilirsiniz.</p>
            </form>
          </div>
        </section>);
}
