## RG Devs Point of Sale 1.14.0 for Windows

### Updating a working shop

Finish sales, close the shift and make a fresh backup on the primary PC under **Settings → Backup**. Keep a copy off the PC. Install when the shop is quiet, check **Settings → About** for 1.14.0 and reload paired tills. The installer upgrades the existing shop database. Keep the backup and avoid opening upgraded data with an older version.

Download **RG-Dev-POS-Setup-1.14.0.exe** for Windows x64. The installer is unsigned. The other two files support the in-app updater.

### At the till

- Check the warning if a discount or a price takes an item below its buying cost. Review missing buying costs and fallback prices.
- Refund part of a credit sale from the original receipt. Returns on credit or mixed credit sales reduce the account balance first. Any excess stays on the customer account as store credit. No cash leaves the drawer for these returns.
- **Accounts → Terms** sets a repayment deadline for each customer's balance. Overdue accounts appear in Accounts.
- Cash refunds and supplier payments taken from the drawer now count when closing a shift. After a connection problem, retry a payment in the same form. Check the statement before starting a new payment.

### Operations

- **Suppliers** lets you create and print purchase orders, receive partial deliveries, track debt and record payments. Enter stock once when it arrives. Recording a supplier payment does not transfer money.
- **M-Pesa** compares a shop till CSV or Excel statement with sales and credit repayments. Review unmatched references, reversals, dates, amounts and recorded charges. Use the first sheet of an unlocked export up to 5 MB and 10,000 rows. Check exceptions before changing any records. The comparison does not initiate transactions or confirm payment at checkout.
- **Stock planning** identifies inactive and fast-moving stock and suggests order quantities after deducting stock on hand and open orders.
- **Ask Zoe** answers supported questions using local records and staff permissions. Try “Sales today”, “Who is overdue?” or “What should I reorder?” from the till or Operations.

### Inventory

Use Previous and Next to browse beyond 500 products. Stock counts require an explicit zero for an empty shelf. If another till changes the stock during a count, refresh and recount. Review older discrepancies against your records.

Installer SHA-256 `9566f8acab65aa7f323a79601e57801364ead2527b03f0a8e73bd40c58a018da`
