import { Link } from "react-router-dom";
import { Processo } from "@/data/mockData";
import { StatusBadge } from "@/components/ui/status-badge";
import { Calendar, Building2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProcessoCardProps {
  processo: Processo;
  className?: string;
}

export function ProcessoCard({ processo, className }: ProcessoCardProps) {
  return (
    <Link
      to={`/processo/${processo.id}`}
      className={cn(
        "group block rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-accent/50 hover:shadow-md",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-semibold text-primary">
              {processo.numero}
            </span>
            <StatusBadge status={processo.status} size="sm" />
          </div>
          
          <p className="text-sm font-medium text-foreground line-clamp-1">
            {processo.classe}
          </p>
          
          <p className="text-sm text-muted-foreground line-clamp-2">
            {processo.autor} vs. {processo.reu}
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" />
              {processo.tribunal}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(processo.dataUltimoAndamento).toLocaleDateString("pt-BR")}
            </span>
          </div>
        </div>
        
        <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
      </div>
    </Link>
  );
}
