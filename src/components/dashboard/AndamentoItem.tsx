import { Andamento } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { FileText, Gavel, Newspaper, Bell, Users } from "lucide-react";

interface AndamentoItemProps {
  andamento: Andamento;
  showLine?: boolean;
}

const tipoIcons = {
  movimentacao: FileText,
  decisao: Gavel,
  publicacao: Newspaper,
  intimacao: Bell,
  audiencia: Users,
};

const tipoColors = {
  movimentacao: "bg-secondary text-secondary-foreground",
  decisao: "bg-accent/20 text-accent",
  publicacao: "bg-info/20 text-info",
  intimacao: "bg-warning/20 text-warning",
  audiencia: "bg-primary/20 text-primary",
};

export function AndamentoItem({ andamento, showLine = true }: AndamentoItemProps) {
  const Icon = tipoIcons[andamento.tipo];
  const colorClass = tipoColors[andamento.tipo];
  
  return (
    <div className="relative flex gap-4 pb-6 last:pb-0">
      {showLine && (
        <div className="timeline-line" />
      )}
      
      <div className={cn(
        "relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
        colorClass
      )}>
        <Icon className="h-4 w-4" />
      </div>
      
      <div className="flex-1 pt-0.5">
        <p className="text-sm text-foreground leading-relaxed">
          {andamento.descricao}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {new Date(andamento.data).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>
    </div>
  );
}
