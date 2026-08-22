export default {
  async fetch(request, env, ctx) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Apex Capital Web LLC | Institutional Terminal</title>
  <style>
    :root {
      --bg: #0d1117;
      --card-bg: #161b22;
      --border: #30363d;
      --text: #c9d1d9;
      --accent: #58a6ff;
      --green: #3fb950;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      margin: 0;
      padding: 2rem;
      display: flex;
      justify-content: center;
    }
    .container {
      max-width: 800px;
      width: 100%;
    }
    header {
      border-bottom: 1px solid var(--border);
      padding-bottom: 1rem;
      margin-bottom: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    h1 {
      font-size: 1.5rem;
      color: #fff;
      margin: 0;
    }
    .badge {
      background: rgba(63, 185, 80, 0.15);
      color: var(--green);
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.85rem;
      border: 1px solid var(--green);
    }
    .card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }
    .alloc-bar {
      height: 10px;
      background: #21262d;
      border-radius: 5px;
      overflow: hidden;
      display: flex;
      margin-top: 1rem;
    }
    .bar-segment { height: 100%; }
    footer {
      font-size: 0.8rem;
      color: #8b949e;
      text-align: center;
      margin-top: 3rem;
      border-top: 1px solid var(--border);
      padding-top: 1.5rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Apex Capital Web LLC</h1>
      <span class="badge">Terminal Active</span>
    </header>

    <div class="card">
      <h2>Asset Allocation Overview</h2>
      <p>Automated portfolio weightings and real-time execution tracking.</p>
      <div class="alloc-bar">
        <div class="bar-segment" style="width: 55%; background: var(--accent);" title="Equities 55%"></div>
        <div class="bar-segment" style="width: 30%; background: var(--green);" title="Fixed Income 30%"></div>
        <div class="bar-segment" style="width: 15%; background: #d29922;" title="Liquidity 15%"></div>
      </div>
    </div>

    <div class="card">
      <h2>Investor Authentication</h2>
      <p>Secure login and account routing active via Cloudflare Edge Services.</p>
    </div>

    <footer>
      <p>&copy; ${new Date().getFullYear()} Apex Capital Web LLC. All disclosures and institutional rights reserved.</p>
    </footer>
  </div>
</body>
</html>`;

    return new Response(html, {
      headers: { "Content-Type": "text/html;charset=UTF-8" },
    });
  },
};
