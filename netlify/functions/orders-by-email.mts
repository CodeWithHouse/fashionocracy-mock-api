import type { Context } from "@netlify/functions";
import { findOrdersByEmail } from "./mock-data.mts";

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
  const email = url.searchParams.get("email");

  if (!email) {
    return Response.json(
      { error: "Bad Request", message: "Provide email as a query parameter" },
      { status: 400, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  const orders = findOrdersByEmail(email);

  if (orders.length === 0) {
    return Response.json(
      { error: "Not Found", message: `No orders found for email: ${email}` },
      { status: 404, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  return Response.json({
    success: true,
    customer_email: email,
    customer_name: orders[0].customer_name,
    total_orders: orders.length,
    orders: orders.map((o) => ({
      order_id: o.order_id,
      order_date: o.order_date,
      order_status: o.order_status,
      total_amount: o.total_amount,
      currency: o.currency,
      item_count: o.items.length,
      items_summary: o.items.map((i) => i.name).join(", "),
      shipping_status: o.shipping.status,
      tracking_id: o.shipping.tracking_id,
      estimated_delivery: o.shipping.estimated_delivery,
    })),
  }, {
    headers: { "Access-Control-Allow-Origin": "*" }
  });
};
