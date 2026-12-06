import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Come fate a consegnare un sito web professionale in sole 24 ore?",
    answer: "Grazie all'intelligenza artificiale e alla nostra esperienza con oltre 1.250 progetti, abbiamo ottimizzato un flusso di lavoro che elimina i tempi morti delle agenzie tradizionali. Utilizziamo un team giovane e dinamico che lavora in parallelo su design e struttura, permettendoti di testare il tuo sito mentre altri stanno ancora preparando il preventivo.",
  },
  {
    question: "Cosa significa 'Se ti piace lo acquisti, altrimenti non paghi nulla'?",
    answer: "Con la nostra formula Zero Rischi, dopo aver compilato il form creiamo una bozza reale del tuo sito. Riceverai un link per navigarlo: se il risultato ti soddisfa, procedi con l'acquisto e il sito va online definitivamente. In caso contrario, sei libero di non procedere senza aver speso un centesimo.",
  },
  {
    question: "Perché il prezzo è così basso rispetto a un'agenzia tradizionale?",
    answer: "Le agenzie tradizionali hanno spesso processi burocratici lunghi e costi fissi elevati che ricadono sul cliente. Sito24h ha abbattuto queste barriere grazie a un metodo di lavoro agile e focalizzato sull'essenziale: qualità, velocità e conversione.",
  },
  {
    question: "Il sito sarà visibile correttamente su smartphone e tablet?",
    answer: "Assolutamente sì. Ogni nostro sito è sviluppato con tecnologia Responsive Design, il che significa che si adatta automaticamente a ogni tipo di schermo.",
  },
  {
    question: "Ho già un dominio, posso usarlo per il nuovo sito?",
    answer: "Certo. Se hai già un dominio (ad esempio miaazienda.it) lo colleghiamo noi al tuo nuovo sito, gratuitamente. Se invece non ce l'hai, il dominio è incluso nel prezzo.",
  },
  {
    question: "Cosa devo preparare per iniziare?",
    answer: "Quasi nulla: ci bastano il tuo logo, se ne hai uno, e qualche informazione sulla tua attività, come i servizi che offri e i contatti. Testi e immagini li prepariamo noi.",
  },
  {
    question: "Posso aggiungere funzionalità extra come prenotazioni online o cataloghi PDF?",
    answer: "Certamente. Oltre alla struttura base, offriamo una vasta gamma di Servizi Digitali Aggiuntivi: sistemi di prenotazione online, cataloghi PDF scaricabili, calcolatori di preventivo e integrazione delle recensioni verificate.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-10 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up-dynamic">
            Domande frequenti
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border-2 border-border px-6 shadow-md animate-fade-in-up-dynamic hover:border-primary/30 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <AccordionTrigger className="text-left text-foreground font-semibold py-5 hover:no-underline [&[data-state=open]>svg]:rotate-45">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
