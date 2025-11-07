import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:zohaib@example.com", label: "Email" },
];

export const Footer = () => {
  return (
    <footer id="contact" className="py-12 border-t border-border bg-card/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300 group hover:shadow-lg"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </div>

          {/* Contact Info */}
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold mb-2 text-foreground">Get In Touch</h3>
            <p className="text-muted-foreground mb-4">
              I'm always open to discussing new projects and opportunities
            </p>
            <a
              href="mailto:zohaib@example.com"
              className="text-primary hover:underline font-medium"
            >
              zohaib@example.com
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground flex items-center justify-center">
              © {new Date().getFullYear()} Zohaib Saeed. Made with{" "}
              <Heart className="w-4 h-4 mx-1 text-red-500 fill-red-500" /> using React & Tailwind CSS
            </p>
          </div>

          {/* Back to Top */}
          <div className="text-center mt-6">
            <motion.a
              href="#home"
              className="inline-block text-sm text-primary hover:underline"
              whileHover={{ y: -2 }}
            >
              Back to Top ↑
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
