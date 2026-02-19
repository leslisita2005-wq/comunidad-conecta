
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, LayoutDashboard, FileText, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "firebase/auth";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">CC</div>
          <span className="font-headline text-xl font-bold text-foreground">Comunidad Conecta</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/dashboard" className={`text-sm font-medium hover:text-primary transition-colors ${pathname === '/dashboard' ? 'text-primary' : 'text-muted-foreground'}`}>
            <span className="flex items-center gap-1"><LayoutDashboard className="w-4 h-4" /> Dashboard</span>
          </Link>
          
          <Link href="/reports/new" className={`text-sm font-medium hover:text-primary transition-colors ${pathname === '/reports/new' ? 'text-primary' : 'text-muted-foreground'}`}>
            <span className="flex items-center gap-1"><PlusCircle className="w-4 h-4" /> Nuevo Reporte</span>
          </Link>

          <Link href="/reports" className={`text-sm font-medium hover:text-primary transition-colors ${pathname === '/reports' ? 'text-primary' : 'text-muted-foreground'}`}>
            <span className="flex items-center gap-1"><FileText className="w-4 h-4" /> Reportes</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-bold text-foreground truncate max-w-[150px]">{user.displayName || user.email}</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Usuario</span>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout} title="Cerrar Sesión">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
