---
name: webship-js-step-packs
description: Index of the published @webship-js/*-steps packs (extra webship-js steps for CMSs, frameworks and apps such as Drupal, WordPress, Laravel, Odoo, Magento, Shopware and more), with every step phrase of each pack, its install line and its docs page. Use when testing a site built on a known platform, before writing a custom step that a pack may already have, or to choose and load a pack.
license: MIT
---

# webship-js step packs

A step pack adds steps that know one platform's pages: its login, its admin screens, its content forms. Packs load next to webship-js and never change its steps.

## Use a pack

1. Find the platform in the table below and open its reference file: the install line, how to load it in cucumber.js, its docs page and all its steps.
2. `npm install --save-dev @webship-js/<name>-steps`, then add the pack's step files to `require` in cucumber.js (the reference file gives the path).
3. Set the pack's settings (usually `worldParameters.users` for logins) as its docs say.
4. Use the pack's phrases exactly as listed; check with `webshipjs_list_steps` (category = the pack name) once installed.

When no pack covers a need, write a custom step (the **automated-functional-testing** skill, `references/steps-and-packs.md`).

## Packs

<!-- GENERATED:START -->
Built from npm on 2027-01-01: 150 packs, 7778 steps.

Each pack is `@webship-js/<name>-steps` on npm.

| Pack | Steps | Covers |
| --- | --- | --- |
| [activepieces](references/activepieces-steps.md) | 38 | Activepieces Community Edition |
| [actual-budget](references/actual-budget-steps.md) | 57 | the Actual Budget personal finance app |
| [adminjs](references/adminjs-steps.md) | 39 | admin panels made with the Node.js admin panel AdminJS |
| [adminlte](references/adminlte-steps.md) | 16 | the components AdminLTE adds to Bootstrap, for any dashboard built... |
| [adonisjs](references/adonisjs-steps.md) | 33 | apps built with AdonisJS |
| [angular](references/angular-steps.md) | 16 | Angular apps |
| [ant-design](references/ant-design-steps.md) | 74 | apps built with the Ant Design component set |
| [appsmith](references/appsmith-steps.md) | 66 | low-code app builders of the open-source Appsmith kind |
| [appwrite](references/appwrite-steps.md) | 42 | open-source back ends of the Appwrite kind (the self-hosted console) |
| [aspnet-core](references/aspnet-core-steps.md) | 85 | the account pages every ASP.NET Core app with individual accounts has |
| [astro](references/astro-steps.md) | 29 | webship-js step pack for Astro sites: production build, islands,... |
| [authelia](references/authelia-steps.md) | 34 | apps behind the open-source sign-in portal |
| [backdrop-cms](references/backdrop-cms-steps.md) | 144 | testing Backdrop CMS sites with webship-js. |
| [baserow](references/baserow-steps.md) | 49 | no-code databases of the open-source Baserow kind |
| [bbpress](references/bbpress-steps.md) | 87 | forums on WordPress with bbPress |
| [bootstrap](references/bootstrap-steps.md) | 41 | the components of any site that uses Bootstrap 5.3 (and 4.6 where... |
| [buddypress](references/buddypress-steps.md) | 85 | communities on WordPress with BuddyPress |
| [budibase](references/budibase-steps.md) | 63 | low-code platforms of the open-source Budibase kind |
| [bugzilla](references/bugzilla-steps.md) | 36 | Bugzilla, the open-source bug tracker |
| [bulma](references/bulma-steps.md) | 31 | the components of any site that uses Bulma 1.0 (and 0.9) |
| [cakephp](references/cakephp-steps.md) | 30 | CakePHP apps |
| [codeigniter](references/codeigniter-steps.md) | 29 | apps made from the official app starter with the official auth library |
| [contact-form-7](references/contact-form-7-steps.md) | 45 | forms on WordPress with Contact Form 7 |
| [contao](references/contao-steps.md) | 59 | Contao sites |
| [coolify](references/coolify-steps.md) | 37 | the self-hosted PaaS Coolify |
| [craft-cms](references/craft-cms-steps.md) | 113 | Craft CMS step definitions |
| [daisyui](references/daisyui-steps.md) | 25 | the components of any site that uses daisyUI 5 (and 4) |
| [diffy](references/diffy-steps.md) | 16 | Diffy-specific Cucumber step definitions plugin |
| [discourse](references/discourse-steps.md) | 107 | a Discourse forum |
| [django-cms](references/django-cms-steps.md) | 76 | webship-js step definitions for testing django CMS sites: login by... |
| [django](references/django-steps.md) | 106 | the Django admin |
| [docmost](references/docmost-steps.md) | 66 | the open-source wiki Docmost (community edition) |
| [docusaurus](references/docusaurus-steps.md) | 73 | documentation sites built with Docusaurus |
| [dokuwiki](references/dokuwiki-steps.md) | 95 | DokuWiki, the open-source wiki that keeps its pages in files |
| [drupal-cms](references/drupal-cms-steps.md) | 75 | Drupal CMS specific Cucumber step definitions plugin |
| [drupal-core](references/drupal-core-steps.md) | 102 | Drupal core sites |
| [element](references/element-steps.md) | 25 | the Element web chat app on a Matrix homeserver |
| [elementor](references/elementor-steps.md) | 52 | sites built with the Elementor page builder on WordPress (the free... |
| [espocrm](references/espocrm-steps.md) | 27 | EspoCRM, the open-source CRM |
| [excalidraw](references/excalidraw-steps.md) | 50 | the open-source whiteboard (Excalidraw) |
| [express](references/express-steps.md) | 19 | web apps built with Express |
| [fastapi](references/fastapi-steps.md) | 21 | FastAPI apps |
| [filament](references/filament-steps.md) | 101 | admin panels built on a Laravel app |
| [firefly-iii](references/firefly-iii-steps.md) | 47 | the open-source personal finance manager |
| [flask](references/flask-steps.md) | 20 | Flask web apps |
| [flutter](references/flutter-steps.md) | 29 | Flutter web apps |
| [freescout](references/freescout-steps.md) | 25 | FreeScout, the open-source help desk and shared mailbox |
| [gatsby](references/gatsby-steps.md) | 24 | webship-js step pack for Gatsby sites: production build,... |
| [ghost](references/ghost-steps.md) | 132 | testing Ghost sites with webship-js. |
| [gitea](references/gitea-steps.md) | 32 | Gitea and Forgejo, the open-source self-hosted Git forges (one... |
| [glpi](references/glpi-steps.md) | 41 | the open-source service desk and asset manager |
| [gradio](references/gradio-steps.md) | 35 | apps built with Gradio |
| [grafana](references/grafana-steps.md) | 29 | Grafana, the open-source observability platform: signing in and... |
| [headless-ui](references/headless-ui-steps.md) | 30 | sites and apps built with Headless UI (Tailwind Labs' unstyled,... |
| [home-assistant](references/home-assistant-steps.md) | 28 | Home Assistant, the open-source home automation platform: signing... |
| [hubspot-cms](references/hubspot-cms-steps.md) | 47 | webship-js step pack for websites built on HubSpot CMS: forms and... |
| [huginn](references/huginn-steps.md) | 22 | Huginn |
| [hugo](references/hugo-steps.md) | 20 | sites made with Hugo, the static site generator |
| [immich](references/immich-steps.md) | 29 | Immich, the self-hosted photo and video library |
| [jekyll](references/jekyll-steps.md) | 16 | static sites built with Jekyll |
| [jellyfin](references/jellyfin-steps.md) | 24 | the Jellyfin media server |
| [jira](references/jira-steps.md) | 103 | testing Jira Software Data Center sites with webship-js. |
| [jitsi-meet](references/jitsi-meet-steps.md) | 44 | the video meeting server Jitsi Meet |
| [joomla](references/joomla-steps.md) | 81 | testing Joomla sites with webship-js. |
| [jupyter](references/jupyter-steps.md) | 49 | JupyterLab notebooks (and the Notebook 7 pages) |
| [kanboard](references/kanboard-steps.md) | 36 | Kanboard, the open-source Kanban project management software |
| [keycloak](references/keycloak-steps.md) | 70 | the sign-in of any app that uses Keycloak |
| [krayin](references/krayin-steps.md) | 59 | the open-source CRM |
| [laminas](references/laminas-steps.md) | 35 | apps built on the PSR-15 middleware framework of the Laminas... |
| [laravel-go](references/laravel-go-steps.md) | 1 | Cucumber step definitions and features for apps made with the... |
| [laravel-rust](references/laravel-rust-steps.md) | 1 | Cucumber step definitions and features for apps made with the... |
| [laravel](references/laravel-steps.md) | 39 | apps made from the official starter kits |
| [leaflet](references/leaflet-steps.md) | 30 | pages with Leaflet maps |
| [leantime](references/leantime-steps.md) | 30 | Leantime, the open-source project management software |
| [learnpress](references/learnpress-steps.md) | 39 | courses on WordPress with LearnPress |
| [listmonk](references/listmonk-steps.md) | 76 | open-source newsletter and mailing list managers of the listmonk... |
| [magento](references/magento-steps.md) | 128 | testing Magento Open Source stores with webship-js: the admin... |
| [mailpit](references/mailpit-steps.md) | 32 | the mail a site sends, read in the local mail catcher (Mailpit,... |
| [mantisbt](references/mantisbt-steps.md) | 39 | MantisBT, the open-source issue tracker |
| [material-ui](references/material-ui-steps.md) | 49 | sites and apps built with Material UI (MUI's React components) |
| [matomo](references/matomo-steps.md) | 33 | Matomo, the open-source web analytics |
| [mautic](references/mautic-steps.md) | 84 | Mautic, the open-source marketing automation platform |
| [mediawiki](references/mediawiki-steps.md) | 84 | MediaWiki |
| [meilisearch](references/meilisearch-steps.md) | 22 | the Meilisearch search engine |
| [memos](references/memos-steps.md) | 67 | self-hosted notes apps of the Memos kind |
| [metabase](references/metabase-steps.md) | 20 | Metabase |
| [meteor](references/meteor-steps.md) | 29 | apps of the full-stack JavaScript framework Meteor |
| [moodle](references/moodle-steps.md) | 76 | learning sites on Moodle |
| [nestjs](references/nestjs-steps.md) | 21 | NestJS backends |
| [netdata](references/netdata-steps.md) | 30 | the local dashboard of the monitoring agent Netdata |
| [nextcloud](references/nextcloud-steps.md) | 103 | testing a Nextcloud file and collaboration server |
| [nextjs](references/nextjs-steps.md) | 48 | apps built with Next.js |
| [nocobase](references/nocobase-steps.md) | 63 | low-code app builders of the open-source NocoBase kind |
| [odoo](references/odoo-steps.md) | 108 | Odoo step definitions |
| [ojs](references/ojs-steps.md) | 51 | the open-source journal publishing system |
| [opencart](references/opencart-steps.md) | 56 | OpenCart shops |
| [openproject](references/openproject-steps.md) | 31 | OpenProject, the open-source project management software |
| [orangehrm](references/orangehrm-steps.md) | 32 | the open-source HR system |
| [osticket](references/osticket-steps.md) | 32 | osTicket, the open-source helpdesk ticket system |
| [paperless-ngx](references/paperless-ngx-steps.md) | 40 | Paperless-ngx |
| [payload](references/payload-steps.md) | 109 | the admin and the website of a Payload app |
| [penpot](references/penpot-steps.md) | 152 | Penpot, the open-source design and prototyping platform, with... |
| [phoenix](references/phoenix-steps.md) | 49 | apps built with Phoenix |
| [phorge](references/phorge-steps.md) | 34 | Phorge, the open-source software development platform |
| [phpbb](references/phpbb-steps.md) | 127 | phpBB boards |
| [phpmyadmin](references/phpmyadmin-steps.md) | 58 | the web database manager |
| [plane](references/plane-steps.md) | 29 | Plane, the open-source project and work management software... |
| [pocketbase](references/pocketbase-steps.md) | 52 | open-source back ends of the PocketBase kind (the superuser... |
| [portainer-ce](references/portainer-ce-steps.md) | 30 | the container-management app Portainer CE (Community Edition) |
| [prestashop](references/prestashop-steps.md) | 141 | testing PrestaShop shops with webship-js: the back office... |
| [prometheus](references/prometheus-steps.md) | 55 | open-source metrics servers of the Prometheus kind (the web UI and... |
| [rails](references/rails-steps.md) | 22 | Ruby on Rails apps |
| [react-admin](references/react-admin-steps.md) | 53 | admin apps built with the single-page admin framework React Admin |
| [react-router](references/react-router-steps.md) | 41 | apps built with React Router in framework mode (the successor of... |
| [redmine](references/redmine-steps.md) | 31 | Redmine, the open-source project management and issue tracking... |
| [request-tracker](references/request-tracker-steps.md) | 31 | Request Tracker (RT), the open-source ticket tracking system |
| [roundcube](references/roundcube-steps.md) | 50 | Roundcube webmail |
| [shadcn-ui](references/shadcn-ui-steps.md) | 58 | apps built with shadcn/ui on its Radix base: modals and sheets,... |
| [shopify](references/shopify-steps.md) | 81 | online stores built on Shopify |
| [shopware](references/shopware-steps.md) | 82 | Shopware 6, the open-source e-commerce platform (Community Edition) |
| [spree-commerce](references/spree-commerce-steps.md) | 33 | the open-source shop Spree Commerce |
| [spring-boot](references/spring-boot-steps.md) | 44 | what Spring Boot and Spring Security give every app |
| [squarespace](references/squarespace-steps.md) | 60 | webship-js Cucumber/Playwright steps for Squarespace sites (7.1... |
| [statamic](references/statamic-steps.md) | 39 | Statamic, the flat-file CMS (its free Solo edition) |
| [stirling-pdf](references/stirling-pdf-steps.md) | 43 | the web PDF toolkit Stirling-PDF |
| [storybook](references/storybook-steps.md) | 72 | component workshops built with Storybook |
| [strapi](references/strapi-steps.md) | 108 | the Strapi admin panel |
| [streamlit](references/streamlit-steps.md) | 54 | data apps built with Streamlit |
| [suitecrm](references/suitecrm-steps.md) | 24 | SuiteCRM, the open-source CRM |
| [superset](references/superset-steps.md) | 24 | Apache Superset |
| [svelte](references/svelte-steps.md) | 15 | Svelte apps, SvelteKit first |
| [swagger-ui](references/swagger-ui-steps.md) | 53 | the API docs page most OpenAPI services serve (Swagger UI) |
| [symfony](references/symfony-steps.md) | 63 | Symfony apps |
| [taiga](references/taiga-steps.md) | 40 | Taiga, the open-source agile project management platform |
| [tooljet](references/tooljet-steps.md) | 69 | low-code app builders of the open-source ToolJet kind |
| [typo3](references/typo3-steps.md) | 70 | testing TYPO3 sites with webship-js. |
| [uikit](references/uikit-steps.md) | 52 | the components of any site built on UIkit 3 |
| [umami](references/umami-steps.md) | 21 | Umami |
| [umbraco](references/umbraco-steps.md) | 46 | Umbraco, the open-source .NET CMS |
| [uptime-kuma](references/uptime-kuma-steps.md) | 26 | Uptime Kuma, the self-hosted monitoring tool: signing in, monitors... |
| [vaultwarden](references/vaultwarden-steps.md) | 28 | Vaultwarden, the self-hosted password manager server, and its web... |
| [vikunja](references/vikunja-steps.md) | 37 | Vikunja, the open-source to-do and project management app |
| [vue](references/vue-steps.md) | 16 | Vue apps, Nuxt first |
| [wagtail](references/wagtail-steps.md) | 112 | Wagtail sites |
| [webflow](references/webflow-steps.md) | 49 | Step definitions |
| [webform](references/webform-steps.md) | 29 | the forms of Drupal sites built with the Webform module |
| [wekan](references/wekan-steps.md) | 34 | Wekan, the open-source kanban board |
| [woocommerce](references/woocommerce-steps.md) | 69 | shops on WordPress with WooCommerce |
| [wordpress](references/wordpress-steps.md) | 106 | WordPress step definitions |
| [yii](references/yii-steps.md) | 42 | apps built on the Yii framework |
<!-- GENERATED:END -->

## Sources

Every pack is MIT and published on npm under `@webship-js`. The steps are read from the published package; the docs links point to https://webship.co/docs/webship-js/2.0.x. `scripts/refresh-knowledge.sh` in the plugin rebuilds this index.
