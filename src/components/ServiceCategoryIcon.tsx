import { Bot, Globe, PenTool, Scale, Share2, Sparkles } from "lucide-react";
import type { ServiceCategory } from "@/data/servicesCatalog";

interface ServiceCategoryIconProps {
  name: ServiceCategory["iconName"];
  size?: number;
  className?: string;
}

const ICON_MAP = {
  Scale,
  Sparkles,
  PenTool,
  Share2,
  Globe,
  Bot,
} as const;

export default function ServiceCategoryIcon({
  name,
  size = 18,
  className = "",
}: ServiceCategoryIconProps) {
  const IconComponent = ICON_MAP[name];
  return <IconComponent size={size} className={className} />;
}

