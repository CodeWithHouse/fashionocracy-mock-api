import type { Context } from "@netlify/functions";
import { findOrderById, findOrderByTrackingId } from "./mock-data.mts";

const API_KEY = "fash-demo-2025-nv-key";

export default async (request: Request, context: Context) => {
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

  const apiKey = request.headers.get("x-api-key");
  if (apiKey !== API_KEY) {
    return Response.json(
      { error: "Unauthorized", message: "Invalid or missing API key" },
      { status: 401, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  const url = new URL(request.url);
  const orderId = url.searchParams.get("order_id");
  const trackingId = url.searchParams.get("tracking_id");

  if (!orderId && !trackingId) {
    return Response.json(
      { error: "Bad Request", message: "Provide order_id or tracking_id" },
      { status: 400, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  const order = orderId
    ? findOrderById(orderId)
    : findOrderByTrackingId(trackingId!);

  if (!order) {
    return Response.json(
      { error: "Not Found", message: "Order not found" },
      { status: 404, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  return Response.json({
    success: true,
    tracking: {
      carrier: "Ninja Van",
      tracking_id: order.shipping.tracking_id,
      tracking_url: `https://www.ninjavan.co/en-sg/tracking?id=${order.shipping.tracking_id}`,
      current_status: order.shipping.status,
      status_description: order.shipping.status_description,
      estimated_delivery: order.shipping.estimated_delivery,
      current_location: order.shipping.current_location,
      last_update: order.shipping.last_update,
      events: order.shipping.events,
    },
  }, {
    headers: { "Access-Control-Allow-Origin": "*" }
  });
};
