"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Shield, 
  Users, 
  MapPin, 
  Award, 
  CheckCircle, 
  Star,
  Building2,
  TestTube,
  Globe
} from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      icon: Shield,
      title: "NABL Accredited",
      description: "All labs are NABL accredited and follow international standards"
    },
    {
      icon: Users,
      title: "Expert Network",
      description: "Connect with qualified testing professionals across India"
    },
    {
      icon: MapPin,
      title: "Location Based",
      description: "Find labs near you with distance-based search results"
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "Verified labs with proven track records and certifications"
    }
  ];

  const stats = [
    { label: "NABL Accredited Labs", value: "9000+" },
    { label: "Test Methods", value: "1000+" },
    { label: "Cities Covered", value: "200+" },
    { label: "Happy Customers", value: "10,000+" }
  ];

  const certifications = [
    "NABL (National Accreditation Board for Testing and Calibration Laboratories)",
    "ISO 17025 (General requirements for the competence of testing and calibration laboratories)",
    "BIS (Bureau of Indian Standards)",
    "A2LA (American Association for Laboratory Accreditation)"
  ];

  return (
    <MainLayout>
      <div className="container py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            About <span className="text-primary">LabFind</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We connect you with the best NABL accredited laboratories across India, 
            making it easy to find the right testing facility for your hardware and 
            electrical components.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 rounded-lg bg-primary/10 w-fit">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <Card className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Our Impact</h2>
              <p className="text-muted-foreground">
                Numbers that speak for our commitment to quality
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="h-6 w-6 mr-2 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To simplify the process of finding reliable, accredited testing laboratories 
                for hardware and electrical components, ensuring quality and compliance 
                for businesses and individuals across India.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TestTube className="h-6 w-6 mr-2 text-primary" />
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To become India's leading platform for laboratory discovery, connecting 
                the testing ecosystem and promoting quality standards in manufacturing 
                and product development.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-16"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Quality Standards</CardTitle>
              <CardDescription className="text-center">
                We ensure all our partner laboratories meet the highest international standards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-center"
        >
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to Find Your Lab?</CardTitle>
              <CardDescription className="text-lg">
                Join thousands of satisfied customers who trust LabFind for their testing needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  <Globe className="mr-2 h-4 w-4" />
                  Start Searching
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  );
}
