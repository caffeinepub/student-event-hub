import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalBlob } from "../backend";
import { useActor } from "./useActor";

// ─── Queries ─────────────────────────────────────────────────────────────────

export function useRegistrations() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["registrations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRegistrations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegistrationCount() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["registrationCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getRegistrationCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Mutations ────────────────────────────────────────────────────────────────

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  university: string;
  department: string;
  yearOfStudy: string;
  photoBytes: Uint8Array | null;
  gdprConsent: boolean;
}

export function useSubmitRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: RegistrationFormData) => {
      if (!actor) throw new Error("Not connected to backend");

      let photoBlob: ExternalBlob | null = null;
      if (data.photoBytes) {
        photoBlob = ExternalBlob.fromBytes(
          new Uint8Array(data.photoBytes) as Uint8Array<ArrayBuffer>,
        );
      }

      return actor.submitRegistration(
        data.fullName,
        data.email,
        data.phone,
        data.university,
        data.department,
        data.yearOfStudy,
        photoBlob,
        data.gdprConsent,
      );
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["registrations"] });
      void queryClient.invalidateQueries({ queryKey: ["registrationCount"] });
    },
  });
}

export function useDeleteRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected to backend");
      return actor.deleteRegistration(id);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["registrations"] });
      void queryClient.invalidateQueries({ queryKey: ["registrationCount"] });
    },
  });
}
