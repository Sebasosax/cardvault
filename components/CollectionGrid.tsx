import CardItem from './CardItem';

interface CollectionGridProps {
  cards: { id: number; playerName: string; team: string }[];
}

export default function CollectionGrid({ cards }: CollectionGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {cards.map((card) => (
        <CardItem key={card.id} playerName={card.playerName} team={card.team} />
      ))}
    </div>
  );
}
