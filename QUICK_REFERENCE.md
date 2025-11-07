# Quick Reference Guide - Animations & Customization

## 🎬 Animation Speed Reference

### Hero Slider
```javascript
slideInterval = 6000  // milliseconds (6 seconds)
```
**Change to**: `slideInterval = 5000` for 5 seconds, etc.

### Testimonials Slider
```javascript
setInterval(() => { ... }, 8000)  // 8 seconds
```
**Change to**: Any millisecond value

### Carousel Transitions
```css
transition-transform duration-500  /* 0.5 seconds */
transition-opacity duration-500    /* 0.5 seconds */
```
**Tailwind duration values**: 75, 100, 150, 200, 300, 500, 700, 1000

---

## 🎨 Color Customization

### Primary Colors
Edit in `<style>` section:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'primary': '#2E4053',    // Change here
                'secondary': '#FFC300',  // Change here
                'light': '#F5F5F5',      // Change here
                'dark': '#1C2833'        // Change here
            }
        }
    }
}
```

### Where Colors Are Used
- **primary (#2E4053)**: Headers, footer, primary buttons
- **secondary (#FFC300)**: Accents, hover states, CTAs
- **light (#F5F5F5)**: Backgrounds, text light
- **dark (#1C2833)**: Text, footer background

---

## 🔤 Typography Customization

### Fonts
Edit in `<head>`:
```html
<!-- Current -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">

<!-- To change: Replace with different Google Fonts URL -->
```

### Font Sizes
Edit in CSS classes:
```html
<!-- Heading sizes -->
<h1 class="text-7xl">  <!-- Large headline -->
<h2 class="text-5xl">  <!-- Section title -->
<h3 class="text-2xl">  <!-- Card title -->
<p class="text-xl">    <!-- Body text -->
```

---

## 🔧 GSAP Animation Customization

### Fade-In Animation
```javascript
gsap.from(element, {
    opacity: 0,
    y: 50,                    // Change 50 to adjust distance
    duration: 0.6,            // Change for speed
    delay: i * 0.1,           // Change for stagger
    ease: "power2.out"        // Change easing
});
```

### Available GSAP Eases
- `"power1.out"` - Fast finish
- `"power2.out"` - Medium finish
- `"power3.out"` - Slow finish
- `"back.out"` - Bounce effect
- `"elastic.out"` - Elastic effect
- `"sine.out"` - Smooth

---

## 🎪 Carousel Customization

### Add More Project Cards
1. Duplicate this in projects section:
```html
<div class="project-card flex-shrink-0 w-full md:w-1/2 lg:w-1/3">
    <!-- Project content -->
</div>
```

2. Update carousel calculations:
```javascript
const projectsPerSlide = 3;  // Adjust if needed
```

### Add More Testimonials
1. Duplicate `.testimonial-item`:
```html
<div class="testimonial-item flex-shrink-0 w-full p-8">
    <!-- Testimonial content -->
</div>
```

2. Add new dot indicator:
```html
<button class="testimonial-dot w-4 h-4 rounded-full bg-white/30" data-testimonial="3"></button>
```

3. Dots are automatically linked in JavaScript

---

## 📱 Responsive Breakpoints

### Tailwind Breakpoints
```css
Default      (mobile)   /* < 640px */
sm:          640px
md:          768px      /* tablets */
lg:          1024px     /* desktops */
xl:          1280px     /* large screens */
2xl:         1536px     /* extra large */
```

### Example Usage
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    <!-- 1 column on mobile, 2 on tablet, 3 on desktop -->
</div>
```

---

## 🖼️ Image Placeholder Replacement

### Current Placeholders
```html
https://placehold.co/600x400/2E4053/FFFFFF?text=Distribution
```

### Replace With Real Image
```html
images/services/distribution.jpg
```

### Image Best Practices
- Use WebP format when possible
- Compress to < 100KB
- Use descriptive alt text
- Add responsive srcset:
```html
<img 
    src="image.jpg"
    srcset="image-small.jpg 400w, image-medium.jpg 800w, image-large.jpg 1200w"
    sizes="(max-width: 400px) 100vw, (max-width: 800px) 50vw, 100vw"
    alt="Description"
>
```

---

## 📝 Content Updates

### Service Cards
**File**: `index.html`
**Lines**: ~440-520
```html
<h3>Distribution & Wholesale</h3>  <!-- Change title -->
<p>Expert distribution...</p>      <!-- Change description -->
```

### Projects
**File**: `index.html`
**Lines**: ~550-700
```html
<h3 class="text-2xl font-bold">Modern Distribution Hub</h3>
<p class="text-sm text-secondary font-semibold mb-3">Distribution & Wholesale</p>
<p class="text-gray-600">Established a state-of-the-art...</p>
```

### Testimonials
**File**: `index.html`
**Lines**: ~800-950
```html
<p class="text-lg md:text-xl text-light/90">
    "N-FAITH GROUP transformed..."
</p>
<h4 class="font-bold text-white">Aminu Boateng</h4>
<p class="text-light/70 text-sm">CEO, FastTrack Retail Ltd.</p>
```

### Statistics
**File**: `index.html`
**Lines**: ~370-390
```html
<div class="text-6xl font-bold text-secondary" data-target="20">0</div>
<!-- Change data-target value -->
```

---

## 🎯 Interactive Element IDs & Selectors

### Useful CSS Selectors
```css
.hero-slider              /* Hero section */
.slide                    /* Individual slides */
.service-card            /* Service cards */
.project-card            /* Project cards */
.testimonial-item        /* Testimonials */
.stat-counter            /* Statistics */
.industry-card           /* Industry cards */
.carousel-prev/next      /* Carousel buttons */
.slider-dot              /* Slider indicators */
```

### JavaScript Query Examples
```javascript
// Get all service cards
document.querySelectorAll('.service-card')

// Get current slide
document.querySelector('.slide.active')

// Get carousel dots
document.querySelectorAll('.carousel-dot')
```

---

## 🐛 Common Customization Issues & Solutions

### Carousels Not Moving
**Issue**: Carousel navigation doesn't work
**Solution**: 
1. Check if button IDs match selectors
2. Verify GSAP is loaded (check console)
3. Ensure `.projects-track` or `.testimonial-track` exist

### Animations Not Playing
**Issue**: Scroll animations don't trigger
**Solution**:
1. Check if ScrollTrigger plugin is loaded
2. Verify element selectors exist
3. Clear browser cache and reload

### Alignment Issues
**Issue**: Cards or text misaligned
**Solution**:
1. Use Firefox DevTools to inspect
2. Check grid/flex settings
3. Verify padding and margins

### Color Not Changing
**Issue**: Color customization doesn't work
**Solution**:
1. Ensure Tailwind config is updated
2. Clear browser cache
3. Hard reload (Ctrl+Shift+R)

---

## 📊 Performance Tuning

### Optimize Image Loading
```html
<!-- Add lazy loading -->
<img src="image.jpg" loading="lazy" alt="Description">

<!-- Add dimensions to prevent layout shift -->
<img src="image.jpg" width="600" height="400" alt="Description">
```

### Minimize GSAP Animations
```javascript
// Use CSS transitions when possible instead of GSAP
// Only use GSAP for complex animations

/* Instead of GSAP for simple fade: */
.fade-in {
    animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
```

### Reduce Animation Durations
- Lower GSAP duration from 0.6s to 0.3s
- Reduce slideInterval from 6000ms to 4000ms
- Use shorter CSS transition durations

---

## 🔐 SEO Meta Tags

### In `<head>` section:
```html
<meta name="description" content="N-FAITH GROUP - Distribution, Logistics & Property Management">
<meta name="keywords" content="distribution, logistics, transportation, property management">
<meta name="author" content="N-FAITH GROUP">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- Open Graph for social sharing -->
<meta property="og:title" content="N-FAITH GROUP">
<meta property="og:description" content="Leading provider of distribution, logistics & services">
<meta property="og:image" content="path/to/image.jpg">
<meta property="og:url" content="https://nfaithgroup.com">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="N-FAITH GROUP">
<meta name="twitter:description" content="Distribution, Logistics & Property">
<meta name="twitter:image" content="path/to/image.jpg">
```

---

## 📞 Mobile Menu Customization

### Toggle Mobile Menu
```javascript
document.getElementById('mobile-menu-button').addEventListener('click', function() {
    mobileMenu.classList.toggle('open');
});
```

### Close Menu on Link Click
Already implemented - automatic on mobile link click

### Add More Mobile Menu Items
Edit in HTML around line 200:
```html
<div id="mobile-menu" class="mobile-menu">
    <!-- Add new links here -->
</div>
```

---

## 🎪 Button Styling

### Primary Button (Gold Background)
```html
<a class="px-10 py-4 bg-secondary text-primary font-bold">
    Button Text
</a>
```

### Secondary Button (Border)
```html
<a class="px-10 py-4 border-2 border-white text-white hover:bg-white">
    Button Text
</a>
```

### Change Button Colors
- `bg-secondary` → change background
- `text-primary` → change text color
- `border-white` → change border color

---

## 📐 Grid Layout Customization

### Service Cards Grid
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    <!-- 1 col mobile, 2 tablet, 3 desktop -->
</div>
```

### Change to Different Layout
```html
<!-- 4 columns on desktop -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

<!-- Full width single column -->
<div class="grid grid-cols-1">

<!-- 2-3-4 layout -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
```

---

## ⏱️ Animation Delays

### Staggered Animation
```javascript
delay: i * 0.1  // 0.1s between each item
// Change 0.1 to 0.2 for slower stagger
// Change 0.1 to 0.05 for faster stagger
```

### Initial Delay
```javascript
delay: 0.5  // Wait 0.5s before starting
```

---

## 🎬 Video Integration (Optional)

### Add Video to Hero
Replace image with video:
```html
<video autoplay muted loop class="w-full h-full object-cover">
    <source src="hero-video.mp4" type="video/mp4">
</video>
```

---

## 📖 Useful GSAP Resources

- [GSAP Docs](https://greensock.com/docs/)
- [Easing Visual Reference](https://greensock.com/gsap-easing-visual-guide)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Tween Examples](https://codepen.io/collection/DxZbdO)

---

**Last Updated**: November 3, 2025  
**Easy Reference for Common Tasks**
