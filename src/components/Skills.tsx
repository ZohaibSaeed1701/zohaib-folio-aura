import { motion } from "framer-motion";
import { Code2, Zap, Database, Palette, Server, Cpu } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const skills = [
  { name: "Python", level: 95, icon: Code2, color: "from-blue-500 to-blue-600" },
  { name: "FastAPI", level: 90, icon: Zap, color: "from-green-500 to-green-600" },
  { name: "LangChain", level: 85, icon: Database, color: "from-purple-500 to-purple-600" },
  { name: "JavaScript", level: 92, icon: Cpu, color: "from-yellow-500 to-yellow-600" },
  { name: "React.js", level: 90, icon: Palette, color: "from-cyan-500 to-cyan-600" },
  { name: "Tailwind CSS", level: 95, icon: Server, color: "from-teal-500 to-teal-600" },
];

export const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 relative gradient-hero">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies and tools I work with
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${skill.color}`}>
                        <skill.icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
                    </div>
                    <span className="text-primary font-bold">{skill.level}%</span>
                  </div>
                  <Progress 
                    value={skill.level} 
                    className="h-2 bg-muted"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground mb-4">Also experienced with:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Node.js", "Docker", "PostgreSQL", "Git", "REST APIs", "GraphQL"].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-card border border-border hover:border-primary/50 text-sm transition-all duration-300 hover:shadow-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
