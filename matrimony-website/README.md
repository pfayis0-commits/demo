# Saanjh Matrimony

A thoughtful space to discover profiles, share values and take the first step towards a lifelong bond.

A basic responsive static website built with HTML5, CSS3, Bootstrap 5 and vanilla JavaScript. It is designed to run directly with GitHub Pages.

## Features
- Responsive desktop, tablet and mobile layout
- Bootstrap 5 navigation and layout
- Themed homepage, content cards and contact section
- Interactive demo enquiry form and selection buttons
- No build tools, PHP server or database required

## Run locally
1. Download or clone this repository.
2. Open `index.html` in your browser.

Optional local server:
```bash
python -m http.server 8000
```
Visit http://localhost:8000.

## Publish using GitHub Pages
1. Create a GitHub repository named `matrimony-website`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch **main** and folder **/ (root)**, then save.
6. Wait for deployment. GitHub displays the published URL in Pages settings.

## Folder structure
```text
matrimony-website/
├── index.html
├── assets/
│   ├── css/style.css
│   └── js/app.js
└── README.md
```

## Demo limitations
This is a front-end portfolio demonstration only. There is no backend, authentication, database or real transaction processing. Forms display a local confirmation and do not send data to a server. Basket data is held in browser memory and is not a real checkout.

Bootstrap is loaded from jsDelivr CDN, so an internet connection is required for Bootstrap styling and components.

## License
You may adapt this starter project for your personal portfolio. Replace sample content and contact details before presenting it as a real business website.
