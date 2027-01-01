import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Activity,
  Bone,
  Brain,
  FileText,
  Heart,
  Microscope,
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-static";

const services = [
  {
    icon: Activity,
    title: "Blood Tests",
    description: "CBC, lipid profile, and glucose screening panels.",
    badge: "Planned Module",
  },
  {
    icon: Heart,
    title: "Cardiac Tests",
    description: "ECG, echocardiography, and cardiac marker bookings.",
    badge: "Planned Module",
  },
  {
    icon: Brain,
    title: "Imaging",
    description: "X-ray, MRI, CT scan, and ultrasound referrals.",
    badge: "Planned Module",
  },
  {
    icon: Microscope,
    title: "Pathology",
    description: "Urine, stool, culture, and lab pathology workflows.",
    badge: "Planned Module",
  },
  {
    icon: Bone,
    title: "Radiology",
    description: "Bone density and specialized diagnostic imaging.",
    badge: "Planned Module",
  },
  {
    icon: FileText,
    title: "Health Packages",
    description: "Bundled preventive screening checklists.",
    badge: "Planned Module",
  },
];

const plannedHighlights = [
  {
    title: "Partner Lab Directory",
    desc: "Compare participating diagnostic centers by location and test category.",
  },
  {
    title: "Sample Collection Scheduling",
    desc: "Request clinic drop-in or home collection time slots directly online.",
  },
  {
    title: "Dashboard Report Storage",
    desc: "Attach completed PDF lab results to patient records for doctor review.",
  },
  {
    title: "Upfront BDT Pricing",
    desc: "Display clear package pricing before any booking is confirmed.",
  },
];

export default function DiagnosticsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <Badge className="mb-4" variant="outline">
          Demo Preview · Planned Feature
        </Badge>
        <h1 className="text-4xl font-bold text-primary mb-4">
          Diagnostic Services
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Preview of the planned diagnostic booking workflow. Online lab booking
          is not yet enabled in this demo build.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card
              key={service.title}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary">{service.badge}</Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-primary/5 border-primary/20 mb-12">
        <CardContent className="p-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Planned Diagnostics Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {plannedHighlights.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="shrink-0 w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button size="lg" asChild>
          <Link href="/health-plans">View Health Plans</Link>
        </Button>
      </div>
    </div>
  );
}
