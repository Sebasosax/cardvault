interface CardItemProps {
  playerName: string;
  team: string;
  imageUrl?: string;
}

export default function CardItem({ playerName, team, imageUrl }: CardItemProps) {
  return (
    <div className="border border-gray-200 rounded-md p-3">
      <div className="aspect-[3/4] bg-gray-100 rounded mb-2" />
      <p className="font-medium">{playerName}</p>
      <p className="text-sm text-gray-500">{team}</p>
    </div>
  );
}
