// Features Component
// Generated: 2025-08-28T10:15:57.992Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.2

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Shield, 
  Truck, 
  Award, 
  Clock, 
  Users, 
  Sparkles,
  Heart,
  RefreshCw,
  Star
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: "Premium Materials",
      description: "Crafted from the finest genuine leather and advanced comfort materials for lasting durability.",
      badge: "Quality"
    },
    {
      icon: Heart,
      title: "All-Day Comfort",
      description: "Advanced cushioning technology and ergonomic design keep you comfortable from 9 to 5.",
      badge: "Comfort"
    },
    {
      icon: Sparkles,
      title: "Professional Style",
      description: "Elegant designs that complement your professional wardrobe and boost your confidence.",
      badge: "Style"
    },
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Complimentary shipping on all orders with fast, secure delivery to your door.",
      badge: "Delivery"
    },
    {
      icon: RefreshCw,
      title: "Easy Returns",
      description: "30-day hassle-free returns and exchanges to ensure the perfect fit every time.",
      badge: "Service"
    },
    {
      icon: Award,
      title: "Expert Craftsmanship",
      description: "Handcrafted by skilled artisans with decades of experience in premium footwear.",
      badge: "Craftsmanship"
    },
    {
      icon: Users,
      title: "Trusted by Professionals",
      description: "Worn by executives, lawyers, consultants, and professionals across industries.",
      badge: "Trust"
    },
    {
      icon: Clock,
      title: "Quick Delivery",
      description: "Fast processing and shipping so you can step into success without delay.",
      badge: "Speed"
    },
    {
      icon: Star,
      title: "Size Guarantee",
      description: "Our fit specialists ensure you get the perfect size for maximum comfort and style.",
      badge: "Fit"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Why Choose ProStep
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Excellence in Every
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Professional Step
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover why thousands of professionals trust ProStep Footwear for their most important 
            meetings, presentations, and career moments.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to elevate your professional style?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Browse Collection
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Schedule Fitting
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}