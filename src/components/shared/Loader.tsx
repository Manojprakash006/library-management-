import { Loader2 } from "lucide-react";

interface LoaderProps {
  text?: string;
  className?: string;
  fullScreen?: boolean;
}

const Loader = ({ text = "Loading...", className = "", fullScreen = false }: LoaderProps) => {
  return (
    <div className={`flex flex-col items-center justify-center w-full ${fullScreen ? 'min-h-screen' : 'min-h-[400px] py-12'} ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 rounded-full blur-md bg-blue-400/30 animate-pulse"></div>
        <Loader2 className="relative w-10 h-10 text-blue-600 animate-spin" />
      </div>
      <p className="mt-4 text-sm font-medium text-gray-500 animate-pulse">{text}</p>
    </div>
  );
};

export default Loader;
