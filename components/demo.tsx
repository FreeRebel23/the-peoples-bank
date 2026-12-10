"use client";

import { useState } from "react";

const moments = [
  { title: "Probier’s mit einem Beispielprofil.", copy: "Wähle, wie du dein Banking nutzen würdest. Für die Demo genügt diese eine Auswahl." },
  { title: "Schau dir dein Banking an.", copy: "Im echten Ablauf würde hier eine Identitätsprüfung stattfinden. In der Demo überspringst du sie per Klick." },
  { title: "Dein Beispiel ist eingerichtet.", copy: "Du hast den Ablauf durchgespielt. Es wurde kein Konto, Depot oder Mitgliedschaftsvertrag angelegt." },
];

export function OpenDemo() {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState("Everyday als Gehaltskonto");
  return (
    <section className="demo-card theme--sage" aria-labelledby="demo-heading">
      <p className="eyebrow">Produktdemo · Schritt {step + 1} von {moments.length}</p>
      <div aria-live="polite" aria-atomic="true">
        <h2 id="demo-heading">{moments[step].title}</h2><p>{moments[step].copy}</p>
      </div>
      {step === 0 ? (
        <label>Was möchtest du ausprobieren?
          <select value={plan} onChange={event => setPlan(event.target.value)}>
            <option>Everyday als Gehaltskonto</option><option>Peoples Cash für Rücklagen</option><option>Invest Direct als Depot</option><option>Membership als Teilhaber</option>
          </select>
        </label>
      ) : <p className="demo-choice">Deine Auswahl · {plan}</p>}
      <div className="demo-actions">
        {step > 0 && step < moments.length - 1 && <button className="button button--outline" type="button" onClick={() => setStep(step - 1)}>Zurück</button>}
        <button className="button button--primary" type="button" onClick={() => setStep(step === moments.length - 1 ? 0 : step + 1)}>
          {["Weiter zur Vorschau", "Demo abschließen", "Demo neu starten"][step]}
        </button>
      </div>
    </section>
  );
}

export function LoginDemo() {
  const [open, setOpen] = useState(false);
  return (
    <section className="demo-card theme--lavender" aria-labelledby="login-demo-heading">
      <p className="eyebrow">Fiktives Beispielprofil</p>
      <h2 id="login-demo-heading">Ein Blick in Everyday.</h2>
      <p>Schau dir ohne Zugangsdaten an, wie eine vereinfachte Banking-Übersicht aussehen kann.</p>
      <button type="button" className="button button--primary" aria-expanded={open} aria-controls="login-preview" onClick={() => setOpen(!open)}>{open ? "Vorschau schließen" : "Beispielansicht öffnen"}</button>
      <dl className="overview-list" id="login-preview" hidden={!open}>
        <div><dt>Everyday · verfügbar</dt><dd>2.480,00 €</dd></div>
        <div><dt>Peoples Cash · Rücklage</dt><dd>4.250,00 €</dd></div>
        <div><dt>Letzter Beispielumsatz · Einkauf</dt><dd>−34,20 €</dd></div>
      </dl>
    </section>
  );
}
