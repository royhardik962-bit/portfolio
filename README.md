# Hardik Roy — Premium Personal Portfolio

A premium, minimalist, creative developer portfolio built with Python, Flask, HTML, CSS, JavaScript, and GSAP.

## Features
- Premium typography and minimal Swiss-inspired design
- Smooth GSAP animations and ScrollTrigger reveals
- Custom marquee hero section
- Fully responsive across all devices
- Basic Flask contact form handling

## Tech Stack
- Backend: Python & Flask
- Frontend: HTML5, CSS3, Vanilla JS
- Animation: GSAP 3.12.2

## How to Run Locally

1. Make sure you have Python installed.
2. Install the requirements:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the Flask application:
   ```bash
   python app.py
   ```
4. Open your browser and navigate to `http://127.0.0.1:5000/`.

## Customization Guide

### Replace the Hero Portrait
To use your uploaded professional portrait:
1. Save the image file as `hardik.png`.
2. Place it inside the `static/images/` directory.

### Edit Information
- **Name, Bio, Projects**: Edit the HTML structure inside `templates/index.html`.
- **Styling**: Modify `static/css/style.css` to adjust colors, padding, and typography.
- **Animations**: Edit `static/js/script.js` to tweak GSAP timing and effects.
- **Contact Form Logic**: Edit `app.py` to add real email sending capabilities (e.g., using `Flask-Mail` or a service like Resend/SendGrid).
