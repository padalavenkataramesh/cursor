# Next.js React Sample Application

A modern, beautiful React application built with Next.js 14, TypeScript, and Tailwind CSS. This sample project demonstrates best practices for building scalable web applications with the latest technologies.

## 🚀 Features

- **Next.js 14** with App Router for optimal performance
- **React 18** with modern hooks and patterns
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** for rapid UI development
- **Responsive Design** that works on all devices
- **Modern UI Components** with glass morphism effects
- **Dark Mode Support** (CSS variables ready)
- **Beautiful Icons** with Lucide React
- **Form Handling** with client-side validation

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **UI Components:** Custom components with Radix-style patterns
- **Font:** Inter (Google Fonts)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nextjs-react-sample
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # UI components
│   │   ├── button.tsx    # Button component
│   │   ├── card.tsx      # Card component
│   │   ├── input.tsx     # Input component
│   │   ├── label.tsx     # Label component
│   │   ├── textarea.tsx  # Textarea component
│   │   └── badge.tsx     # Badge component
│   ├── header.tsx        # Navigation header
│   └── feature-card.tsx  # Feature card component
```

## 🎨 Design System

The application uses a modern design system with:

- **Color Palette:** Blue and purple gradients with neutral grays
- **Typography:** Inter font family for clean, readable text
- **Spacing:** Consistent spacing scale using Tailwind CSS
- **Components:** Reusable UI components with consistent styling
- **Effects:** Glass morphism and backdrop blur for modern aesthetics

## 📱 Pages

- **Home (`/`):** Landing page with hero section, features, and call-to-action
- **About (`/about`):** Information about the project and technologies used
- **Contact (`/contact`):** Contact form with multiple contact methods

## 🔧 Customization

### Adding New Pages

1. Create a new folder in `src/app/`
2. Add a `page.tsx` file with your component
3. Update navigation in `src/components/header.tsx`

### Styling

The project uses Tailwind CSS with custom CSS variables for theming. You can:

- Modify colors in `src/app/globals.css`
- Update the Tailwind config in `tailwind.config.js`
- Add new components in `src/components/ui/`

### Components

All UI components follow a consistent pattern:
- TypeScript interfaces for props
- Forward refs for proper DOM access
- Tailwind CSS for styling
- Variant support using class-variance-authority

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📄 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS team for the utility-first CSS framework
- Lucide team for the beautiful icons
- Vercel for the deployment platform

---

Built with ❤️ using Next.js and React
