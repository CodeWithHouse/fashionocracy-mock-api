// =============================================================================
// MOCK DATA: Fashionocracy Orders with Ninja Van Shipping
// =============================================================================
// This simulates a real e-commerce database with Ninja Van tracking data.
// Statuses follow Ninja Van's actual status taxonomy:
//   Pending Pickup → En Route to Sorting Hub → Arrived at Sorting Hub →
//   Arrived at Origin Hub → On Vehicle for Delivery → Completed
// =============================================================================

export interface OrderItem {
  name: string;
  sku: string;
  quantity: number;
  price: number;
  image_url: string;
}

export interface TrackingEvent {
  timestamp: string;
  status: string;
  description: string;
  location: string;
}

export interface NinjaVanTracking {
  tracking_id: string;
  status: string;
  status_description: string;
  estimated_delivery: string;
  last_update: string;
  current_location: string;
  events: TrackingEvent[];
}

export interface Order {
  order_id: string;
  customer_email: string;
  customer_name: string;
  order_date: string;
  order_status: string;
  total_amount: number;
  currency: string;
  items: OrderItem[];
  shipping: NinjaVanTracking;
  return_eligible: boolean;
  payment_method: string;
}

export const MOCK_ORDERS: Order[] = [
  {
    order_id: "FASH-2025-00142",
    customer_email: "sarah.chen@email.com",
    customer_name: "Sarah Chen",
    order_date: "2025-01-28T14:30:00+08:00",
    order_status: "shipped",
    total_amount: 189.90,
    currency: "SGD",
    items: [
      {
        name: "Vintage Floral Midi Dress",
        sku: "VFD-M-BLU-042",
        quantity: 1,
        price: 129.90,
        image_url: "https://fashionocracy.com/img/vfd-042.jpg"
      },
      {
        name: "Retro Pearl Earrings Set",
        sku: "RPE-GLD-018",
        quantity: 1,
        price: 39.90,
        image_url: "https://fashionocracy.com/img/rpe-018.jpg"
      },
      {
        name: "Canvas Tote - Art Deco Print",
        sku: "CTB-ADP-007",
        quantity: 1,
        price: 20.10,
        image_url: "https://fashionocracy.com/img/ctb-007.jpg"
      }
    ],
    shipping: {
      tracking_id: "NVSGSH000142587",
      status: "On Vehicle for Delivery",
      status_description: "Your parcel is out for delivery with a Ninja Van driver. Expected delivery today.",
      estimated_delivery: "2025-02-06",
      last_update: "2025-02-06T08:15:00+08:00",
      current_location: "Woodlands Delivery Hub, Singapore",
      events: [
        {
          timestamp: "2025-02-06T08:15:00+08:00",
          status: "On Vehicle for Delivery",
          description: "Parcel loaded onto delivery vehicle",
          location: "Woodlands Delivery Hub"
        },
        {
          timestamp: "2025-02-05T22:30:00+08:00",
          status: "Arrived at Origin Hub",
          description: "Parcel arrived at Ninja Van origin hub",
          location: "Ninja Van Singapore Hub"
        },
        {
          timestamp: "2025-02-05T16:00:00+08:00",
          status: "Arrived at Sorting Hub",
          description: "Parcel received at sorting facility",
          location: "Ninja Van Sorting Centre"
        },
        {
          timestamp: "2025-02-04T10:20:00+08:00",
          status: "En Route to Sorting Hub",
          description: "Parcel picked up from seller",
          location: "Fashionocracy Warehouse, Jurong"
        },
        {
          timestamp: "2025-02-03T18:00:00+08:00",
          status: "Pending Pickup",
          description: "Shipment created, awaiting pickup by Ninja Van",
          location: "Fashionocracy Warehouse, Jurong"
        }
      ]
    },
    return_eligible: true,
    payment_method: "Visa ending 4242"
  },
  {
    order_id: "FASH-2025-00098",
    customer_email: "sarah.chen@email.com",
    customer_name: "Sarah Chen",
    order_date: "2025-01-15T09:45:00+08:00",
    order_status: "delivered",
    total_amount: 259.80,
    currency: "SGD",
    items: [
      {
        name: "1950s Swing Coat - Emerald",
        sku: "SWC-L-EMR-015",
        quantity: 1,
        price: 219.90,
        image_url: "https://fashionocracy.com/img/swc-015.jpg"
      },
      {
        name: "Vintage Silk Scarf",
        sku: "VSS-RED-033",
        quantity: 1,
        price: 39.90,
        image_url: "https://fashionocracy.com/img/vss-033.jpg"
      }
    ],
    shipping: {
      tracking_id: "NVSGSH000098321",
      status: "Completed",
      status_description: "Parcel successfully delivered.",
      estimated_delivery: "2025-01-20",
      last_update: "2025-01-19T14:22:00+08:00",
      current_location: "Delivered to recipient",
      events: [
        {
          timestamp: "2025-01-19T14:22:00+08:00",
          status: "Completed",
          description: "Parcel delivered. Signed by: S. CHEN",
          location: "Woodlands, Singapore"
        },
        {
          timestamp: "2025-01-19T09:00:00+08:00",
          status: "On Vehicle for Delivery",
          description: "Parcel loaded onto delivery vehicle",
          location: "Woodlands Delivery Hub"
        },
        {
          timestamp: "2025-01-18T20:00:00+08:00",
          status: "Arrived at Origin Hub",
          description: "Parcel arrived at origin hub",
          location: "Ninja Van Singapore Hub"
        }
      ]
    },
    return_eligible: true,
    payment_method: "Visa ending 4242"
  },
  {
    order_id: "FASH-2025-00201",
    customer_email: "miguel.santos@email.com",
    customer_name: "Miguel Santos",
    order_date: "2025-02-01T11:00:00+08:00",
    order_status: "processing",
    total_amount: 89.90,
    currency: "SGD",
    items: [
      {
        name: "Art Deco Wall Clock",
        sku: "ADC-BRZ-009",
        quantity: 1,
        price: 89.90,
        image_url: "https://fashionocracy.com/img/adc-009.jpg"
      }
    ],
    shipping: {
      tracking_id: "NVSGSH000201445",
      status: "Pending Pickup",
      status_description: "Your order is packed and waiting for Ninja Van to pick it up from our warehouse.",
      estimated_delivery: "2025-02-08",
      last_update: "2025-02-02T10:00:00+08:00",
      current_location: "Fashionocracy Warehouse, Jurong",
      events: [
        {
          timestamp: "2025-02-02T10:00:00+08:00",
          status: "Pending Pickup",
          description: "Shipment created, awaiting pickup",
          location: "Fashionocracy Warehouse, Jurong"
        }
      ]
    },
    return_eligible: false,
    payment_method: "PayNow"
  },
  {
    order_id: "FASH-2025-00175",
    customer_email: "aisha.rahman@email.com",
    customer_name: "Aisha Rahman",
    order_date: "2025-01-25T16:20:00+08:00",
    order_status: "shipped",
    total_amount: 345.70,
    currency: "SGD",
    items: [
      {
        name: "Vintage Leather Satchel - Cognac",
        sku: "VLS-COG-022",
        quantity: 1,
        price: 189.90,
        image_url: "https://fashionocracy.com/img/vls-022.jpg"
      },
      {
        name: "Bohemian Linen Blouse",
        sku: "BLB-S-WHT-055",
        quantity: 1,
        price: 79.90,
        image_url: "https://fashionocracy.com/img/blb-055.jpg"
      },
      {
        name: "Enamel Brooch - Botanical",
        sku: "EBR-BOT-041",
        quantity: 1,
        price: 29.90,
        image_url: "https://fashionocracy.com/img/ebr-041.jpg"
      },
      {
        name: "Handmade Beaded Bracelet",
        sku: "HBB-MUL-019",
        quantity: 1,
        price: 46.00,
        image_url: "https://fashionocracy.com/img/hbb-019.jpg"
      }
    ],
    shipping: {
      tracking_id: "NVSGSH000175662",
      status: "Arrived at Sorting Hub",
      status_description: "Your parcel has arrived at the Ninja Van sorting facility and is being processed for delivery.",
      estimated_delivery: "2025-02-07",
      last_update: "2025-02-05T18:45:00+08:00",
      current_location: "Ninja Van Sorting Centre, Tuas",
      events: [
        {
          timestamp: "2025-02-05T18:45:00+08:00",
          status: "Arrived at Sorting Hub",
          description: "Parcel received at sorting facility",
          location: "Ninja Van Sorting Centre, Tuas"
        },
        {
          timestamp: "2025-02-04T14:30:00+08:00",
          status: "En Route to Sorting Hub",
          description: "Parcel picked up from seller",
          location: "Fashionocracy Warehouse, Jurong"
        },
        {
          timestamp: "2025-02-03T09:00:00+08:00",
          status: "Pending Pickup",
          description: "Shipment created, awaiting pickup",
          location: "Fashionocracy Warehouse, Jurong"
        }
      ]
    },
    return_eligible: true,
    payment_method: "Mastercard ending 8888"
  },
  {
    order_id: "FASH-2025-00210",
    customer_email: "jenny.lim@email.com",
    customer_name: "Jenny Lim",
    order_date: "2025-02-03T20:10:00+08:00",
    order_status: "shipped",
    total_amount: 149.90,
    currency: "SGD",
    items: [
      {
        name: "Mod-Style A-Line Dress - Mustard",
        sku: "MAD-M-MST-061",
        quantity: 1,
        price: 149.90,
        image_url: "https://fashionocracy.com/img/mad-061.jpg"
      }
    ],
    shipping: {
      tracking_id: "NVSGSH000210889",
      status: "En Route to Sorting Hub",
      status_description: "Ninja Van has picked up your parcel. It is now on the way to the sorting centre.",
      estimated_delivery: "2025-02-09",
      last_update: "2025-02-05T11:30:00+08:00",
      current_location: "In transit to Ninja Van Sorting Centre",
      events: [
        {
          timestamp: "2025-02-05T11:30:00+08:00",
          status: "En Route to Sorting Hub",
          description: "Parcel picked up from seller",
          location: "Fashionocracy Warehouse, Jurong"
        },
        {
          timestamp: "2025-02-04T17:00:00+08:00",
          status: "Pending Pickup",
          description: "Shipment created, awaiting pickup",
          location: "Fashionocracy Warehouse, Jurong"
        }
      ]
    },
    return_eligible: false,
    payment_method: "GrabPay"
  }
];

// Helper: find order by ID
export function findOrderById(orderId: string): Order | undefined {
  return MOCK_ORDERS.find(
    (o) => o.order_id.toLowerCase() === orderId.toLowerCase()
  );
}

// Helper: find orders by email
export function findOrdersByEmail(email: string): Order[] {
  return MOCK_ORDERS.filter(
    (o) => o.customer_email.toLowerCase() === email.toLowerCase()
  );
}

// Helper: find order by Ninja Van tracking ID
export function findOrderByTrackingId(trackingId: string): Order | undefined {
  return MOCK_ORDERS.find(
    (o) => o.shipping.tracking_id.toLowerCase() === trackingId.toLowerCase()
  );
}
