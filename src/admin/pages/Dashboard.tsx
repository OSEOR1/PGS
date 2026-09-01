import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon, type IconName } from "../../components/Icon";
import { apiGet } from "../../lib/api";
import { AdminPageHeader } from "../components/AdminPageHeader";

interface Counts {
  news: number;
  jobs: number;
  applications: number;
  newApplications: number;
  messages: number;
  newMessages: number;
}

export function Dashboard() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    async function load() {
      const [news, jobs, applications, messages] = await Promise.all([
        apiGet<unknown[]>("/admin/news"),
        apiGet<unknown[]>("/admin/jobs"),
        apiGet<{ status: string }[]>("/admin/applications"),
        apiGet<{ status: string }[]>("/admin/contact-messages"),
      ]);
      setCounts({
        news: news.length,
        jobs: jobs.length,
        applications: applications.length,
        newApplications: applications.filter((a) => a.status === "nouveau").length,
        messages: messages.length,
        newMessages: messages.filter((m) => m.status === "nouveau").length,
      });
    }
    load();
  }, []);

  const cards: { label: string; value: number | undefined; hint: string; icon: IconName; to: string }[] = [
    { label: "Actualités publiées", value: counts?.news, hint: "Affichées sur la page d'accueil", icon: "Newspaper", to: "/admin/actualites" },
    { label: "Postes ouverts", value: counts?.jobs, hint: "Affichés sur la page Carrière", icon: "BriefcaseBusiness", to: "/admin/postes" },
    { label: "Candidatures reçues", value: counts?.applications, hint: `${counts?.newApplications ?? 0} nouvelle(s)`, icon: "FileText", to: "/admin/candidatures" },
    { label: "Messages de contact", value: counts?.messages, hint: `${counts?.newMessages ?? 0} nouveau(x)`, icon: "MessageSquare", to: "/admin/messages" },
  ];

  return (
    <div>
      <AdminPageHeader title="Tableau de bord" subtitle="Vue d'ensemble du contenu et des demandes reçues sur le site." />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className="group rounded-xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-flame-300 hover:shadow-xl"
          >
            <span className="flex h-12 w-12 items-center justify-center bg-navy-950">
              <Icon name={card.icon} size={22} className="text-flame-400" />
            </span>
            <p className="mt-5 font-display text-3xl font-bold text-navy-950">{card.value ?? "—"}</p>
            <p className="mt-1 text-sm font-semibold text-navy-950">{card.label}</p>
            <p className="mt-1 text-xs text-slate-500">{card.hint}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
