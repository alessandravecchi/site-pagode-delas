(async () => {
  try {
    if ("serviceWorker" in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      for (const r of regs) { try { await r.unregister(); } catch {} }
    }
    if (window.caches) {
      const keys = await caches.keys();
      for (const k of keys) { try { await caches.delete(k); } catch {} }
    }
    // opcional: apaga cache do SW antigo por nome, se lembrar
    // await caches.delete("pagode-delas-v1").catch(()=>{});
    console.log("[sw-kill] Service workers e caches removidos");
  } catch (e) { console.log("[sw-kill] erro:", e); }
})();