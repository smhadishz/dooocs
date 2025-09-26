import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/docs/__docusaurus/debug',
    component: ComponentCreator('/docs/__docusaurus/debug', 'e58'),
    exact: true
  },
  {
    path: '/docs/__docusaurus/debug/config',
    component: ComponentCreator('/docs/__docusaurus/debug/config', '2ce'),
    exact: true
  },
  {
    path: '/docs/__docusaurus/debug/content',
    component: ComponentCreator('/docs/__docusaurus/debug/content', '11b'),
    exact: true
  },
  {
    path: '/docs/__docusaurus/debug/globalData',
    component: ComponentCreator('/docs/__docusaurus/debug/globalData', 'f13'),
    exact: true
  },
  {
    path: '/docs/__docusaurus/debug/metadata',
    component: ComponentCreator('/docs/__docusaurus/debug/metadata', 'bff'),
    exact: true
  },
  {
    path: '/docs/__docusaurus/debug/registry',
    component: ComponentCreator('/docs/__docusaurus/debug/registry', '830'),
    exact: true
  },
  {
    path: '/docs/__docusaurus/debug/routes',
    component: ComponentCreator('/docs/__docusaurus/debug/routes', '13e'),
    exact: true
  },
  {
    path: '/docs/Blog',
    component: ComponentCreator('/docs/Blog', '077'),
    exact: true
  },
  {
    path: '/docs/Dashboard',
    component: ComponentCreator('/docs/Dashboard', 'd69'),
    exact: true
  },
  {
    path: '/docs/Docs',
    component: ComponentCreator('/docs/Docs', '951'),
    exact: true
  },
  {
    path: '/docs/DocsSite',
    component: ComponentCreator('/docs/DocsSite', '90b'),
    exact: true
  },
  {
    path: '/docs/NotFound',
    component: ComponentCreator('/docs/NotFound', 'be0'),
    exact: true
  },
  {
    path: '/docs/Pricing',
    component: ComponentCreator('/docs/Pricing', 'a4c'),
    exact: true
  },
  {
    path: '/docs/Product',
    component: ComponentCreator('/docs/Product', '7e8'),
    exact: true
  },
  {
    path: '/docs/search',
    component: ComponentCreator('/docs/search', '320'),
    exact: true
  },
  {
    path: '/docs/Solutions',
    component: ComponentCreator('/docs/Solutions', 'f21'),
    exact: true
  },
  {
    path: '/docs/Templates',
    component: ComponentCreator('/docs/Templates', '454'),
    exact: true
  },
  {
    path: '/docs/',
    component: ComponentCreator('/docs/', '5db'),
    exact: true
  },
  {
    path: '/docs/',
    component: ComponentCreator('/docs/', '530'),
    routes: [
      {
        path: '/docs/',
        component: ComponentCreator('/docs/', '383'),
        routes: [
          {
            path: '/docs/',
            component: ComponentCreator('/docs/', 'fea'),
            routes: [
              {
                path: '/docs/',
                component: ComponentCreator('/docs/', '698'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
