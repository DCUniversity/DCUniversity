import type { Card } from '../../../types/slide';

// A row of cards. Each card shows its values, with its name and code name under it when it has them.
export function Cards({ cards }: { cards: Card[] }) {
  return (
    <div className="slide-cards">
      {cards.map((card, index) => (
        <div className="slide-card-group" key={index}>
          <div className="slide-card">
            {card.values.map((value, valueIndex) => (
              <div className="slide-card-value" key={valueIndex}>
                {value}
              </div>
            ))}
          </div>
          {card.name && <div className="slide-card-name">{card.name}</div>}
          {card.code && <div className="slide-card-code">{card.code}</div>}
        </div>
      ))}
    </div>
  );
}
