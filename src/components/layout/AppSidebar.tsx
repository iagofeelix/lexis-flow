import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  Eye,
  Scale,
  Newspaper,
  Users,
  Bell,
  Star,
  BarChart3,
  Settings,
  User,
  Shield,
  ChevronLeft,
  ChevronRight,
  Menu,
  Gavel,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

// { title: "Jurisprudência", href: "/jurisprudencia", icon: Scale },
// { title: "Diários Oficiais", href: "/diarios", icon: Newspaper },
// { title: "Pessoas & Empresas", href: "/pessoas", icon: Users },

const mainNavItems: NavItem[] = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Consulta Processual", href: "/consulta", icon: Search },
  { title: "Monitoramento", href: "/monitoramento", icon: Eye, badge: 5 },

];

const secondaryNavItems: NavItem[] = [
  // { title: "Alertas", href: "/alertas", icon: Bell, badge: 12 },
  // { title: "Favoritos", href: "/favoritos", icon: Star },
  // { title: "Relatórios", href: "/relatorios", icon: BarChart3 },
];

const adminNavItems: NavItem[] = [
  // { title: "Administração", href: "/admin", icon: Shield },
  // { title: "Configurações", href: "/configuracoes", icon: Settings },
  // { title: "Perfil", href: "/perfil", icon: User },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const NavLink = ({ item }: { item: NavItem }) => {
    const isActive = location.pathname === item.href;
    
    return (
      <Link
        to={item.href}
        className={cn(
          "sidebar-item group relative",
          isActive && "sidebar-item-active"
        )}
      >
        <item.icon className={cn(
          "h-5 w-5 flex-shrink-0 transition-colors",
          isActive ? "text-sidebar-primary" : "text-sidebar-foreground group-hover:text-sidebar-accent-foreground"
        )} />
        {!collapsed && (
          <>
            <span className="flex-1 text-sm font-medium">{item.title}</span>
            {item.badge && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sidebar-primary px-1.5 text-xs font-medium text-sidebar-primary-foreground">
                {item.badge}
              </span>
            )}
          </>
        )}
        {collapsed && item.badge && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sidebar-primary px-1 text-[10px] font-medium text-sidebar-primary-foreground">
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <aside
      className={cn(
        "flex h-full flex-shrink-0 flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <Gavel className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-sidebar-accent-foreground">JurisNet</span>
              <span className="text-[10px] text-sidebar-foreground">Plataforma Jurídica</span>
            </div>
          )}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 scrollbar-thin">
        {/* Main Navigation */}
        <div className="space-y-1">
          {!collapsed && (
            <span className="mb-2 block px-4 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/60">
              Principal
            </span>
          )}
          {mainNavItems.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
        </div>

        {/* Secondary Navigation */}
        {/*<div className="mt-6 space-y-1">*/}
        {/*  {!collapsed && (*/}
        {/*    <span className="mb-2 block px-4 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/60">*/}
        {/*      Gestão*/}
        {/*    </span>*/}
        {/*  )}*/}
        {/*  {secondaryNavItems.map((item) => (*/}
        {/*    <NavLink key={item.href} item={item} />*/}
        {/*  ))}*/}
        {/*</div>*/}

        {/* Admin Navigation */}
        {/*<div className="mt-6 space-y-1">*/}
        {/*  {!collapsed && (*/}
        {/*    <span className="mb-2 block px-4 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/60">*/}
        {/*      Sistema*/}
        {/*    </span>*/}
        {/*  )}*/}
        {/*  {adminNavItems.map((item) => (*/}
        {/*    <NavLink key={item.href} item={item} />*/}
        {/*  ))}*/}
        {/*</div>*/}
      </nav>

      {/* User Profile */}
      <div className="border-t border-sidebar-border p-3">
        <div className={cn(
          "flex items-center gap-3 rounded-lg bg-sidebar-muted p-3",
          collapsed && "justify-center p-2"
        )}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
            RA
          </div>
          {!collapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-medium text-sidebar-accent-foreground">
                Ricardo Almeida
              </p>
              <p className="truncate text-xs text-sidebar-foreground">
                OAB/SP 123.456
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
