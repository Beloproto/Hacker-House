import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function Application() {
  const requirements = [
    "2+ years of programming experience",
    "Experience with JavaScript/TypeScript",
    "Basic understanding of blockchain concepts",
    "Passion for decentralized technology",
    "Ability to commit full-time for 12 weeks",
    "Strong communication and collaboration skills"
  ];

  const process = [
    {
      step: "01",
      title: "Submit Application",
      description: "Complete our application form with your background, projects, and motivation."
    },
    {
      step: "02", 
      title: "Technical Challenge",
      description: "Complete a take-home coding challenge to demonstrate your skills."
    },
    {
      step: "03",
      title: "Interview Round",
      description: "Video interview with our team to discuss your experience and goals."
    },
    {
      step: "04",
      title: "Final Decision",
      description: "Receive notification within 2 weeks and prepare for the program."
    }
  ];

  return (
    <section className="py-20 bg-accent/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">
            Ready to Apply?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join the next cohort of Web3 builders. Applications are rolling and spots fill up quickly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl mb-6">Requirements</h3>
            <div className="space-y-3">
              {requirements.map((requirement, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>{requirement}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-card border border-border rounded-lg">
              <h4 className="text-lg mb-3">Program Details</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div><strong>Duration:</strong> 12 weeks (full-time)</div>
                <div><strong>Location:</strong> San Francisco, CA</div>
                <div><strong>Start Date:</strong> March 15, 2025</div>
                <div><strong>Cohort Size:</strong> 50 builders</div>
                <div><strong>Application Deadline:</strong> February 15, 2025</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl mb-6">Application Process</h3>
            <div className="space-y-6">
              {process.map((item, index) => (
                <div key={index} className="flex space-x-4">
                  <div className="flex-shrink-0">
                    <Badge variant="outline" className="w-10 h-10 rounded-full flex items-center justify-center p-0">
                      {item.step}
                    </Badge>
                  </div>
                  <div>
                    <h4 className="text-lg mb-2">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" className="px-12 py-4 text-lg">
            Start Your Application
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Questions? Email us at apply@web3hackerhouse.com
          </p>
        </div>
      </div>
    </section>
  );
}