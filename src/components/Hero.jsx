function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="hero-video"
          poster="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1920&q=80"
        >
          <source src="https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-content">
        <p className="hero-arabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <p className="hero-tagline">Since 2009 · House of Trust</p>
        <h1 className="hero-title">
          Experience Umrah with <em>Trust, Luxury</em> &amp; Peace of Mind
        </h1>
        <p className="hero-subtitle">
          Crafted journeys to Makkah and Madinah for families, elders, and VIP travellers —
          guided by Lahore's most trusted Umrah house since 2009.
        </p>

        <div className="hero-buttons">
          <a href="#packages" className="btn btn-primary">Explore Packages</a>
          <a href="#contact" className="btn btn-outline">Book Consultation</a>
          <a href="https://wa.me/923134858607" className="btn btn-outline">WhatsApp</a>
        </div>

        <div className="hero-meta">
          <p>4.9 / 5 from 2,400+ pilgrim families</p>
          <p>IATA approved · Saudi MoFA licensed</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
