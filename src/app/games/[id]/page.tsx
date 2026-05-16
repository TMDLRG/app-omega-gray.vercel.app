import { GameDetail } from '@/components/games/GameDetail';

export default async function GamePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <GameDetail id={id} />;
}
