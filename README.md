## Server Structure

```
project-root/
├── config/
│   ├── app.js
│   ├── auth.js
│   └── database.js
├── controllers/
│   ├── adminController.js
│   ├── analyticsController.js
│   ├── authController.js
│   ├── businessToolsController.js
│   ├── deliveryController.js
│   ├── marketingController.js
│   ├── orderController.js
│   ├── pluginController.js
│   ├── productController.js
│   ├── seoController.js
│   ├── storeController.js
│   ├── templateController.js
│   └── themeController.js
├── middleware/
│   ├── auth.js
│   ├── error.js
│   └── upload.js
├── models/
│   ├── Delivery.js
│   ├── Order.js
│   ├── Plugin.js
│   ├── Product.js
│   ├── Store.js
│   ├── Template.js
│   ├── Theme.js
│   └── User.js
├── routes/
│   ├── adminRoutes.js
│   ├── analyticsRoutes.js
│   ├── authRoutes.js
│   ├── businessToolsRoutes.js
│   ├── deliveryRoutes.js
│   ├── marketingRoutes.js
│   ├── orderRoutes.js
│   ├── pluginRoutes.js
│   ├── productRoutes.js
│   ├── seoRoutes.js
│   ├── storeRoutes.js
│   ├── templateRoutes.js
│   └── themeRoutes.js
├── services/
│   ├── cacheService.js
│   ├── emailService.js
│   └── paymentService.js
├── tests/
│   ├── integration/
│   │   └── test.js
│   └── unit/
│       └── test.js
├── utils/
│   ├── constants.js
│   ├── helpers.js
│   └── validation.js
├── .env
├── .gitignore
├── package-lock.json
├── package.json
└── server.js

```