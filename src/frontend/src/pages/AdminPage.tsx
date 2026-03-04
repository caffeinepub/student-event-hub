import type { RegistrationRecord } from "@/backend.d";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import {
  useDeleteRegistration,
  useIsCallerAdmin,
  useRegistrationCount,
  useRegistrations,
} from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Download,
  Loader2,
  LogIn,
  LogOut,
  ShieldCheck,
  Trash2,
  Users,
  Zap,
} from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

// ─── Login View ──────────────────────────────────────────────────────────────
function LoginView() {
  const { login, isLoggingIn, isLoginError, loginError } =
    useInternetIdentity();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, oklch(0.52 0.19 258 / 0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 brand-gradient rounded-xl flex items-center justify-center shadow-brand-glow">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl text-foreground tracking-tight">
            SIS<span className="text-brand-blue">2026</span>
          </span>
        </div>

        <div className="bg-card rounded-3xl border border-border shadow-card p-8 text-center">
          <div className="w-14 h-14 rounded-2xl brand-gradient flex items-center justify-center mx-auto mb-5 shadow-brand-glow">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>

          <h1 className="text-2xl font-extrabold text-foreground mb-2">
            Admin Access
          </h1>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            Sign in with your Internet Identity to access the registrations
            dashboard. Only authorized administrators can view this area.
          </p>

          {isLoginError && (
            <div className="mb-6 p-3 rounded-xl bg-destructive/8 border border-destructive/20 text-sm text-destructive text-left">
              {loginError?.message ?? "Login failed. Please try again."}
            </div>
          )}

          <Button
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="admin.primary_button"
            className="w-full brand-gradient text-white font-semibold h-11 rounded-xl border-0 shadow-brand-glow hover:shadow-lg hover:scale-[1.01] transition-all"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                <LogIn className="mr-2 w-4 h-4" />
                Sign in with Internet Identity
              </>
            )}
          </Button>

          <div className="mt-6">
            <Link
              to="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-1.5"
              data-ocid="admin.secondary_button"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to event website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Not Admin View ───────────────────────────────────────────────────────────
function NotAdminView({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-5">
          <ShieldCheck className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="text-2xl font-extrabold text-foreground mb-2">
          Access Denied
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          You are signed in but do not have administrator privileges. Contact
          the event organizers if you believe this is a mistake.
        </p>
        <div className="flex flex-col gap-3">
          <Button
            variant="destructive"
            onClick={onLogout}
            data-ocid="admin.secondary_button"
          >
            <LogOut className="mr-2 w-4 h-4" />
            Sign out
          </Button>
          <Link to="/">
            <Button variant="outline" className="w-full">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to website
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Row ────────────────────────────────────────────────────────────
function RegistrationRow({
  record,
  index,
  onDelete,
  isDeleting,
}: {
  record: RegistrationRecord;
  index: number;
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
}) {
  const photoUrl = record.photoId?.getDirectURL();
  const initials = record.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const formattedDate = new Date(
    Number(record.timestamp / BigInt(1_000_000)),
  ).toLocaleDateString("en-BE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <TableRow
      data-ocid={`admin.row.${index}`}
      className="hover:bg-muted/30 transition-colors"
    >
      <TableCell className="text-muted-foreground text-sm font-mono w-12">
        {index}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8 rounded-lg border border-border">
            {photoUrl && <AvatarImage src={photoUrl} alt={record.fullName} />}
            <AvatarFallback className="rounded-lg bg-primary/10 text-primary text-xs font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium text-foreground text-sm">
            {record.fullName}
          </span>
        </div>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        <a
          href={`mailto:${record.email}`}
          className="hover:text-foreground transition-colors"
        >
          {record.email}
        </a>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground hidden lg:table-cell">
        {record.phone}
      </TableCell>
      <TableCell className="text-sm text-muted-foreground hidden xl:table-cell">
        {record.university}
      </TableCell>
      <TableCell className="text-sm text-muted-foreground hidden xl:table-cell">
        {record.department}
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Badge variant="secondary" className="font-medium text-xs">
          {record.yearOfStudy}
        </Badge>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground hidden lg:table-cell">
        {formattedDate}
      </TableCell>
      <TableCell>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              data-ocid={`admin.delete_button.${index}`}
              disabled={isDeleting}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/8 rounded-lg transition-colors"
            >
              {isDeleting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
              <span className="sr-only">Delete registration</span>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent data-ocid="admin.dialog">
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Registration</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to permanently delete the registration for{" "}
                <strong>{record.fullName}</strong>? This action cannot be
                undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel data-ocid="admin.cancel_button">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDelete(record.id)}
                data-ocid="admin.confirm_button"
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </TableCell>
    </TableRow>
  );
}

// ─── Dashboard View ───────────────────────────────────────────────────────────
function DashboardView({ onLogout }: { onLogout: () => void }) {
  const { data: registrations, isLoading, isError } = useRegistrations();
  const { data: count } = useRegistrationCount();
  const deleteMutation = useDeleteRegistration();
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = useCallback(
    (id: bigint) => {
      setDeletingId(id);
      deleteMutation.mutate(id, {
        onSuccess: () => {
          toast.success("Registration deleted successfully.");
          setDeletingId(null);
        },
        onError: () => {
          toast.error("Failed to delete registration. Please try again.");
          setDeletingId(null);
        },
      });
    },
    [deleteMutation],
  );

  const handleExportCSV = useCallback(() => {
    if (!registrations || registrations.length === 0) {
      toast.error("No registrations to export.");
      return;
    }

    const headers = [
      "ID",
      "Full Name",
      "Email",
      "Phone",
      "University",
      "Department",
      "Year",
      "GDPR Consent",
      "Registered At",
    ];

    const rows = registrations.map((r) => [
      r.id.toString(),
      `"${r.fullName}"`,
      r.email,
      r.phone,
      `"${r.university}"`,
      `"${r.department}"`,
      r.yearOfStudy,
      r.gdprConsent ? "Yes" : "No",
      new Date(Number(r.timestamp / BigInt(1_000_000))).toISOString(),
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sis2026-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("CSV exported successfully.");
  }, [registrations]);

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border shadow-xs">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 brand-gradient rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-foreground tracking-tight text-sm">
                SIS<span className="text-brand-blue">2026</span>
              </span>
            </Link>
            <span className="text-muted-foreground/40 text-sm">/</span>
            <span className="text-sm font-semibold text-foreground">
              Admin Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className="hidden sm:flex items-center gap-1.5 font-medium"
            >
              <Users className="w-3 h-3" />
              {count?.toString() ?? "0"} registrations
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              data-ocid="admin.secondary_button"
              className="text-sm"
            >
              <LogOut className="mr-2 w-3.5 h-3.5" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Registrations Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage all student registrations for the Student Innovation Summit
              2026.
            </p>
          </div>
          <Button
            onClick={handleExportCSV}
            data-ocid="admin.primary_button"
            className="brand-gradient text-white font-semibold border-0 shadow-brand-glow hover:shadow-lg hover:scale-[1.01] transition-all"
          >
            <Download className="mr-2 w-4 h-4" />
            Export CSV
          </Button>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Registrations", value: count?.toString() ?? "0" },
            {
              label: "This Week",
              value: registrations
                ? registrations
                    .filter((r) => {
                      const d = new Date(
                        Number(r.timestamp / BigInt(1_000_000)),
                      );
                      const week = new Date();
                      week.setDate(week.getDate() - 7);
                      return d > week;
                    })
                    .length.toString()
                : "0",
            },
            {
              label: "With Photo",
              value: registrations
                ? registrations
                    .filter((r) => r.photoId != null)
                    .length.toString()
                : "0",
            },
            {
              label: "Universities",
              value: registrations
                ? new Set(
                    registrations.map((r) => r.university),
                  ).size.toString()
                : "0",
            },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="bg-card rounded-2xl border border-border p-5 shadow-card"
            >
              <p className="text-2xl font-extrabold text-foreground tracking-tight">
                {value}
              </p>
              <p className="text-xs text-muted-foreground mt-1 font-medium">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div
          className="bg-card rounded-2xl border border-border shadow-card overflow-hidden"
          data-ocid="admin.table"
        >
          {isLoading ? (
            <div data-ocid="admin.loading_state" className="p-6 space-y-3">
              {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                <Skeleton key={k} className="h-12 rounded-xl" />
              ))}
            </div>
          ) : isError ? (
            <div data-ocid="admin.error_state" className="p-12 text-center">
              <p className="text-destructive font-semibold mb-2">
                Failed to load registrations
              </p>
              <p className="text-sm text-muted-foreground">
                Please refresh the page or contact support.
              </p>
            </div>
          ) : !registrations || registrations.length === 0 ? (
            <div data-ocid="admin.empty_state" className="p-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="font-semibold text-foreground mb-1">
                No registrations yet
              </p>
              <p className="text-sm text-muted-foreground">
                Student registrations will appear here once the form is
                submitted.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-border bg-muted/30">
                    <TableHead className="w-12 text-xs font-bold text-muted-foreground">
                      #
                    </TableHead>
                    <TableHead className="text-xs font-bold text-muted-foreground">
                      Name
                    </TableHead>
                    <TableHead className="text-xs font-bold text-muted-foreground">
                      Email
                    </TableHead>
                    <TableHead className="text-xs font-bold text-muted-foreground hidden lg:table-cell">
                      Phone
                    </TableHead>
                    <TableHead className="text-xs font-bold text-muted-foreground hidden xl:table-cell">
                      University
                    </TableHead>
                    <TableHead className="text-xs font-bold text-muted-foreground hidden xl:table-cell">
                      Department
                    </TableHead>
                    <TableHead className="text-xs font-bold text-muted-foreground hidden md:table-cell">
                      Year
                    </TableHead>
                    <TableHead className="text-xs font-bold text-muted-foreground hidden lg:table-cell">
                      Registered
                    </TableHead>
                    <TableHead className="w-12" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrations.map((record, idx) => (
                    <RegistrationRow
                      key={record.id.toString()}
                      record={record}
                      index={idx + 1}
                      onDelete={handleDelete}
                      isDeleting={deletingId === record.id}
                    />
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────
export default function AdminPage() {
  const { identity, clear, isInitializing } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const { data: isAdmin, isLoading: checkingAdmin } = useIsCallerAdmin();

  const handleLogout = useCallback(() => {
    clear();
  }, [clear]);

  if (isInitializing || (isLoggedIn && checkingAdmin)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div
          data-ocid="admin.loading_state"
          className="flex flex-col items-center gap-4"
        >
          <div className="w-12 h-12 brand-gradient rounded-2xl flex items-center justify-center shadow-brand-glow animate-pulse">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <p className="text-sm text-muted-foreground font-medium">Loading…</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginView />;
  }

  if (!isAdmin) {
    return <NotAdminView onLogout={handleLogout} />;
  }

  return <DashboardView onLogout={handleLogout} />;
}
