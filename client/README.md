# Client Website

This website is mostly for land owners and I made the architectural decision and wrote the content based on this key factor to gain the clients' trust and attract them to work with us.

There are 4 pages in this website, `Home page` contains general information about the job. for instance the process of our work, the benefit of using this method and a brief introduction of the team that leads the client to `About page`; This page is about the company's background, its mission and introducing the specialists and founder of the company.

> [!NOTE]
> To protect my client's privacy I used unreal names and images for the specialists' and the owner's section. 

then we have `Our approach page` which goes into detail of what a clay seed ball is and ho they work. in the home page it just gave a brief explanation of their benefits so clients definitely need more context about that.

And the last one is `Contact us page` which has a form that allow clients to fill in their information about themselves and the land they have so our specialists can call them as soon as possible.

## Stacks
| Stack       |                                    |
| ----------- | ---------------------------------- |
| JS          | as the main language               |
| Tailwindcss | for styling                        |
| Next-intl   | for multi language pages and paths |


## Structure

```
.
├── messages
├── public
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   └── globals.css
│   ├── components
│   ├── assets
│   ├── libraries
│   ├── utilities
│   ├── hooks
│   └── porxy.js
├── eslint.config.mjs
├── jsonconfig.json
├── packages.json
└── README.md

```

`messages`: this directory contains json files for every language we used in the website.

`public`: includes generated favicons.

`src/app/[locale]/`: because of using Next-intel [locale] will be the entry point of our application.

`components`: is for all of the reusable components and each component has its own directory.

> [!NOTE]
> every component that uses custom css class has a css file inside its folder

`hooks`: is for client-side hooks.

`assets`: contains all images, icons and logo variants.

`libraries`: all external package configurations and setups will be here.

`utilities`: helpers goes inside this folder.

`proxy.js`: is for next-intl and it needs to be there to work properly.