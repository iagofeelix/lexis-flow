import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { StatusBadge } from "@/components/ui/status-badge";
import { processosMock } from "@/data/mockData";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { 
  Eye, 
  Bell, 
  Calendar, 
  Building2, 
  MoreHorizontal,
  Plus,
  Filter
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MonitoredProcess {
  id: string;
  processo: typeof processosMock[0];
  alertaAtivo: boolean;
  ultimaVerificacao: string;
  novasMovimentacoes: number;
}

export default function Monitoramento() {
  const [monitorados, setMonitorados] = useState<MonitoredProcess[]>(
    processosMock.slice(0, 4).map((p, i) => ({
      id: String(i + 1),
      processo: p,
      alertaAtivo: i < 3,
      ultimaVerificacao: "2024-12-20T14:30:00",
      novasMovimentacoes: i === 0 ? 2 : i === 1 ? 1 : 0,
    }))
  );

  const toggleAlerta = (id: string) => {
    setMonitorados((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, alertaAtivo: !m.alertaAtivo } : m
      )
    );
  };

  const totalAlertas = monitorados.filter((m) => m.alertaAtivo).length;
  const totalMovimentacoes = monitorados.reduce(
    (acc, m) => acc + m.novasMovimentacoes,
    0
  );

  return (
    <AppLayout
      title="Monitoramento"
      subtitle="Acompanhe seus processos e receba alertas de movimentações"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Processos Monitorados</p>
                <p className="mt-1 text-3xl font-bold text-foreground">
                  {monitorados.length}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Alertas Ativos</p>
                <p className="mt-1 text-3xl font-bold text-foreground">
                  {totalAlertas}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Bell className="h-6 w-6 text-accent" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Novas Movimentações</p>
                <p className="mt-1 text-3xl font-bold text-accent">
                  {totalMovimentacoes}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <Calendar className="h-6 w-6 text-success" />
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filtrar
          </Button>
          <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Plus className="h-4 w-4" />
            Adicionar Processo
          </Button>
        </div>

        {/* List */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-12 gap-4 border-b border-border bg-secondary/30 px-6 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <div className="col-span-4">Processo</div>
            <div className="col-span-2">Tribunal</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Última Verificação</div>
            <div className="col-span-1 text-center">Alerta</div>
            <div className="col-span-1"></div>
          </div>

          <div className="divide-y divide-border">
            {monitorados.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-4 items-center px-6 py-4 hover:bg-secondary/20 transition-colors"
              >
                <div className="col-span-4">
                  <Link
                    to={`/processo/${item.processo.id}`}
                    className="group"
                  >
                    <p className="font-mono text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      {item.processo.numero}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {item.processo.autor} vs. {item.processo.reu}
                    </p>
                  </Link>
                  {item.novasMovimentacoes > 0 && (
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                      {item.novasMovimentacoes} nova(s) movimentação(ões)
                    </span>
                  )}
                </div>

                <div className="col-span-2">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    {item.processo.tribunal}
                  </span>
                </div>

                <div className="col-span-2">
                  <StatusBadge status={item.processo.status} size="sm" />
                </div>

                <div className="col-span-2 text-sm text-muted-foreground">
                  {new Date(item.ultimaVerificacao).toLocaleString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>

                <div className="col-span-1 flex justify-center">
                  <Switch
                    checked={item.alertaAtivo}
                    onCheckedChange={() => toggleAlerta(item.id)}
                  />
                </div>

                <div className="col-span-1 flex justify-end">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Ver detalhes</DropdownMenuItem>
                      <DropdownMenuItem>Configurar alertas</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Remover monitoramento
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
