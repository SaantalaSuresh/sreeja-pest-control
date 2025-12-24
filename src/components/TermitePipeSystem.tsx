import { 
  Droplets, 
  Shield, 
  Clock, 
  CheckCircle2, 
  Layers, 
  Building, 
  Wrench,
  Leaf,
  ArrowRight,
  Phone,
  MessageCircle,
  PipetteIcon,
  CircleDot,
  Home,
  Timer,
  RefreshCw,
  Gauge
} from "lucide-react";
import { Button } from "./ui/button";
import reticulationSystemImage from "@/assets/porous_pip.jpeg";
import reticulationInstallationImage from "@/assets/porous_pip.jpeg";

const TermitePipeSystem = () => {
  const howItWorks = [
    {
      icon: Layers,
      title: "Pipe Network Installation",
      description: "A network of specially designed porous pipes is installed beneath the foundation and along the perimeter of the building."
    },
    {
      icon: Droplets,
      title: "Chemical Distribution",
      description: "Termiticide is injected through the pipes, spreading evenly through the soil via thousands of micro-pores."
    },
    {
      icon: Shield,
      title: "Protective Barrier",
      description: "The chemical creates an invisible barrier that prevents termites from entering the building structure."
    },
    {
      icon: RefreshCw,
      title: "Easy Refilling",
      description: "The system can be refilled periodically from outside the building without any drilling or disturbance."
    }
  ];

  const installationSteps = [
    "Site survey and measurement of the building foundation",
    "Laying of porous pipes along the perimeter and under the foundation",
    "Connection of pipes to refilling points outside the building",
    "Pressure testing to ensure proper flow and distribution",
    "Initial charging with termiticide chemical",
    "Sealing and finishing of installation points"
  ];

  const advantages = [
    { icon: CheckCircle2, text: "No drilling required after installation" },
    { icon: Droplets, text: "Even and uniform chemical distribution" },
    { icon: Clock, text: "Long service life of 30-35 years" },
    { icon: Home, text: "Easy refilling from outside the building" },
    { icon: Leaf, text: "Eco-friendly and safe for residents" },
    { icon: Shield, text: "Complete protection for entire building" },
    { icon: Timer, text: "Quick and hassle-free maintenance" },
    { icon: Gauge, text: "Cost-effective long-term solution" }
  ];

  const porousVsPVC = [
    {
      feature: "Chemical Distribution",
      porous: "Even distribution through micro-pores",
      pvc: "Limited distribution from drill holes only"
    },
    {
      feature: "Coverage Area",
      porous: "360° coverage around the pipe",
      pvc: "Point-based coverage at drill points"
    },
    {
      feature: "Clogging Risk",
      porous: "Low - self-cleaning micro-pores",
      pvc: "High - drill holes can get blocked"
    },
    {
      feature: "Chemical Wastage",
      porous: "Minimal - controlled release",
      pvc: "Higher - uneven distribution"
    },
    {
      feature: "Effectiveness",
      porous: "Highly effective barrier",
      pvc: "Moderate effectiveness"
    }
  ];

  return (
    <section id="reticulation-system" className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Advanced Technology
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Anti-Termite Reticulation System
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
            The Anti-Termite Reticulation System is a modern, scientific method of termite prevention 
            that uses a network of specially designed porous pipes installed beneath your building's 
            foundation. This system allows for easy distribution and periodic refilling of termite 
            control chemicals, providing long-lasting protection without any disturbance to your property.
          </p>
          <img 
            src={reticulationInstallationImage} 
            alt="Anti-termite reticulation pipes being installed at building foundation" 
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-elegant"
          />
        </div>

        {/* What is Reticulation System */}
        <div className="bg-card rounded-2xl shadow-elegant p-6 md:p-10 mb-12 border border-border/50">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <PipetteIcon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                  What is Anti-Termite Reticulation System?
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Anti-Termite Reticulation System, also known as the Pipe Reticulation System, is an 
                advanced pre-construction termite management solution. It consists of a network of 
                interconnected porous pipes that are strategically installed beneath the building's 
                foundation and along its perimeter during the construction phase.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                These specialized pipes have thousands of tiny micro-pores that allow termiticide 
                chemicals to seep out slowly and evenly into the surrounding soil. This creates a 
                continuous chemical barrier that prevents termites from entering the building structure.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The system is designed for easy maintenance - chemicals can be refilled periodically 
                through external access points without any drilling, digging, or disturbance to the 
                building or its occupants.
              </p>
            </div>
            <div className="flex-shrink-0 lg:w-1/2">
              <img 
                src={reticulationSystemImage} 
                alt="Anti-Termite Reticulation System diagram showing porous pipes installed in foundation for termite protection" 
                className="w-full h-auto rounded-2xl shadow-elegant"
              />
            </div>
          </div>
        </div>

        {/* How the System Works */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground text-center mb-8">
            How the System Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 shadow-soft border border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground font-bold">
                    {index + 1}
                  </div>
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{step.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Installation Process */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-6 md:p-10 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Wrench className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
              Installation Process
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {installationSteps.map((step, index) => (
              <div key={index} className="flex items-start gap-4 bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border/30">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-foreground">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chemical Used & Maintenance - Two Column */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Chemical Used */}
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft border border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Droplets className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                Chemical Used
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use government-approved, eco-friendly termiticides that are safe for humans, 
              pets, and the environment. The chemicals used include:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground"><strong>Chlorpyrifos 20% EC</strong> - Highly effective soil treatment chemical</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground"><strong>Imidacloprid</strong> - Modern, low-odor termiticide</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground"><strong>Bifenthrin</strong> - Long-lasting protection formula</span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground mt-4 italic">
              * All chemicals are IS certified and approved by Central Insecticides Board
            </p>
          </div>

          {/* Refilling & Maintenance */}
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft border border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center">
                <RefreshCw className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                Refilling & Maintenance
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              One of the biggest advantages of the reticulation system is its easy maintenance:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CircleDot className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Refilling recommended every 3-5 years for optimal protection</span>
              </li>
              <li className="flex items-start gap-3">
                <CircleDot className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">No drilling or structural disturbance required</span>
              </li>
              <li className="flex items-start gap-3">
                <CircleDot className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Quick refilling process - completed within hours</span>
              </li>
              <li className="flex items-start gap-3">
                <CircleDot className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">External access points for convenient service</span>
              </li>
              <li className="flex items-start gap-3">
                <CircleDot className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">Annual inspection recommended for early detection</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Advantages */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground text-center mb-8">
            Key Advantages
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {advantages.map((advantage, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 bg-card rounded-xl p-4 shadow-soft border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <advantage.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground font-medium">{advantage.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Porous Pipes Are Better Than PVC */}
        <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 rounded-2xl p-6 md:p-10 mb-12">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground text-center mb-8">
            Why Porous Pipes Are Better Than PVC Pipes
          </h3>
          
        </div>

        {/* Highlight Box */}
       <div className="bg-gradient-primary rounded-2xl p-6 md:p-10 mb-12 shadow-glow">
  <div className="flex flex-col lg:flex-row items-center gap-6 text-center lg:text-left">
    
    <div className="w-20 h-20 rounded-full bg-black/30 flex items-center justify-center flex-shrink-0">
      <Clock className="w-10 h-10 text-white" />
    </div>

    {/* TEXT BACK */}
    <div className="bg-black/40 backdrop-blur-md rounded-xl p-5">
      <h4 className="text-2xl md:text-3xl font-bold text-white mb-2">
        30–35 Years of Protection
      </h4>
      <p className="text-white/90 text-lg leading-relaxed">
        Our Anti-Termite Reticulation System provides long-lasting protection.
        With proper maintenance and periodic refilling, it protects your
        building for 30–35 years.
      </p>
    </div>

  </div>
</div>


        {/* Call to Action */}
        <div className="text-center bg-card rounded-2xl p-8 md:p-12 shadow-elegant border border-border/50">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
            Protect Your Home from Termites
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Don't wait for termites to damage your property. Get professional anti-termite reticulation 
            system installation before or during construction for complete peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cta" size="xl" asChild>
              <a href="tel:9885271305" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Contact Us for Anti-Termite Treatment
              </a>
            </Button>
            <Button variant="whatsapp" size="xl" asChild>
              <a 
                href="https://wa.me/919885271305?text=Hi,%20I%20am%20interested%20in%20Anti-Termite%20Reticulation%20System.%20Please%20provide%20more%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermitePipeSystem;


// export default TermitePipeSystem;