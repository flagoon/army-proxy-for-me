import MainPage from "~/pages/main.page";
import type { Route } from "./+types/main";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Army Proxy Form Me" },
    { name: "description", content: "Army Proxy Form Me" },
  ];
}

export default function MainRoute() {
  return <MainPage />;
}
