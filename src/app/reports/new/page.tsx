
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { categorizeReport } from "@/ai/flows/categorize-report-flow";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useFirestore, useUser } from "@/firebase";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

export default function NewReportPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    type: "",
    description: ""
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading: userLoading } = useUser();
  const db = useFirestore();

  useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const aiResult = await categorizeReport({ reportDescription: formData.description });

      const reportData = {
        residentName: formData.name,
        phone: formData.phone,
        address: formData.address,
        type: formData.type,
        description: formData.description,
        category: aiResult.category,
        reasoning: aiResult.reasoning,
        status: 'pending',
        userId: user?.uid,
        createdAt: serverTimestamp()
      };

      const reportsRef = collection(db, "reports");
      
      addDoc(reportsRef, reportData)
        .catch(async (serverError) => {
          const permissionError = new FirestorePermissionError({
            path: reportsRef.path,
            operation: 'create',
            requestResourceData: reportData,
          } satisfies SecurityRuleContext);
          errorEmitter.emit('permission-error', permissionError);
        });

      toast({
        title: "Reporte enviado",
        description: "Tu reporte ha sido recibido y categorizado automáticamente.",
      });
      router.push('/dashboard');
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Hubo un problema al procesar tu reporte.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (userLoading) return <div className="flex h-screen items-center justify-center">Cargando...</div>;

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      <main className="container mx-auto px-4 mt-8 max-w-2xl">
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Volver
          </Button>
        </Link>
        
        <Card className="border-none shadow-lg">
          <CardHeader className="bg-primary text-white rounded-t-lg">
            <CardTitle>Nuevo Reporte Comunitario</CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Completa los datos para informarnos sobre un incidente.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6 pt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input 
                    id="name" 
                    placeholder="Ej. Juan Pérez" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono de Contacto</Label>
                  <Input 
                    id="phone" 
                    placeholder="Ej. 555-0199" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="address">Dirección de la Incidencia</Label>
                <Input 
                  id="address" 
                  placeholder="Ej. Calle Av. Las Rosas #45" 
                  required 
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Reporte</Label>
                <Select required onValueChange={(val) => setFormData({...formData, type: val})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Agua">Agua</SelectItem>
                    <SelectItem value="Gas">Gas</SelectItem>
                    <SelectItem value="Electricidad">Electricidad</SelectItem>
                    <SelectItem value="Recolección de Basura">Recolección de Basura</SelectItem>
                    <SelectItem value="Otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción del Problema</Label>
                <Textarea 
                  id="description" 
                  placeholder="Describe con detalle qué sucede..." 
                  className="min-h-[120px]"
                  required 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t p-6 mt-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>Cancelar</Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-white font-bold" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Enviar Reporte"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </main>
    </div>
  );
}
