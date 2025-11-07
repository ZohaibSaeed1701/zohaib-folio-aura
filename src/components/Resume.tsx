import { motion } from "framer-motion";
import { Download, FileText, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Resume = () => {
  return (
    <section id="resume" className="py-20 relative gradient-hero">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Resume
          </h2>
          <p className="text-muted-foreground text-lg">
            View or download my complete resume
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-8 gradient-card border-border/50">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center mb-6 shadow-glow">
                <FileText className="w-12 h-12 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-2 text-foreground">
                Professional Resume
              </h3>
              <p className="text-muted-foreground mb-8 max-w-md">
                Download my resume to learn more about my experience, education, and technical skills in detail.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button
                  size="lg"
                  className="group bg-gradient-primary hover:shadow-glow transition-all duration-300"
                  asChild
                >
                  <a href="#" download>
                    <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                    Download PDF
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="group border-primary/30 hover:border-primary hover:bg-primary/10"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Eye className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    View Online
                  </a>
                </Button>
              </div>

              <div className="mt-8 pt-8 border-t border-border w-full">
                <p className="text-sm text-muted-foreground">
                  Last updated: <span className="text-primary font-medium">January 2025</span>
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12"
        >
          {[
            { label: "Years Experience", value: "3+" },
            { label: "Projects Completed", value: "25+" },
            { label: "Technologies", value: "15+" },
            { label: "Certifications", value: "5+" },
          ].map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center gradient-card border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
