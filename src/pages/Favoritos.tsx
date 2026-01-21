import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProcessoCard } from "@/components/dashboard/ProcessoCard";
import { processosMock } from "@/data/mockData";
import { Star, Trash2, Folder, FolderPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Pasta {
  id: string;
  nome: string;
  cor: string;
}

export default function Favoritos() {
  const [favoritos] = useState(processosMock.slice(0, 4));
  const [selectedPasta, setSelectedPasta] = useState<string>("");

  const pastas: Pasta[] = [
    { id: "1", nome: "Processos Urgentes", cor: "bg-destructive" },
    { id: "2", nome: "Clientes VIP", cor: "bg-accent" },
    { id: "3", nome: "Em Análise", cor: "bg-info" },
  ];

  return (
    <AppLayout
      title="Favoritos"
      subtitle="Acesse rapidamente seus processos salvos"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10">
              <Star className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">
                {favoritos.length} processos salvos
              </p>
              <p className="text-sm text-muted-foreground">
                Organizados em {pastas.length} pastas
              </p>
            </div>
          </div>

          <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
            <FolderPlus className="h-4 w-4" />
            Nova Pasta
          </Button>
        </div>

        {/* Pastas */}
        <div className="grid gap-4 sm:grid-cols-3">
          {pastas.map((pasta) => (
            <button
              key={pasta.id}
              onClick={() => setSelectedPasta(pasta.id)}
              className={`flex items-center gap-3 rounded-xl border p-4 transition-all hover:shadow-md ${
                selectedPasta === pasta.id
                  ? "border-accent bg-accent/5"
                  : "border-border bg-card hover:border-accent/30"
              }`}
            >
              <div className={`h-3 w-3 rounded-full ${pasta.cor}`} />
              <div className="flex-1 text-left">
                <p className="font-medium text-foreground">{pasta.nome}</p>
                <p className="text-sm text-muted-foreground">
                  {Math.floor(Math.random() * 10) + 1} processos
                </p>
              </div>
              <Folder className="h-5 w-5 text-muted-foreground" />
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between">
          <Select value={selectedPasta} onValueChange={setSelectedPasta}>
            <SelectTrigger className="w-56">
              <SelectValue placeholder="Todas as pastas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as pastas</SelectItem>
              {pastas.map((pasta) => (
                <SelectItem key={pasta.id} value={pasta.id}>
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${pasta.cor}`} />
                    {pasta.nome}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <span className="text-sm text-muted-foreground">
            {favoritos.length} processos
          </span>
        </div>

        {/* List */}
        <div className="space-y-3">
          {favoritos.map((processo, index) => (
            <div
              key={processo.id}
              className="group relative animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProcessoCard processo={processo} />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-4 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
