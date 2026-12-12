import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as createSsrRpc } from "./createSsrRpc-C1p7zOu_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sor-queries-DKpR5S31.js
var sor_queries_exports = /* @__PURE__ */ __exportAll({ getSorBoard: () => getSorBoard });
/** SOR + SOS for every board team from current HX, the games table, and the FCS stubs. */
var getSorBoard = createServerFn({ method: "GET" }).handler(createSsrRpc("8fc30d569d06734d70bec6e4323a3edfbaefd8eb191dde667d76927e807531ee"));
//#endregion
export { sor_queries_exports as n, getSorBoard as t };
