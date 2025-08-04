import { Header } from '@/components/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Code, Palette, Zap, Shield } from 'lucide-react'

export default function About() {
  const technologies = [
    { name: 'Next.js 14', category: 'Framework' },
    { name: 'React 18', category: 'Library' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Tailwind CSS', category: 'Styling' },
    { name: 'Lucide Icons', category: 'Icons' },
  ]

  const features = [
    {
      icon: <Code className="h-6 w-6" />,
      title: 'Modern Stack',
      description: 'Built with the latest technologies for optimal performance and developer experience.'
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Fast Performance',
      description: 'Optimized for speed with Next.js App Router and React Server Components.'
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: 'Beautiful Design',
      description: 'Clean, modern UI with Tailwind CSS and responsive design principles.'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Type Safe',
      description: 'Full TypeScript support for better code quality and developer productivity.'
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About This Project
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive sample application demonstrating modern React development 
            with Next.js, showcasing best practices and beautiful UI components.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technologies */}
        <Card className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Technologies Used</CardTitle>
            <CardDescription>
              This project leverages modern web technologies and best practices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Badge variant="secondary">{tech.name}</Badge>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {tech.category}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}