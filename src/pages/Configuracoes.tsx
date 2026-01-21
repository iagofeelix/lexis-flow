import { AppLayout } from "@/components/layout/AppLayout";
import { Settings, Bell, Mail, Shield, Palette, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Configuracoes() {
  return (
    <AppLayout
      title="Configurações"
      subtitle="Personalize sua experiência na plataforma"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Notificações */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <Bell className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Notificações</h3>
              <p className="text-sm text-muted-foreground">
                Configure como deseja receber alertas
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Novos andamentos</p>
                <p className="text-sm text-muted-foreground">
                  Receba alertas quando houver movimentação
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Decisões e sentenças</p>
                <p className="text-sm text-muted-foreground">
                  Seja notificado sobre decisões importantes
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Publicações em diário</p>
                <p className="text-sm text-muted-foreground">
                  Alerta de publicações relevantes
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Resumo diário</p>
                <p className="text-sm text-muted-foreground">
                  Receba um resumo diário por email
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10">
              <Mail className="h-5 w-5 text-info" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Preferências de Email</h3>
              <p className="text-sm text-muted-foreground">
                Configure os emails que deseja receber
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Email principal</Label>
              <Input
                type="email"
                defaultValue="ricardo@escritorio.com"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label className="text-sm font-medium">Email secundário (opcional)</Label>
              <Input type="email" placeholder="email@exemplo.com" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-sm font-medium">Frequência de emails</Label>
              <Select defaultValue="immediate">
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Imediato</SelectItem>
                  <SelectItem value="hourly">A cada hora</SelectItem>
                  <SelectItem value="daily">Diário</SelectItem>
                  <SelectItem value="weekly">Semanal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Segurança */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
              <Shield className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Segurança</h3>
              <p className="text-sm text-muted-foreground">
                Configurações de segurança da conta
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Autenticação de dois fatores</p>
                <p className="text-sm text-muted-foreground">
                  Adicione uma camada extra de segurança
                </p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Sessão única</p>
                <p className="text-sm text-muted-foreground">
                  Permitir apenas um acesso simultâneo
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Button variant="outline">Alterar senha</Button>
          </div>
        </div>

        {/* Aparência */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Palette className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Aparência</h3>
              <p className="text-sm text-muted-foreground">
                Personalize a interface
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Tema</Label>
              <Select defaultValue="light">
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Claro</SelectItem>
                  <SelectItem value="dark">Escuro</SelectItem>
                  <SelectItem value="system">Sistema</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium">Idioma</Label>
              <Select defaultValue="pt-BR">
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                  <SelectItem value="en-US">English (US)</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Salvar Alterações
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
