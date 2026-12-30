import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '@/api/client';
import type { Stats } from '@/api/types';
import { Badge, Card, ErrorBox, KV, Loader, Stat } from '@/components/ui';
import { date, dateHeure, montant, nombre, score } from '@/lib/format';

export default function DashboardPage() {
  const navigate = useNavigate();
  const stats = useQuery({ queryKey: ['stats'], queryFn: () => api.get<Stats>('/admin/stats') });

  if (stats.isLoading) return <Loader />;
  if (stats.error) return <ErrorBox error={stats.error} />;
  const s = stats.data!;
  const max = Math.max(1, ...s.signups.map((j) => j.count));

  return (
    <>
      <section className="heros" aria-label="Comptes">
        <div>
          <div className="heros-label">Comptes</div>
          <div className="heros-valeur">{nombre(s.users.total)}</div>
          <div className="muted">+{s.users.new_7d} cette semaine, +{s.users.new_30d} sur 30 jours</div>
          <Link to="/utilisateurs">Voir les comptes</Link>
        </div>
        <div>
          <div className="histo" role="img" aria-label={`${s.users.new_30d} inscriptions sur 30 jours`}>
            {s.signups.map((j) => (
              <div key={j.day} className="histo-col" title={`${date(j.day)} : ${j.count}`}>
                <div className={`histo-barre${j.count ? '' : ' vide'}`} style={{ height: `${(j.count / max) * 100}%` }} />
              </div>
            ))}
          </div>
          <div className="histo-axe small muted">
            <span>{date(s.signups[0]?.day)}</span>
            <span>Inscriptions par jour</span>
            <span>{date(s.signups[s.signups.length - 1]?.day)}</span>
          </div>
        </div>
      </section>

      <div className="stats">
        <Stat value={montant(s.payments.revenue_30d)} label="Encaissé sur 30 jours" hint={`${montant(s.payments.revenue_total)} au total`} onClick={() => navigate('/paiements')} />
        <Stat value={nombre(s.users.pro)} label="Comptes Pro" hint={`${s.users.total ? Math.round((s.users.pro / s.users.total) * 100) : 0} % des comptes`} onClick={() => navigate('/utilisateurs?plan=pro')} />
        <Stat value={nombre(s.users.active_7d)} label="Connectés sur 7 jours" hint={s.users.inactive ? `${nombre(s.users.inactive)} compte(s) désactivé(s)` : undefined} onClick={s.users.inactive ? () => navigate('/utilisateurs?status=inactive') : undefined} />
        <Stat value={nombre(s.payments.pending)} label="Paiements en attente" hint={`${nombre(s.payments.completed)} payés`} onClick={() => navigate('/paiements?status=pending')} />
        <Stat value={nombre(s.assistant.today)} label="Questions aujourd'hui" hint={`${nombre(s.assistant.last_7d)} sur 7 jours, à l'assistant`} />
      </div>

        <Card title="Modèle et données" right={<Link className="small" to="/modele">Détails</Link>}>
          <div className="kv large">
            <KV label="Modèle">{s.model.name ?? 'Non entraîné'}</KV>
            <KV label="Dernier entraînement">{dateHeure(s.model.trained_at)}</KV>
            <KV label="ROC AUC (test)">{score(s.model.roc_auc)}</KV>
            <KV label="Bat la référence naïve">
              {s.model.beats_baseline === null ? '—' : s.model.beats_baseline ? <Badge ton="vert">Oui</Badge> : <Badge ton="orange">Non</Badge>}
            </KV>
            <KV label="Titres suivis"><Link to="/historiques">{s.structures}</Link></KV>
            <KV label="Positions saisies">{nombre(s.positions)}</KV>
          </div>
        </Card>
    </>
  );
}
