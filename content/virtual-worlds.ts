export interface VirtualWorld {
    id: number;
    url: string;
    name: string;
    description: string;
    game: string;
    image: string;
    virtualPals: string[];
}

export const virtualWorlds: VirtualWorld[] = [
    {
        id: 1,
        url: "https://young-frog-96da.denis-m-jauregui.workers.dev/casa_tota/#overworld:16993:65:789:0:-2.45:1.29:0:0:free",
        name: "Casa de Totita",
        description: "Casa del Tota en minecraft",
        game: "Minecraft",
        image: "/virtual-worlds/casa_tota_minecraft.png",
        virtualPals: ["peluso", "josefa", "lixo", "momo", "tota", "guetti", "barbara", "pibot", "carlitos", "lobo", "vichaos", "oscar", "jano"]
    }
]

