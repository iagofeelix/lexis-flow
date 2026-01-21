import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { alertasMock } from "@/data/mockData";
import { Bell, Check, Trash2, Filter, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

export default function Alertas() {
  const [alertas, setAlertas] = useState(alertasMock);

  const marcarComoLido = (id: string) => {
    setAlertas((prev) =>
      prev.map((a) => (a.id === id ? { ...a, lido: true } : a))
    );
  };

  const marcarTodosComoLidos = () => {
    setAlertas((prev) => prev.map((a) => ({ ...a, lido: true })));
  };

  const removerAlerta = (id: string) => {
    setAlertas((prev) => prev.filter((a) => a.id !== id));
  };

  const naoLidos = alertas.filter((a) => !a.lido).length;

  const tipoColors: Record<string, string> = {
    "Novo Andamento": "bg-info/10 text-info border-info/30",
    "Decisão": "bg-accent/10 text-accent border-accent/30",
    "Publicação": "bg-primary/10 text-primary border-primary/30",
    "Intimação": "bg-warning/10 text-warning border-warning/30",
  };

  return (
    <AppLayout
      title="Alertas"
      subtitle="Gerencie suas notificações de processos"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
              <Bell className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">
                {naoLidos > 0 ? `${naoLidos} alertas não lidos` : "Todos os alertas lidos"}
              </p>
              <p className="text-sm text-muted-foreground">
                {alertas.length} alertas no total
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filtrar
            </Button>
            {naoLidos > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={marcarTodosComoLidos}
                className="gap-2"
              >
                <CheckCheck className="h-4 w-4" />
                Marcar todos como lidos
              </Button>
            )}
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {alertas.map((alerta, index) => (
            <div
              key={alerta.id}
              className={cn(
                "group rounded-xl border bg-card p-5 transition-all animate-slide-up",
                alerta.lido
                  ? "border-border"
                  : "border-accent/30 bg-accent/5"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                {/* Indicator */}
                <div
                  className={cn(
                    "mt-1 h-3 w-3 flex-shrink-0 rounded-full",
                    alerta.lido ? "bg-muted" : "bg-accent animate-pulse-glow"
                  )}
                />

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                        tipoColors[alerta.tipo] || "bg-secondary text-secondary-foreground"
                      )}
                    >
                      {alerta.tipo}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(alerta.data).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <p className="text-foreground">{alerta.descricao}</p>

                  <Link
                    to={`/processo/1`}
                    className="mt-2 inline-block font-mono text-sm text-accent hover:underline"
                  >
                    {alerta.processoNumero}
                  </Link>
                </div>

                {/* Actions */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!alerta.lido && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => marcarComoLido(alerta.id)}
                      className="h-8 w-8"
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removerAlerta(alerta.id)}
                    className="h-8 w-8 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {alertas.length === 0 && (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <Bell className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-medium text-foreground">
                Nenhum alerta
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Você não possui alertas no momento.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
