# Shopify Admin API Token Generator (Without Legacy Custom App)

## Overview

Shopify has removed the ability to create **Legacy Custom Apps directly from the Shopify Admin**.  
All custom apps must now be created via the **Shopify Dev Dashboard**.

While this improves platform security, apps created this way **do not provide an Admin API Access Token directly**, which causes issues for many developer workflows such as:

- Internal automation scripts
- Data migration jobs
- Bulk product or metafield updates
- Backend services and tooling

This Node.js utility solves that problem by generating a **temporary Admin API Access Token (valid for 24 hours)** using Shopify’s **official OAuth flow**.

---

## How It Works

The script uses Shopify’s OAuth **client credentials flow** to programmatically request an Admin API access token.

Once generated, the token can be used to make:
- Admin REST API requests
- Admin GraphQL API requests

No legacy app is required, and no Shopify security mechanisms are bypassed.

---

## Requirements

- Node.js (v16 or higher recommended)
- A Shopify Custom App created via the **Shopify Dev Dashboard**
- Required **Admin API scopes enabled** in the app settings

---

## Project Structure

```text
.
├── get-token.js
├── .env
├── package.json
└── README.md
Setup Instructions
1. Clone the Repository
bash
Copy code
git clone https://github.com/Sushant2507-S/Shopify-Admin-API-Access-Token-Generator.git
cd shopify-admin-token-generator
2. Install Dependencies
bash
Copy code
npm install
3. Create .env File
Create a .env file in the root directory and add the following values:

env
Copy code
SHOPIFY_CLIENT_ID=your_client_id
SHOPIFY_CLIENT_SECRET=your_client_secret
SHOPIFY_SHOP=your-store.myshopify.com
Where to find these values
Client ID → Shopify Dev Dashboard → App → API credentials

Client Secret → Shopify Dev Dashboard → App → API credentials

Shop domain → your-store.myshopify.com

Generate Admin API Access Token
Run the script using Node.js:

bash
Copy code
node get-token.js
Example Output
txt
Copy code
Your Admin Access Token:
shpat_xxxxxxxxxxxxxxxxxxxxxxxxx

Valid for 24 hours
Security & Token Expiry
The generated Admin API Access Token is valid for 24 hours only.

🔐 Important Security Note

The 24-hour expiration is enforced by Shopify itself, not by this script.

This is a built-in Shopify security feature designed to:

Prevent long-lived admin tokens

Reduce risk if a token is accidentally exposed

Limit unauthorized access duration

Even if someone gains access to the token, it cannot be used after it expires.

Always store access tokens securely and never commit them to version control.

Recommended Use Cases
This utility is best suited for:

One-time or scheduled data migrations

Bulk product, variant, or metafield updates

Internal Shopify automation scripts

Backend admin tooling

Temporary admin access for controlled environments

What This Tool Is NOT For
❌ Public or client-side applications

❌ Permanent authentication tokens

❌ Replacing Shopify OAuth for public apps

This tool is intended strictly for internal and backend use.

Disclaimer
This project is not officially supported by Shopify.

Use it responsibly and ensure compliance with Shopify’s API usage policies and security guidelines.

Contributions
Contributions are welcome.

If you find an issue or want to improve this utility:

Open an issue

Submit a pull request