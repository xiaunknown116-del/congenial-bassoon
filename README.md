# congenial-bassoon
Apex Capital Web LLC official institutional terminal web platform and Cloudflare Workers deployment.
To map [www.apexcapitalweb.com](https://www.apexcapitalweb.com) directly to your institutional terminal web platform running on Cloudflare Workers, configure your wrangler.jsonc file and DNS/Zone routing settings as follows:
1. Route Configuration in wrangler.jsonc
Ensure your wrangler.jsonc file includes explicit routing patterns for both the root apex domain (apexcapitalweb.com) and the subdomain ([www.apexcapitalweb.com](https://www.apexcapitalweb.com)):
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "lucky-river-ad40",
  "main": "src/index.ts",
  "compatibility_date": "2026-08-28",
  "compatibility_flags": ["nodejs_compat"],

  // Route incoming traffic directly to your Worker engine
  "routes": [
    { "pattern": "apexcapitalweb.com/*", "zone_name": "apexcapitalweb.com" },
    { "pattern": "www.apexcapitalweb.com/*", "zone_name": "apexcapitalweb.com" }
  ],

  // Serve static assets from website/ directory
  "assets": {
    "directory": "./website",
    "binding": "ASSETS"
  },

  "kv_namespaces": [
    {
      "binding": "AUTH_KV",
      "id": "prod-kv-auth-namespace-id"
    }
  ],

  "dispatch_namespaces": [
    {
      "binding": "CUSTOMER_COMPUTE",
      "namespace": "apex-tenant-sandboxes"
    }
  ]
}

2. Cloudflare Dashboard DNS Mappings
To ensure traffic reaches your Worker, configure the following records in your Cloudflare Dashboard under DNS \rightarrow Records:
| Type | Name | Target / Content | Proxy Status |
|---|---|---|---|
| AAAA | @ (apex) | 100:: (Dummy IPv6 for Worker mapping) | Proxied (Orange Cloud) |
| CNAME | www | apexcapitalweb.com | Proxied (Orange Cloud) |
> Note: Cloudflare Workers require the Proxy status to be set to Proxied (Orange Cloud) to intercept and route requests through your edge code (src/index.ts).
> 
3. Deploying the Configuration
Push your local workspace updates directly through the CLI or trigger your GitHub Actions workflow:
# Verify route setup locally
npx wrangler dev

# Deploy directly to Cloudflare edge network
npx wrangler deploy

Once published, requests to [https://www.apexcapitalweb.com](https://www.apexcapitalweb.com) will serve static assets from ./website by default, execute your security gates under /admin, and route tenant requests under /app/:tenantId.
This video provides a practical step-by-step walkthrough on setting up and deploying serverless applications using Cloudflare Workers: Up & Running with Cloudflare Workers.

YouTube video views will be stored in your YouTube History, and your data will be stored and used by YouTube according to its Terms of Service
