function AuthIllustration() {
  return (
    <section className="brand-panel" aria-labelledby="auth-heading">
      <div className="brand-mark">
        <span className="brand-monogram">M</span>
        <span>Megala&apos;s <b>Portfolio</b></span>
      </div>

      <div className="brand-copy">
        <h1 id="auth-heading">
          Welcome to<br />
          my <span>Portfolio</span> <em>✦</em>
        </h1>
        <p>Explore my skills, projects<br />and journey in technology <b>♥</b></p>
      </div>

      <div className="developer-art" aria-hidden="true">
        <div className="art-glow" />
        <div className="plant">
          <span className="plant-leaf leaf-one" />
          <span className="plant-leaf leaf-two" />
          <span className="plant-leaf leaf-three" />
          <span className="plant-leaf leaf-four" />
          <span className="plant-pot" />
        </div>
        <div className="code-badge">&lt;/&gt;</div>
        <div className="picture-badge">
          <span />
        </div>
        <div className="laptop">
          <div className="laptop-screen">
            <span>M</span>
          </div>
          <div className="laptop-base" />
        </div>
        <div className="paper-plane">➤</div>
        <span className="spark spark-one">✦</span>
        <span className="spark spark-two">✦</span>
        <span className="spark spark-three">✦</span>
      </div>
    </section>
  )
}

export default AuthIllustration

