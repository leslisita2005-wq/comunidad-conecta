
"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, FileText, Droplets, Zap, Flame, Trash2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from "recharts";
import { useCollection, useFirestore, useUser } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Report } from "@/lib/types";

export default function DashboardPage() {
  const { user, loading: userLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();

  const reportsQuery = useMemo(() => {
    return query(collection(db, "reports"), orderBy("createdAt", "desc"), limit(10));
  }, [db]);

  const { data: reports, loading: reportsLoading } = useCollection<Report>(reportsQuery);

  useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  if (userLoading || !user) return <div className="flex h-screen items-center justify-center">Cargando...</div>;

  // Mock user role for demo UI consistency until custom claims are added
  const isAdmin = user.email === 'admin@comunidad.com'; 

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    resolved: reports.filter(r => r.status === 'resolved').length,
    water: reports.filter(r => r.category === 'water').length,
    gas: reports.filter(r => r.category === 'gas').length,
    electricity: reports.filter(r => r.category === 'electricity').length,
    garbage: reports.filter(r => r.category === 'garbage').length,
  };

  const chartData = [
    { name: 'Agua', value: stats.water, color: '#7EC8E3' },
    { name: 'Gas', value: stats.gas, color: '#f97316' },
    { name: 'Luz', value: stats.electricity, color: '#eab308' },
    { name: 'Basura', value: stats.garbage, color: '#16a34a' },
  ];

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      <main className="container mx-auto px-4 mt-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline">Panel de Control</h1>
            <p className="text-muted-foreground">Bienvenido de nuevo, {user.displayName || user.email}.</p>
          </div>
          <Link href="/reports/new">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold">
              <PlusCircle className="mr-2 h-4 w-4" /> Crear Reporte
            </Button>
          </Link>
        </div>

        {isAdmin ? (
          <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Reportes</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <p className="text-xs text-muted-foreground">Desde el inicio</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
                  <AlertCircle className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.pending}</div>
                  <p className="text-xs text-muted-foreground">Requieren atención</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Resueltos</CardTitle>
                  <PlusCircle className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.resolved}</div>
                  <p className="text-xs text-muted-foreground">Casos cerrados</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Satisfacción</CardTitle>
                  <PlusCircle className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.8/5</div>
                  <p className="text-xs text-muted-foreground">Promedio</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-7">
              <Card className="md:col-span-4 border-none shadow-sm">
                <CardHeader>
                  <CardTitle>Reportes por Categoría</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card className="md:col-span-3 border-none shadow-sm">
                <CardHeader>
                  <CardTitle>Distribución</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px] flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            <Card className="border-none shadow-sm overflow-hidden">
               <CardHeader className="bg-primary text-white">
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" /> Resumen de Actividad
                  </CardTitle>
               </CardHeader>
               <CardContent className="p-6">
                  {reportsLoading ? (
                    <p>Cargando reportes...</p>
                  ) : reports.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                      <p className="text-muted-foreground">No hay reportes recientes.</p>
                      <Link href="/reports/new">
                        <Button variant="link" className="text-primary mt-2">Crear mi primer reporte</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {reports.slice(0, 5).map(report => (
                        <div key={report.id} className="flex items-center justify-between p-4 bg-background rounded-lg border">
                           <div className="flex items-center gap-4">
                              <div className={`p-2 rounded-full ${
                                report.category === 'water' ? 'bg-blue-100 text-blue-600' :
                                report.category === 'gas' ? 'bg-orange-100 text-orange-600' :
                                report.category === 'electricity' ? 'bg-yellow-100 text-yellow-600' :
                                'bg-green-100 text-green-600'
                              }`}>
                                {report.category === 'water' && <Droplets className="w-5 h-5" />}
                                {report.category === 'gas' && <Flame className="w-5 h-5" />}
                                {report.category === 'electricity' && <Zap className="w-5 h-5" />}
                                {report.category === 'garbage' && <Trash2 className="w-5 h-5" />}
                              </div>
                              <div>
                                <p className="font-bold">{report.type}</p>
                                <p className="text-xs text-muted-foreground">{report.address}</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-4">
                             <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                               report.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                               report.status === 'resolved' ? 'bg-green-100 text-green-700' :
                               'bg-blue-100 text-blue-700'
                             }`}>
                               {report.status}
                             </span>
                             <Link href="/reports">
                               <Button variant="ghost" size="sm">Ver</Button>
                             </Link>
                           </div>
                        </div>
                      ))}
                      {reports.length > 5 && (
                        <Link href="/reports">
                          <Button variant="ghost" className="w-full text-muted-foreground">Ver todos los reportes</Button>
                        </Link>
                      )}
                    </div>
                  )}
               </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
