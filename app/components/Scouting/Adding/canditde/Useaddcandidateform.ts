import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { createCandidate, updateCandidateStatus } from "@/features/candidate/candidates/candidates.thunks";
import { type CreateCandidatePayload } from "@/features/candidate/candidates/candidates.types";
import { EMPTY_FORM } from "./Constants";

export function useAddCandidateForm(onClose: () => void) {
  const dispatch = useAppDispatch();
  const isMutating = useAppSelector((s) => s.candidates.isMutating);
  const mutationError = useAppSelector((s) => s.candidates.mutationError);

  const [form, setForm] = useState<CreateCandidatePayload>(EMPTY_FORM);
  const [selectedStatus, setSelectedStatus] = useState<number>(0);

  const set = (field: keyof CreateCandidatePayload, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const num = (v: string) => (v === "" ? 0 : Number(v));

  const toggleStatus = (flag: number) =>
    setSelectedStatus((prev) => ((prev & flag) === flag ? prev & ~flag : prev | flag));

  const handleSubmit = async () => {
    try {
      const candidate = await dispatch(createCandidate(form)).unwrap();

      if (selectedStatus !== 0) {
        if (!candidate?.id) {
          // الباك إند رجّع الكانديدت من غير id - مينفعش نكمل تحديث الحالة
          console.error("createCandidate response is missing `id`:", candidate);
          return;
        }
        await dispatch(
          updateCandidateStatus({
            id: candidate.id,
            status: selectedStatus,
            add: true,
          }),
        ).unwrap();
      }

      setForm(EMPTY_FORM);
      setSelectedStatus(0);
      onClose();
    } catch {
      // الإيرور هيبان تحت في الفورم من mutationError (سواء من createCandidate أو updateCandidateStatus)
    }
  };

  return {
    form,
    set,
    num,
    selectedStatus,
    toggleStatus,
    isMutating,
    mutationError,
    handleSubmit,
  };
}