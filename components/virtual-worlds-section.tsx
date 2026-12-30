'use client';

import {ImageLightbox} from "@/components/ui/image-lightbox";
import Image from "next/image";
import {Camera, User} from "lucide-react";
import {Card} from "@/components/ui/card";
import {virtualWorlds, type VirtualWorld} from "@/content/virtual-worlds";
import {useRef, useState} from "react";

export default function VirtualWorldsSection() {
    const [selectedVirtualWorld, setSelectedVirtualWorld] = useState<{world: VirtualWorld; iframeUrl: string} | null>(null);
    const iframeRequestCount = useRef(0);

    const handleVirtualWorldClick = (world: VirtualWorld) => {
        const url = new URL(world.url);
        iframeRequestCount.current += 1;
        url.searchParams.set("_iframe_reload", `${Date.now()}-${iframeRequestCount.current}`);
        setSelectedVirtualWorld({world, iframeUrl: url.toString()});
    }

    const virtualWorldModal = selectedVirtualWorld && (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4 md:p-8"
            onClick={() => setSelectedVirtualWorld(null)}
        >
            <div className="relative w-full max-w-4xl">
                <iframe
                    key={selectedVirtualWorld.iframeUrl}
                    src={selectedVirtualWorld.iframeUrl}
                    title={selectedVirtualWorld.world.name}
                    width="100%"
                    height="600px"
                    className="rounded-sm border-2 border-border bg-card shadow-lg"
                />
                <button
                    onClick={() => setSelectedVirtualWorld(null)}
                    className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-sm border-2 border-border bg-card text-foreground transition-colors hover:border-accent hover:bg-accent/10"
                    aria-label="Cerrar"
                >
                    <span className="sr-only">Cerrar</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="h-6 w-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );


    return (
        <section id="recortes" className="container mx-auto px-4 py-16 md:py-24">
            {virtualWorldModal}
            <div className="mb-12 text-center">
                <div
                    className="mb-4 inline-flex items-center gap-2 rounded-sm border-2 border-accent bg-accent/10 px-4 py-2">
                    <Camera className="h-5 w-5 text-accent"/>
                    <span className="font-bold text-accent text-sm uppercase tracking-wide">
            Mundos Virtuales
          </span>
                </div>
                <h2 className="mb-4 font-bold text-3xl text-foreground text-balance md:text-4xl">
                    Mundos Virtuales
                </h2>
                <p className="mx-auto max-w-2xl text-muted-foreground text-pretty leading-relaxed">
                    Muchos de los recuerdos deL Tota se encuentran en mundos virtuales, donde compartió momentos con amigos y seres queridos.
                </p>
                <p className={"mx-auto max-w-xl text-muted-foreground text-pretty leading-relaxed"}>
                    Presiona en las imagenes para ver un fragmento de los mundos que Gonzalo ayudó a construir
                </p>
            </div>

            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {virtualWorlds.map((world) => (
                    <Card
                        key={world.id}
                        className="group relative overflow-hidden border-2 rounded-none border-border bg-card transition-all hover:border-accent hover:shadow-lg"
                    >
                        {/* Decoración pixel art superior */}
                        <div
                            className="absolute top-0 left-0 h-1 w-12 bg-primary transition-all duration-300 group-hover:w-full z-10"/>

                        {/* Imagen del screenshot */}
                        <ImageLightbox
                            src={world.image}
                            alt={world.description || "Captura de pantalla"}
                            customHoverMessage={"Click para ver el mundo virtual"}
                            onClick={() => handleVirtualWorldClick(world)}
                        >
                            <div className="relative w-full p-3 pt-6 bg-muted/50">
                                <div className="relative w-full">
                                    <Image
                                        src={world.image}
                                        alt={world.description || "Captura de pantalla"}
                                        width={800}
                                        height={600}
                                        className="w-full h-auto object-contain rounded-sm shadow-sm"
                                    />
                                </div>
                                {/* Barra decorativa tipo ventana */}
                                <div
                                    className="absolute top-0 left-0 right-0 h-3 bg-border/30 flex items-center gap-1 px-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-destructive/60"/>
                                    <div className="h-1.5 w-1.5 rounded-full bg-accent/60"/>
                                    <div className="h-1.5 w-1.5 rounded-full bg-primary/60"/>
                                </div>
                            </div>
                        </ImageLightbox>

                        {/* Información del remitente */}
                        <div className="p-4">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-accent/20">
                                    <User className="h-4 w-4 text-accent"/>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-foreground text-sm">
                                        {world.virtualPals.join(", ")}
                                    </h3>
                                </div>
                            </div>

                            {world.description && (
                                <p className="text-card-foreground text-sm italic leading-relaxed">
                                    {world.description}
                                </p>
                            )}
                        </div>

                        {/* Decoración pixel art en esquina */}
                        <div className="absolute bottom-2 right-2 flex gap-1">
                            <div className="h-2 w-2 bg-accent/50"/>
                            <div className="h-2 w-2 bg-primary/50"/>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}