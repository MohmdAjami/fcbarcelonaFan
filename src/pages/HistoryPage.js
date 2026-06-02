import React from 'react';
import TimelineItem from '../components/TimeLineItem';

const timelineEvents = [
  { year: '1899', title: 'Foundation', description: 'FC Barcelona was founded on November 29, 1899, by Swiss businessman Joan Gamper. The club played its first match at the Bonanova velodrome.' },
  { year: '1922', title: 'First Stadium', description: 'The club moved to Les Corts stadium, with a capacity of 22,000. This marked the beginning of a new era for the growing club.' },
  { year: '1929', title: 'First La Liga Title', description: 'Barcelona won the inaugural Spanish league championship, establishing themselves as a dominant force in Spanish football.' },
  { year: '1957', title: 'Camp Nou Opens', description: 'The legendary Camp Nou stadium was inaugurated on September 24, 1957. It remains the largest stadium in Europe.' },
  { year: '1973', title: 'Johan Cruyff Arrives', description: 'Dutch legend Johan Cruyff joined Barcelona, bringing the "Total Football" philosophy that would shape the club\'s identity forever.' },
  { year: '1992', title: 'First European Cup', description: 'Under Cruyff as manager, Barcelona won their first European Cup (now UCL) at Wembley, defeating Sampdoria 1-0.' },
  { year: '2009', title: 'The Sextuple', description: 'Led by Pep Guardiola and Lionel Messi, Barça won all six competitions they entered, a historic achievement unmatched at the time.' },
  { year: '2015', title: 'Second Treble', description: 'Barcelona became the first club to win the continental treble twice, with the MSN trio (Messi, Suárez, Neymar) dominating Europe.' },
];

function HistoryPage() {
  return (
    <div className="container">
      <h2 className="page-title">Club History</h2>
      <div className="timeline">
        {timelineEvents.map((event, index) => (
          <TimelineItem key={index} year={event.year} title={event.title} description={event.description} />
        ))}
      </div>
    </div>
  );
}

export default HistoryPage;