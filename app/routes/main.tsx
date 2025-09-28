import MainPage from "~/pages/main.page";

export function meta() {
  return [
    { title: "Army Proxy Form Me" },
    { name: "description", content: "Army Proxy Form Me" },
  ];
}

export default function MainRoute() {
  return <MainPage />;
}
