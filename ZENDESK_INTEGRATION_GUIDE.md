# Zendesk AI Agent Integration Guide
## Fashionocracy Order Tracking Automation

This guide walks you through connecting the Fashionocracy Mock API to your Zendesk AI Agent for automated order tracking.

---

## Prerequisites

- ✅ Mock API deployed to Netlify
- ✅ Zendesk account with AI Agent access
- ✅ API endpoint URL: `https://fashionocracy-mock-api.netlify.app`
- ✅ API key: `fash-demo-2025-nv-key`

---

## Part 1: Create Zendesk Connection

Zendesk Connections securely store API credentials and restrict which domains they're sent to.

### Step-by-Step

1. **Navigate to Connections**
   - Log into Zendesk Admin Center
   - Go to **Apps and integrations** → **Connections** → **Connections**
   - Click **Create connection** (top right)

2. **Select Authentication Type**
   - Choose: **API key**

3. **Configure Connection**
   ```
   Connection name: fashionocracy_ninjavan_api
   Header name: x-api-key
   Value: fash-demo-2025-nv-key
   Allowed domain: fashionocracy-mock-api.netlify.app
   ```

4. **Important Notes**
   - **Allowed domain** MUST match your Netlify domain exactly
   - Do NOT include `https://` or any path
   - Just the hostname: `fashionocracy-mock-api.netlify.app`
   - Zendesk will only send the API key to requests targeting this domain

5. **Save Connection**
   - Click **Save**
   - You'll see it in your Connections list

---

## Part 2A: Legacy Bot Builder Integration

Use this if you have access to the legacy bot builder (AI agents published before Feb 2, 2025).

### Step 1: Create Custom Ticket Field

1. **Navigate to Ticket Fields**
   - Go to **Admin Center** → **Objects and rules** → **Tickets** → **Fields**
   - Click **Add field**

2. **Configure Field**
   - Type: **Text**
   - Display name: `Order ID`
   - Permissions: **Customers can edit** ✅
   - Title shown to customers: `Order ID`
   - Save the field

### Step 2: Create AI Agent Answer

1. **Open AI Agents**
   - Go to **Admin Center** → **AI** → **AI agents** → **AI agents**
   - Click on your messaging AI agent
   - Go to **Answers** tab

2. **Create New Answer**
   - Click **Create answer**
   - Choose **Build your own answer** → **Next**

3. **Configure Intent**
   - Intent name: `Track my order`
   - Training phrases (add these):
     - "Where is my order"
     - "Track my order"
     - "Order status"
     - "Where is my package"
     - "Delivery status"
     - "When will my order arrive"
     - "Ninja Van tracking"
     - "Check my shipping"
     - "Track package"
     - "Shipping update"
   - Click **Next**

### Step 3: Build Conversation Flow

#### Node 1: Ask for Order ID

1. Click **Add step** → **Ask for details**
2. Bot message:
   ```
   I'd be happy to help you track your order! 📦

   Could you please provide your Fashionocracy order ID?
   It starts with "FASH-" (for example: FASH-2025-00142).
   ```
3. Select the **Order ID** custom field
4. Save

#### Node 2: Make API Call

1. Click **Add step** (under Ask for Details) → **Make API call**
2. Configure:
   - **Name**: `Lookup Fashionocracy Order`
   - **Request method**: GET
   - **Endpoint URL**: Build this carefully:
     - Type: `https://fashionocracy-mock-api.netlify.app/api/order-lookup?order_id=`
     - Click **Add variable** icon
     - Select **Order ID** field variable
     - Final URL: `https://fashionocracy-mock-api.netlify.app/api/order-lookup?order_id={{order_id}}`
   - **Authentication**: Select `fashionocracy_ninjavan_api` connection

3. **Test the API Call**
   - Click **Make API Call** button
   - Under "Test Data", enter: `FASH-2025-00142`
   - Click **Make API call**
   - You should see JSON response with order data
   - If you get an error, check:
     - API key in connection is correct
     - Netlify site is deployed
     - URL format is correct

4. **Save Response Variables**
   - Click on these data points in the response tree to save as variables:
   
   | Response Path | Save As Variable Name |
   |---------------|----------------------|
   | `order.order_id` | `order_id_result` |
   | `order.customer_name` | `customer_name` |
   | `order.order_status` | `order_status` |
   | `order.shipping.status` | `shipping_status` |
   | `order.shipping.status_description` | `status_description` |
   | `order.shipping.estimated_delivery` | `estimated_delivery` |
   | `order.shipping.tracking_id` | `tracking_id` |
   | `order.shipping.tracking_url` | `tracking_url` |
   | `order.shipping.current_location` | `current_location` |
   | `order.total_amount` | `total_amount` |
   | `order.currency` | `currency` |

   - These variables will be used in the success message

#### Node 3: Success Response

1. Click **Add step** under the **API call successful** branch → **Send message**
2. Message (use Add variable icon to insert variables):

```
Great news! I found your order, {{customer_name}}! 🎉

🛍️ Order: {{order_id_result}}
💰 Total: {{currency}} {{total_amount}}
📦 Status: {{shipping_status}}
📍 Current Location: {{current_location}}
📅 Estimated Delivery: {{estimated_delivery}}

{{status_description}}

You can also track your parcel directly on Ninja Van:
{{tracking_url}}

Is there anything else I can help you with today?
```

3. Save

#### Node 4: Failure Response

1. Click **Add step** under the **API call failed** branch → **Send message**
2. Message:

```
I'm sorry, I wasn't able to find an order with that ID in our system. 😔

Please double-check your order number (it starts with "FASH-") and try again.

If you continue to have trouble, I'd be happy to connect you with one of our team members who can help!
```

3. Optionally add **Transfer to agent** step after this message

### Step 4: Publish

1. Click **Done** in the upper right of the bot builder
2. On the AI agent page, click **Publish AI agent**
3. Click **Publish** to confirm

---

## Part 2B: Advanced Integration (Integration Builder)

Use this if you have the AI Agents - Advanced add-on.

### Step 1: Create Integration

1. **Navigate to API Integrations**
   - In the AI Agents Advanced UI
   - Go to **API Integrations** in side navigation
   - Click **Add Integration** (top right)

2. **Configure Integration**
   - **Name**: `Fashionocracy Order Lookup`
   - **Description**: `Looks up order status and Ninja Van shipping details for Fashionocracy orders`
   - Click **Save**

### Step 2: Configure Request Parameters

1. Click **Add Parameter**
2. Configure:
   - **Key**: `order_id`
   - **Type**: `string`
   - **Test Value**: `FASH-2025-00142`
   - **Required**: ✅ Checked
3. Save

### Step 3: Configure API Request

1. **HTTP Method**: GET

2. **URL**: 
   ```
   https://fashionocracy-mock-api.netlify.app/api/order-lookup?order_id={{order_id}}
   ```

3. **Headers**:
   - Click **Add Header**
   - Key: `x-api-key`
   - Value: `fash-demo-2025-nv-key`

4. **Test the Integration**
   - Click **Test Production**
   - Verify response returns expected order data
   - Check that all fields are present

### Step 4: Map Response Variables

Map the JSON response to variables for use in dialogues:

| Response Path | Variable Name | Type |
|---------------|---------------|------|
| `order.order_id` | `order_id` | string |
| `order.customer_name` | `customer_name` | string |
| `order.order_status` | `order_status` | string |
| `order.total_amount` | `total_amount` | number |
| `order.currency` | `currency` | string |
| `order.shipping.status` | `shipping_status` | string |
| `order.shipping.status_description` | `status_description` | string |
| `order.shipping.estimated_delivery` | `estimated_delivery` | string |
| `order.shipping.tracking_id` | `nv_tracking_id` | string |
| `order.shipping.tracking_url` | `tracking_url` | string |
| `order.shipping.current_location` | `current_location` | string |

### Step 5: Build Dialogue Flow

1. **Navigate to Dialogues**
   - Go to **Dialogues** in side navigation
   - Click **Create dialogue**
   - Name: `Order Tracking`

2. **Node 1 — Greeting + Collect Order ID**
   - Type: Message + Collect input
   - Message:
     ```
     I'd love to help you track your order! 📦
     
     Could you share your Fashionocracy order ID? It starts with "FASH-".
     ```
   - Store input as: `customer_order_id`
   - Validation: Optional (can add regex for FASH-YYYY-XXXXX format)

3. **Node 2 — API Call**
   - Type: Integration step
   - Select: `Fashionocracy Order Lookup`
   - Map parameter:
     - `order_id` → `customer_order_id` (the variable from Node 1)
   - On success: Go to Node 3
   - On failure: Go to Node 4

4. **Node 3 — Display Results (Success)**
   - Type: Message
   - Message template:
     ```
     Here's what I found for your order, {{customer_name}}! 🎉

     🛍️ Order: {{order_id}}
     💰 Total: {{currency}} {{total_amount}}
     📦 Shipping Status: {{shipping_status}}
     📍 Current Location: {{current_location}}
     📅 Estimated Delivery: {{estimated_delivery}}

     {{status_description}}

     Track on Ninja Van: {{tracking_url}}

     Can I help with anything else?
     ```
   - Add buttons (optional):
     - "Track another order" → Loop to Node 1
     - "Talk to an agent" → Handoff

5. **Node 4 — Not Found (Failure)**
   - Type: Message
   - Message:
     ```
     I couldn't find that order in our system. 😔

     Please check your order ID and try again, or I can transfer you to our support team.
     ```
   - Add buttons:
     - "Try again" → Loop to Node 1
     - "Talk to an agent" → Handoff to human agent

6. **Save Dialogue**

### Step 6: Connect to Intent

1. **Navigate to Training / Intents**
   - Go to **Training** section
   - Click **Create intent** or select existing

2. **Configure Intent**
   - Intent name: `order_tracking`
   - Training expressions:
     - "Where is my order"
     - "Track my order"
     - "Order status"
     - "Delivery update"
     - "When will my package arrive"
     - "Ninja Van tracking"
     - "Check shipping"
     - "Track package"
     - "Shipping status"
     - "Where's my stuff"

3. **Link to Dialogue**
   - In intent settings, link to `Order Tracking` dialogue

### Step 7: Publish

1. Save all changes
2. Click **Publish** in the top navigation
3. Confirm publication

---

## Part 3: Testing

### Test Cases

#### Test 1: Successful Lookup (Out for Delivery)
- **Order ID**: `FASH-2025-00142`
- **Expected**: "On Vehicle for Delivery" status
- **Customer**: Sarah Chen
- **Notes**: Shows real-time delivery tracking

#### Test 2: In Transit
- **Order ID**: `FASH-2025-00175`
- **Expected**: "Arrived at Sorting Hub" status
- **Customer**: Aisha Rahman
- **Notes**: Shows mid-journey tracking

#### Test 3: Pending Pickup
- **Order ID**: `FASH-2025-00201`
- **Expected**: "Pending Pickup" status
- **Customer**: Miguel Santos
- **Notes**: Shows early-stage tracking

#### Test 4: Delivered Order
- **Order ID**: `FASH-2025-00098`
- **Expected**: "Completed" status
- **Customer**: Sarah Chen
- **Notes**: Shows successful delivery

#### Test 5: Invalid Order ID
- **Order ID**: `FASH-9999-99999`
- **Expected**: Error message, offer agent handoff
- **Notes**: Tests error handling flow

### Testing Methods

1. **Via Messaging Widget**
   - Open your website with Zendesk widget
   - Start a conversation
   - Say: "Where is my order?"
   - Provide test order ID
   - Verify response matches expected

2. **Via Test Mode (if available)**
   - Use Zendesk's AI agent test interface
   - Input test phrases
   - Verify conversation flow

3. **Via Zendesk Dashboard**
   - Create a test ticket
   - Trigger the AI agent
   - Review conversation log

---

## Part 4: Monitoring & Optimization

### Check AI Agent Performance

1. **View Analytics**
   - Go to **Admin Center** → **AI** → **AI agents**
   - Click on your agent
   - View **Performance** tab
   - Check:
     - Resolution rate
     - API call success rate
     - Average response time
     - Customer satisfaction

2. **Review Conversations**
   - Go to **Conversations** in dashboard
   - Filter by AI agent
   - Review successful and failed interactions
   - Look for patterns in failures

### Common Issues & Solutions

#### Issue: API Call Fails
**Symptoms**: Agent says "I couldn't find that order" for valid IDs

**Troubleshooting**:
1. Check Netlify function logs for errors
2. Test API endpoint directly with cURL
3. Verify API key in Zendesk connection
4. Check allowed domain matches Netlify site
5. Ensure Netlify site is deployed

**Solution**:
- Fix authentication in Zendesk connection
- Redeploy Netlify functions if needed
- Update endpoint URL if domain changed

#### Issue: Variables Not Displaying
**Symptoms**: Bot message shows `{{variable_name}}` instead of actual value

**Troubleshooting**:
1. Check that variables are saved in Make API Call step
2. Verify variable names match exactly
3. Test API call returns expected JSON structure

**Solution**:
- Re-map variables in API call step
- Check for typos in variable names
- Ensure response path is correct

#### Issue: Wrong Data Displayed
**Symptoms**: Order data doesn't match order ID

**Troubleshooting**:
1. Test mock API directly with order ID
2. Check variable mapping in Zendesk
3. Verify order data in mock-data.mts

**Solution**:
- Fix mock data if incorrect
- Redeploy Netlify functions
- Clear Zendesk cache (republish agent)

---

## Part 5: Going Live

### Pre-Launch Checklist

- [ ] All test cases pass
- [ ] Error handling works (invalid order IDs)
- [ ] Agent handoff triggers correctly
- [ ] Variables display correctly
- [ ] API response time < 2 seconds
- [ ] Zendesk connection secured
- [ ] Training phrases comprehensive
- [ ] Success message clear and helpful
- [ ] Failure message offers alternatives

### Launch Steps

1. **Soft Launch** (Beta testing)
   - Enable for internal team first
   - Test with real scenarios
   - Gather feedback
   - Fix issues

2. **Gradual Rollout**
   - Enable for 10% of customers
   - Monitor performance
   - Increase to 50% if stable
   - Full rollout when confident

3. **Monitor Performance**
   - Track resolution rate
   - Monitor API success rate
   - Review customer feedback
   - Analyze conversation logs

### Post-Launch Optimization

1. **Add Training Phrases**
   - Review missed intents
   - Add new variations
   - Update based on real usage

2. **Improve Responses**
   - Make messages clearer
   - Add helpful links
   - Personalize based on status

3. **Expand Capabilities**
   - Add return/exchange flow
   - Enable proactive notifications
   - Integrate with more systems

---

## Part 6: Advanced Features

### Proactive Notifications

Set up Zendesk triggers to send proactive updates when shipping status changes:

1. **Create Trigger**
   - When: Shipping status changes
   - Action: Send message via widget

2. **Webhook Integration** (Future)
   - Ninja Van sends webhook on status change
   - Netlify function receives webhook
   - Creates Zendesk event
   - Triggers proactive message

### Multiple Shipping Providers

Extend to support more than just Ninja Van:

1. Add provider detection logic
2. Call appropriate API based on tracking ID format
3. Normalize responses to common format
4. Display provider-specific information

### Order History

Allow customers to view all their orders:

1. Collect customer email
2. Call `/api/orders-by-email` endpoint
3. Display list of orders
4. Allow selection for detailed tracking

---

## Support Resources

### Documentation
- [Zendesk AI Agents](https://developer.zendesk.com/documentation/zendesk-ai/)
- [Zendesk Connections](https://developer.zendesk.com/documentation/zendesk-ai/connections/)
- [Netlify Functions](https://docs.netlify.com/functions/overview/)

### Troubleshooting
- Netlify Function Logs: `netlify functions:log`
- Zendesk Agent Logs: Admin Center → AI → Logs
- API Testing: Use Postman or cURL

### Getting Help
- Zendesk Support: https://support.zendesk.com
- Netlify Support: https://answers.netlify.com
- Mock API Issues: Check GitHub repo

---

## Success Metrics

### Target KPIs

| Metric | Target | Current |
|--------|--------|---------|
| Ticket Deflection Rate | 80%+ | - |
| Average Response Time | < 5 sec | - |
| Customer Satisfaction | 4.5/5 | - |
| API Success Rate | 99%+ | - |
| Resolution Rate | 85%+ | - |

### Business Impact

- **Reduced Support Costs**: Save ~4 FTE equivalent
- **Faster Responses**: From hours to seconds
- **24/7 Availability**: No off-hours delays
- **Consistent Quality**: Same accurate info every time
- **Agent Productivity**: Focus on complex issues

---

## Conclusion

You now have a fully automated order tracking system that:
- ✅ Responds instantly to "Where is my order?" inquiries
- ✅ Provides accurate Ninja Van shipping information
- ✅ Operates 24/7 without human intervention
- ✅ Handles errors gracefully with agent handoff
- ✅ Delivers excellent customer experience

This is the foundation for **80%+ ticket deflection** on your highest-volume inquiry type!

**Next Steps:**
1. Complete testing with all scenarios
2. Train your team on monitoring
3. Launch to customers
4. Monitor and optimize
5. Expand to other automation use cases

🎉 **Congratulations on building your first Zendesk AI Agent integration!**
