import { ShieldCheck, Check } from "lucide-react";

// Configurazione testi modificabili
const guaranteeContent = {
  title: "Nessun costo anticipato, zero rischi",
  subtitle: "Prima vedi il sito, se ti piace lo compri, altrimenti non paghi nulla",
};

const guaranteePoints = [
  "Link in 24 ore dalla richiesta",
  "Soddisfatto o rimborsato al 100%",
  "Pagamento solo in caso di soddisfazione",
  "Revisioni gratuite incluse nel preventivo",
];

// Partner logos as icon-style elements
const partners = [
  { name: "Google Partner", colors: ["#4285F4", "#EA4335", "#FBBC05", "#34A853"] },
  { name: "Meta Business Partner", color: "#0081FB" },
  { name: "Instagram Partner", gradient: ["#833AB4", "#FD1D1D", "#F77737"] },
];

const Guarantee = () => {
  return (
    <section className="py-20 md:py-28" style={{ background: "var(--gradient-guarantee)" }}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8 animate-fade-in-up shadow-lg transition-transform duration-200 hover:scale-110">
            <ShieldCheck className="w-12 h-12 text-primary" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up animation-delay-100">
            {guaranteeContent.title}
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            {guaranteeContent.subtitle}
          </p>

          {/* Guarantee Points */}
          <div className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border animate-fade-in-up animation-delay-300 transition-all duration-200 hover:shadow-xl hover:border-primary/30">
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {guaranteePoints.map((point, index) => (
                <div 
                  key={point} 
                  className="flex items-start gap-3 animate-fade-in-up"
                  style={{ animationDelay: `${(index + 4) * 80}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-success-foreground" />
                  </div>
                  <span className="text-foreground">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Partner Logos */}
          <div className="mt-12 animate-fade-in-up animation-delay-400">
            <p className="text-sm text-muted-foreground mb-6">I nostri partner</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {/* Google Partner */}
              <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity duration-200">
                <svg viewBox="0 0 24 24" className="w-6 h-6">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm font-medium text-foreground">
                  <span style={{ color: '#4285F4' }}>G</span>
                  <span style={{ color: '#EA4335' }}>o</span>
                  <span style={{ color: '#FBBC05' }}>o</span>
                  <span style={{ color: '#4285F4' }}>g</span>
                  <span style={{ color: '#34A853' }}>l</span>
                  <span style={{ color: '#EA4335' }}>e</span>
                  <span className="text-muted-foreground ml-1">Partner</span>
                </span>
              </div>

              {/* Meta Business Partner */}
              <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity duration-200">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#0081FB">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/>
                </svg>
                <span className="text-sm font-medium" style={{ color: '#0081FB' }}>
                  Meta <span className="text-muted-foreground">Business Partner</span>
                </span>
              </div>

              {/* Instagram Partner */}
              <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity duration-200">
                <svg viewBox="0 0 24 24" className="w-6 h-6">
                  <defs>
                    <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFDC80" />
                      <stop offset="25%" stopColor="#F77737" />
                      <stop offset="50%" stopColor="#FD1D1D" />
                      <stop offset="75%" stopColor="#C13584" />
                      <stop offset="100%" stopColor="#833AB4" />
                    </linearGradient>
                  </defs>
                  <path fill="url(#instagram-gradient)" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                </svg>
                <span className="text-sm font-medium bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                  Instagram <span className="text-muted-foreground">Partner</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
