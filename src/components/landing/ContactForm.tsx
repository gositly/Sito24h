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
  "Produzione e Manifattura",
  "Commercio e Distribuzione",
  "Servizi e Consulenza",
  "Turismo e Ristorazione",
  "Altro",
];

const formContent = {
  title: "Richiedi informazioni",
  subtitle: "Compila il form e un nostro consulente ti contatterà per approfondire la tua richiesta",
  submitButton: "Invia Richiesta",
  submitButtonLoading: "Invio in corso...",
  disclaimer: "* Campi obbligatori. I tuoi dati saranno trattati secondo la nostra privacy policy.",
};

// Phone validation regex - optional +39, min 9 digits, max 10 digits (excluding +39)
const phoneRegex = /^(\+39[\s.-]?)?[\d]{9,10}$/;

// Email validation regex
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

interface FormData {
  nome_completo: string;
  nome_societa: string;
  settore: string;
  ha_sito: string;
  telefono: string;
  email: string;
}

interface FormErrors {
  nome_completo?: string;
  nome_societa?: string;
  settore?: string;
  ha_sito?: string;
  telefono?: string;
  email?: string;
}

const ContactForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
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
    
    // Clear error when typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when selecting
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    // Nome e Cognome
    if (!formData.nome_completo.trim()) {
      newErrors.nome_completo = "Campo obbligatorio";
    }
    
    // Azienda
    if (!formData.nome_societa.trim()) {
      newErrors.nome_societa = "Campo obbligatorio";
    }
    
    // Settore
    if (!formData.settore) {
      newErrors.settore = "Seleziona un settore";
    }
    
    // Ha sito
    if (!formData.ha_sito) {
      newErrors.ha_sito = "Seleziona un'opzione";
    }
    
    // Telefono - min 9 digits, max 10 digits, optional +39
    if (!formData.telefono.trim()) {
      newErrors.telefono = "Campo obbligatorio";
    } else if (!phoneRegex.test(formData.telefono.replace(/[\s.-]/g, ''))) {
      newErrors.telefono = "Inserisci un numero valido (9-10 cifre, +39 opzionale)";
    }
    
    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Campo obbligatorio";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Inserisci un indirizzo email valido";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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

    // Validate all fields
    if (!validateForm()) {
      toast({
        title: "Errore di validazione",
        description: "Correggi i campi evidenziati in rosso.",
        variant: "destructive",
      });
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

      // Send data to Make webhook (handles both internal alert and customer email)
      await fetch("https://hook.eu1.make.com/gpnx73v5glcjvpbyzkejas918elo638w", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nome: formData.nome_completo,
          email: formData.email,
          telefono: formData.telefono,
          nome_societa: formData.nome_societa,
          settore: formData.settore,
          ha_sito: formData.ha_sito
        })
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
                  className={`h-12 ${errors.nome_completo ? 'border-destructive' : ''}`}
                />
                {errors.nome_completo && (
                  <p className="text-sm text-destructive">{errors.nome_completo}</p>
                )}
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
                  className={`h-12 ${errors.nome_societa ? 'border-destructive' : ''}`}
                />
                {errors.nome_societa && (
                  <p className="text-sm text-destructive">{errors.nome_societa}</p>
                )}
              </div>

              {/* Settore */}
              <div className="space-y-2">
                <Label htmlFor="settore">Settore *</Label>
                <Select
                  value={formData.settore}
                  onValueChange={(value) => handleSelectChange("settore", value)}
                >
                  <SelectTrigger className={`h-12 bg-background ${errors.settore ? 'border-destructive' : ''}`}>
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
                {errors.settore && (
                  <p className="text-sm text-destructive">{errors.settore}</p>
                )}
              </div>

              {/* Ho un sito web */}
              <div className="space-y-2">
                <Label htmlFor="ha_sito">Ho già un sito web *</Label>
                <Select
                  value={formData.ha_sito}
                  onValueChange={(value) => handleSelectChange("ha_sito", value)}
                >
                  <SelectTrigger className={`h-12 bg-background ${errors.ha_sito ? 'border-destructive' : ''}`}>
                    <SelectValue placeholder="Seleziona un'opzione" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border border-border">
                    <SelectItem value="si">Sì</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
                {errors.ha_sito && (
                  <p className="text-sm text-destructive">{errors.ha_sito}</p>
                )}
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
                  className={`h-12 ${errors.telefono ? 'border-destructive' : ''}`}
                />
                {errors.telefono && (
                  <p className="text-sm text-destructive">{errors.telefono}</p>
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
                  className={`h-12 ${errors.email ? 'border-destructive' : ''}`}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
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

          {/* Link assistenza */}
          <div className="text-center mt-8 animate-fade-in-up animation-delay-300">
            <p className="text-muted-foreground">
              Sei già nostro cliente e desideri modificare il tuo sito web?{" "}
              <a
                href="/assistenza"
                className="text-primary font-semibold hover:underline transition-colors"
              >
                Clicca qui per inoltrare la tua richiesta di assistenza
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
