## RG Dev POS 1.16.0 for Windows

### From a quotation to delivery

- **Quotations and proforma invoices.** Add products at the till, choose **Create document**, add the client's details, expiry and terms, then print or save a PDF. Under **Sales → Sales documents**, mark an accepted offer and choose **Select and sell**. Review prices and availability at checkout.
- **Packing lists.** Print item quantities, units, checkboxes, unit prices and totals. Every copy says **PACKING LIST — NOT PROOF OF PURCHASE**. Creating, printing or selecting a list leaves stock unchanged. Complete the sale once to deduct stock.
- **Delivery notes.** Choose **Delivery** on a completed receipt, assign a driver and enter the destination. Record each handover under **Sales → Deliveries**. The note tracks delivered, returned and outstanding quantities without deducting stock twice.
- **M-Pesa payment inbox.** Review incoming transactions under **Sales → M-Pesa inbox**. At checkout choose **M-Pesa → Payment inbox** to match an exact amount and receipt. The open inbox checks every five seconds. Confirmed STK prompts appear on the originating till.

**Direct Till and PayBill payments need setup per shop.** The optional C2B receiver starts disabled. In Settings → M-Pesa, connect a dedicated HTTPS forwarding address from the merchant's existing service. Keep the confirmation URL private. Enabling the receiver leaves existing provider callbacks in place. Independently verify a direct notification against the merchant account before releasing goods. A notification cannot complete a sale.

### Also in this update

Midnight Emerald is the default theme. Choose Ice Blue in My workspace. Search with Ctrl+K or scan with F3. Save report templates, compare periods, export Excel and PDF reports and ask Zoe about your shop. The till checks pending scans and price changes before checkout. [Phone station setup](https://kenrodgersutugi-tech.github.io/rg-dev-pos-releases/phone-stations.html).

### Installing safely

1. Complete sales on every till and resolve pending payments. Make a fresh backup, verify the test restore and copy it off the main PC.
2. Install when the shop is quiet. Standard Windows installations check the update feed automatically. Use the app's tray menu or run **RG-Dev-POS-Setup-1.16.0.exe** on the shop's main PC. Windows may ask for administrator approval. The installer is unsigned.
3. Verify version 1.16.0, check stock and receipt printing and reload browser stations. The database upgrade adds document, handover and payment records. Keep the pre-upgrade backup. An older version needs a separate pre-upgrade copy. Reinstall this public build manually if you used an earlier private build numbered 1.16.0.

Windows 10 or 11, 64-bit · 122,932,352 bytes

Installer SHA-256
```
b7810b4f7597513e29f62ea106d7e6ca74eb898758612ddeb9ed33ebf43056ff
```

Automated Windows upgrade, restart and recovery checks used a disposable shop. Merchant routing, live payments, licensing on a specific PC and physical printers and scanners need on-site verification. Card references remain manual. This release does not submit invoices to eTIMS.
