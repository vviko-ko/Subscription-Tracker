export default function SummaryCards() {
  const cards = [
    { title: 'Total Subscriptions', value: 8 },
    { title: 'Monthly Cost', value: '$120' },
    { title: 'Yearly Cost', value: '$1440' },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg text-gray-600">{card.title}</h2>
          <p className="text-2xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
