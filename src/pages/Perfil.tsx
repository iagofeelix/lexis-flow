import { AppLayout } from "@/components/layout/AppLayout";
import { User, Mail, Phone, Building2, MapPin, Camera, Edit, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Perfil() {
  return (
    <AppLayout
      title="Meu Perfil"
      subtitle="Gerencie suas informações pessoais"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Avatar & Basic Info */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
                RA
              </div>
              <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-110">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-foreground">Ricardo Almeida</h2>
              <p className="text-muted-foreground">Advogado Sênior</p>
              <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  OAB/SP 123.456
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
                  Membro desde Jan 2022
                </span>
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <Edit className="h-4 w-4" />
              Editar
            </Button>
          </div>
        </div>

        {/* Personal Info */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 flex items-center gap-2 font-semibold text-foreground">
            <User className="h-5 w-5 text-accent" />
            Informações Pessoais
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-sm font-medium">Nome completo</Label>
              <Input defaultValue="Ricardo Almeida dos Santos" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-sm font-medium">CPF</Label>
              <Input defaultValue="***.***.123-45" className="mt-1.5" disabled />
            </div>
            <div>
              <Label className="text-sm font-medium">Data de nascimento</Label>
              <Input type="date" defaultValue="1985-06-15" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-sm font-medium">Registro OAB</Label>
              <Input defaultValue="OAB/SP 123.456" className="mt-1.5" />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 flex items-center gap-2 font-semibold text-foreground">
            <Mail className="h-5 w-5 text-accent" />
            Informações de Contato
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-sm font-medium">Email</Label>
              <Input type="email" defaultValue="ricardo@escritorio.com" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-sm font-medium">Telefone</Label>
              <Input type="tel" defaultValue="(11) 99999-9999" className="mt-1.5" />
            </div>
            <div className="sm:col-span-2">
              <Label className="text-sm font-medium">Endereço</Label>
              <Input
                defaultValue="Av. Paulista, 1000 - Bela Vista, São Paulo/SP"
                className="mt-1.5"
              />
            </div>
          </div>
        </div>

        {/* Professional Info */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 flex items-center gap-2 font-semibold text-foreground">
            <Building2 className="h-5 w-5 text-accent" />
            Informações Profissionais
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label className="text-sm font-medium">Escritório / Empresa</Label>
              <Input defaultValue="Almeida & Associados Advogados" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-sm font-medium">Cargo</Label>
              <Input defaultValue="Sócio Fundador" className="mt-1.5" />
            </div>
            <div className="sm:col-span-2">
              <Label className="text-sm font-medium">Áreas de atuação</Label>
              <Input
                defaultValue="Direito Civil, Direito Empresarial, Contratos"
                className="mt-1.5"
              />
            </div>
            <div className="sm:col-span-2">
              <Label className="text-sm font-medium">Biografia</Label>
              <Textarea
                defaultValue="Advogado com mais de 15 anos de experiência em direito civil e empresarial. Especialista em contratos complexos e litígios corporativos."
                className="mt-1.5"
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5 text-center">
            <p className="text-3xl font-bold text-foreground">127</p>
            <p className="text-sm text-muted-foreground">Processos Ativos</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 text-center">
            <p className="text-3xl font-bold text-foreground">1.234</p>
            <p className="text-sm text-muted-foreground">Consultas Realizadas</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 text-center">
            <p className="text-3xl font-bold text-foreground">3 anos</p>
            <p className="text-sm text-muted-foreground">Na Plataforma</p>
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
