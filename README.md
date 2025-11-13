![design](./design/active-states.jpg)

## Briefing

Create a job listing page that can be filtered by clicking on categories. The result should match the provided designs as closely as possible.

_Disclaimer: This repository is based on the challenge [Job listings with filtering](https://www.frontendmentor.io/challenges/job-listings-with-filtering-ivstIPCt) on Frontend Mentor._

## Setup

```bash
# Clone this repository
git clone https://github.com/CreativeShelter/frontend-technische-proef.git

# Create a new branch with your name
git checkout -b your-full-name

# Install all dependencies
npm install

# Start the dev server
npm run dev
```

A basic boilerplate has already been provided, with an empty `App` component as the starting point. You may modify the content of `App.tsx` and add additional files and folders as needed.

`App.css` defines some colors required to replicate the design. The correct font has already been imported from Google Fonts, and an additional `reset.css` has been provided for convenience.

The file `api/getJobListings.ts` defines an async function that returns the job listings. This function should be treated as a mocked backend endpoint, and **must not be changed**. In your code, call `await getJobListings(...)` instead of `await fetch(...)`. You will need to implement a data fetching solution to call this fake endpoint yourself.

## Requirements

### Functional

- Display the job listings with an optimal layout for desktop and mobile. Designs are provided in the `/design` folder.
  - The background image in the designs can be ignored.
- Enable filtering of the job listings based on the selected categories.

### Technical

- You may implement a data-fetching solution of your choice (e.g. Tanstack Query, RTK Query, etc.).
- Filtering must occur on the mocked backend by using the `filters` parameter of `getJobListings`.
- Styling must be written in vanilla CSS (CSS modules are allowed).

## Submitting

Commit your work and push your branch to the remote repository.
