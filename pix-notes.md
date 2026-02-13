# Pix BR Code Implementation Notes

The gpix library uses EMV QR Code standard for Pix. For a static Pix:
- setReceiverName('Pedro Tiago')
- setReceiverCity('Goiania') 
- setKey('39948154878') - CPF key
- setAmount(value) - dynamic based on package
- getBRCode() returns the payload string

I'll implement the BR Code payload generation directly in the frontend (pure JS) to avoid external dependencies, since the EMV format is well-documented. The payload is a TLV (Tag-Length-Value) format string.

Alternatively, I can use the `qrcode` npm package for QR code rendering and build the Pix payload manually.

## Pix EMV Payload Format (Static)
- ID 00: Payload Format Indicator = "01"
- ID 01: Point of Initiation Method = "12" (one-time) or "11" (reusable)
- ID 26: Merchant Account Information (Pix)
  - ID 00: GUI = "br.gov.bcb.pix"
  - ID 01: Chave Pix = "39948154878"
- ID 52: Merchant Category Code = "0000"
- ID 53: Transaction Currency = "986" (BRL)
- ID 54: Transaction Amount = value
- ID 58: Country Code = "BR"
- ID 59: Merchant Name = "PEDRO TIAGO"
- ID 60: Merchant City = "GOIANIA"
- ID 62: Additional Data Field Template
  - ID 05: Reference Label = "***"
- ID 63: CRC16 (CCITT-FALSE)

Plan: Build the payload generator in pure TypeScript, use `qrcode.react` for rendering.
