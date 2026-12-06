import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Come funziona e quanto tempo serve?",
    answer: "Compili il modulo e un nostro consulente ti chiama per conoscere la tua attività. Grazie all'intelligenza artificiale e all'esperienza di oltre 1.250 progetti, in sole 24 ore sviluppiamo il tuo sito. Poi lo guardiamo insieme in una videocall di 15-20 minuti e facciamo subito le modifiche che desideri. Se ti piace, dopo il pagamento il sito è online in 15 minuti.",
  },
  {
    question: "Cosa significa \"paghi solo se ti piace\"? Ci sono costi nascosti o abbonamenti?",
    answer: "Creiamo una bozza reale del tuo sito senza chiederti nulla in anticipo: se non ti convince, non paghi e non hai alcun vincolo. Se ti piace, paghi una sola volta, a partire da 399 € + IVA: nessun canone, nessun abbonamento mensile o annuale. Il sito è tuo e non ci devi più nulla. Il prezzo è basso perché il nostro metodo elimina i tempi morti e i costi fissi delle agenzie tradizionali.",
  },
  {
    question: "Cosa devo preparare? Posso usare il mio dominio?",
    answer: "Quasi nulla: ci bastano il tuo logo, se ne hai uno, e qualche informazione sulla tua attività. Testi e immagini li prepariamo noi. Se hai già un dominio (ad esempio miaazienda.it) lo colleghiamo gratuitamente; altrimenti, nei piani Sito Web e Sito Premium, il dominio è incluso nel prezzo.",
  },
  {
    question: "Il sito funziona su smartphone? Posso aggiungere funzionalità extra?",
    answer: "Sì, ogni sito si adatta automaticamente a smartphone, tablet e computer. Puoi aggiungere i nostri Servizi Digitali: prenotazioni online, cataloghi PDF scaricabili, calcolatori di preventivo, recensioni verificate e area riservata per i tuoi clienti.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-8 md:py-12 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 md:mb-3 animate-fade-in-up-dynamic">
            Domande frequenti
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border-2 border-border px-6 shadow-md animate-fade-in-up-dynamic hover:border-primary/30 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <AccordionTrigger className="text-left text-foreground font-semibold py-4 hover:no-underline [&[data-state=open]>svg]:rotate-45">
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
