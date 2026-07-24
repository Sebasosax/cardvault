interface TradeCardProps {
  otherUser: string;
  status: 'proposed' | 'accepted' | 'completed' | 'rejected';
}

export default function TradeCard({ otherUser, status }: TradeCardProps) {
  return (
    <div className="border border-gray-200 rounded-md p-3 flex justify-between items-center">
      <span>Trade with {otherUser}</span>
      <span className="text-sm text-gray-500 capitalize">{status}</span>
    </div>
  );
}
