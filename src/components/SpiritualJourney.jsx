function SpiritualJourney() {
  return (
    <section className="spiritual">
      <div className="spiritual-bg">
        <img
          src="/spiritual-bg.jpg"
          alt="Pilgrim in white ihram making dua in front of the Kaaba"
          loading="lazy"
          decoding="async"
        />
        <div className="spiritual-overlay"></div>
      </div>

      <div className="container spiritual-content reveal">
        <p className="section-label">A journey of the heart</p>
        <p className="spiritual-eyebrow">The Spiritual Journey</p>
        <h2 className="section-title">
          More than travel — a <em>sacred passage</em>.
        </h2>
        <p className="spiritual-text">
          Every Umrah we arrange is treated as one we would book for our own parents. From the
          moment you sign your contract to your safe return home, our team in Lahore and Saudi
          Arabia surrounds you with quiet, attentive care — so your heart is free to focus on
          what matters.
        </p>

        <blockquote className="spiritual-quote">
          <p>&ldquo;We treat every pilgrim as our honoured guest, and every family as our own.&rdquo;</p>
          <cite>— Jam Liaqat Fareed, Founder &amp; CEO</cite>
        </blockquote>

        <div className="spiritual-cards reveal-stagger reveal">
          <div className="spiritual-card">
            <img
              src="/madinah.jpg"
              alt="Aerial view of Masjid an-Nabawi in Madinah at golden hour"
              loading="lazy"
              decoding="async"
            />
            <p className="spiritual-card-tag">Madinah Munawwarah</p>
            <h3>Eight nights at the City of the Prophet (S.A.W)</h3>
          </div>
          <div className="spiritual-card">
            <img
              src="/vip-suite.jpg"
              alt="Luxury VIP hotel suite with direct Kaaba and Haram view"
              loading="lazy"
              decoding="async"
            />
            <p className="spiritual-card-tag">VIP Stays</p>
            <h3>Suites with a view of the Haram</h3>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpiritualJourney

