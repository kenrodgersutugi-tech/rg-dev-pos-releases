## RG Dev POS 1.16.1 for Windows

### Tick items as you pack

Open **Sales → Sales documents** and select a packing list. On a quotation or proforma, choose **Pack items**. Tick each row when its full quantity is packed. Tap again to undo a mistake. The counter tracks completed lines. The main PC saves changes for authorised stations. A conflicting change on the same line asks you to review the latest state.

Use **Print / Save PDF** to print the current marks. A checked line shows an X, and the remaining boxes are blank. The sheet says **PACKING LIST — NOT PROOF OF PURCHASE**. Ticking, printing and reopening a list leave stock, payment and delivery records unchanged. Complete checkout once to deduct stock.

[See the phone checklist](https://kenrodgersutugi-tech.github.io/rg-dev-pos-releases/assets/img/packing-phone-1161.png) · [Setup guide](https://kenrodgersutugi-tech.github.io/rg-dev-pos-releases/downloads/RG-Devs-POS-Setup-Guide.pdf)

### From a quotation to delivery

- **Quotations and proforma invoices.** Add products at the till, choose **Create document**, add the client's details, expiry and terms, then print or save a PDF. Under **Sales → Sales documents**, mark an accepted offer and choose **Select and sell**. Review prices and availability at checkout.
- **Delivery notes.** Choose **Delivery** on a completed receipt, assign a driver and enter the destination. Record each handover under **Sales → Deliveries**. The note tracks delivered, returned and outstanding quantities without deducting stock twice.
- **M-Pesa payment inbox.** Review incoming transactions under **Sales → M-Pesa inbox**. At checkout choose **M-Pesa → Payment inbox** to match an exact amount and receipt. The open inbox checks every five seconds. Confirmed STK prompts appear on the originating till.

**Direct Till and PayBill payments need setup per shop.** The optional C2B receiver starts disabled. In Settings → M-Pesa, connect a dedicated HTTPS forwarding address from the merchant's existing service. Keep the confirmation URL private. Enabling the receiver leaves existing provider callbacks in place. Independently verify a direct notification against the merchant account before releasing goods. A notification cannot complete a sale.

### Also in this update

Midnight Emerald is the default theme. Choose Ice Blue in My workspace. Search with Ctrl+K or scan with F3. Save report templates, compare periods, export Excel and PDF reports and ask Zoe about your shop. The till checks pending scans and price changes before checkout. [Phone station setup](https://kenrodgersutugi-tech.github.io/rg-dev-pos-releases/phone-stations.html).

### Installing safely

1. Complete sales on every till and resolve pending payments. Make a fresh backup, verify the test restore and copy it off the main PC.
2. Install when the shop is quiet. Standard Windows installations check the update feed automatically. Use the app's tray menu or run **RG-Dev-POS-Setup-1.16.1.exe** on the shop's main PC. Windows may ask for administrator approval. The installer is unsigned.
3. Verify version 1.16.1, check stock and receipt printing and reload browser stations. The upgrade adds packing progress to the shop database. Keep your pre-upgrade backup. If you need an older version, use a separate pre-upgrade copy.

Windows 10 or 11, 64-bit · 122,933,621 bytes

Installer SHA-256
```
502ec38a982414e4ec90b1e34baf48e99ec6abb6072c348310721462605f68cb
```

Automated Windows upgrade, restart and recovery checks used a disposable shop. Merchant routing, live payments, licensing on a specific PC and physical printers and scanners need on-site verification. Card references remain manual. This release does not submit invoices to eTIMS.
