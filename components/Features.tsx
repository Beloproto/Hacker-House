import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Features() {
  const features = [
    {
      icon: "🏗️",
      title: "Build Real Projects",
      description: "Work on production-ready dApps, DeFi protocols, and NFT platforms that solve real-world problems."
    },
    {
      icon: "🤝",
      title: "Expert Mentorship",
      description: "Learn from industry leaders, successful founders, and core contributors to major Web3 protocols."
    },
    {
      icon: "🌐",
      title: "Global Network",
      description: "Connect with builders, investors, and innovators from the world's leading Web3 companies."
    },
    {
      icon: "💡",
      title: "Innovation Lab",
      description: "Access cutting-edge tools, resources, and infrastructure to bring your ideas to life."
    },
    {
      icon: "🚀",
      title: "Demo Day",
      description: "Pitch your projects to top VCs, accelerators, and Web3 companies for potential funding and partnerships."
    },
    {
      icon: "🎯",
      title: "Career Opportunities",
      description: "Direct pathway to opportunities at leading Web3 companies and startups in our network."
    }
  ];

  return (
    <section className="py-20 bg-accent/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">
            Why Choose Our Hacker House?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide everything you need to accelerate your Web3 journey and build 
            meaningful connections in the blockchain ecosystem.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 hover:border-border transition-colors">
              <CardHeader>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}