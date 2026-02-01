import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const settori = [
  "Ristorazione",
  "Moda e Abbigliamento",
  "Tecnologia",
  "Salute e Benessere",
  "Edilizia e Costruzioni",
  "Commercio al dettaglio",
  "Servizi professionali",
  "Turismo e Ospitalità",
  "Automotive",
  "Altro",
];

const formContent = {
  title: "Richiedi informazioni",
  subtitle: "Compila il form e un nostro consulente ti contatterà per approfondire la tua richiesta",
  submitButton: "Invia Richiesta",
  submitButtonLoading: "Invio in corso...",
  disclaimer: "* Campi obbligatori. I tuoi dati saranno trattati secondo la nostra privacy policy.",
};

// Phone validation regex - accepts international formats
const phoneRegex = /^(\+?\d{1,4}[\s.-]?)?(\(?\d{1,4}\)?[\s.-]?)?[\d\s.-]{6,14}$/;

interface FormData {
  nome_completo: string;
  nome_societa: string;
  settore: string;
  ha_sito: string;
  telefono: string;
  email: string;
}

const ContactForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    nome_completo: "",
    nome_societa: "",
    settore: "",
    ha_sito: "",
    telefono: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear phone error when typing
    if (name === "telefono") {
      setPhoneError(null);
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validatePhone = (phone: string): boolean => {
    if (!phoneRegex.test(phone)) {
      setPhoneError("Inserisci un numero di telefono valido");
      return false;
    }
    setPhoneError(null);
    return true;
  };

  const isFormValid = () => {
    return (
      formData.nome_completo.trim() !== "" &&
      formData.nome_societa.trim() !== "" &&
      formData.settore !== "" &&
      formData.ha_sito !== "" &&
      formData.telefono.trim() !== "" &&
      formData.email.trim() !== ""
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

    // Validate phone with regex
    if (!validatePhone(formData.telefono)) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Split nome e cognome
      const nameParts = formData.nome_completo.trim().split(" ");
      const nome = nameParts[0] || "";
      const cognome = nameParts.slice(1).join(" ") || "";

      // Save to database
      const { error } = await supabase.from("leads").insert([{
        nome,
        cognome: cognome || nome,
        nome_societa: formData.nome_societa,
        email: formData.email,
        telefono: formData.telefono,
        settore: formData.settore,
        servizi_offerti: formData.ha_sito === "si" ? "Ha già un sito web" : "Non ha un sito web",
        indirizzo: "",
        colori_preferiti: "",
        descrizione_business: "",
      }]);

      if (error) throw error;

      // Send email notifications (fire and forget)
      supabase.functions.invoke("send-lead-notification", {
        body: {
          nome,
          cognome,
          nome_societa: formData.nome_societa,
          email: formData.email,
          telefono: formData.telefono,
          settore: formData.settore,
          ha_sito: formData.ha_sito,
        },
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
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
            {formContent.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            {formContent.subtitle}
          </p>
        </div>

        {/* Form */}
        <div className="max-w-xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-8 md:p-10 shadow-xl border-2 border-primary/20 animate-fade-in-up animation-delay-200"
          >
            <div className="space-y-6">
              {/* Nome e Cognome */}
              <div className="space-y-2">
                <Label htmlFor="nome_completo">Nome e Cognome *</Label>
                <Input
                  id="nome_completo"
                  name="nome_completo"
                  value={formData.nome_completo}
                  onChange={handleChange}
                  placeholder="Mario Rossi"
                  required
                  className="h-12"
                />
              </div>

              {/* Azienda */}
              <div className="space-y-2">
                <Label htmlFor="nome_societa">Azienda *</Label>
                <Input
                  id="nome_societa"
                  name="nome_societa"
                  value={formData.nome_societa}
                  onChange={handleChange}
                  placeholder="Nome della tua azienda"
                  required
                  className="h-12"
                />
              </div>

              {/* Settore */}
              <div className="space-y-2">
                <Label htmlFor="settore">Settore *</Label>
                <Select
                  value={formData.settore}
                  onValueChange={(value) => handleSelectChange("settore", value)}
                >
                  <SelectTrigger className="h-12 bg-background">
                    <SelectValue placeholder="Seleziona il tuo settore" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border border-border">
                    {settori.map((settore) => (
                      <SelectItem key={settore} value={settore}>
                        {settore}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Ho un sito web */}
              <div className="space-y-2">
                <Label htmlFor="ha_sito">Ho già un sito web *</Label>
                <Select
                  value={formData.ha_sito}
                  onValueChange={(value) => handleSelectChange("ha_sito", value)}
                >
                  <SelectTrigger className="h-12 bg-background">
                    <SelectValue placeholder="Seleziona un'opzione" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border border-border">
                    <SelectItem value="si">Sì</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Telefono */}
              <div className="space-y-2">
                <Label htmlFor="telefono">Numero di telefono *</Label>
                <Input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+39 123 456 7890"
                  required
                  className={`h-12 ${phoneError ? 'border-destructive' : ''}`}
                />
                {phoneError && (
                  <p className="text-sm text-destructive">{phoneError}</p>
                )}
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
                  className="h-12"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting || !isFormValid()}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6 shadow-glow transition-all hover:scale-105"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {formContent.submitButtonLoading}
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
