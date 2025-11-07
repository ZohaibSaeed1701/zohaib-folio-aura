import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";

const educationData = [
  {
    institution: "University of Technology",
    degree: "Bachelor of Science in Computer Science",
    period: "2020 - 2024",
    description:
      "Focused on artificial intelligence, machine learning, and software engineering. Graduated with honors and completed multiple projects in full-stack development and AI applications.",
    icon: GraduationCap,
    level: "University",
    color: "from-cyan-500 to-blue-600",
  },
  {
    institution: "City College",
    degree: "Intermediate in Computer Science",
    period: "2018 - 2020",
    description:
      "Built a strong foundation in programming, algorithms, and computer fundamentals. Participated in coding competitions and tech clubs.",
    icon: BookOpen,
    level: "College",
    color: "from-purple-500 to-pink-600",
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
          className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {educationData.map((edu, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="relative"
            >
              <Card className="h-full overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-500 group hover:shadow-2xl bg-card/50 backdrop-blur-sm">
                {/* Gradient Background */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-5`} />
                </div>

                {/* Level Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${edu.color} text-white shadow-lg`}>
                    {edu.level}
                  </span>
                </div>

                <div className="relative p-8">
                  {/* Icon Section */}
                  <div className="mb-6 flex items-center justify-between">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${edu.color} shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <edu.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{edu.period}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
                      {edu.degree}
                    </h3>
                    
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-primary" />
                      <p className="text-primary font-semibold">{edu.institution}</p>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed pt-2 border-t border-border/50">
                      {edu.description}
                    </p>
                  </div>

                  {/* Bottom Accent Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-1/2 left-10 w-32 h-32 rounded-full bg-primary/5 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="absolute bottom-1/4 right-10 w-40 h-40 rounded-full bg-secondary/5 blur-3xl"
        />
      </div>
    </section>
  );
};
