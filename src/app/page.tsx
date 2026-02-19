
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Droplets, Zap, Flame, Trash2 } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center gap-2" href="/">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">CC</div>
          <span className="text-lg font-headline font-bold">Comunidad Conecta</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors py-2" href="/login">
            Iniciar Sesión
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-primary text-white font-bold">Unirse</Button>
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Unidos por una comunidad mejor
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Reporta incidencias de agua, gas, luz y basura de forma rápida y eficiente. 
                    Mantenemos a los vecinos informados y a los servicios activos.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/register">
                    <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8">
                      Empezar ahora <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="outline" className="h-12 px-8">
                      Ya tengo cuenta
                    </Button>
                  </Link>
                </div>
              </div>
              <Image
                alt="Comunidad Conecta Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                height="550"
                src="https://picsum.photos/seed/community1/1200/600"
                width="800"
                data-ai-hint="community neighbors"
              />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Servicios que puedes reportar</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Cubrimos las áreas críticas de nuestra comunidad para asegurar una respuesta inmediata.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-4 lg:gap-12">
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-sm border border-transparent hover:border-primary transition-all">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Droplets className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Agua</h3>
                <p className="text-sm text-muted-foreground text-center">Reporte de fugas, cortes o presión baja.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-sm border border-transparent hover:border-primary transition-all">
                <div className="p-3 bg-orange-100 rounded-full">
                  <Flame className="h-10 w-10 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold">Gas</h3>
                <p className="text-sm text-muted-foreground text-center">Fugas de gas o problemas de suministro.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-sm border border-transparent hover:border-primary transition-all">
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Zap className="h-10 w-10 text-yellow-500" />
                </div>
                <h3 className="text-xl font-bold">Electricidad</h3>
                <p className="text-sm text-muted-foreground text-center">Cortes de luz o cables sueltos en vía pública.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-sm border border-transparent hover:border-primary transition-all">
                <div className="p-3 bg-green-100 rounded-full">
                  <Trash2 className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold">Basura</h3>
                <p className="text-sm text-muted-foreground text-center">Retrasos en la recolección o puntos de vertido.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-white">
        <p className="text-xs text-muted-foreground">© 2024 Comunidad Conecta. Todos los derechos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Términos de Servicio
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacidad
          </Link>
        </nav>
      </footer>
    </div>
  );
}
