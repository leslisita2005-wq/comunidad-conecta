
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getReports, updateReportStatus } from "@/lib/mock-store";
import { Report, User } from "@/lib/types";
import { Droplets, Flame, Zap, Trash2, Eye, CheckCircle, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function ReportsListPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (!saved) {
      router.push('/login');
    } else {
      const u = JSON.parse(saved);
      setUser(u);
      if (u.role === 'resident') {
        // Residents only see their reports if filtered, but we'll show all for demo
        setReports(getReports());
      } else {
        setReports(getReports());
      }
    }
  }, [router]);

  const handleStatusUpdate = (id: string, status: Report['status']) => {
    updateReportStatus(id, status);
    setReports(getReports());
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      <main className="container mx-auto px-4 mt-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold font-headline">Gestión de Reportes</h1>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Listado de Incidencias</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Residente</TableHead>
                  <TableHead>Dirección</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {report.category === 'water' && <Droplets className="w-4 h-4 text-primary" />}
                        {report.category === 'gas' && <Flame className="w-4 h-4 text-orange-500" />}
                        {report.category === 'electricity' && <Zap className="w-4 h-4 text-yellow-500" />}
                        {report.category === 'garbage' && <Trash2 className="w-4 h-4 text-green-600" />}
                        <span className="capitalize">{report.type}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">{report.residentName}</span>
                        <span className="text-xs text-muted-foreground">{report.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm">
                      {report.address}
                    </TableCell>
                    <TableCell className="text-sm">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant={report.status === 'resolved' ? 'default' : report.status === 'pending' ? 'destructive' : 'secondary'} className="capitalize">
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" title="Ver detalle">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-lg">
                            <DialogHeader>
                              <DialogTitle>Detalle del Reporte {report.id}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 pt-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="text-xs font-bold uppercase text-muted-foreground">Residente</h4>
                                  <p className="text-sm font-medium">{report.residentName}</p>
                                </div>
                                <div>
                                  <h4 className="text-xs font-bold uppercase text-muted-foreground">Teléfono</h4>
                                  <p className="text-sm font-medium">{report.phone}</p>
                                </div>
                              </div>
                              <div>
                                <h4 className="text-xs font-bold uppercase text-muted-foreground">Dirección</h4>
                                <p className="text-sm font-medium">{report.address}</p>
                              </div>
                              <div className="bg-muted p-3 rounded-md">
                                <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1">Descripción</h4>
                                <p className="text-sm italic">"{report.description}"</p>
                              </div>
                              <div className="border-t pt-4">
                                <h4 className="text-xs font-bold uppercase text-primary mb-1">Análisis de IA</h4>
                                <div className="bg-primary/5 p-3 rounded-md">
                                  <p className="text-xs"><strong>Categoría:</strong> <span className="capitalize">{report.category}</span></p>
                                  <p className="text-xs mt-1"><strong>Razonamiento:</strong> {report.reasoning || 'No disponible'}</p>
                                </div>
                              </div>
                              {(user.role === 'administrator' || user.role === 'moderator') && (
                                <div className="flex items-center gap-2 pt-4 justify-end">
                                  {report.status !== 'resolved' && (
                                    <Button size="sm" onClick={() => handleStatusUpdate(report.id, 'resolved')} className="bg-secondary text-secondary-foreground">
                                      Marcar Resuelto
                                    </Button>
                                  )}
                                  {report.status === 'pending' && (
                                    <Button size="sm" variant="outline" onClick={() => handleStatusUpdate(report.id, 'in-progress')}>
                                      En Proceso
                                    </Button>
                                  )}
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                        {(user.role === 'administrator' || user.role === 'moderator') && report.status === 'pending' && (
                          <Button variant="outline" size="icon" onClick={() => handleStatusUpdate(report.id, 'resolved')} title="Resolver rápido">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {reports.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No se encontraron reportes registrados.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
