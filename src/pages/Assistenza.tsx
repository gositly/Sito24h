import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload, X, FileIcon } from "lucide-react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

const MAX_FILES = 5;

const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

interface FormErrors {
  site_url?: string;
  email?: string;
  description?: string;
  files?: string;
}

const Assistenza = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [siteUrl, setSiteUrl] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!siteUrl.trim()) {
      newErrors.site_url = "Inserisci il link del tuo sito web";
    }

    if (!email.trim()) {
      newErrors.email = "Campo obbligatorio";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Inserisci un indirizzo email valido";
    }

    if (!description.trim() || description.trim().length < 200) {
      newErrors.description = "Inserisci almeno 200 caratteri per descrivere la richiesta";
    }

    if (files.length === 0) {
      newErrors.files = "Carica almeno un file (max 5)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isFormValid = () => {
    return siteUrl.trim() !== "" && email.trim() !== "" && emailRegex.test(email.trim()) && description.trim().length >= 200 && files.length > 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    const totalFiles = files.length + newFiles.length;

    if (totalFiles > MAX_FILES) {
      toast({
        title: "Troppi file",
        description: `Puoi caricare un massimo di ${MAX_FILES} file.`,
        variant: "destructive",
      });
      return;
    }

    setFiles((prev) => [...prev, ...newFiles]);
    if (errors.files) {
      setErrors((prev) => ({ ...prev, files: undefined }));
    }
    // Reset input so the same file can be re-selected
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
      // Upload files to storage
      const fileUrls: string[] = [];
      const timestamp = Date.now();

      for (const file of files) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const filePath = `${timestamp}_${safeName}`;
        const { error: uploadError } = await supabase.storage
          .from("assistance-files")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("assistance-files")
          .getPublicUrl(filePath);

        fileUrls.push(urlData.publicUrl);
      }

      // Save to database
      const { error } = await supabase.from("assistance_requests").insert([
        {
          site_url: siteUrl.trim(),
          email: email.trim(),
          description: description.trim(),
          file_urls: fileUrls,
        },
      ]);

      if (error) throw error;

      // Send data to Make.com webhook
      console.log("Dati inviati al webhook:", siteUrl.trim(), email.trim(), description.trim(), fileUrls);
      await fetch("https://hook.eu1.make.com/ccz0gox6r9hwwsdsmwmnwwsau4mnlu47", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          urlSito: siteUrl.trim(),
          email: email.trim(),
          richiestaModifiche: description.trim(),
          caricaDocumenti: Array.isArray(fileUrls)
            ? fileUrls
                .filter(url => url && url.startsWith("http"))
                .join(",")
            : "",
        }),
      });

      navigate("/assistenza/grazie");
    } catch (error) {
      console.error("Error submitting assistance request:", error);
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
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-20 pt-32">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up">
              Richiedi assistenza
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Compila il form per richiedere modifiche al tuo sito web
            </p>
          </div>

          {/* Form */}
          <div className="max-w-xl mx-auto">
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl p-8 md:p-10 shadow-xl border-2 border-primary/20 animate-fade-in-up animation-delay-200"
            >
              <div className="space-y-6">
                {/* URL Sito web */}
                <div className="space-y-2">
                  <Label htmlFor="site_url">URL Sito web *</Label>
                  <p className="text-sm text-muted-foreground">Incolla qui il link del tuo sito web</p>
                  <Input
                    id="site_url"
                    type="url"
                    value={siteUrl}
                    onChange={(e) => {
                      setSiteUrl(e.target.value);
                      if (errors.site_url) setErrors((prev) => ({ ...prev, site_url: undefined }));
                    }}
                    placeholder="https://www.esempio.it"
                    className={`h-12 ${errors.site_url ? "border-destructive" : ""}`}
                  />
                  {errors.site_url && (
                    <p className="text-sm text-destructive">{errors.site_url}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="email@esempio.it"
                    className={`h-12 ${errors.email ? "border-destructive" : ""}`}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                {/* Richiesta modifiche */}
                <div className="space-y-2">
                  <Label htmlFor="description">Richiesta modifiche *</Label>
                  <p className="text-sm text-muted-foreground">Inserisci qui le modifiche che desideri vengano apportate</p>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
                    }}
                    placeholder="Descrivi le modifiche che desideri..."
                    className={`min-h-[150px] ${errors.description ? "border-destructive" : ""}`}
                  />
                  {errors.description && (
                    <p className="text-sm text-destructive">{errors.description}</p>
                  )}
                </div>

                {/* Upload file */}
                <div className="space-y-2">
                  <Label>Carica documenti *</Label>
                  <p className="text-sm text-muted-foreground">Inserisci qui le immagini che desideri inserire</p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={files.length >= MAX_FILES}
                    className={`w-full border-2 border-dashed rounded-xl p-6 flex flex-col items-center gap-2 transition-colors cursor-pointer hover:border-primary/50 hover:bg-accent/50 ${
                      errors.files ? "border-destructive" : "border-border"
                    } ${files.length >= MAX_FILES ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Clicca per caricare ({files.length}/{MAX_FILES})
                    </span>
                  </button>

                  {/* File list */}
                  {files.length > 0 && (
                    <div className="space-y-2 mt-3">
                      {files.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-accent rounded-lg px-3 py-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FileIcon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <span className="text-sm text-foreground truncate">{file.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0 ml-2"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {errors.files && (
                    <p className="text-sm text-destructive">{errors.files}</p>
                  )}
                </div>
              </div>

              {/* Submit */}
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
                      Invio in corso...
                    </>
                  ) : (
                    "Invia richiesta"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Assistenza;
