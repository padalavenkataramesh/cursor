import { ArrowRight, Github, Globe, Zap } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Header } from '@/components/header'
import { FeatureCard } from '@/components/feature-card'

export default function Home() {
  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Fast & Modern",
      description: "Built with Next.js 14 and React 18 for optimal performance"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Responsive Design",
      description: "Beautiful UI that works perfectly on all devices"
    },
    {
      icon: <Github className="h-6 w-6" />,
      title: "Open Source",
      description: "Free to use and modify for your own projects"
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <Header />
      
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Next.js
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          A modern React application showcasing the power of Next.js with TypeScript, 
          Tailwind CSS, and beautiful UI components.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg">
            View on GitHub
            <Github className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Features
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <Card className="p-8 text-center bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to build something amazing?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            This sample app demonstrates modern React patterns with Next.js. 
            Explore the code and start building your own application.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/about">
              <Button>Learn More</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">Contact Us</Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  )
}