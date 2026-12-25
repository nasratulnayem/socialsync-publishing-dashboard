/// <reference types="vite/client" />

function hasValidViteenvdConfig(cfg) {
  return Boolean(cfg && typeof cfg === "object" && Object.keys(cfg).length > 0);
}
