# Frontend Mentor - REST Countries API with color theme switcher solution

This is a solution to the [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- See all countries from the API on the homepage
- Search for a country using an `input` field
- Filter countries by region
- Click on a country to see more detailed information on a separate page
- Click through to the border countries on the detail page
- Toggle the color scheme between light and dark mode *(optional)*

### Screenshot

![](./rest-countries-api.png)
### Links

- Solution URL: [The Solution]( https://github.com/Abdelwahab121221/rest-countries-api.git)
- Live Site URL: [The Live Site](https://rest-countries-api-by-abdo.netlify.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - server-rendered React framework

### What I learned

I learn more about APIs and I know the power of the APIs .

### Continued development

I think in the feature I can add more details in country page.

## Author

- Frontend Mentor - [@Abdelwahab121221](https://www.frontendmentor.io/profile/Abdelwahab121221)
- Linkedin - [@عبدالوهاب على](https://shorturl.at/1iytW)


## Acknowledgments
Read the documentation very well.

## Server-rendering and Vercel

The app uses Next.js App Router. Country data is fetched on the server, rendered into the initial HTML, and cached for one hour. `vercel.json` pins Vercel's framework and local/build commands to Next.js so an older Create React App setting in Vercel project settings cannot override them.

1. Import this repository into Vercel.
2. Add `REST_COUNTRIES_API_TOKEN` to the Development, Preview, and Production environments in the Vercel project settings.
3. Use `npm run dev` for local Next.js development with `.env.local`, or `npx vercel dev` to test with Vercel's Development environment.
4. Deploy with Vercel's default Next.js build settings.

For local development without Vercel, add `REST_COUNTRIES_API_TOKEN=your_rotated_api_key` to the ignored `.env.local` file. Never use a `NEXT_PUBLIC_` prefix for this token; that would expose it to browsers. Revoke and replace any API key that has been shared publicly.
