import type { ReactNode } from 'react';
import logo from '@/logo.svg';

/** Cadre des pages sans session : la marque d'un côté, le formulaire de l'autre. */
export default function PageConnexion({ titre, sousTitre, pied, children }: {
  titre: string;
  sousTitre: ReactNode;
  pied: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="login-page">
      <div className="login-marque">
        <div className="login-marque-nom">
          <img src={logo} alt="" aria-hidden="true" />
          Financial AI Advisor
        </div>
        <p className="login-marque-titre">La BRVM,<br />lue chaque soir.</p>
        {/* Forme décorative, pas des cours réels */}
        <svg className="login-courbe" viewBox="0 0 130 40" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 35 10 32 20 34 30 27 40 29.5 50 24 60 27.5 70 20 80 22.5 90 14.5 100 17.5 110 9.5 120 12 130 5"
            fill="none" stroke="#8fe0da" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <section className="login-card" aria-labelledby="login-heading">
        <header>
          <h1 id="login-heading" className="login-card-title">{titre}</h1>
          <p className="login-card-sub">{sousTitre}</p>
        </header>
        {children}
        <p className="login-card-foot">{pied}</p>
      </section>
    </main>
  );
}
