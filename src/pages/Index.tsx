import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/ui/stat-card";
import { ProcessoCard } from "@/components/dashboard/ProcessoCard";
import { AndamentoItem } from "@/components/dashboard/AndamentoItem";
import { dashboardStats, processosMock, andamentosMock } from "@/data/mockData";
import { 
  Briefcase, 
  Bell, 
  TrendingUp, 
  Building2,
  ArrowRight,
  FileText
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function Index() {
  const tribunalData = Object.entries(dashboardStats.processosPorTribunal).map(
    ([tribunal, count]) => ({ tribunal, count })
  );

  return (
    <AppLayout 
      title="Dashboard" 
      subtitle="Visão geral dos seus processos e atividades"
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Processos Acompanhados"
            value={dashboardStats.processosAcompanhados}
            icon={Briefcase}
            trend={{ value: 8, isPositive: true }}
            variant="primary"
          />
          <StatCard
            title="Novos Andamentos"
            value={dashboardStats.novosAndamentos}
            subtitle="Últimos 7 dias"
            icon={TrendingUp}
            variant="accent"
          />
          <StatCard
            title="Alertas Ativos"
            value={dashboardStats.alertasAtivos}
            icon={Bell}
          />
          <StatCard
            title="Tribunais Monitorados"
            value={Object.keys(dashboardStats.processosPorTribunal).length}
            icon={Building2}
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Evolution Chart */}
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Evolução Processual
                </h3>
                <p className="text-sm text-muted-foreground">
                  Processos e andamentos por mês
                </p>
              </div>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dashboardStats.evolucaoMensal}>
                  <defs>
                    <linearGradient id="colorProcessos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorAndamentos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="mes" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      boxShadow: "var(--shadow-lg)",
                    }}
                    labelStyle={{ color: "hsl(var(--foreground))" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="processos"
                    name="Processos"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorProcessos)"
                  />
                  <Area
                    type="monotone"
                    dataKey="andamentos"
                    name="Andamentos"
                    stroke="hsl(var(--accent))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorAndamentos)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tribunal Distribution */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground">
                Por Tribunal
              </h3>
              <p className="text-sm text-muted-foreground">
                Distribuição de processos
              </p>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tribunalData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis 
                    type="number" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="tribunal" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    width={50}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar 
                    dataKey="count" 
                    name="Processos"
                    fill="hsl(var(--accent))" 
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Processes */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Últimos Processos Acessados
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Processos recentemente visualizados
                  </p>
                </div>
              </div>
              <Link to="/consulta">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  Ver todos
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="divide-y divide-border p-4">
              {processosMock.slice(0, 4).map((processo) => (
                <div key={processo.id} className="py-3 first:pt-0 last:pb-0">
                  <ProcessoCard processo={processo} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Timeline */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                  <TrendingUp className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    Andamentos Recentes
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Últimas movimentações relevantes
                  </p>
                </div>
              </div>
              <Link to="/alertas">
                <Button variant="ghost" size="sm" className="gap-1.5">
                  Ver todos
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="p-4">
              {andamentosMock.slice(0, 5).map((andamento, index) => (
                <AndamentoItem 
                  key={andamento.id} 
                  andamento={andamento}
                  showLine={index < 4}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
