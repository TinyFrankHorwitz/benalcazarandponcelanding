
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: "/",
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/servicios"
  },
  {
    "renderMode": 2,
    "route": "/servicios/penal"
  },
  {
    "renderMode": 2,
    "route": "/servicios/corporativo"
  },
  {
    "renderMode": 2,
    "route": "/servicios/recuperacion-de-cartera"
  },
  {
    "renderMode": 2,
    "route": "/servicios/propiedad-intelectual"
  },
  {
    "renderMode": 2,
    "route": "/servicios/inmobiliario"
  },
  {
    "renderMode": 2,
    "route": "/servicios/familia"
  },
  {
    "renderMode": 2,
    "route": "/servicios/resolucion-de-conflictos"
  },
  {
    "renderMode": 2,
    "route": "/servicios/laboral"
  },
  {
    "renderMode": 2,
    "route": "/servicios/constitucional"
  },
  {
    "renderMode": 0,
    "route": "/servicios/*"
  },
  {
    "renderMode": 2,
    "route": "/nosotros"
  },
  {
    "renderMode": 2,
    "route": "/contacto"
  },
  {
    "renderMode": 2,
    "route": "/blog"
  },
  {
    "renderMode": 2,
    "route": "/blog/contratos-comerciales-sin-sorpresas"
  },
  {
    "renderMode": 2,
    "route": "/blog/que-hacer-ante-una-cobranza"
  },
  {
    "renderMode": 2,
    "route": "/blog/acuerdos-familiares-y-mediacion"
  },
  {
    "renderMode": 0,
    "route": "/blog/*"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 2212, hash: "6d770991337153ac7adfabe6617c435074de6ed7c79a1ff1eff6206940de42a8", text: () => import("./assets-chunks/index_csr_html.mjs").then(m => m.default)},
    "index.server.html": {size: 1416, hash: "abddc6931df410cfa98fb19cc7ae522dd4be2ca39fbc70f66232904e92d35171", text: () => import("./assets-chunks/index_server_html.mjs").then(m => m.default)},
    "servicios/index.html": {size: 37202, hash: "47bca66b3393d9175d4a98a3c6953f6c4f58945ead48a85f1a5bdedf3c0bc7bb", text: () => import("./assets-chunks/servicios_index_html.mjs").then(m => m.default)},
    "servicios/resolucion-de-conflictos/index.html": {size: 24379, hash: "95d8bf9295f0af15fb4b63346b30121ff1e7c1bf82b1e8826b78cd0d2c1d610b", text: () => import("./assets-chunks/servicios_resolucion-de-conflictos_index_html.mjs").then(m => m.default)},
    "servicios/constitucional/index.html": {size: 24401, hash: "0a141f060c1e002b98d28f1373d1319ed5ea437c466a5bd7eeb95e3232e1b6cd", text: () => import("./assets-chunks/servicios_constitucional_index_html.mjs").then(m => m.default)},
    "contacto/index.html": {size: 29421, hash: "2aa242961187e00e9bf62912606c4a073a3f72a7cc4a3e79e26074df06b7296b", text: () => import("./assets-chunks/contacto_index_html.mjs").then(m => m.default)},
    "blog/contratos-comerciales-sin-sorpresas/index.html": {size: 21400, hash: "02622ccbaa71ca3bc8b39b126de0a71bca0faf82ce0f8a68e6cc6c6aed5aae6b", text: () => import("./assets-chunks/blog_contratos-comerciales-sin-sorpresas_index_html.mjs").then(m => m.default)},
    "index.html": {size: 43135, hash: "1e0c52d76bd08f660982b641f4de45ff2017479688bdfc47fc985b75e2945229", text: () => import("./assets-chunks/index_html.mjs").then(m => m.default)},
    "blog/acuerdos-familiares-y-mediacion/index.html": {size: 21299, hash: "bf3706ce69a3d1307df1d83fed7cc5fde33123899fcd7e2f9ffac98c20bfcf5a", text: () => import("./assets-chunks/blog_acuerdos-familiares-y-mediacion_index_html.mjs").then(m => m.default)},
    "servicios/familia/index.html": {size: 24533, hash: "fff55d1e541071cf23642962084210112ac5ded121051251a15d7252bdc6ff4d", text: () => import("./assets-chunks/servicios_familia_index_html.mjs").then(m => m.default)},
    "servicios/propiedad-intelectual/index.html": {size: 24365, hash: "f396533a45d239e58e1870300002fb869bada2aed13171af9046b0153ebcdc17", text: () => import("./assets-chunks/servicios_propiedad-intelectual_index_html.mjs").then(m => m.default)},
    "blog/que-hacer-ante-una-cobranza/index.html": {size: 21319, hash: "5ab83110f91f947979228e5bc7544b630e86b41738a40ef7e63392cb30ae1720", text: () => import("./assets-chunks/blog_que-hacer-ante-una-cobranza_index_html.mjs").then(m => m.default)},
    "nosotros/index.html": {size: 28302, hash: "c1df404293371ae551c34e4ea5f6806f6a2de170aaf72309838ed9116399f960", text: () => import("./assets-chunks/nosotros_index_html.mjs").then(m => m.default)},
    "blog/index.html": {size: 25079, hash: "d78b700eb0bf37084254bc684c3e2d6dea1155aa2a3e2a18840b33eddf50f445", text: () => import("./assets-chunks/blog_index_html.mjs").then(m => m.default)},
    "servicios/inmobiliario/index.html": {size: 24382, hash: "99756c37d931e04ec608d9da4d0476d536ead25450ba9baac4c68ba422e2811f", text: () => import("./assets-chunks/servicios_inmobiliario_index_html.mjs").then(m => m.default)},
    "servicios/laboral/index.html": {size: 24276, hash: "58f63dfa0dcb02ddfc6550782be854409c2808c321a3e2f85220c2e76c8f54b0", text: () => import("./assets-chunks/servicios_laboral_index_html.mjs").then(m => m.default)},
    "servicios/recuperacion-de-cartera/index.html": {size: 24411, hash: "abd6177ba6fb48d4e5e5eda3e5be44403737b071e892e134ab8f00aa17fe8cc6", text: () => import("./assets-chunks/servicios_recuperacion-de-cartera_index_html.mjs").then(m => m.default)},
    "servicios/corporativo/index.html": {size: 24468, hash: "a1734f8665d444a544576a407728313ac3ede986a557f47204d91ebade5fb3a7", text: () => import("./assets-chunks/servicios_corporativo_index_html.mjs").then(m => m.default)},
    "servicios/penal/index.html": {size: 24397, hash: "31e6d2c8a50f3243eb3e2206801f87dba8270c5755d26704dfb1d519b7a294ee", text: () => import("./assets-chunks/servicios_penal_index_html.mjs").then(m => m.default)},
    "styles-V4NJUJ4W.css": {size: 2383, hash: "sfbEp55+RGE", text: () => import("./assets-chunks/styles-V4NJUJ4W_css.mjs").then(m => m.default)}
  },
};
