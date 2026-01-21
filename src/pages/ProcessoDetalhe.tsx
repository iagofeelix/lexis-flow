import { useParams, Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { StatusBadge } from "@/components/ui/status-badge";
import { AndamentoItem } from "@/components/dashboard/AndamentoItem";
import { processosMock, andamentosMock } from "@/data/mockData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  Star, 
  Bell, 
  Share2, 
  Download,
  Building2,
  Calendar,
  DollarSign,
  User,
  Users,
  Briefcase,
  FileText,
  Gavel
} from "lucide-react";

export default function ProcessoDetalhe() {
  const { id } = useParams();
  const processo = processosMock.find((p) => p.id === id) || processosMock[0];

  const decisoesMock = [
    {
      id: "1",
      tipo: "Decisão Interlocutória",
      data: "2024-12-15",
      magistrado: "Dr. Roberto Antônio Ferreira",
      resumo: "Defere o pedido de produção de provas documentais requerido pela parte autora. Intime-se a parte contrária para manifestação no prazo de 15 dias.",
    },
    {
      id: "2",
      tipo: "Despacho",
      data: "2024-11-28",
      magistrado: "Dr. Roberto Antônio Ferreira",
      resumo: "Recebo a contestação apresentada pela parte ré. Vista à parte autora para réplica no prazo legal.",
    },
    {
      id: "3",
      tipo: "Sentença",
      data: "2024-11-15",
      magistrado: "Dr. Roberto Antônio Ferreira",
      resumo: "Recebo a inicial e defiro a citação da parte ré pelo correio, com AR, para responder no prazo de 15 dias.",
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <Link
              to="/consulta"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para consulta
            </Link>
            
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground font-mono">
                {processo.numero}
              </h1>
              <StatusBadge status={processo.status} />
            </div>
            
            <p className="text-lg text-muted-foreground">
              {processo.classe}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Star className="h-4 w-4" />
              Favoritar
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Bell className="h-4 w-4" />
              Monitorar
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="h-4 w-4" />
              Compartilhar
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tribunal</p>
                <p className="font-medium text-foreground">{processo.tribunal}</p>
              </div>
            </div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Briefcase className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Instância</p>
                <p className="font-medium text-foreground">{processo.instancia}</p>
              </div>
            </div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10">
                <Calendar className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Distribuição</p>
                <p className="font-medium text-foreground">
                  {new Date(processo.dataDistribuicao).toLocaleDateString("pt-BR")}
                </p>
              </div>
            </div>
          </div>
          
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <DollarSign className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Valor da Causa</p>
                <p className="font-medium text-foreground">{processo.valorCausa}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="visao-geral" className="space-y-6">
          <TabsList className="bg-card border border-border p-1">
            <TabsTrigger value="visao-geral" className="gap-2">
              <FileText className="h-4 w-4" />
              Visão Geral
            </TabsTrigger>
            <TabsTrigger value="partes" className="gap-2">
              <Users className="h-4 w-4" />
              Partes
            </TabsTrigger>
            <TabsTrigger value="andamentos" className="gap-2">
              <Calendar className="h-4 w-4" />
              Andamentos
            </TabsTrigger>
            <TabsTrigger value="decisoes" className="gap-2">
              <Gavel className="h-4 w-4" />
              Decisões
            </TabsTrigger>
          </TabsList>

          {/* Visão Geral */}
          <TabsContent value="visao-geral" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Dados do Processo */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  Dados do Processo
                </h3>
                <dl className="space-y-4">
                  <div className="flex justify-between border-b border-border pb-3">
                    <dt className="text-sm text-muted-foreground">Número</dt>
                    <dd className="font-mono text-sm font-medium text-foreground">
                      {processo.numero}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-border pb-3">
                    <dt className="text-sm text-muted-foreground">Classe</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {processo.classe}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-border pb-3">
                    <dt className="text-sm text-muted-foreground">Assunto</dt>
                    <dd className="text-sm font-medium text-foreground text-right max-w-[60%]">
                      {processo.assunto}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-border pb-3">
                    <dt className="text-sm text-muted-foreground">Tribunal</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {processo.tribunal}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-muted-foreground">Status</dt>
                    <dd>
                      <StatusBadge status={processo.status} size="sm" />
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Último Andamento */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 text-lg font-semibold text-foreground">
                  Último Andamento
                </h3>
                <div className="rounded-lg bg-accent/5 border border-accent/20 p-4">
                  <p className="text-sm text-foreground leading-relaxed">
                    {processo.ultimoAndamento}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {new Date(processo.dataUltimoAndamento).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Partes */}
          <TabsContent value="partes" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Autor */}
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-info/10">
                    <User className="h-5 w-5 text-info" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-info">
                      Autor
                    </p>
                    <h4 className="text-lg font-semibold text-foreground">
                      {processo.autor}
                    </h4>
                  </div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-4">
                  <p className="text-sm text-muted-foreground">Advogado</p>
                  <p className="font-medium text-foreground">
                    {processo.advogadoAutor}
                  </p>
                </div>
              </div>

              {/* Réu */}
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/10">
                    <User className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-warning">
                      Réu
                    </p>
                    <h4 className="text-lg font-semibold text-foreground">
                      {processo.reu}
                    </h4>
                  </div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-4">
                  <p className="text-sm text-muted-foreground">Advogado</p>
                  <p className="font-medium text-foreground">
                    {processo.advogadoReu}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Andamentos */}
          <TabsContent value="andamentos">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  Linha do Tempo
                </h3>
                <span className="text-sm text-muted-foreground">
                  {andamentosMock.length} andamentos
                </span>
              </div>
              <div className="space-y-0">
                {andamentosMock.map((andamento, index) => (
                  <AndamentoItem
                    key={andamento.id}
                    andamento={andamento}
                    showLine={index < andamentosMock.length - 1}
                  />
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Decisões */}
          <TabsContent value="decisoes">
            <div className="space-y-4">
              {decisoesMock.map((decisao) => (
                <div
                  key={decisao.id}
                  className="rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30"
                >
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        {decisao.tipo}
                      </span>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {decisao.magistrado}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(decisao.data).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">
                    {decisao.resumo}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
