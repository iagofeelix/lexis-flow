import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProcessoCard } from "@/components/dashboard/ProcessoCard";
import { processosMock, tribunais, classesProcessuais, situacoes } from "@/data/mockData";
import { Search, SlidersHorizontal, X, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

export default function Consulta() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [selectedTribunal, setSelectedTribunal] = useState<string>("");
  const [selectedClasse, setSelectedClasse] = useState<string>("");
  const [selectedSituacao, setSelectedSituacao] = useState<string>("");

  const filteredProcessos = processosMock.filter((processo) => {
    const matchesSearch =
      searchQuery === "" ||
      processo.numero.toLowerCase().includes(searchQuery.toLowerCase()) ||
      processo.autor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      processo.reu.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTribunal =
      selectedTribunal === "all" || selectedTribunal === "" || processo.tribunal === selectedTribunal;

    const matchesClasse =
      selectedClasse === "all" || selectedClasse === "" || processo.classe === selectedClasse;

    const matchesSituacao =
      selectedSituacao === "all" || selectedSituacao === "" || processo.status === selectedSituacao;

    return matchesSearch && matchesTribunal && matchesClasse && matchesSituacao;
  });

  const clearFilters = () => {
    setSelectedTribunal("all");
    setSelectedClasse("all");
    setSelectedSituacao("all");
    setSearchQuery("");
  };

  const hasActiveFilters =
    (selectedTribunal && selectedTribunal !== "all") || 
    (selectedClasse && selectedClasse !== "all") || 
    (selectedSituacao && selectedSituacao !== "all") || 
    searchQuery;

  return (
    <AppLayout
      title="Consulta Processual"
      subtitle="Pesquise processos por número, partes ou outros critérios"
    >
      <div className="space-y-6">
        {/* Hero Search */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              Encontre Processos
            </h2>
            <p className="mb-6 text-muted-foreground">
              Busque por número do processo, nome das partes ou CPF/CNPJ
            </p>
            
            <div className="relative">
              <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder='Ex: "0001234-56.2024.8.26.0100" ou "João Carlos da Silva"'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input-hero pl-14"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>Exemplos:</span>
              <button
                onClick={() => setSearchQuery("0001234-56.2024.8.26.0100")}
                className="rounded-full bg-secondary px-3 py-1 hover:bg-secondary/80 transition-colors"
              >
                Número CNJ
              </button>
              <button
                onClick={() => setSearchQuery("João Carlos")}
                className="rounded-full bg-secondary px-3 py-1 hover:bg-secondary/80 transition-colors"
              >
                Nome da Parte
              </button>
              <button
                onClick={() => setSearchQuery("Empresa XYZ")}
                className="rounded-full bg-secondary px-3 py-1 hover:bg-secondary/80 transition-colors"
              >
                Nome da Empresa
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <div
            className={cn(
              "w-72 flex-shrink-0 space-y-6 rounded-xl border border-border bg-card p-5 transition-all duration-300",
              !showFilters && "hidden"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-accent" />
                <h3 className="font-semibold text-foreground">Filtros</h3>
              </div>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                >
                  Limpar
                </Button>
              )}
            </div>

            {/* Tribunal Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Tribunal</Label>
              <Select value={selectedTribunal} onValueChange={setSelectedTribunal}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Todos os tribunais" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tribunais</SelectItem>
                  {tribunais.map((tribunal) => (
                    <SelectItem key={tribunal} value={tribunal.split(" - ")[0]}>
                      {tribunal}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Instancia Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Instância</Label>
              <div className="space-y-2">
                {["1ª Instância", "2ª Instância", "Tribunal Superior"].map(
                  (instancia) => (
                    <div key={instancia} className="flex items-center space-x-2">
                      <Checkbox id={instancia} />
                      <label
                        htmlFor={instancia}
                        className="text-sm text-muted-foreground cursor-pointer"
                      >
                        {instancia}
                      </label>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Classe Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Classe Processual</Label>
              <Select value={selectedClasse} onValueChange={setSelectedClasse}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Todas as classes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as classes</SelectItem>
                  {classesProcessuais.map((classe) => (
                    <SelectItem key={classe} value={classe}>
                      {classe}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Situacao Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Situação</Label>
              <Select value={selectedSituacao} onValueChange={setSelectedSituacao}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Todas as situações" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as situações</SelectItem>
                  {situacoes.map((situacao) => (
                    <SelectItem key={situacao} value={situacao}>
                      {situacao}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Data de Distribuição</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input type="date" placeholder="De" className="text-sm" />
                <Input type="date" placeholder="Até" className="text-sm" />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 space-y-4">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-2"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  {showFilters ? "Ocultar filtros" : "Mostrar filtros"}
                </Button>
                <span className="text-sm text-muted-foreground">
                  {filteredProcessos.length} processos encontrados
                </span>
              </div>
              <Select defaultValue="relevancia">
                <SelectTrigger className="w-44">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevancia">Mais relevantes</SelectItem>
                  <SelectItem value="recente">Mais recentes</SelectItem>
                  <SelectItem value="antigo">Mais antigos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results List */}
            <div className="space-y-3">
              {filteredProcessos.length > 0 ? (
                filteredProcessos.map((processo, index) => (
                  <div
                    key={processo.id}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProcessoCard processo={processo} />
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-border bg-card/50 py-16 text-center">
                  <Search className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <h3 className="mt-4 text-lg font-medium text-foreground">
                    Nenhum processo encontrado
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Tente ajustar os filtros ou usar termos de busca diferentes.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
