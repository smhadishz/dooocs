import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: "category",
      collapsed: false,
      label: "شروع کار",
      items: [
        "introduction/home",
        "introduction/quickstart",
        "introduction/core-concepts",
      ],
    },
    {
      type: "category",
      collapsed: false,
      label: "مدیریت پروژه و کار",
      items: [
        {
          type: "category",
          label: "پروژه‌ها",
          link: { type: "doc", id: "core-concepts/projects/overview" },
          items: ["core-concepts/deploy"],
        },
        {
          type: "category",
          label: "آیتم‌های کاری",
          link: { type: "doc", id: "core-concepts/issues/overview" },
          items: ["core-concepts/issues/properties", "core-concepts/issues/states", "core-concepts/issues/labels"],
        },
        "core-concepts/cycles",
        "core-concepts/modules",
        "core-concepts/intake",
        "core-concepts/issues/estimates",
        "core-concepts/drafts",
        "core-concepts/inbox",
      ],
    },

    {
      type: "category",
      collapsed: false,
      label: "مدیریت پیشرفته",
      items: [
        "core-concepts/issues/issue-types",
        "core-concepts/issues/time-tracking",
        "core-concepts/issues/bulk-ops",
        "core-concepts/projects/recurring-work-items",
        "core-concepts/issues/timeline-dependency",
        "core-concepts/issues/epics",
        "core-concepts/projects/initiatives",
        "core-concepts/workspaces/teamspaces",
        "core-concepts/projects/project-states",
        "core-concepts/projects/project-overview",
        "workflows-and-approvals/workflows",
        "templates/project-templates",
        "templates/work-item-templates",
        "templates/page-templates",
        "customers",
        "intake/intake-forms",
        "intake/intake-email",
        "core-concepts/export",
        "core-concepts/stickies",
      ],
    },
    {
      type: "category",
      collapsed: false,
      label: "نمایش و تحلیل",
      items: [
        "core-concepts/account/overview",
        "your-work",
        {
          type: "category",
          label: "چیدمان‌ها",
          link: { type: "doc", id: "core-concepts/issues/layouts" },
          items: ["core-concepts/issues/visualise_filter", "core-concepts/issues/display-options"],
        },
        "core-concepts/views",
        "core-concepts/analytics",
        "dashboards",
      ],
    },

    {
      type: "category",
      collapsed: false,
      label: "راهبری",
      items: ["core-concepts/power-k"],
    },

    {
      type: "category",
      collapsed: false,
      label: "ورک‌اسپیس و کاربران",
      items: [
        "core-concepts/workspaces/overview",
        "core-concepts/workspaces/members",
        "workspaces-and-users/billing-and-plans",
        "workspaces-and-users/upgrade-plan",
        "core-concepts/account/settings",
      ],
    },

    {
      type: "category",
      collapsed: false,
      label: "مدیریت دانش",
      items: [
        {
          type: "category",
          label: "صفحات",
          link: { type: "doc", id: "core-concepts/pages/overview" },
          items: ["core-concepts/pages/editor-blocks"],
        },
        "core-concepts/pages/wiki",
        "core-concepts/pages/nested-pages",
      ],
    },
    
    {
      type: "category",
      collapsed: false,
      label: "هوش مصنوعی",
      items: ["ai/pi-chat"],
    },

    {
      type: "category",
      collapsed: false,
      label: "ایمپورترها",
      items: ["importers/overview", "importers/jira", "importers/linear", "importers/asana", "importers/csv"],
    },
    {
      type: "category",
      collapsed: false,
      label: "یکپارچه‌سازی‌ها",
      items: ["integrations/about", "integrations/github", "integrations/slack", "integrations/gitlab"],
    },
    {
      type: "category",
      collapsed: false,
      label: "عملکرد",
      items: ["performance/hyper-mode"],
    },
    {
      type: "category",
      collapsed: false,
      label: "دستگاه‌ها",
      items: ["devices/mobile"],
    },
    {
      type: "link",
      label: "مرجع API",
      href: "https://developers.plane.so/api-reference/introduction",
    },
    {
      type: "link",
      label: "وب‌هوک‌ها",
      href: "https://developers.plane.so/webhooks/intro-webhooks",
    },
    {
      type: "link",
      label: "تغییرات",
      href: "https://plane.so/changelog",
    },
  ],
};

export default sidebars;
