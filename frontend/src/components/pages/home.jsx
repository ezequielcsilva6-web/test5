export default function Home() {
  const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-subtitle">Barbearia Premium</span>
          <h1>Barber Shop</h1>
          <p>O melhor estilo, cortes clássicos e fades modernos com atendimento profissional. Agende agora e cuide do visual com confiança.</p>
          <div className="hero-actions">
            <a href="/agendar" className="btn btn-primary">Agendar agora</a>
            <a href="/agenda" className="btn btn-outline">Ver horários agendados</a>
          </div>
        </div>

        <div className="hero-preview">
          <div className="hero-card-image" aria-hidden="true">
            <div className="hero-circle hero-circle-left" />
            <div className="hero-circle hero-circle-right" />
            <div className="hero-text-card">
              <span>Bem-vindo,</span>
              <strong>{usuario?.nome || 'Cliente'}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="services-header">
          <span>Serviços</span>
          <h2>Nossos cortes e acabamentos</h2>
        </div>
        <div className="services-grid">
          <article className="service-card">
            <div className="service-icon service-icon-cut" />
            <h3>Corte de Cabelo</h3>
            <p>Acabamento clássico com tesoura e navalha. Ideal para quem quer estilo e sofisticação.</p>
          </article>
          <article className="service-card">
            <div className="service-icon service-icon-shave" />
            <h3>Barba Estilizada</h3>
            <p>Desenho perfeito, contorno limpo e hidratação exclusiva para uma barba alinhada.</p>
          </article>
          <article className="service-card">
            <div className="service-icon service-icon-fade" />
            <h3>Fade Moderno</h3>
            <p>Degradê preciso com textura e volume, pensado para quem busca um visual atual.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
