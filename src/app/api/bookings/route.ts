import { NextRequest } from "next/server";
import { AppResponse } from "@/lib/api-responses";
import { z } from "zod";

const BookingSchema = z.object({
  packageId: z.string().min(1, "Package ID is required"),
  userId: z.string().optional(),
  travelersCount: z.number().min(1, "At least one traveler is required"),
  travelerDetails: z.array(z.object({
    name: z.string().min(2, "Name is required"),
    passport: z.string().min(5, "Passport number is required"),
  })),
  paymentMethod: z.string().min(1, "Payment method is required"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = BookingSchema.safeParse(body);

    if (!validated.success) {
      return AppResponse.error("Validation failed", 400, validated.error.flatten().fieldErrors);
    }

    // Mock Booking Creation
    const bookingId = "BOOK-" + Math.random().toString(36).substring(7).toUpperCase();
    
    return AppResponse.success(
      { bookingId, status: "PENDING" }, 
      "Booking initiated successfully", 
      201
    );
  } catch (error) {
    return AppResponse.internalError(error);
  }
}
