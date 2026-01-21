import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { pessoasMock } from "@/data/mockData";
import { Search, User, Building2, FileText, ArrowRight, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";

export default function Pessoas() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPessoas = pessoasMock.filter(
    (p) =>
      p.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.documento.includes(searchQuery)
  );

  const pessoasFisicas = filteredPessoas.filter((p) => p.tipo === "Pessoa Física");
  const pessoasJuridicas = filteredPessoas.filter(
    (p) => p.tipo === "Pessoa Jurídica"
  );

  const PessoaCard = ({ pessoa }: { pessoa: typeof pessoasMock[0] }) => (
    <Link
      to={`/pessoas/${pessoa.id}`}
      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-accent/30 hover:shadow-md"
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-xl ${
          pessoa.tipo === "Pessoa Física"
            ? "bg-info/10 text-info"
            : "bg-accent/10 text-accent"
        }`}
      >
        {pessoa.tipo === "Pessoa Física" ? (
          <User className="h-7 w-7" />
        ) : (
          <Building2 className="h-7 w-7" />
        )}
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
          {pessoa.nome}
        </h3>
        <p className="text-sm text-muted-foreground font-mono">{pessoa.documento}</p>
        <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" />
            {pessoa.totalProcessos} processos ({pessoa.processosAtivos} ativos)
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            Atualizado em {new Date(pessoa.ultimaAtualizacao).toLocaleDateString("pt-BR")}
          </span>
        </div>
      </div>

      <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
    </Link>
  );

  return (
    <AppLayout
      title="Pessoas & Empresas"
      subtitle="Consulte partes envolvidas em processos"
    >
      <div className="space-y-6">
        {/* Search */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-4 text-center text-xl font-semibold text-foreground">
              Buscar Pessoas ou Empresas
            </h2>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Digite o nome, CPF ou CNPJ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 pl-12 text-base"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <Tabs defaultValue="todos" className="space-y-6">
          <TabsList className="bg-card border border-border p-1">
            <TabsTrigger value="todos" className="gap-2">
              Todos
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">
                {filteredPessoas.length}
              </span>
            </TabsTrigger>
            <TabsTrigger value="fisicas" className="gap-2">
              <User className="h-4 w-4" />
              Pessoas Físicas
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">
                {pessoasFisicas.length}
              </span>
            </TabsTrigger>
            <TabsTrigger value="juridicas" className="gap-2">
              <Building2 className="h-4 w-4" />
              Pessoas Jurídicas
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">
                {pessoasJuridicas.length}
              </span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todos" className="space-y-4">
            {filteredPessoas.map((pessoa, index) => (
              <div
                key={pessoa.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <PessoaCard pessoa={pessoa} />
              </div>
            ))}
          </TabsContent>

          <TabsContent value="fisicas" className="space-y-4">
            {pessoasFisicas.map((pessoa, index) => (
              <div
                key={pessoa.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <PessoaCard pessoa={pessoa} />
              </div>
            ))}
          </TabsContent>

          <TabsContent value="juridicas" className="space-y-4">
            {pessoasJuridicas.map((pessoa, index) => (
              <div
                key={pessoa.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <PessoaCard pessoa={pessoa} />
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
