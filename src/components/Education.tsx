import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";

const educationData = [
  {
    institution: "University of Technology",
    degree: "Bachelor of Science in Computer Science",
    period: "2020 - 2024",
    description:
      "Focused on artificial intelligence, machine learning, and software engineering. Graduated with honors and completed multiple projects in full-stack development and AI applications.",
    icon: GraduationCap,
  },
  {
    institution: "City College",
    degree: "Intermediate in Computer Science",
    period: "2018 - 2020",
    description:
      "Built a strong foundation in programming, algorithms, and computer fundamentals. Participated in coding competitions and tech clubs.",
    icon: GraduationCap,
  },
];

export const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Education
          </h2>
          <p className="text-muted-foreground text-lg">
            My academic journey and qualifications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {educationData.map((edu, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full p-6 gradient-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg group">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <edu.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{edu.period}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-primary/90 font-medium mb-3">{edu.institution}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
