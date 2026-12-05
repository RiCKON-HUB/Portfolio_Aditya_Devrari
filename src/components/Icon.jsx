import {
  Landmark, Brain, Rocket, Medal, Award, BarChart3, Users, MessageSquare, LineChart, Search,
  Calculator, Compass, PieChart, FileSpreadsheet, Database, Code2, Layers, Linkedin, Github,
  Mail, Phone, MapPin, Download, Menu, X, ExternalLink, FileText, ArrowRight, GraduationCap,
  Sparkles, Image as ImageIcon, Table, BadgeCheck, Instagram, Shirt, Palette, Send, Clock,
} from "lucide-react";

// Add any lucide icon here to use its name in portfolioData.js
const icons = {
  Landmark, Brain, Rocket, Medal, Award, BarChart3, Users, MessageSquare, LineChart, Search,
  Calculator, Compass, PieChart, FileSpreadsheet, Database, Code2, Layers, Linkedin, Github,
  Mail, Phone, MapPin, Download, Menu, X, ExternalLink, FileText, ArrowRight, GraduationCap,
  Sparkles, ImageIcon, Table, BadgeCheck, Instagram, Shirt, Palette, Send, Clock,
};

export default function Icon({ name, size = 20, ...props }) {
  const C = icons[name] || Sparkles;
  return <C size={size} aria-hidden="true" {...props} />;
}
