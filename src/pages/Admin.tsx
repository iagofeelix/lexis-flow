import { AppLayout } from "@/components/layout/AppLayout";
import { 
  Users, 
  CreditCard, 
  Activity, 
  Shield, 
  UserPlus, 
  Settings,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Admin() {
  const usuarios = [
    { id: 1, nome: "Ricardo Almeida", email: "ricardo@escritorio.com", cargo: "Admin", status: "Ativo", ultimoAcesso: "2024-12-20" },
    { id: 2, nome: "Ana Paula Costa", email: "ana@escritorio.com", cargo: "Advogado", status: "Ativo", ultimoAcesso: "2024-12-19" },
    { id: 3, nome: "Carlos Eduardo", email: "carlos@escritorio.com", cargo: "Advogado", status: "Ativo", ultimoAcesso: "2024-12-18" },
    { id: 4, nome: "Juliana Santos", email: "juliana@escritorio.com", cargo: "Estagiário", status: "Inativo", ultimoAcesso: "2024-12-10" },
  ];

  const planos = [
    { id: 1, nome: "Profissional", usuarios: 5, processos: 100, preco: "R$ 199/mês", status: true },
    { id: 2, nome: "Empresarial", usuarios: 20, processos: 500, preco: "R$ 499/mês", status: false },
    { id: 3, nome: "Enterprise", usuarios: "Ilimitado", processos: "Ilimitado", preco: "Sob consulta", status: false },
  ];

  const logs = [
    { id: 1, usuario: "Ricardo Almeida", acao: "Login realizado", ip: "192.168.1.100", data: "2024-12-20 14:30:00" },
    { id: 2, usuario: "Ana Paula Costa", acao: "Consulta de processo", ip: "192.168.1.101", data: "2024-12-20 14:25:00" },
    { id: 3, usuario: "Carlos Eduardo", acao: "Download de relatório", ip: "192.168.1.102", data: "2024-12-20 14:20:00" },
    { id: 4, usuario: "Ricardo Almeida", acao: "Alteração de configurações", ip: "192.168.1.100", data: "2024-12-20 14:15:00" },
  ];

  return (
    <AppLayout
      title="Administração"
      subtitle="Gerencie usuários, planos e configurações do sistema"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">4</p>
                <p className="text-sm text-muted-foreground">Usuários</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <CreditCard className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">Profissional</p>
                <p className="text-sm text-muted-foreground">Plano Atual</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <Activity className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">127</p>
                <p className="text-sm text-muted-foreground">Processos Ativos</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10">
                <Shield className="h-5 w-5 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">3</p>
                <p className="text-sm text-muted-foreground">Perfis de Acesso</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="usuarios" className="space-y-6">
          <TabsList className="bg-card border border-border p-1">
            <TabsTrigger value="usuarios" className="gap-2">
              <Users className="h-4 w-4" />
              Usuários
            </TabsTrigger>
            <TabsTrigger value="planos" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Planos
            </TabsTrigger>
            <TabsTrigger value="logs" className="gap-2">
              <Activity className="h-4 w-4" />
              Logs
            </TabsTrigger>
            <TabsTrigger value="permissoes" className="gap-2">
              <Shield className="h-4 w-4" />
              Permissões
            </TabsTrigger>
          </TabsList>

          {/* Usuarios */}
          <TabsContent value="usuarios">
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-semibold text-foreground">Gestão de Usuários</h3>
                <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                  <UserPlus className="h-4 w-4" />
                  Novo Usuário
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-secondary/30">
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Usuário
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Cargo
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Último Acesso
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {usuarios.map((usuario) => (
                      <tr key={usuario.id} className="hover:bg-secondary/20">
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-medium text-foreground">{usuario.nome}</p>
                            <p className="text-sm text-muted-foreground">{usuario.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">
                          {usuario.cargo}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              usuario.status === "Ativo"
                                ? "bg-success/10 text-success"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {usuario.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">
                          {new Date(usuario.ultimoAcesso).toLocaleDateString("pt-BR")}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                Ver detalhes
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Remover
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Planos */}
          <TabsContent value="planos">
            <div className="grid gap-6 md:grid-cols-3">
              {planos.map((plano) => (
                <div
                  key={plano.id}
                  className={`rounded-xl border p-6 transition-all ${
                    plano.status
                      ? "border-accent bg-accent/5"
                      : "border-border bg-card hover:border-accent/30"
                  }`}
                >
                  {plano.status && (
                    <span className="mb-4 inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                      Plano Atual
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-foreground">{plano.nome}</h3>
                  <p className="mt-2 text-3xl font-bold text-foreground">{plano.preco}</p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4 text-accent" />
                      {plano.usuarios} usuários
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Activity className="h-4 w-4 text-accent" />
                      {plano.processos} processos
                    </li>
                  </ul>
                  <Button
                    className={`mt-6 w-full ${
                      plano.status
                        ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        : "bg-accent text-accent-foreground hover:bg-accent/90"
                    }`}
                  >
                    {plano.status ? "Plano Ativo" : "Fazer Upgrade"}
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Logs */}
          <TabsContent value="logs">
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="border-b border-border p-4">
                <h3 className="font-semibold text-foreground">Logs de Acesso</h3>
              </div>
              <div className="divide-y divide-border">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-4 hover:bg-secondary/20">
                    <div>
                      <p className="font-medium text-foreground">{log.acao}</p>
                      <p className="text-sm text-muted-foreground">
                        {log.usuario} • IP: {log.ip}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">{log.data}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Permissoes */}
          <TabsContent value="permissoes">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 font-semibold text-foreground">Configurar Permissões</h3>
              <div className="space-y-6">
                {["Admin", "Advogado", "Estagiário"].map((perfil) => (
                  <div key={perfil} className="rounded-lg border border-border p-4">
                    <h4 className="mb-4 font-medium text-foreground">{perfil}</h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {["Consultar processos", "Editar processos", "Excluir processos", "Gerenciar usuários"].map(
                        (permissao) => (
                          <div key={permissao} className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">{permissao}</span>
                            <Switch defaultChecked={perfil === "Admin"} />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
