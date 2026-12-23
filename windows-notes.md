## RG Devs Point of Sale 1.13.0 for Windows

### Product types and sizes

- Enter a product name and brand once, then add sizes or types. Each has its own stock, SKU, barcodes, packaging and prices.
- Set retail and wholesale prices separately for each unit. For example, a box of 500 can sell for KSh 1,000 while loose pieces sell for KSh 5 each.
- Count full packs and any extra loose pieces once. Adding another type copies the packaging and price settings and leaves its stock and codes blank.
- Find the right size at the till by name, brand, SKU or barcode. Returns go back to that size.

For existing products, use **Inventory → Edit** to assign a size to the entire current stock only if it all belongs to that size. For mixed stock, count each size and reconcile the original item before entering the split quantities.

### Optional Equity Bank check

**Settings → Equity Bank** lets an administrator on the primary Windows PC set up read-only checks using the business’s own Jenga credentials. Leave this off until Equity has granted access to the KES account statement. Never share a banking password, PIN or OTP.

When enabled, the bank payment option at checkout and on credit repayments requires a matching credit on today’s Equity statement. It checks the shop’s transaction reference and amount. A pending, ambiguous or unavailable result leaves the sale open. Check the shop account before requesting another payment. Cash, M-Pesa and card remain separate.

Tested with simulated bank responses. Verify with a small real payment before relying on the connection. No eTIMS connection is included.

### Installing

Make a backup and close active sales. Existing Windows installer users can check for updates on the primary computer. For a new installation use the EXE below. This installer is unsigned. Download only from the official RG Dev POS releases page and check the published SHA-256 digest.