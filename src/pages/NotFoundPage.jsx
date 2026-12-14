import { NotFoundPage as NotFoundView } from "@/components/sections/not-found/NotFoundPage";

export const pageMeta = {
  title: "Page Not Found | Navalam Foundation",
  description: "The page you requested is not available on the Navalam Foundation website.",
};

export default function NotFoundPage() {
  return <NotFoundView />;
}
