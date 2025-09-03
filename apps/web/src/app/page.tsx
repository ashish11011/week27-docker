import { prismaClient } from "db/client";

export default async function Home() {
  const data = await prismaClient.user.findMany();
  return <div>user: {JSON.stringify(data)}</div>;
}
