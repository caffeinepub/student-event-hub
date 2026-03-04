import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSubmitRegistration } from "@/hooks/useQueries";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  AlertCircle,
  CheckCircle2,
  ImageIcon,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { type ChangeEvent, useCallback, useRef, useState } from "react";

const YEAR_OPTIONS = [
  { value: "1st", label: "1st Year (Bachelor)" },
  { value: "2nd", label: "2nd Year (Bachelor)" },
  { value: "3rd", label: "3rd Year (Bachelor)" },
  { value: "4th", label: "4th Year (Master/Bachelor)" },
  { value: "5th", label: "5th Year (Master)" },
  { value: "PhD", label: "PhD Candidate" },
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png"];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  university: string;
  department: string;
  yearOfStudy: string;
  gdprConsent: boolean;
}

const initialForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  university: "",
  department: "",
  yearOfStudy: "",
  gdprConsent: false,
};

export default function RegistrationSection() {
  const sectionRef = useScrollReveal<HTMLElement>("visible");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormState>(initialForm);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [isDragging, setIsDragging] = useState(false);

  const mutation = useSubmitRegistration();

  const setField = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    },
    [],
  );

  const handleFile = useCallback((file: File) => {
    setPhotoError("");
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setPhotoError("Only JPEG and PNG files are accepted.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setPhotoError("File size must not exceed 5MB.");
      return;
    }
    setPhotoFile(file);
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
  }, []);

  const handleFileChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const clearPhoto = useCallback(() => {
    setPhotoFile(null);
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(null);
    setPhotoError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [photoPreview]);

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) errors.fullName = "Full name is required.";
    if (!form.email.trim()) errors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errors.email = "Enter a valid email address.";
    if (!form.phone.trim()) errors.phone = "Phone number is required.";
    if (!form.university.trim())
      errors.university = "University or college name is required.";
    if (!form.department.trim()) errors.department = "Department is required.";
    if (!form.yearOfStudy) errors.yearOfStudy = "Please select your year.";
    if (!form.gdprConsent)
      errors.gdprConsent = "You must agree to GDPR consent to register.";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    let photoBytes: Uint8Array | null = null;
    if (photoFile) {
      const buffer = await photoFile.arrayBuffer();
      photoBytes = new Uint8Array(buffer);
    }

    mutation.mutate({
      ...form,
      photoBytes,
    });
  };

  if (mutation.isSuccess) {
    return (
      <section
        id="register"
        data-ocid="registration.section"
        className="py-24 sm:py-32 bg-background"
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div
            data-ocid="registration.success_state"
            className="text-center bg-card rounded-3xl border border-green-200 shadow-card p-12"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-extrabold text-foreground mb-3">
              Registration Successful!
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              We've received your registration for the Student Innovation Summit
              2026. We'll be in touch soon with further details.
            </p>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
              <CheckCircle2 className="w-4 h-4" />
              Confirmed — keep an eye on your inbox
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="register"
      data-ocid="registration.section"
      ref={sectionRef}
      className="section-reveal py-24 sm:py-32"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.985 0.002 250) 0%, oklch(0.96 0.012 250) 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue mb-4 bg-primary/8 px-3 py-1.5 rounded-full">
            Registration
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight tracking-tight mb-4">
            Secure Your Spot
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Fill in the form below to register. Registration is free and open to
            all Belgian university and college students.
          </p>
        </div>

        {/* Form card */}
        <div className="bg-card rounded-3xl border border-border shadow-card p-8 sm:p-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Row 1: Full Name + Email */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label
                  htmlFor="fullName"
                  className="text-sm font-semibold text-foreground"
                >
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Marie Dupont"
                  value={form.fullName}
                  onChange={(e) => setField("fullName", e.target.value)}
                  data-ocid="registration.input"
                  className={`h-11 rounded-xl ${fieldErrors.fullName ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  autoComplete="name"
                />
                {fieldErrors.fullName && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-semibold text-foreground"
                >
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="marie@student.kuleuven.be"
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                  className={`h-11 rounded-xl ${fieldErrors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  autoComplete="email"
                />
                {fieldErrors.email && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Phone + University */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label
                  htmlFor="phone"
                  className="text-sm font-semibold text-foreground"
                >
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+32 470 12 34 56"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  className={`h-11 rounded-xl ${fieldErrors.phone ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  autoComplete="tel"
                />
                {fieldErrors.phone && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="university"
                  className="text-sm font-semibold text-foreground"
                >
                  University / College{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="university"
                  type="text"
                  placeholder="KU Leuven"
                  value={form.university}
                  onChange={(e) => setField("university", e.target.value)}
                  className={`h-11 rounded-xl ${fieldErrors.university ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  autoComplete="organization"
                />
                {fieldErrors.university && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.university}
                  </p>
                )}
              </div>
            </div>

            {/* Row 3: Department + Year */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label
                  htmlFor="department"
                  className="text-sm font-semibold text-foreground"
                >
                  Department <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="department"
                  type="text"
                  placeholder="Computer Science"
                  value={form.department}
                  onChange={(e) => setField("department", e.target.value)}
                  className={`h-11 rounded-xl ${fieldErrors.department ? "border-destructive focus-visible:ring-destructive" : ""}`}
                />
                {fieldErrors.department && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.department}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="yearOfStudy"
                  className="text-sm font-semibold text-foreground"
                >
                  Year of Study <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.yearOfStudy}
                  onValueChange={(v) => setField("yearOfStudy", v)}
                >
                  <SelectTrigger
                    id="yearOfStudy"
                    data-ocid="registration.select"
                    className={`h-11 rounded-xl ${fieldErrors.yearOfStudy ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  >
                    <SelectValue placeholder="Select year…" />
                  </SelectTrigger>
                  <SelectContent>
                    {YEAR_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldErrors.yearOfStudy && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.yearOfStudy}
                  </p>
                )}
              </div>
            </div>

            {/* Photo upload */}
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-foreground">
                Profile Photo{" "}
                <span className="text-muted-foreground font-normal">
                  (optional, JPEG/PNG, max 5MB)
                </span>
              </Label>

              {photoPreview ? (
                <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-secondary/30">
                  <img
                    src={photoPreview}
                    alt="Preview"
                    className="w-16 h-16 rounded-xl object-cover border border-border shadow-xs"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {photoFile?.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {photoFile
                        ? `${(photoFile.size / 1024).toFixed(1)} KB`
                        : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearPhoto}
                    className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                    aria-label="Remove photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div
                  data-ocid="registration.dropzone"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
                    isDragging
                      ? "border-primary bg-primary/5 scale-[1.01]"
                      : "border-border"
                  }`}
                >
                  <div className="flex flex-col items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        isDragging ? "bg-primary/10" : "bg-muted"
                      }`}
                    >
                      {isDragging ? (
                        <ImageIcon className="w-6 h-6 text-primary" />
                      ) : (
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {isDragging
                          ? "Drop your photo here"
                          : "Drag & drop or click to upload"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        JPEG or PNG, maximum 5MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-ocid="registration.upload_button"
                    className="mt-4 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                  >
                    Browse files
                  </button>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Upload profile photo"
              />

              {photoError && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {photoError}
                </p>
              )}
            </div>

            {/* GDPR Consent */}
            <div
              className={`flex items-start gap-3 p-5 rounded-xl border transition-colors ${
                fieldErrors.gdprConsent
                  ? "border-destructive bg-destructive/5"
                  : "border-border bg-secondary/20"
              }`}
            >
              <Checkbox
                id="gdprConsent"
                checked={form.gdprConsent}
                onCheckedChange={(checked) =>
                  setField("gdprConsent", checked === true)
                }
                data-ocid="registration.checkbox"
                className="mt-0.5"
              />
              <div className="space-y-1">
                <Label
                  htmlFor="gdprConsent"
                  className="text-sm font-medium text-foreground cursor-pointer leading-relaxed"
                >
                  I agree to the processing of my personal data in accordance
                  with{" "}
                  <a
                    href="https://gdpr.eu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue underline underline-offset-2 hover:text-brand-blue-dark"
                  >
                    GDPR regulations
                  </a>
                  . <span className="text-destructive">*</span>
                </Label>
                <p className="text-xs text-muted-foreground">
                  Your data is stored securely and used only for event
                  administration. You can request deletion at any time.
                </p>
              </div>
            </div>
            {fieldErrors.gdprConsent && (
              <p className="text-xs text-destructive flex items-center gap-1 -mt-4">
                <AlertCircle className="w-3 h-3" />
                {fieldErrors.gdprConsent}
              </p>
            )}

            {/* Error state */}
            {mutation.isError && (
              <div
                data-ocid="registration.error_state"
                className="flex items-start gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/5 text-sm text-destructive"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  Registration failed. Please try again or contact us at{" "}
                  <a
                    href="mailto:info@studentevents.be"
                    className="underline underline-offset-2"
                  >
                    info@studentevents.be
                  </a>
                  .
                </span>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              data-ocid="registration.submit_button"
              disabled={mutation.isPending}
              className="w-full brand-gradient text-white font-semibold h-12 rounded-xl text-base shadow-brand-glow hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 border-0 disabled:opacity-70 disabled:scale-100 disabled:shadow-none"
            >
              {mutation.isPending ? (
                <span
                  data-ocid="registration.loading_state"
                  className="flex items-center gap-2"
                >
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting your registration…
                </span>
              ) : (
                "Submit Registration"
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Fields marked with <span className="text-destructive">*</span> are
              required.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
