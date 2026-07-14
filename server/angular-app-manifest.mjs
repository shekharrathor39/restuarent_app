
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-LUTA77TH.js",
      "chunk-QWX76GDG.js"
    ],
    "redirectTo": "/auth/login",
    "route": "/auth"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LUTA77TH.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/auth/login"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-LUTA77TH.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/auth/register"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "redirectTo": "/customer/dashboard",
    "route": "/customer"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/dashboard"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/food"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/food/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/cart"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/checkout"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/order-tracking/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/order-history"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/favorites"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JXXTAGHX.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/customer/offers"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-O64XQ6KI.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "redirectTo": "/admin/dashboard",
    "route": "/admin"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-O64XQ6KI.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/admin/dashboard"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-O64XQ6KI.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/admin/manage-food"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-O64XQ6KI.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/admin/manage-orders"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-O64XQ6KI.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/admin/manage-coupons"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-O64XQ6KI.js",
      "chunk-KIZ2EEQZ.js",
      "chunk-QWX76GDG.js"
    ],
    "route": "/admin/reports"
  },
  {
    "renderMode": 2,
    "route": "/shared"
  },
  {
    "renderMode": 2,
    "redirectTo": "/auth/login",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 76876, hash: '052166b4691e209b3ab99e5a494e2853be4ac3d72c9be142245740c6cdbdb76c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 12735, hash: '031afd8c2f1f69308cf20e3e6fd7c3a0027d050b7bf919d5fc603269d4c2b3e4', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'customer/food/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/customer_food_index_html.mjs').then(m => m.default)},
    'customer/dashboard/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/customer_dashboard_index_html.mjs').then(m => m.default)},
    'customer/offers/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/customer_offers_index_html.mjs').then(m => m.default)},
    'auth/register/index.html': {size: 169282, hash: 'f3c9ab9e2c885981f7264e6cde92db002569b430226d7bd99298cbb0d3d9145e', text: () => import('./assets-chunks/auth_register_index_html.mjs').then(m => m.default)},
    'auth/login/index.html': {size: 168472, hash: '9b8f0a0ce4fa98556b8ac70f8ad7a850740b95c5b6df04111bd2507aad7576e4', text: () => import('./assets-chunks/auth_login_index_html.mjs').then(m => m.default)},
    'admin/manage-coupons/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/admin_manage-coupons_index_html.mjs').then(m => m.default)},
    'admin/manage-food/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/admin_manage-food_index_html.mjs').then(m => m.default)},
    'customer/favorites/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/customer_favorites_index_html.mjs').then(m => m.default)},
    'shared/index.html': {size: 77841, hash: '5d5bd52ce2b0ea349647dfb7586916395e2af40fef51d3af05bfcebd37709c11', text: () => import('./assets-chunks/shared_index_html.mjs').then(m => m.default)},
    'admin/manage-orders/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/admin_manage-orders_index_html.mjs').then(m => m.default)},
    'customer/cart/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/customer_cart_index_html.mjs').then(m => m.default)},
    'customer/checkout/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/customer_checkout_index_html.mjs').then(m => m.default)},
    'admin/reports/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/admin_reports_index_html.mjs').then(m => m.default)},
    'customer/order-history/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/customer_order-history_index_html.mjs').then(m => m.default)},
    'admin/dashboard/index.html': {size: 255, hash: '5234ad79cf291c29ba8d07c20adde4a3127024cc986f9539e639dc7c44a33e9b', text: () => import('./assets-chunks/admin_dashboard_index_html.mjs').then(m => m.default)},
    'styles-TQDFQTNQ.css': {size: 115559, hash: 'WGBEqSbsTg4', text: () => import('./assets-chunks/styles-TQDFQTNQ_css.mjs').then(m => m.default)}
  },
};
