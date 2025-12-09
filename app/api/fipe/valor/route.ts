import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const marca = searchParams.get("marca");
    const modelo = searchParams.get("modelo");
    const ano = searchParams.get("ano");

    if (!marca || !modelo || !ano) return NextResponse.json(null);

    const { data } = await axios.get(
        `https://fipe.parallelum.com.br/api/v2/cars/brands/${marca}/models/${modelo}/years/${ano}`
    );

    return NextResponse.json(data);
}
