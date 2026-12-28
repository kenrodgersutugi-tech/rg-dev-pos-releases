## Phone stations for RG Dev POS

Use **Settings → Stations** on the main PC. Choose **Shop Wi-Fi**, set up the shop certificate on a managed phone and scan the HTTPS code. Add the app to the home screen, open it and request approval. Confirm the six digits with an administrator and sign in. Keep your old Windows station shortcuts.

**Online** is optional and starts off. It requires a dedicated hostname, Cloudflare Access for named users, and a Windows tunnel connector. The main PC must stay online. The POS serves permitted records and reports. The Windows filesystem, backups, station administration and payment settings stay outside the online connection.

[Phone setup and online access guide](https://kenrodgersutugi-tech.github.io/rg-dev-pos-releases/phone-stations.html)

- Switch between products and the basket on smaller screens. Check stock, sales and customer details without scrolling sideways.
- Send M-Pesa STK prompts from approved tills when Daraja is configured. An interrupted status check retries without resending the prompt. Confirm any pending payment before retrying a sale.
- Review approved phones and revoke a device from Stations.

### Installation

Back up the shop, close the tills and install the Windows update on the primary PC. Reload other stations when prompted. The EXE is unsigned. Verify the download before installing. This is a direct Windows release.

**SHA-256**

`ea6ead914ca62c594cdd9e8fdefdc16ce3fc56bd43e955de9d5904dd6d16d5a1`
