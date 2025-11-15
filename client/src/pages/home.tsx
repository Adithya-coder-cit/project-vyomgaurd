import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronRight, Navigation, Radio, Cpu, Target, Shield, Zap, Send, Crosshair, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { SiLinkedin, SiX, SiGithub } from "react-icons/si";

const GridBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  </div>
);

const ScanLines = () => (
  <>
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-60"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.6 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent shadow-[0_0_8px_rgba(255,123,0,0.5)]"
        initial={{ top: "0%" }}
        animate={{ top: "100%" }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 1,
        }}
      />
    </motion.div>
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <motion.div
        className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-primary/40 to-transparent"
        initial={{ left: "0%" }}
        animate={{ left: "100%" }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 2,
        }}
      />
    </motion.div>
  </>
);

const HUDCorners = ({ className = "" }: { className?: string }) => (
  <div className={className}>
    <div className="absolute top-4 left-4 md:top-8 md:left-8 w-8 h-8 md:w-12 md:h-12 border-t-2 border-l-2 border-primary/60" />
    <div className="absolute top-4 right-4 md:top-8 md:right-8 w-8 h-8 md:w-12 md:h-12 border-t-2 border-r-2 border-primary/60" />
    <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-8 h-8 md:w-12 md:h-12 border-b-2 border-l-2 border-primary/60" />
    <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 w-8 h-8 md:w-12 md:h-12 border-b-2 border-r-2 border-primary/60" />
  </div>
);

const DroneSilhouette = () => (
  <motion.svg
    viewBox="0 0 800 600"
    className="w-full h-full max-w-4xl mx-auto"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 0.3, scale: 1 }}
    transition={{ duration: 2 }}
  >
    <motion.g
      initial={{ rotate: 0 }}
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "center" }}
    >
      <circle cx="400" cy="300" r="250" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <circle cx="400" cy="300" r="200" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      <circle cx="400" cy="300" r="150" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="150" y1="300" x2="650" y2="300" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <line x1="400" y1="50" x2="400" y2="550" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 400 + Math.cos(rad) * 50;
        const y1 = 300 + Math.sin(rad) * 50;
        const x2 = 400 + Math.cos(rad) * 150;
        const y2 = 300 + Math.sin(rad) * 150;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
          />
        );
      })}
    </motion.g>
    
    <g>
      <rect x="350" y="250" width="100" height="100" fill="currentColor" opacity="0.2" />
      <rect x="320" y="280" width="160" height="40" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      
      <motion.circle
        cx="280" cy="220" r="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.circle
        cx="520" cy="220" r="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
      />
      <motion.circle
        cx="280" cy="380" r="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
      />
      <motion.circle
        cx="520" cy="380" r="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
      />
      
      <line x1="280" y1="220" x2="350" y2="270" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <line x1="520" y1="220" x2="450" y2="270" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <line x1="280" y1="380" x2="350" y2="330" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <line x1="520" y1="380" x2="450" y2="330" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </g>
    
    <motion.g
      animate={{ opacity: [0.5, 0.9, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <circle cx="400" cy="300" r="8" fill="currentColor" opacity="0.8" />
      <circle cx="400" cy="300" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
    </motion.g>
  </motion.svg>
);

const RadarAnimation = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute inset-0 border border-primary/20 rounded-full"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1.5, opacity: [0, 0.5, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: i * 0.8,
          ease: "easeOut",
        }}
      />
    ))}
    
    <motion.div
      className="absolute w-full h-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
    >
      <div className="absolute top-1/2 left-1/2 w-1/2 h-[2px] bg-gradient-to-r from-primary/60 to-transparent origin-left -translate-y-1/2" />
    </motion.div>
    
    <div className="absolute inset-0 flex items-center justify-center">
      <Crosshair className="w-16 h-16 md:w-24 md:h-24 text-primary/40" />
    </div>
  </div>
);

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.85]);
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, -100]);
  const { toast } = useToast();
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");
  const statusTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  const aboutRef = useRef(null);
  const capabilitiesRef = useRef(null);
  const highlightsRef = useRef(null);
  const aboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  const capabilitiesInView = useInView(capabilitiesRef, { once: true, margin: "-100px" });
  const highlightsInView = useInView(highlightsRef, { once: true, margin: "-100px" });

  useEffect(() => {
    return () => {
      if (statusTimeoutRef.current) {
        clearTimeout(statusTimeoutRef.current);
      }
    };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: (data: InsertContactSubmission) =>
      apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      if (statusTimeoutRef.current) {
        clearTimeout(statusTimeoutRef.current);
      }
      setSubmissionStatus("success");
      toast({
        title: "Message sent successfully",
        description: "We'll get back to you soon.",
      });
      statusTimeoutRef.current = setTimeout(() => {
        setSubmissionStatus("idle");
        reset();
        statusTimeoutRef.current = null;
      }, 5000);
    },
    onError: () => {
      if (statusTimeoutRef.current) {
        clearTimeout(statusTimeoutRef.current);
      }
      setSubmissionStatus("error");
      toast({
        title: "Failed to send message",
        description: "Please try again later.",
        variant: "destructive",
      });
      statusTimeoutRef.current = setTimeout(() => {
        setSubmissionStatus("idle");
        statusTimeoutRef.current = null;
      }, 5000);
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    if (submissionStatus !== "idle" || contactMutation.isPending) {
      return;
    }
    contactMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <GridBackground />
      
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <ScanLines />
        <HUDCorners />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
          
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            <DroneSilhouette />
          </motion.div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-8"
          >
            <motion.div
              className="relative inline-block"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                className="absolute -inset-4 bg-primary/10 blur-3xl"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <h1 className="relative text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
                  VyomGarud
                </span>
              </h1>
            </motion.div>

            <motion.p
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-muted-foreground tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Precision Built for the Skies.
            </motion.p>

            <motion.p
              className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              Military-grade UAV systems engineered for tactical intelligence and autonomous operations
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              <Button
                size="lg"
                className="group relative overflow-hidden text-base md:text-lg px-6 md:px-8 py-5 md:py-6 h-auto"
                onClick={() => {
                  document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" });
                }}
                data-testid="button-explore-capabilities"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Capabilities
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 bg-primary rounded-full"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <section ref={aboutRef} className="relative py-16 sm:py-24 md:py-32 lg:py-40">
        <GridBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="relative inline-block mb-6">
                <motion.div
                  className="absolute -left-4 top-0 w-1 h-full bg-primary"
                  initial={{ height: 0 }}
                  animate={aboutInView ? { height: "100%" } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Our Mission</h2>
              </div>
              <div className="space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                <p>
                  VyomGarud engineers advanced UAV and autonomous aerial systems built for reliability, speed, and tactical intelligence.
                </p>
                <p>
                  Our mission is to elevate aerial operations with precision engineering and military-grade performance.
                </p>
                <p>
                  Every system we develop is designed to exceed expectations in the most demanding environments.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative w-full max-w-lg mx-auto lg:max-w-none aspect-square"
              initial={{ opacity: 0, x: 50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="relative w-full h-full">
                <RadarAnimation />
                
                <div className="absolute top-0 left-0 w-8 h-8 md:w-12 md:h-12 border-t-2 border-l-2 border-primary/60" />
                <div className="absolute top-0 right-0 w-8 h-8 md:w-12 md:h-12 border-t-2 border-r-2 border-primary/60" />
                <div className="absolute bottom-0 left-0 w-8 h-8 md:w-12 md:h-12 border-b-2 border-l-2 border-primary/60" />
                <div className="absolute bottom-0 right-0 w-8 h-8 md:w-12 md:h-12 border-b-2 border-r-2 border-primary/60" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="capabilities"
        ref={capabilitiesRef}
        className="relative py-16 sm:py-24 md:py-32 lg:py-40 bg-muted/30"
      >
        <GridBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={capabilitiesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Capabilities</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
              Advanced systems engineered for precision, reliability, and mission success
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
            {[
              {
                icon: Navigation,
                title: "Autonomous Navigation Systems",
                description: "Advanced pathfinding and collision avoidance with real-time environmental mapping and adaptive flight control.",
              },
              {
                icon: Radio,
                title: "Long-Range Tactical UAVs",
                description: "Extended endurance platforms with secure communication links and multi-mission payload integration capabilities.",
              },
              {
                icon: Cpu,
                title: "Real-Time Intelligence & Telemetry",
                description: "High-bandwidth data transmission with encrypted channels and comprehensive flight analytics for mission-critical operations.",
              },
              {
                icon: Target,
                title: "Mission-ready Payload Systems",
                description: "Modular payload architecture supporting diverse sensor packages and rapid reconfiguration for dynamic mission requirements.",
              },
            ].map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={capabilitiesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <Card
                  className="relative p-6 md:p-8 h-full border-card-border bg-card/50 backdrop-blur-sm hover-elevate group overflow-visible"
                  data-testid={`card-capability-${index}`}
                >
                  <motion.div
                    className="absolute inset-0 border border-primary/0 group-hover:border-primary/50 rounded-md transition-all duration-300 pointer-events-none"
                    whileHover={{ boxShadow: "0 0 20px rgba(255, 123, 0, 0.3)" }}
                  />
                  
                  <div className="relative z-10">
                    <div className="mb-6 inline-block p-3 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors">
                      <capability.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">{capability.title}</h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {capability.description}
                    </p>
                  </div>

                  <div className="absolute top-2 left-2 w-2 h-2 md:w-3 md:h-3 border-t border-l border-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-2 right-2 w-2 h-2 md:w-3 md:h-3 border-t border-r border-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 left-2 w-2 h-2 md:w-3 md:h-3 border-b border-l border-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 right-2 w-2 h-2 md:w-3 md:h-3 border-b border-r border-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={highlightsRef} className="relative py-16 sm:py-24 md:py-32 lg:py-40">
        <GridBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
            {[
              {
                icon: Shield,
                title: "Military-Grade Reliability",
                description: "Battle-tested systems built to perform in the most demanding operational environments",
              },
              {
                icon: Zap,
                title: "Precision Flight Algorithms",
                description: "Advanced control systems delivering sub-meter accuracy and exceptional stability",
              },
              {
                icon: Cpu,
                title: "Next-Gen Autonomous Tech",
                description: "AI-powered decision making with real-time adaptation and mission autonomy",
              },
            ].map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={highlightsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center group"
                data-testid={`highlight-${index}`}
              >
                <motion.div
                  className="relative inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 mb-6 rounded-full overflow-visible"
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="absolute inset-0 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors duration-300" />
                  <motion.div
                    className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/60 rounded-full transition-colors duration-300"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute -inset-2 bg-primary/0 group-hover:bg-primary/10 rounded-full blur-md transition-colors duration-300"
                  />
                  <highlight.icon className="relative z-10 w-8 h-8 md:w-10 md:h-10 text-primary" />
                </motion.div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">{highlight.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-sm mx-auto">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-24 md:py-32 lg:py-40 bg-muted/30">
        <GridBackground />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">Get in Touch</h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Ready to elevate your aerial operations? Contact us today.
              </p>
            </div>

            <Card className="p-6 md:p-8 border-card-border bg-card/50 backdrop-blur-sm">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 md:space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Name
                  </Label>
                  <Input
                    id="name"
                    {...register("name")}
                    placeholder="Your name"
                    className="bg-background border-border focus:border-primary transition-colors"
                    data-testid="input-name"
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive" data-testid="error-name">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="your.email@example.com"
                    className="bg-background border-border focus:border-primary transition-colors"
                    data-testid="input-email"
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive" data-testid="error-email">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder="Tell us about your requirements..."
                    rows={6}
                    className="bg-background border-border focus:border-primary transition-colors resize-none"
                    data-testid="input-message"
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive" data-testid="error-message">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {submissionStatus !== "idle" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex items-center gap-3 p-4 rounded-md border ${
                      submissionStatus === "success"
                        ? "bg-primary/10 border-primary/30 text-foreground"
                        : "bg-destructive/10 border-destructive/30 text-destructive"
                    }`}
                    data-testid={`status-${submissionStatus}`}
                  >
                    {submissionStatus === "success" ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <div>
                          <p className="font-semibold">Message sent successfully!</p>
                          <p className="text-sm opacity-90">We'll get back to you soon.</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold">Failed to send message</p>
                          <p className="text-sm opacity-90">Please try again later.</p>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full group"
                  disabled={contactMutation.isPending || submissionStatus !== "idle"}
                  data-testid="button-submit-contact"
                >
                  <span className="flex items-center gap-2">
                    {contactMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </span>
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </section>

      <footer className="relative border-t border-border bg-background">
        <GridBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-12">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                VyomGarud
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                Precision-engineered UAV systems for military-grade performance
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm md:text-base">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-home"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                    data-testid="link-capabilities"
                  >
                    Capabilities
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-sm md:text-base">Connect</h4>
              <div className="flex gap-3 md:gap-4">
                <a
                  href="#"
                  className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-muted rounded-md hover-elevate active-elevate-2 transition-colors"
                  data-testid="link-linkedin"
                  aria-label="LinkedIn"
                >
                  <SiLinkedin className="w-4 h-4 md:w-5 md:h-5" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-muted rounded-md hover-elevate active-elevate-2 transition-colors"
                  data-testid="link-twitter"
                  aria-label="Twitter"
                >
                  <SiX className="w-4 h-4 md:w-5 md:h-5" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-muted rounded-md hover-elevate active-elevate-2 transition-colors"
                  data-testid="link-github"
                  aria-label="GitHub"
                >
                  <SiGithub className="w-4 h-4 md:w-5 md:h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 md:pt-8 border-t border-border">
            <p className="text-center text-muted-foreground text-xs md:text-sm">
              © {new Date().getFullYear()} VyomGarud. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
