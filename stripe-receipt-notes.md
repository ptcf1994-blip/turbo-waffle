# Stripe Receipt Configuration Notes

## Key Finding
Stripe can automatically send email receipts after successful payments. This is configured in the Stripe Dashboard settings, NOT via API/MCP.

## How to Enable
1. Go to Stripe Dashboard > Settings > Customer emails
2. Toggle "Successful payments" ON
3. This will automatically send receipts to the customer's email after payment

## For Payment Links
- Payment Links collect the customer's email during checkout
- Stripe automatically sends a receipt to that email if the setting is enabled
- No webhook or backend code needed for basic receipt functionality

## What the Receipt Includes
- Payment amount
- Public business information (from Stripe settings)
- Description from the payment
- Link to view receipt in browser

## Customization (in Stripe Dashboard)
- Branding settings: logo and colors
- Public details: contact info, website
- Language settings

## Conclusion
The Pedro Tiago site uses Payment Links, so receipts are handled by Stripe's built-in functionality.
No webhook needed - just need to enable the setting in Stripe Dashboard.
