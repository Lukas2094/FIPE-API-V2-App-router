import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
    const { data } = await axios.get(
        "https://fipe.parallelum.com.br/api/v2/cars/brands", {
            timeout: 10000,
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0'
            }
        }
    );

    return NextResponse.json(data);
}
