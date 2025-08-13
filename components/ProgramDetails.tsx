import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function ProgramDetails() {
  const tracks = [
    {
      title: "DeFi Track",
      description: "Build the next generation of decentralized finance applications",
      technologies: ["Solidity", "Uniswap", "Compound", "AAVE", "Chainlink"],
      color: "bg-blue-500/10 border-blue-500/20"
    },
    {
      title: "NFT & Gaming Track",
      description: "Create innovative NFT marketplaces and blockchain gaming experiences",
      technologies: ["ERC-721", "ERC-1155", "IPFS", "Unity", "Three.js"],
      color: "bg-purple-500/10 border-purple-500/20"
    },
    {
      title: "Infrastructure Track",
      description: "Develop core blockchain infrastructure and developer tools",
      technologies: ["Ethereum", "Polygon", "Arbitrum", "Node.js", "Rust"],
      color: "bg-green-500/10 border-green-500/20"
    }
  ];

  const included = [
    "🏠 Accommodation in premium co-living space",
    "🍽️ All meals and premium snacks provided",
    "💻 Access to high-end development hardware",
    "🔗 Direct access to leading Web3 APIs and tools",
    "🎓 Weekly workshops and technical sessions",
    "🤝 1:1 mentorship sessions with industry experts",
    "🌍 Networking events with investors and founders",
    "💰 Up to $50K in grants and prizes available"
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">
            Program Structure
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your specialization track and immerse yourself in hands-on building with like-minded developers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {tracks.map((track, index) => (
            <Card key={index} className={`relative overflow-hidden ${track.color}`}>
              <CardHeader>
                <CardTitle className="text-xl mb-2">{track.title}</CardTitle>
                <CardDescription className="text-base">
                  {track.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {track.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card border border-border rounded-lg p-8">
          <h3 className="text-2xl mb-6 text-center">What's Included</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {included.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <span className="text-lg">{item.split(' ')[0]}</span>
                <span>{item.split(' ').slice(1).join(' ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}