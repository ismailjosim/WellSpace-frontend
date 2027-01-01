import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Award, Building2, Globe, HandHeart, Heart, Users } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-static";

const ngoCategories = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Medical camps and community health education.",
    badge: "Planned Category",
  },
  {
    icon: HandHeart,
    title: "Patient Support",
    description: "Guidance and aid programs for eligible patients.",
    badge: "Planned Category",
  },
  {
    icon: Users,
    title: "Community Health",
    description: "Outreach initiatives in underserved areas.",
    badge: "Planned Category",
  },
  {
    icon: Building2,
    title: "Medical Facilities",
    description: "Directory concepts for community clinics.",
    badge: "Planned Category",
  },
  {
    icon: Award,
    title: "Medical Research",
    description: "Highlighting public health research groups.",
    badge: "Planned Category",
  },
  {
    icon: Globe,
    title: "International Aid",
    description: "Listing global health initiatives operating locally.",
    badge: "Planned Category",
  },
];

export default function NGOsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <Badge className="mb-4" variant="outline">
          Demo Preview · Planned Feature
        </Badge>
        <h1 className="text-4xl font-bold text-primary mb-4">
          Healthcare NGOs & Organizations
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Concept preview for connecting patients with healthcare NGOs. No live
          partner directory is connected yet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {ngoCategories.map((category) => {
          const Icon = category.icon;
          return (
            <Card
              key={category.title}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary">{category.badge}</Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-primary/5 border-primary/20 mb-12">
        <CardContent className="p-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">
              How The NGO Network Will Help
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Find Support",
                "Get Assistance",
                "Join Programs",
                "Make a Difference",
              ].map((step, index) => (
                <div key={step} className="flex gap-3">
                  <div className="shrink-0 w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{step}</h3>
                    <p className="text-sm text-muted-foreground">
                      Discover community support resources and healthcare access
                      programs.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-linear-to-br from-primary/10 to-secondary/10 border-primary/20">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Partner With Us</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Healthcare NGOs will be able to register and reach more people
            through WellSpace.
          </p>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact">Contact About Partnerships</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
