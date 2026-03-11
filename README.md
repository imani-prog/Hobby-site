#  My Hobby Site

A multi-page hobby website built with **React**, **Vite**, and **Tailwind CSS v4**. The site showcases three personal topics — a favourite hobby, food, and place — each with its own dedicated page, unique colour theme, and rich content.

---

## Pages

### 1. Photography (Home — `/`)
Explores the art of photography as a hobby. Includes an introduction to the passion, reasons why photography is loved, a step-by-step beginner's guide, an inspirational quote, and links to useful photography resources.

**Theme:** Slate / Blue

### 2. Favourite Food (`/food`)
A deep dive into pizza — the world's most beloved food. Covers favourite toppings, a step-by-step Margherita recipe, a fun fact highlight box, and links to pizza resources.

**Theme:** Orange / Amber

### 3. Favourite Place (`/place`)
A love letter to the beach. Describes what makes it special, a perfect beach day itinerary, an ocean facts highlight, and links to beach planning resources.

**Theme:** Cyan / Teal

---

##  Features

Each page includes all of the following:

- **Headings** — `h1` hero title and `h2` section headings
- **Paragraphs** — multi-paragraph introductions in styled cards
- **Unordered lists** — bullet-style topic lists rendered as individual cards
- **Ordered lists** — numbered step lists with circular number badges
- **Styled text** — colour-themed fonts, italic subtitles, bold highlights, and blockquotes
- **Clickable links** — external resource links styled as hover cards with arrow indicators
- **Images** — full-width hero banner and a secondary section image, using local assets

---

##  Project Structure

```
hobby-site/
├── public/
├── src/
│   ├── assets/
│   │   ├── camera1.webp       # Photography hero image
│   │   ├── camera2.jpeg       # Photography secondary image
│   │   ├── pizza.jpeg         # Food hero image
│   │   ├── pizza2.jpeg        # Food secondary image
│   │   ├── places.jpeg        # Place hero image
│   │   └── places2.jpeg       # Place secondary image
│   ├── Components/
│   │   └── Navbar.jsx         # Navigation bar with active link highlighting
│   ├── Pages/
│   │   ├── Home.jsx           # Photography page
│   │   ├── Food.jsx           # Pizza page
│   │   └── Place.jsx          # Beach page
│   ├── App.jsx                # Router setup
│   ├── index.css              # Tailwind v4 import
│   └── main.jsx               # React entry point
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19 | UI component library |
| [Vite](https://vite.dev/) | 7 | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | v4 | Utility-first CSS styling |
| [@tailwindcss/vite](https://tailwindcss.com/docs/installation/using-vite) | v4 | Tailwind v4 Vite integration |
| [React Router DOM](https://reactrouter.com/) | v7 | Client-side routing |

---

##  Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd hobby-site

# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

### Building for Production

```bash
npm run build
```

The optimized output will be placed in the `dist/` folder.

### Preview the Production Build

```bash
npm run preview
```

---

##  Navigation

The site uses React Router for client-side navigation. The navbar highlights the currently active page in amber and is accessible from every page.

| Route | Page |
|---|---|
| `/` | Photography (Home) |
| `/food` | Favourite Food |
| `/place` | Favourite Place |

---

##  Adding Your Own Images

Place image files in `src/assets/` and import them at the top of the relevant page component:

```jsx
import myImage from "../assets/myImage.jpg";

// Then use in JSX:
<img src={myImage} alt="Description" />
```

Vite handles asset bundling and hashing automatically.

