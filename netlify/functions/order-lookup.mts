import type { Context } from "@netlify/functions";
import { findOrderById, findOrderByTrackingId } from "./mock-data.mts";

const API_KEY = "fash-demo-2025-nv-key"; // Simple key for demo auth

export default async (request: Request, context: Context) => {
  // Handle CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type, x-api-key, Authorization",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
      }
    });
  }

  // Validate API key
  const apiKey = request.headers.get("x-api-key");
  if (apiKey !== API_KEY) {
    return Response.json(
      { error: "Unauthorized", message: "Invalid or missing API key" },
      { status: 401, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  // Parse query params
  const url = new URL(request.url);
  const orderId = url.searchParams.get("order_id");
  const trackingId = url.searchParams.get("tracking_id");

  if (!orderId && !trackingId) {
    return Response.json(
      {
        error: "Bad Request",
        message: "Provide either order_id or tracking_id as a query parameter",
      },
      { status: 400, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  const order = orderId
    ? findOrderById(orderId)
    : findOrderByTrackingId(trackingId!);

  if (!order) {
    return Response.json(
      {
        error: "Not Found",
        message: `No order found for ${orderId ? "order_id: " + orderId : "tracking_id: " + trackingId}`,
      },
      { status: 404, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  return Response.json({
    success: true,
    order: {
      order_id: order.order_id,
      customer_name: order.customer_name,
      order_date: order.order_date,
      order_status: order.order_status,
      total_amount: order.total_amount,
      currency: order.currency,
      items: order.items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      })),
      shipping: {
        carrier: "Ninja Van",
        tracking_id: order.shipping.tracking_id,
        tracking_url: `https://www.ninjavan.co/en-sg/tracking?id=${order.shipping.tracking_id}`,
        status: order.shipping.status,
        status_description: order.shipping.status_description,
        estimated_delivery: order.shipping.estimated_delivery,
        last_update: order.shipping.last_update,
        current_location: order.shipping.current_location,
      },
      return_eligible: order.return_eligible,
    },
  }, {
    headers: { "Access-Control-Allow-Origin": "*" }
  });
};
