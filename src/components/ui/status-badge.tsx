import { cn } from "@/lib/utils";

type StatusType = 
  | "Em andamento"
  | "Arquivado"
  | "Suspenso"
  | "Baixado"
  | "Concluso para julgamento"
  | "Aguardando sentença"
  | string;

interface StatusBadgeProps {
  status: StatusType;
  size?: "sm" | "md";
  className?: string;
}

const statusStyles: Record<string, string> = {
  "Em andamento": "bg-info/15 text-info border-info/30",
  "Arquivado": "bg-muted text-muted-foreground border-border",
  "Suspenso": "bg-warning/15 text-warning border-warning/30",
  "Baixado": "bg-muted text-muted-foreground border-border",
  "Concluso para julgamento": "bg-accent/15 text-accent border-accent/30",
  "Aguardando sentença": "bg-primary/15 text-primary border-primary/30",
};

export function StatusBadge({ status, size = "md", className }: StatusBadgeProps) {
  const style = statusStyles[status] || "bg-secondary text-secondary-foreground border-border";
  
  return (
    <span
      className={cn(
        "badge-status border",
        style,
        size === "sm" && "text-[10px] px-2 py-0.5",
        size === "md" && "text-xs px-2.5 py-1",
        className
      )}
    >
      {status}
    </span>
  );
}
