import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { diariosMock } from "@/data/mockData";
import { Search, Calendar, FileText, Newspaper, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Diarios() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTribunal, setSelectedTribunal] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState("");

  const filteredDiarios = diariosMock.filter((d) => {
    const matchesSearch =
      searchQuery === "" ||
      d.conteudo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.palavrasChave.some((p) =>
        p.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesTribunal =
      selectedTribunal === "all" || selectedTribunal === "" || d.tribunal === selectedTribunal;

    const matchesDate = selectedDate === "" || d.data === selectedDate;

    return matchesSearch && matchesTribunal && matchesDate;
  });

  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-accent/30 text-accent font-medium px-0.5 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <AppLayout
      title="Diários Oficiais"
      subtitle="Consulte publicações dos diários oficiais"
    >
      <div className="space-y-6">
        {/* Filters */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar por palavra-chave..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 pl-12"
              />
            </div>
            <Select value={selectedTribunal} onValueChange={setSelectedTribunal}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Tribunal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tribunais</SelectItem>
                {["TJSP", "TRF3", "TST", "STJ", "STF"].map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="h-12"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Newspaper className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {filteredDiarios.length}
                </p>
                <p className="text-sm text-muted-foreground">Publicações</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Calendar className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {new Set(filteredDiarios.map((d) => d.data)).size}
                </p>
                <p className="text-sm text-muted-foreground">Dias</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10">
                <FileText className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {new Set(filteredDiarios.map((d) => d.tribunal)).size}
                </p>
                <p className="text-sm text-muted-foreground">Tribunais</p>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {filteredDiarios.map((diario, index) => (
            <div
              key={diario.id}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:shadow-md animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Newspaper className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
                        {diario.tribunal}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        Página {diario.pagina}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {diario.caderno}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {new Date(diario.data).toLocaleDateString("pt-BR", {
                      weekday: "long",
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Ver PDF
                  </Button>
                </div>
              </div>

              <div className="rounded-lg bg-secondary/30 p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  {highlightText(diario.conteudo, searchQuery)}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {diario.palavrasChave.map((palavra) => (
                  <span
                    key={palavra}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                  >
                    {palavra}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
