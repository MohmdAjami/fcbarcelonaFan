import React from 'react';

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h2>Welcome to the Blaugrana Family</h2>
          <p>Discover the passion, history, and legends of one of the world's greatest football clubs.</p>
        </div>
      </section>

      <div className="container">
        <div className="row">
          <section className="card">
            <h2>About the Club</h2>
            <div className="card-image">
              <img src="https://placehold.co/600x300/004D98/A50044?text=Camp+Nou" alt="Camp Nou stadium" />
            </div>
            <p>FC Barcelona was founded in 1899 by Joan Gamper. The club is based in Barcelona, Catalonia, Spain, and plays its home matches at the iconic Camp Nou, the largest stadium in Europe with a capacity of nearly 100,000.</p>
            <p>Known for the famous La Masia academy, Barça has produced some of the greatest footballers in history and pioneered the beautiful "tiki-taka" style of play.</p>
          </section>

          <section className="card">
            <h2>Major Achievements</h2>
            <ul className="achievement-list">
              <li>🏆 27 La Liga Titles</li>
              <li>🏆 31 Copa del Rey Trophies</li>
              <li>🏆 5 UEFA Champions League Titles</li>
              <li>🏆 3 FIFA Club World Cups</li>
              <li>🏆 5 UEFA Super Cups</li>
            </ul>
            <p className="card-note">Barcelona is one of only three clubs to have won the continental treble twice (2008–09 and 2014–15).</p>
          </section>

          <section className="card">
            <h2>Club Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>Respect</h3>
                <p>Treating everyone with dignity on and off the pitch.</p>
              </div>
              <div className="value-item">
                <h3>Effort</h3>
                <p>Giving maximum dedication in every training and match.</p>
              </div>
              <div className="value-item">
                <h3>Ambition</h3>
                <p>Striving for excellence and the highest goals.</p>
              </div>
              <div className="value-item">
                <h3>Teamwork</h3>
                <p>United as one family, from players to fans worldwide.</p>
              </div>
            </div>
          </section>
        </div>

        <section className="quick-facts">
          <h2>Quick Facts</h2>
          <div className="facts-row">
            <div className="fact-box">
              <span className="fact-number">1899</span>
              <span className="fact-label">Year Founded</span>
            </div>
            <div className="fact-box">
              <span className="fact-number">99,354</span>
              <span className="fact-label">Stadium Capacity</span>
            </div>
            <div className="fact-box">
              <span className="fact-number">144,000+</span>
              <span className="fact-label">Club Members</span>
            </div>
            <div className="fact-box">
              <span className="fact-number">5</span>
              <span className="fact-label">UCL Titles</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default HomePage;