/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import ManagementPageHeader from "@/components/shared/ManagementPageHeader";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import BookScheduleDialog from "./BookScheduleDialog";

interface MySchedulesHeaderProps {
  availableSchedules: any[];
  isVerified?: boolean;
}

const MySchedulesHeader = ({
  availableSchedules,
  isVerified = true,
}: MySchedulesHeaderProps) => {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSuccess = () => {
    setIsDialogOpen(false);
    startTransition(() => {
      router.refresh();
    });
  };

  const handleOpenDialog = () => {
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  return (
    <>
      <BookScheduleDialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        onSuccess={handleSuccess}
        availableSchedules={availableSchedules}
      />

      <ManagementPageHeader
        title="My Schedules"
        description={
          isVerified
            ? "Manage your availability and time slots for patient consultations"
            : "Your credentials must be verified before opening consultation schedules"
        }
        action={
          isVerified
            ? {
                label: "Book Schedule",
                icon: Plus,
                onClick: handleOpenDialog,
              }
            : undefined
        }
      />
    </>
  );
};

export default MySchedulesHeader;
