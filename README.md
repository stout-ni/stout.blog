<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/stout-ni/stout.blog">
    <img src="app/icon.svg" alt="Logo" width="80" height="80">
  </a>

<h3 align="center">stout.blog</h3>

  <p align="center">
    The digital home of Stout's life — personal website and blog.
    <br />
    <a href="https://www.stout.blog"><strong>Explore the site »</strong></a>
    <br />
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

`stout.blog` is Stout Ni's personal website and blog. It includes a 3D hero section, bilingual routing (`en` / `zh`), MDX-powered articles, and bento cards displaying live data from GitHub, Spotify, Instagram, Steam, and an interactive travel map.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- [![Next][Next.js]][Next-url]
- [![React][React.js]][React-url]
- [![TypeScript][TypeScript]][TypeScript-url]
- [![Tailwind CSS][TailwindCSS]][TailwindCSS-url]
- [![Three.js][Three.js]][Three-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

### Prerequisites

- Node.js `v22` (see `.nvmrc`)
- [Bun](https://bun.sh/)

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/stout-ni/stout.blog.git
   cd stout.blog
   ```
2. Install dependencies
   ```sh
   bun install
   ```
3. Configure `.env` with the API keys used by the bento integrations:
   ```env
   SPOTIFY_CLIENT_ID=
   SPOTIFY_CLIENT_SECRET=
   GITHUB_TOKEN=
   INSTAGRAM_ACCESS_TOKEN=
   STEAM_API_KEY=
   ```
4. Start the development server
   ```sh
   bun dev
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE -->

## Usage

Common scripts defined in `package.json`:

- `bun dev` — start the Next.js development server
- `bun build` — create a production build
- `bun start` — run the production server
- `bun test` — run Vitest unit tests
- `bun lint` — lint with `oxlint`
- `bun fmt` — format with `oxfmt`

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->

## License

Copyright © 2026 Sitao Ni. Source code is available strictly for personal study and reference. Hosting, deploying, redistributing, or commercial use is not permitted. See [LICENSE](LICENSE) for details.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Stout Ni - [LinkedIn](https://linkedin.com/in/ni-sitao) - stout.officejob@gmail.com

Project Link: [https://github.com/stout-ni/stout.blog](https://github.com/stout-ni/stout.blog)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->

[contributors-shield]: https://img.shields.io/github/contributors/stout-ni/stout.blog.svg?style=for-the-badge
[contributors-url]: https://github.com/stout-ni/stout.blog/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/stout-ni/stout.blog.svg?style=for-the-badge
[forks-url]: https://github.com/stout-ni/stout.blog/network/members
[stars-shield]: https://img.shields.io/github/stars/stout-ni/stout.blog.svg?style=for-the-badge
[stars-url]: https://github.com/stout-ni/stout.blog/stargazers
[issues-shield]: https://img.shields.io/github/issues/stout-ni/stout.blog.svg?style=for-the-badge
[issues-url]: https://github.com/stout-ni/stout.blog/issues
[license-shield]: https://img.shields.io/badge/License-Study_Only_(No_Hosting)-lightgrey.svg?style=for-the-badge
[license-url]: LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/ni-sitao
[Next.js]: https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org/
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[TailwindCSS]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[TailwindCSS-url]: https://tailwindcss.com/
[Three.js]: https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white
[Three-url]: https://threejs.org/