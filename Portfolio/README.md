# Raj Ajmera - Portfolio Website

A modern, animated, and fully responsive portfolio website built with React and Tailwind CSS.

## Features

- 🎨 Modern design with gradient backgrounds and animations
- 📱 Fully responsive for desktop and mobile
- ⚡ Smooth scrolling and section highlighting
- 🎭 Framer Motion animations throughout
- 📧 Contact form with EmailJS integration
- 🍔 Animated hamburger menu for mobile
- 🎯 Interactive skill cards and project showcases

## Sections

- **Hero**: Animated introduction with particle background
- **About**: Personal information with animated profile section
- **Education**: Timeline format education history
- **Skills**: Interactive skill cards with progress bars
- **Experience**: Work experience with technology tags
- **Projects**: Detailed project showcases with hover effects
- **Achievements**: Animated achievement badges
- **Contact**: Contact form and information

## Technologies Used

- React 18
- Tailwind CSS
- Framer Motion
- EmailJS
- React Intersection Observer

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## EmailJS Setup

To enable the contact form:

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Replace the placeholders in `src/components/Contact.js`:
   - `YOUR_SERVICE_ID`
   - `YOUR_TEMPLATE_ID`
   - `YOUR_PUBLIC_KEY`

## Deployment to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

   Or simply connect your GitHub repository to Vercel for automatic deployments.

## Customization

- **Colors**: Modify the color scheme in `tailwind.config.js`
- **Content**: Update personal information in each component
- **Animations**: Adjust Framer Motion animations in component files
- **Styling**: Customize styles using Tailwind CSS classes

## Performance Optimizations

- Lazy loading with React Intersection Observer
- Optimized animations with Framer Motion
- Responsive images and layouts
- Minimal bundle size with tree shaking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by Raj Ajmera