import { NextRequest } from "next/server";
import { AppResponse } from "@/lib/api-responses";
import { tourPackages } from "@/data/packages";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const featured = searchParams.get("featured");

    let filtered = [...tourPackages];

    if (type) {
      filtered = filtered.filter((p) => p.type === type);
    }

    if (featured === "true") {
      filtered = filtered.filter((p) => p.featured);
    }

    return AppResponse.success(filtered, "Packages retrieved successfully");
  } catch (error) {
    return AppResponse.internalError(error);
  }
}
