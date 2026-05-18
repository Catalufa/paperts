// Minimal fetch-like bridge for PaperTS
function _getPlugin() {
  return org.bukkit.Bukkit.getPluginManager().getPlugin("PaperTS");
}

function _getScheduler() {
  return org.bukkit.Bukkit.getScheduler();
}

function _doRequest(url, timeoutMs, onSuccess, onError) {
  try {
    const plugin = _getPlugin();
    const scheduler = _getScheduler();
    if (!plugin) {
      console.error('[paperts-feature-bridge] plugin not found');
      if (typeof onError === 'function') onError(new Error('PaperTS plugin not found'));
      return;
    }

    const runNetwork = () => {
      try {
        console.log('[paperts-feature-bridge] performing request to', url);
        const u = new java.net.URL(url);
        const conn = u.openConnection();
        conn.setConnectTimeout(timeoutMs);
        conn.setReadTimeout(timeoutMs);
        conn.setRequestProperty('User-Agent', 'paperts-feature-bridge/1.0');

        const is = conn.getInputStream();
        const reader = new java.io.BufferedReader(new java.io.InputStreamReader(is, 'UTF-8'));
        let sb = '';
        let line;
        while ((line = reader.readLine()) !== null) sb += line;

        try { reader.close(); } catch (e) {}
        try { if (conn && typeof conn.disconnect === 'function') conn.disconnect(); } catch (e) {}

        console.log('[paperts-feature-bridge] request succeeded');
        const payload = { body: String(sb), status: 200 };
        scheduler.runTask(plugin, () => {
          if (typeof onSuccess === 'function') onSuccess(payload);
        });
      } catch (err) {
        console.error('[paperts-feature-bridge] request failed', err);
        scheduler.runTask(plugin, () => {
          if (typeof onError === 'function') onError(err);
        });
      }
    };

    if (scheduler && typeof scheduler.runTaskAsynchronously === 'function') {
      scheduler.runTaskAsynchronously(plugin, runNetwork);
    } else {
      console.warn('[paperts-feature-bridge] scheduler.runTaskAsynchronously not available, using Thread fallback');
      const thread = new java.lang.Thread(new java.lang.Runnable({ run: runNetwork }));
      thread.start();
    }
  } catch (e) {
    console.error('[paperts-feature-bridge] unexpected error', e);
    if (typeof onError === 'function') onError(e);
  }
}

function fetch(url, options) {
  const timeout = (options && options.timeout) || 5000;
  const api = {};

  // Return a response-like object where .json(cb) and .text(cb) deliver results
  api.json = (onFulfill, onReject) => {
    _doRequest(
      url,
      timeout,
      (r) => {
        try {
          const data = JSON.parse(String(r.body));
          if (typeof onFulfill === 'function') onFulfill(data);
        } catch (err) {
          if (typeof onReject === 'function') onReject(err);
        }
      },
      (err) => {
        if (typeof onReject === 'function') onReject(err);
      },
    );
    return api;
  };

  api.text = (onFulfill, onReject) => {
    _doRequest(
      url,
      timeout,
      (r) => {
        if (typeof onFulfill === 'function') onFulfill(String(r.body));
      },
      (err) => {
        if (typeof onReject === 'function') onReject(err);
      },
    );
    return api;
  };

  return api;
}

module.exports = { fetch };
