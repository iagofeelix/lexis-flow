import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { jurisprudenciaMock, tribunais } from "@/data/mockData";
import { Search, Calendar, Scale, ExternalLink, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Jurisprudencia() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTribunal, setSelectedTribunal] = useState<string>("");

  const filteredJurisprudencia = jurisprudenciaMock.filter((j) => {
    const matchesSearch =
      searchQuery === "" ||
      j.ementa.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.numeroAcordao.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTribunal =
      selectedTribunal === "all" || selectedTribunal === "" || j.tribunal === selectedTribunal;

    return matchesSearch && matchesTribunal;
  });

  return (
    <AppLayout
      title="Jurisprudência"
      subtitle="Pesquise decisões e acórdãos dos tribunais"
    >
      <div className="space-y-6">
        {/* Search Section */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Pesquisar por palavras-chave, número do acórdão..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 pl-12 text-base"
              />
            </div>
            <Select value={selectedTribunal} onValueChange={setSelectedTribunal}>
              <SelectTrigger className="h-12 w-full lg:w-56">
                <SelectValue placeholder="Todos os tribunais" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tribunais</SelectItem>
                {["STF", "STJ", "TST", "TJSP", "TJRJ", "TRF1", "TRF3"].map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button className="h-12 px-8 bg-accent hover:bg-accent/90 text-accent-foreground">
              Pesquisar
            </Button>
          </div>

          {/* Quick filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-muted-foreground">Sugestões:</span>
            <button
              onClick={() => setSearchQuery("dano moral")}
              className="rounded-full bg-secondary px-3 py-1 text-sm hover:bg-secondary/80 transition-colors"
            >
              Dano moral
            </button>
            <button
              onClick={() => setSearchQuery("responsabilidade civil")}
              className="rounded-full bg-secondary px-3 py-1 text-sm hover:bg-secondary/80 transition-colors"
            >
              Responsabilidade civil
            </button>
            <button
              onClick={() => setSearchQuery("horas extras")}
              className="rounded-full bg-secondary px-3 py-1 text-sm hover:bg-secondary/80 transition-colors"
            >
              Horas extras
            </button>
            <button
              onClick={() => setSearchQuery("ICMS")}
              className="rounded-full bg-secondary px-3 py-1 text-sm hover:bg-secondary/80 transition-colors"
            >
              ICMS
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {filteredJurisprudencia.length} resultados encontrados
          </span>
          <Select defaultValue="recente">
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recente">Mais recentes</SelectItem>
              <SelectItem value="relevante">Mais relevantes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {filteredJurisprudencia.map((item, index) => (
            <div
              key={item.id}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:shadow-md animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Scale className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
                      {item.tribunal}
                    </span>
                    <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                      {item.numeroAcordao}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="h-4 w-4" />
                  Abrir inteiro teor
                </Button>
              </div>

              <div className="mb-4">
                <p className="text-sm leading-relaxed text-foreground">
                  {item.ementa}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Relator: {item.relator}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {new Date(item.dataJulgamento).toLocaleDateString("pt-BR")}
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                  {item.decisao}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
