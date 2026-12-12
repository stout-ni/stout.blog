import { cn } from "@/lib/utils";

const Resume = () => (
  <div className="group flex size-full overflow-hidden">
    <div className={cn("flex-1", "transition-transform duration-500")}></div>
    <div className={cn("flex-1 bg-primary", "transition-transform duration-500")}></div>
  </div>
);

export default Resume;
