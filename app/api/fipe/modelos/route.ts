import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const marca = searchParams.get("marca");

        if (!marca) {
            return NextResponse.json([], { status: 200 });
        }

        const response = await axios.get(
            `https://fipe.parallelum.com.br/api/v2/cars/brands/${marca}/models`,
            {
                timeout: 10000, 
                headers: {
                    'Accept': 'application/json',
                    'User-Agent': 'Mozilla/5.0'
                }
            }
        );

        let modelos = [];

        if (response.data && response.data.modelos) {
            modelos = response.data.modelos.map((modelo: any) => ({
                code: modelo.code,
                name: modelo.name
            }));
        } else if (Array.isArray(response.data)) {
            modelos = response.data.map((modelo: any) => ({
                code: modelo.code || modelo.id?.toString() || "",
                name: modelo.nome || modelo.name || ""
            }));
        }

        modelos.sort((a: any, b: any) => a.name.localeCompare(b.name));

        return NextResponse.json(modelos, {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=1800'
            }
        });

    } catch (error: any) {
        console.error("[API Modelos] Erro:", error.message);

        if (error.response) {
            console.error("[API Modelos] Erro da API:", {
                status: error.response.status,
                data: error.response.data,
                headers: error.response.headers
            });
        } else if (error.request) {
            console.error("[API Modelos] Sem resposta da API:", error.request);
        }

        return NextResponse.json([], {
            status: 200, 
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
}