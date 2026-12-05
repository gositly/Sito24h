import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

const formContent = {
  title: "Inizia ora",
  subtitle: "Compila il form e un nostro consulente ti contatterà per approfondire la tua richiesta",
  submitButton: "Invia Richiesta",
  submitButtonLoading: "Invio in corso...",
  disclaimer: "* Campi obbligatori. I tuoi dati saranno trattati secondo la nostra privacy policy.",
};

/** I lead del modulo entrano direttamente nel CRM (prima passavano da Make). */
const CRM_LEAD_URL = "https://crm.sito24h.com/api/public/site-lead";

const phoneRegex = /^(\+39[\s.-]?)?[\d]{9,10}$/;
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

interface FormData {
  nome_completo: string;
  nome_societa: string;
  telefono: string;
  email: string;
}

interface FormErrors {
  nome_completo?: string;
  nome_societa?: string;
  telefono?: string;
  email?: string;
}

const ContactForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  // campo nascosto anti-bot: le persone non lo vedono e lo lasciano vuoto
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    nome_completo: "",
    nome_societa: "",
    telefono: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const stepErrors = (which: 1 | 2): FormErrors => {
    const newErrors: FormErrors = {};
    if (which === 1) {
      if (!formData.nome_completo.trim()) newErrors.nome_completo = "Campo obbligatorio";
      if (!formData.nome_societa.trim()) newErrors.nome_societa = "Campo obbligatorio";
    } else {
      if (!formData.telefono.trim()) {
        newErrors.telefono = "Campo obbligatorio";
      } else if (!phoneRegex.test(formData.telefono.replace(/[\s.-]/g, ''))) {
        newErrors.telefono = "Inserisci un numero valido (9-10 cifre, +39 opzionale)";
      }
      if (!formData.email.trim()) {
        newErrors.email = "Campo obbligatorio";
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Inserisci un indirizzo email valido";
      }
    }
    return newErrors;
  };

  const validateStep = (which: 1 | 2): boolean => {
    const newErrors = stepErrors(which);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goBack = () => {
    setErrors({});
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Passo 1: nome e azienda, poi si passa ai contatti
    if (step === 1) {
      if (validateStep(1)) setStep(2);
      return;
    }

    if (!validateStep(1)) {
      setStep(1);
      return;
    }

    if (!validateStep(2)) {
      toast({
        title: "Errore di validazione",
        description: "Correggi i campi evidenziati in rosso.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. CRM: è la destinazione principale; se non riceve il lead, l'utente vede l'errore e può riprovare
      const crmResponse = await fetch(CRM_LEAD_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome_completo: formData.nome_completo,
          azienda: formData.nome_societa,
          telefono: formData.telefono,
          email: formData.email,
          website: honeypotRef.current?.value ?? "",
        }),
      });

      if (!crmResponse.ok) {
        throw new Error("Invio della richiesta non completato");
      }

      // 2. Copia di sicurezza nel database del sito (se non riesce, il lead è comunque già nel CRM)
      const nameParts = formData.nome_completo.trim().split(" ");
      const nome = nameParts[0] || "";
      const cognome = nameParts.slice(1).join(" ") || "";

      const { error } = await supabase.from("leads").insert([{
        nome,
        cognome: cognome || nome,
        nome_societa: formData.nome_societa,
        email: formData.email,
        telefono: formData.telefono,
        settore: "",
        servizi_offerti: "",
        indirizzo: "",
        colori_preferiti: "",
        descrizione_business: "",
      }]);

      if (error) console.error("Copia di sicurezza del lead non salvata:", error.message);

      navigate("/grazie", { state: { submissionConfirmed: true } });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Errore",
        description: "Si è verificato un errore. Riprova più tardi.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contatti" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
            {formContent.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            {formContent.subtitle}
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-8 md:p-10 shadow-xl border-2 border-primary/20 animate-fade-in-up animation-delay-200"
          >
            {/* Campo anti-spam invisibile: non va compilato */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
              <label htmlFor="website">Lascia vuoto questo campo</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" ref={honeypotRef} defaultValue="" />
            </div>

            {/* Avanzamento */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm font-medium mb-2">
                <span className="text-foreground">{step === 1 ? "Chi sei" : "Come ti contattiamo"}</span>
                <span className="text-muted-foreground">Passo {step} di 2</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: step === 1 ? "50%" : "100%" }}
                />
              </div>
            </div>

            {step === 1 ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nome_completo">Nome e Cognome *</Label>
                <Input
                  id="nome_completo"
                  name="nome_completo"
                  type="text"
                  autoComplete="name"
                  value={formData.nome_completo}
                  onChange={handleChange}
                  placeholder="Mario Rossi"
                  className={`h-12 ${errors.nome_completo ? 'border-destructive' : ''}`}
                />
                {errors.nome_completo && (
                  <p className="text-sm text-destructive">{errors.nome_completo}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="nome_societa">Azienda *</Label>
                <Input
                  id="nome_societa"
                  name="nome_societa"
                  type="text"
                  autoComplete="organization"
                  value={formData.nome_societa}
                  onChange={handleChange}
                  placeholder="Nome della tua azienda"
                  className={`h-12 ${errors.nome_societa ? 'border-destructive' : ''}`}
                />
                {errors.nome_societa && (
                  <p className="text-sm text-destructive">{errors.nome_societa}</p>
                )}
              </div>
            </div>
            ) : (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="telefono">Numero di Telefono *</Label>
                <Input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+39 123 456 7890"
                  className={`h-12 ${errors.telefono ? 'border-destructive' : ''}`}
                />
                {errors.telefono && (
                  <p className="text-sm text-destructive">{errors.telefono}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@esempio.it"
                  className={`h-12 ${errors.email ? 'border-destructive' : ''}`}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>
            </div>
            )}

            {/* Pulsanti */}
            <div className="mt-8 flex gap-3">
              {step === 2 && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={goBack}
                  disabled={isSubmitting}
                  className="py-6"
                  aria-label="Torna al passo 1"
                >
                  <ArrowLeft />
                </Button>
              )}
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6 shadow-glow transition-all hover:scale-[1.02]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {formContent.submitButtonLoading}
                  </>
                ) : step === 1 ? (
                  <>
                    Avanti
                    <ArrowRight className="ml-1" />
                  </>
                ) : (
                  formContent.submitButton
                )}
              </Button>
            </div>

            <p className="text-sm text-muted-foreground text-center mt-4">
              {formContent.disclaimer}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
