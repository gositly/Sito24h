import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface FormData {
  nome: string;
  cognome: string;
  nome_societa: string;
  email: string;
  telefono: string;
  settore: string;
  servizi_offerti: string;
  indirizzo: string;
  colori_preferiti: string;
  descrizione_business: string;
}

const ContactForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    cognome: "",
    nome_societa: "",
    email: "",
    telefono: "",
    settore: "",
    servizi_offerti: "",
    indirizzo: "",
    colori_preferiti: "",
    descrizione_business: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid = () => {
    return (
      formData.nome.trim() !== "" &&
      formData.cognome.trim() !== "" &&
      formData.nome_societa.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.telefono.trim() !== "" &&
      formData.settore.trim() !== "" &&
      formData.servizi_offerti.trim() !== "" &&
      formData.indirizzo.trim() !== "" &&
      formData.colori_preferiti.trim() !== "" &&
      formData.descrizione_business.trim() !== ""
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid()) {
      toast({
        title: "Campi obbligatori",
        description: "Compila tutti i campi del form.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to database
      const { error } = await supabase.from("leads").insert([formData]);

      if (error) throw error;

      // Send email notification (fire and forget - don't block navigation)
      supabase.functions.invoke("send-lead-notification", {
        body: formData,
      }).catch((emailError) => {
        console.error("Failed to send email notification:", emailError);
      });

      // Navigate to thank you page
      navigate("/grazie");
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
    <section id="form" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Richiedi il tuo preventivo
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Compila il form e riceverai la tua bozza entro 24 ore
          </p>
        </div>

        {/* Form */}
        <div className="max-w-3xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-8 md:p-10 shadow-xl border border-border"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Nome */}
              <div className="space-y-2">
                <Label htmlFor="nome">Nome *</Label>
                <Input
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Il tuo nome"
                  required
                />
              </div>

              {/* Cognome */}
              <div className="space-y-2">
                <Label htmlFor="cognome">Cognome *</Label>
                <Input
                  id="cognome"
                  name="cognome"
                  value={formData.cognome}
                  onChange={handleChange}
                  placeholder="Il tuo cognome"
                  required
                />
              </div>

              {/* Nome Società */}
              <div className="space-y-2">
                <Label htmlFor="nome_societa">Nome Società *</Label>
                <Input
                  id="nome_societa"
                  name="nome_societa"
                  value={formData.nome_societa}
                  onChange={handleChange}
                  placeholder="Nome della tua azienda"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@esempio.it"
                  required
                />
              </div>

              {/* Telefono */}
              <div className="space-y-2">
                <Label htmlFor="telefono">Telefono *</Label>
                <Input
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+39 123 456 7890"
                  required
                />
              </div>

              {/* Settore */}
              <div className="space-y-2">
                <Label htmlFor="settore">Settore *</Label>
                <Input
                  id="settore"
                  name="settore"
                  value={formData.settore}
                  onChange={handleChange}
                  placeholder="Es. Ristorazione, Moda, Tech..."
                  required
                />
              </div>

              {/* Servizi Offerti */}
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="servizi_offerti">Servizi Offerti *</Label>
                <Input
                  id="servizi_offerti"
                  name="servizi_offerti"
                  value={formData.servizi_offerti}
                  onChange={handleChange}
                  placeholder="Descrivi brevemente i tuoi servizi"
                  required
                />
              </div>

              {/* Indirizzo */}
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="indirizzo">Indirizzo *</Label>
                <Input
                  id="indirizzo"
                  name="indirizzo"
                  value={formData.indirizzo}
                  onChange={handleChange}
                  placeholder="Via, Città, CAP"
                  required
                />
              </div>

              {/* Colori Preferiti */}
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="colori_preferiti">Colori Preferiti *</Label>
                <Input
                  id="colori_preferiti"
                  name="colori_preferiti"
                  value={formData.colori_preferiti}
                  onChange={handleChange}
                  placeholder="Es. Blu, Verde, Colori del tuo logo..."
                  required
                />
              </div>

              {/* Descrizione Business */}
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="descrizione_business">
                  Descrizione del tuo Business *
                </Label>
                <Textarea
                  id="descrizione_business"
                  name="descrizione_business"
                  value={formData.descrizione_business}
                  onChange={handleChange}
                  placeholder="Raccontaci della tua attività, i tuoi obiettivi e cosa ti aspetti dal sito..."
                  rows={4}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting || !isFormValid()}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6 shadow-glow"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Invio in corso...
                  </>
                ) : (
                  "Invia Richiesta"
                )}
              </Button>
            </div>

            <p className="text-sm text-muted-foreground text-center mt-4">
              * Campi obbligatori. I tuoi dati saranno trattati secondo la nostra privacy policy.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
