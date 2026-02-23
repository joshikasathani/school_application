# Excel Academy - School Management Website

A static school management website built with **HTML**, **CSS**, and **vanilla JavaScript** (no frameworks).

## Project Structure

```
school_app/
├── index.html        # Homepage with hero section
├── about.html        # About Us
├── admissions.html   # Admissions + application form
├── courses.html      # Courses & programs
├── gallery.html      # Image gallery grid
├── contact.html      # Contact form + info
├── css/
│   └── style.css     # All styles (responsive, variables, components)
├── js/
│   └── script.js     # Navigation, forms validation, hamburger menu
└── images/           # Add your photos here (see images/README.txt)
```

## How to Run

1. **Option A – Open in browser**  
   Double-click `index.html` or drag it into your browser.

2. **Option B – Local server (recommended)**  
   From the project folder run:
   - **Node:** `npx serve .`
   - **Python 3:** `python -m http.server 8000`  
   Then visit `http://localhost:8000` (or the URL shown).

## Features

- **Responsive:** Mobile, tablet, and desktop
- **Navigation:** Fixed header, active page highlight, smooth scroll
- **Mobile menu:** Hamburger menu with animated icon
- **Admission form:** Validation for name, email, phone, class
- **Contact form:** Validation for name, email, subject, message
- **Gallery:** Grid layout (placeholder items; add real images in `images/`)
- **Design:** Google Fonts (Poppins, Open Sans), CSS variables, shadows, hover effects

## Adding Real Images to the Gallery

1. Put your image files in the `images/` folder.
2. In `gallery.html`, replace the placeholder blocks with something like:

   ```html
   <div class="gallery-item">
     <img src="images/your-photo.jpg" alt="Short description">
   </div>
   ```

## Customization

- **Colors/fonts:** Edit the `:root` variables in `css/style.css`.
- **School name:** Search for "Excel Academy" in all HTML files and replace.
- **Footer links:** Update the social and quick links in each page’s footer.

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). No build step required.
