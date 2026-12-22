/* ==========================================================================
   Satvik backend client — tiny fetch wrapper around Supabase REST/RPC/Auth.
   No library and no build step. The publishable key below is safe to ship:
   every table is protected by row-level security; admin actions need a login.
   To move to the client's own Supabase project, change URL and KEY only.
   ========================================================================== */
(function (global) {
  'use strict';

  const URL_BASE = 'https://pawvsmmuajgtrfjtbwes.supabase.co';
  const KEY = 'sb_publishable_jyjqMFr6eH88kmylCK-Bfw_zfADzCzM';
  const SESSION_KEY = 'satvik_admin_session';
  const TIMEOUT_MS = 8000;

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms || TIMEOUT_MS)),
    ]);
  }

  /* ---------------- session (admin only) ---------------- */
  function loadSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    } catch (_) {
      return null;
    }
  }
  function saveSession(s) {
    try {
      if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {
      /* storage blocked */
    }
  }
  function sessionFromAuth(data) {
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
      user: data.user ? { id: data.user.id, email: data.user.email } : null,
    };
  }

  async function authRequest(path, body, token) {
    const res = await withTimeout(
      fetch(`${URL_BASE}/auth/v1/${path}`, {
        method: body === undefined ? 'GET' : path.startsWith('user') ? 'PUT' : 'POST',
        headers: {
          apikey: KEY,
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || KEY}`,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      })
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error_description || data.msg || data.message || `auth_${res.status}`);
    return data;
  }

  async function validToken() {
    let s = loadSession();
    if (!s) return null;
    if (s.expires_at - 60 < Math.floor(Date.now() / 1000)) {
      try {
        s = sessionFromAuth(await authRequest('token?grant_type=refresh_token', { refresh_token: s.refresh_token }));
        saveSession(s);
      } catch (_) {
        saveSession(null);
        return null;
      }
    }
    return s.access_token;
  }

  /* ---------------- REST & RPC ---------------- */
  async function request(method, path, { body, query, prefer, auth } = {}) {
    const token = auth ? await validToken() : null;
    if (auth && !token) throw new Error('not_signed_in');
    const qs = query ? `?${new URLSearchParams(query).toString()}` : '';
    const headers = { apikey: KEY, Authorization: `Bearer ${token || KEY}`, 'Content-Type': 'application/json' };
    if (prefer) headers.Prefer = prefer;
    const res = await withTimeout(
      fetch(`${URL_BASE}/rest/v1/${path}${qs}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      })
    );
    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch (_) {
      data = text;
    }
    if (!res.ok) {
      const msg = (data && (data.message || data.hint)) || `http_${res.status}`;
      const err = new Error(msg);
      err.status = res.status;
      err.details = data;
      throw err;
    }
    return data;
  }

  const SatvikAPI = {
    url: URL_BASE,
    key: KEY,

    /* public reads (RLS limits what anon can see) */
    select(table, query) {
      return request('GET', table, { query: Object.assign({ select: '*' }, query || {}) });
    },
    rpc(fn, args) {
      return request('POST', `rpc/${fn}`, { body: args || {} });
    },

    /* admin (signed-in) */
    admin: {
      select(table, query) {
        return request('GET', table, { query: Object.assign({ select: '*' }, query || {}), auth: true });
      },
      insert(table, rows) {
        return request('POST', table, { body: rows, prefer: 'return=representation', auth: true });
      },
      update(table, match, values) {
        return request('PATCH', table, { query: match, body: values, prefer: 'return=representation', auth: true });
      },
      upsert(table, rows, onConflict) {
        return request('POST', table, {
          body: rows,
          query: onConflict ? { on_conflict: onConflict } : undefined,
          prefer: 'resolution=merge-duplicates,return=representation',
          auth: true,
        });
      },
      remove(table, match) {
        return request('DELETE', table, { query: match, auth: true });
      },
      rpc(fn, args) {
        return request('POST', `rpc/${fn}`, { body: args || {}, auth: true });
      },
      async uploadImage(file, path) {
        const token = await validToken();
        if (!token) throw new Error('not_signed_in');
        const res = await withTimeout(
          fetch(`${URL_BASE}/storage/v1/object/gallery/${encodeURIComponent(path)}`, {
            method: 'POST',
            headers: { apikey: KEY, Authorization: `Bearer ${token}`, 'Content-Type': file.type, 'x-upsert': 'true' },
            body: file,
          }),
          60000
        );
        if (!res.ok) throw new Error(`upload_${res.status}`);
        return `${URL_BASE}/storage/v1/object/public/gallery/${path}`;
      },
    },

    auth: {
      session: loadSession,
      async signIn(email, password) {
        const s = sessionFromAuth(await authRequest('token?grant_type=password', { email, password }));
        saveSession(s);
        return s;
      },
      async signOut() {
        const token = await validToken();
        if (token) {
          try {
            await authRequest('logout', {}, token);
          } catch (_) {
            /* ignore */
          }
        }
        saveSession(null);
      },
      async changePassword(password) {
        const token = await validToken();
        if (!token) throw new Error('not_signed_in');
        return authRequest('user', { password }, token);
      },
      validToken,
    },
  };

  global.SatvikAPI = SatvikAPI;
})(window);
