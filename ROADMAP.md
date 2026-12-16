# Web Developer Roadmap for Pakistan

A step-by-step path from zero to a paid web developer: frontend, JavaScript, PHP and Laravel, databases, DevOps basics and freelancing. Every stage lists free resources, a milestone and real projects with a Pakistani touch.

> Interactive version with a progress checklist: https://asimcreative.github.io/web-dev-roadmap-pakistan/
>
> This file is built from `data/roadmap.json` by `npm run build`. Edit the JSON, not this file.

**9 stages, 94 checklist items.** Time estimates assume about two hours of focused study a day.

## Stages

| # | Stage | Time | Milestone |
| --- | --- | --- | --- |
| 1 | [Foundations](#stage-1-foundations) | 2-3 weeks | You can explain what happens when you open a website, move around in a terminal, and push a project to GitHub with clean commits. |
| 2 | [HTML and CSS](#stage-2-html-and-css) | 4-6 weeks | You can turn a design into a responsive, accessible page that looks right at 360px and on a laptop, in English and in Urdu. |
| 3 | [JavaScript](#stage-3-javascript) | 6-8 weeks | You can build an interactive page from scratch, load data from an API, handle errors, and debug it without copying code you do not understand. |
| 4 | [Frontend Framework](#stage-4-frontend-framework) | 4-6 weeks | You can build a multi-page single-page app with routing, typed API data and a production build deployed online. |
| 5 | [PHP](#stage-5-php) | 4-6 weeks | You can build a small PHP app with forms, sessions and a database, structured with classes and Composer autoloading, and explain how you kept it secure. |
| 6 | [Databases](#stage-6-databases) | 3-4 weeks | You can design a schema for a small business, write joins and reports, add the right indexes, and restore the database from a backup. |
| 7 | [Laravel](#stage-7-laravel) | 8-10 weeks | You can build a complete Laravel app with authentication, roles, a JSON API, queued emails and feature tests, and explain every part of it in an interview. |
| 8 | [DevOps Basics](#stage-8-devops-basics) | 3-4 weeks | You can take a Laravel app from your laptop to a live HTTPS domain on cPanel or a VPS, with queues, scheduled tasks, backups and tests running on every push. |
| 9 | [Freelancing and Career](#stage-9-freelancing-and-career) | Ongoing | You have a portfolio with three real projects, a complete freelancing or job profile, and your first paid project or job offer. |

## Stage 1: Foundations

**Time:** 2-3 weeks

Set up your computer like a developer, learn how the web works, and start using Git from day one.

> **Tip:** Roz thori der typing practice karein. Tez aur sahi typing se coding aur client messages dono asaan ho jate hain.

### Learn

- [ ] **How the web works**: Browsers, servers, requests and responses, URLs, HTTP methods and status codes.
- [ ] **Domains, DNS and HTTPS**: What happens when you type a .pk or .com domain, and why the padlock matters.
- [ ] **Code editor setup**: VS Code with a formatter, useful extensions and keyboard shortcuts.
- [ ] **Command line basics**: Navigate folders, create and move files, run programs. Use Git Bash or WSL on Windows.
- [ ] **Git and GitHub basics**: init, add, commit, branch, merge, push, pull requests and a good commit message.
- [ ] **Touch typing**: Aim for 40+ words per minute without looking at the keyboard.
- [ ] **Reading technical English**: Read documentation and error messages carefully, and search them before asking.

### Free resources

- [How the web works (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) (Guide)
- [An overview of HTTP (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) (Docs)
- [What is DNS? (Cloudflare Learning)](https://www.cloudflare.com/learning/dns/what-is-dns/) (Guide)
- [The Command Line for Beginners (Ubuntu)](https://ubuntu.com/tutorials/command-line-for-beginners) (Course)
- [Learn Git Branching](https://learngitbranching.js.org) (Practice)
- [Pro Git book](https://git-scm.com/book/en/v2) (Book)
- [Git Guide in Roman Urdu](https://github.com/asimcreative/git-guide-roman-urdu) (Guide) Git explained in Roman Urdu and English.
- [keybr typing practice](https://www.keybr.com) (Practice)

### Build

- [ ] **GitHub profile README**: Create your GitHub account, a profile README with your name, city and learning goals, and pin your first repository.
- [ ] **Learning notes repository**: Start a public repo where you commit what you learn every day, in English or Roman Urdu. It becomes proof of consistency.

### Milestone

You can explain what happens when you open a website, move around in a terminal, and push a project to GitHub with clean commits.

[Back to stages](#stages)

## Stage 2: HTML and CSS

**Time:** 4-6 weeks

Build real pages that are semantic, accessible and responsive on the cheap Android phones most Pakistani users browse on.

> **Tip:** Pakistan mein zyada tar log mobile par websites dekhte hain, is liye har page pehle 360px width par test karein.

### Learn

- [ ] **Semantic HTML**: Headings, landmarks, lists, links, images with alt text, tables for tabular data.
- [ ] **Forms**: Labels, input types (tel, email, number), validation attributes and accessible error messages.
- [ ] **Box model and selectors**: Margin, padding, border, specificity, the cascade and inheritance.
- [ ] **Flexbox and Grid**: One-dimensional and two-dimensional layouts without hacks.
- [ ] **Responsive design**: Mobile-first CSS, media queries, fluid images and the viewport meta tag.
- [ ] **Accessibility basics**: Colour contrast, keyboard navigation, focus styles and screen reader text.
- [ ] **Urdu and right-to-left pages**: lang="ur" and dir="rtl", logical CSS properties, and Nastaliq fonts such as Noto Nastaliq Urdu.
- [ ] **A CSS framework**: Learn Tailwind CSS after plain CSS feels comfortable, not before.

### Free resources

- [Structuring content with HTML (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content) (Course)
- [CSS styling basics (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics) (Course)
- [Learn HTML (web.dev)](https://web.dev/learn/html) (Course)
- [Learn CSS (web.dev)](https://web.dev/learn/css) (Course)
- [Flexbox Froggy](https://flexboxfroggy.com) (Practice)
- [Grid Garden](https://cssgridgarden.com) (Practice)
- [CSS logical properties (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values) (Docs) Write CSS that works for both English and Urdu layouts.
- [Noto Nastaliq Urdu (Google Fonts)](https://fonts.google.com/noto/specimen/Noto+Nastaliq+Urdu) (Tool)
- [Frontend Mentor free challenges](https://www.frontendmentor.io) (Practice)

### Build

- [ ] **Restaurant landing page**: A one-page site for a local restaurant: menu with prices in PKR, opening hours, a map link, a WhatsApp order button and a contact form.
- [ ] **Bilingual English and Urdu page**: The same page in English and Urdu with dir="rtl", logical properties and a Nastaliq font, switched by a language link.
- [ ] **Portfolio, version 1**: A personal portfolio with an about section, skills and project cards. Host it free on GitHub Pages.

### Milestone

You can turn a design into a responsive, accessible page that looks right at 360px and on a laptop, in English and in Urdu.

[Back to stages](#stages)

## Stage 3: JavaScript

**Time:** 6-8 weeks

Learn the language properly, then use it to make pages interactive and to talk to APIs.

> **Tip:** Tutorial dekhne se zyada khud code likhna zaroori hai. Har concept ke baad ek chhota sa program khud banayein.

### Learn

- [ ] **Language fundamentals**: Variables, types, operators, conditions, loops and functions.
- [ ] **Arrays and objects**: map, filter, reduce, destructuring, spread and working with JSON.
- [ ] **DOM and events**: Select, create and update elements, handle clicks, input and form submit events.
- [ ] **Asynchronous JavaScript**: Callbacks, promises, async and await, and error handling with try and catch.
- [ ] **Fetch and APIs**: Call JSON APIs, show loading and error states, and understand CORS.
- [ ] **Modules and tooling**: ES modules, npm, package.json and a bundler such as Vite.
- [ ] **Browser storage**: localStorage, sessionStorage and when not to store sensitive data in the browser.
- [ ] **Debugging with DevTools**: Console, breakpoints, the network tab and reading stack traces.
- [ ] **Formatting for Pakistan**: Intl.NumberFormat and Intl.DateTimeFormat for PKR amounts, en-PK and ur-PK formats.

### Free resources

- [The Modern JavaScript Tutorial](https://javascript.info) (Course)
- [JavaScript Guide (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) (Docs)
- [Using the Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) (Docs)
- [Eloquent JavaScript](https://eloquentjavascript.net) (Book)
- [freeCodeCamp JavaScript curriculum](https://www.freecodecamp.org/learn) (Course)
- [Chrome DevTools documentation](https://developer.chrome.com/docs/devtools) (Docs)
- [JSONPlaceholder fake API](https://jsonplaceholder.typicode.com) (Tool)
- [JavaScript Interview Guide](https://github.com/asimcreative/javascript-interview-guide) (Guide)

### Build

- [ ] **PKR expense tracker**: Add, edit and delete expenses with categories, monthly totals formatted as PKR, and data saved in localStorage.
- [ ] **Quiz app**: A timed multiple-choice quiz (for example on Pakistan general knowledge) loaded from a JSON file, with a score screen.
- [ ] **API dashboard**: Show data from a free public API with search, loading states and friendly error messages when the network is slow.

### Milestone

You can build an interactive page from scratch, load data from an API, handle errors, and debug it without copying code you do not understand.

[Back to stages](#stages)

## Stage 4: Frontend Framework

**Time:** 4-6 weeks

Pick one of React or Vue, learn it well, and add TypeScript basics. Do not try to learn both at once.

> **Tip:** React ki jobs zyada hain, Vue Laravel ke saath bohat aam hai. Dono achhe hain, bas ek chun kar mehnat karein.

### Learn

- [ ] **Choose React or Vue**: Look at local job posts and the stack you want to freelance in, then commit to one.
- [ ] **Components and props**: Split a UI into small, reusable components with clear inputs.
- [ ] **State and events**: Local state, lifting state up, and forms with controlled inputs.
- [ ] **Data fetching**: Load data from an API, cache it and handle loading and error states.
- [ ] **Routing**: Multiple pages, route parameters and protected routes.
- [ ] **TypeScript basics**: Types for props, API responses and function parameters.
- [ ] **Build and deploy**: Vite builds, environment variables and static hosting.

### Free resources

- [React: Learn](https://react.dev/learn) (Docs)
- [Thinking in React](https://react.dev/learn/thinking-in-react) (Guide)
- [Vue.js guide](https://vuejs.org/guide/introduction.html) (Docs)
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) (Docs)
- [Vite guide](https://vite.dev/guide/) (Docs)
- [JavaScript frameworks and libraries (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries) (Course)
- [React Interview Guide](https://github.com/asimcreative/react-interview-guide) (Guide)

### Build

- [ ] **Shop catalogue with cart**: A product catalogue for a clothing brand with filters, a cart, PKR totals and a cash on delivery checkout form.
- [ ] **Portfolio, version 2**: Rebuild your portfolio with the framework, add a projects page loaded from JSON and deploy it.

### Milestone

You can build a multi-page single-page app with routing, typed API data and a production build deployed online.

[Back to stages](#stages)

## Stage 5: PHP

**Time:** 4-6 weeks

Learn modern PHP 8, object-oriented programming and Composer before touching a framework.

> **Tip:** Laravel seekhne se pehle plain PHP mein ek chhota project banayein. Is se framework ka jadu samajh aata hai.

### Learn

- [ ] **Syntax and types**: Variables, arrays, strings, functions, strict types and match expressions.
- [ ] **Forms, requests and sessions**: GET and POST, $_SESSION, cookies, redirects and the post/redirect/get pattern.
- [ ] **Object-oriented PHP**: Classes, interfaces, traits, constructor promotion, enums and readonly properties.
- [ ] **Composer and autoloading**: Install packages, PSR-4 autoloading and semantic versioning.
- [ ] **Coding standards**: PSR-12 style, naming and small, focused functions.
- [ ] **Security basics**: Prepared statements, output escaping, password_hash, CSRF tokens and file upload checks.
- [ ] **Errors and exceptions**: Exceptions, try and catch, logging, and never showing errors to users in production.

### Free resources

- [PHP manual](https://www.php.net/manual/en/) (Docs)
- [PHP: The Right Way](https://phptherightway.com) (Guide)
- [PHP For Beginners (Laracasts)](https://laracasts.com/series/php-for-beginners-2023-edition) (Video) Free series.
- [Composer documentation](https://getcomposer.org/doc/) (Docs)
- [PSR-12: Extended Coding Style](https://www.php-fig.org/psr/psr-12/) (Docs)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org) (Guide)
- [PHP 8 Cheatsheet](https://github.com/asimcreative/php-8-cheatsheet) (Guide)

### Build

- [ ] **Secure contact form**: A contact form with server-side validation of Pakistani mobile numbers, CSRF protection, a honeypot field and email sending.
- [ ] **Mini blog without a framework**: Posts with create, edit and delete, a login with password_hash, and PDO prepared statements.

### Milestone

You can build a small PHP app with forms, sessions and a database, structured with classes and Composer autoloading, and explain how you kept it secure.

[Back to stages](#stages)

## Stage 6: Databases

**Time:** 3-4 weeks

Learn SQL and MySQL properly: design tables, write queries, and keep data safe.

> **Tip:** Har project ke liye pehle tables kaghaz par design karein. Achha database design baad ki bohat si mushkilat bacha leta hai.

### Learn

- [ ] **SQL basics**: SELECT, WHERE, ORDER BY, LIMIT, INSERT, UPDATE and DELETE.
- [ ] **Joins and aggregates**: INNER and LEFT JOIN, GROUP BY, HAVING and subqueries.
- [ ] **Schema design**: Primary and foreign keys, normalisation, one-to-many and many-to-many relationships.
- [ ] **Indexes and EXPLAIN**: Why queries get slow, composite indexes and reading EXPLAIN output.
- [ ] **Transactions**: ACID, transactions for orders and payments, and locking basics.
- [ ] **Money and Urdu text**: DECIMAL for PKR amounts, utf8mb4 for Urdu text and emoji.
- [ ] **Backups and restores**: mysqldump, automated backups and actually testing a restore.
- [ ] **Redis introduction**: Key-value storage for caching, sessions and queues.

### Free resources

- [SQLBolt interactive lessons](https://sqlbolt.com) (Practice)
- [MySQL Tutorial](https://www.mysqltutorial.org) (Course)
- [Use The Index, Luke](https://use-the-index-luke.com) (Book)
- [MySQL Cheatsheet](https://github.com/asimcreative/mysql-cheatsheet) (Guide)
- [Redis documentation](https://redis.io/docs/latest/) (Docs)

### Build

- [ ] **School fee database**: Tables for students, classes, fee vouchers and payments in PKR, with reports for defaulters and monthly collection.
- [ ] **Shop sales reports**: Orders, products and customers for a small shop, with queries for top products, sales by city and cash on delivery returns.

### Milestone

You can design a schema for a small business, write joins and reports, add the right indexes, and restore the database from a backup.

[Back to stages](#stages)

## Stage 7: Laravel

**Time:** 8-10 weeks

Learn the most popular PHP framework in Pakistan's job market and build complete, tested applications.

> **Tip:** Documentation ko apna best friend banayein. Laravel ki docs bohat saaf hain aur zyada tar sawalon ka jawab wahin hai.

### Learn

- [ ] **Routing and controllers**: Routes, route model binding, resource controllers and middleware.
- [ ] **Blade templates**: Layouts, components, slots and escaping output.
- [ ] **Eloquent and migrations**: Models, relationships, eager loading, factories and seeders.
- [ ] **Validation and form requests**: Form request classes, custom rules (for example CNIC and mobile numbers) and error messages.
- [ ] **Authentication and authorization**: A starter kit, policies, gates and email verification.
- [ ] **APIs with Sanctum**: API resources, token authentication, pagination and consistent JSON errors.
- [ ] **Queues, mail and notifications**: Send emails and SMS in the background with jobs and retries.
- [ ] **File storage**: Uploads, the public disk, S3-compatible storage and image validation.
- [ ] **Testing with Pest or PHPUnit**: Feature tests for routes, database assertions and fakes for mail and queues.
- [ ] **Livewire or Inertia**: Pick one: Livewire with Blade, or Inertia with your React or Vue skills.

### Free resources

- [Laravel documentation](https://laravel.com/docs) (Docs)
- [30 Days to Learn Laravel (Laracasts)](https://laracasts.com/series/30-days-to-learn-laravel-11) (Video) Free series.
- [Laravel starter kits](https://laravel.com/docs/starter-kits) (Docs)
- [Livewire quickstart](https://livewire.laravel.com/docs/quickstart) (Docs)
- [Pest documentation](https://pestphp.com/docs/installation) (Docs)
- [Laravel Daily](https://laraveldaily.com) (Guide)
- [Laravel Best Practices](https://github.com/asimcreative/laravel-best-practices) (Guide)
- [REST API Design Guide](https://github.com/asimcreative/rest-api-design-guide) (Guide)

### Build

- [ ] **Clinic appointment booking**: Doctors, time slots and patient bookings with SMS or email reminders sent from a queue, and an admin panel.
- [ ] **Online store with cash on delivery**: Products, cart, checkout with cash on delivery and order statuses, delivery charges by city, and an order tracking page.
- [ ] **REST API with tests**: A token-protected API for the store with pagination, validation errors in one format and a Pest test suite.

### Milestone

You can build a complete Laravel app with authentication, roles, a JSON API, queued emails and feature tests, and explain every part of it in an interview.

[Back to stages](#stages)

## Stage 8: DevOps Basics

**Time:** 3-4 weeks

Put your apps online yourself: shared hosting, a VPS, SSL, backups and simple automation.

> **Tip:** Bohat se Pakistani clients cPanel shared hosting use karte hain. cPanel aur VPS dono par deploy karna seekhein.

### Learn

- [ ] **Linux and SSH**: Users, permissions, packages, SSH keys and editing files on a server.
- [ ] **Nginx and PHP-FPM**: Server blocks, the document root, PHP-FPM pools and reading error logs.
- [ ] **Deploying to cPanel**: Upload safely, point the domain at the public folder, set up cron and keep .env private.
- [ ] **Deploying to a VPS**: Provision a server, set up a firewall, deploy with Git and run queue workers with Supervisor.
- [ ] **Domains and SSL**: DNS records, connecting a domain, free SSL with Let's Encrypt and redirects to HTTPS.
- [ ] **Docker basics**: Images, containers, volumes and Docker Compose for a local Laravel stack.
- [ ] **Continuous integration**: Run tests automatically on every push with GitHub Actions.
- [ ] **Backups and monitoring**: Automated database backups, uptime checks and alerts before the client notices.

### Free resources

- [The Linux Command Line (free book)](https://linuxcommand.org/tlcl.php) (Book)
- [The Missing Semester of Your CS Education](https://missing.csail.mit.edu) (Course)
- [Nginx beginner's guide](https://nginx.org/en/docs/beginners_guide.html) (Docs)
- [Laravel deployment documentation](https://laravel.com/docs/deployment) (Docs)
- [DigitalOcean community tutorials](https://www.digitalocean.com/community/tutorials) (Guide)
- [Let's Encrypt: getting started](https://letsencrypt.org/getting-started/) (Docs)
- [Docker: learn](https://docs.docker.com/get-started/) (Docs)
- [GitHub Actions documentation](https://docs.github.com/en/actions) (Docs)
- [Laravel cPanel Deploy](https://github.com/asimcreative/laravel-cpanel-deploy) (Guide)
- [Ubuntu Laravel Server Setup](https://github.com/asimcreative/ubuntu-laravel-server-setup) (Guide)

### Build

- [ ] **Deploy to shared hosting**: Deploy your store project to cPanel hosting with the public folder set up correctly, a cron entry for the scheduler and SSL.
- [ ] **Deploy to a VPS**: Deploy the same app to an Ubuntu VPS with Nginx, PHP-FPM, Supervisor for queues, a firewall and nightly backups.

### Milestone

You can take a Laravel app from your laptop to a live HTTPS domain on cPanel or a VPS, with queues, scheduled tasks, backups and tests running on every push.

[Back to stages](#stages)

## Stage 9: Freelancing and Career

**Time:** Ongoing

Turn your skills into income: a portfolio that proves your work, freelancing profiles, interviews and getting paid from abroad.

> **Tip:** Shuru mein kam rate theek hai, lekin kaam hamesha achha karein. Reviews aur repeat clients hi asal sarmaya hain.

### Learn

- [ ] **Portfolio with case studies**: Three strong projects with live demos, source code and a short write-up of the problem and your solution.
- [ ] **GitHub and LinkedIn**: Pinned repositories, a clear headline, and posts about what you build.
- [ ] **Freelancing profile**: One focused Upwork or Fiverr profile for a clear niche, not ten general ones.
- [ ] **Writing proposals**: Short, specific proposals that show you read the job post.
- [ ] **Client communication**: Clear written English, regular updates, and handling time zones and scope changes.
- [ ] **Getting paid from abroad**: How payment providers and bank transfers work, keeping records, and talking to a tax adviser.
- [ ] **Job interviews**: Practise technical questions, a take-home task and explaining your own projects.
- [ ] **Keep learning**: Read release notes, contribute to open source and teach others what you learn.

### Free resources

- [Freelancing Guide for Pakistani Developers](https://github.com/asimcreative/freelancing-guide-pakistan) (Guide)
- [DigiSkills.pk free training](https://digiskills.pk) (Course) Government-backed free courses including freelancing.
- [Laravel Interview Guide](https://github.com/asimcreative/laravel-interview-guide) (Guide)
- [Pakistan Software Export Board](https://www.pseb.org.pk) (Guide) Registration for IT companies and freelancers.
- [roadmap.sh](https://roadmap.sh) (Guide) Deeper roadmaps for each specialisation.

### Build

- [ ] **Final portfolio site**: Your portfolio with three case studies, a contact form, fast loading on mobile and a custom domain.
- [ ] **First open-source contribution**: Fix a typo, improve docs or solve a small issue in a project you use, and get the pull request merged.
- [ ] **First real client**: Build something for a real person or business, even a small local one, and ask for a written review.

### Milestone

You have a portfolio with three real projects, a complete freelancing or job profile, and your first paid project or job offer.

[Back to stages](#stages)

---

Built by [Asim Saleem](https://www.asimsaleem.dev). Resources belong to their authors.
