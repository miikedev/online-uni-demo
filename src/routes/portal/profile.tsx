import { Show, createSignal } from "solid-js";
import PortalLayout from "~/components/portal/PortalLayout";
import ProfileEditForm from "~/components/portal/profile/ProfileEditForm";
import ProfileHeader from "~/components/portal/profile/ProfileHeader";
import ProfileViewPanel from "~/components/portal/profile/ProfileViewPanel";
import FilePreviewModal from "~/components/ui/FilePreviewModal";
import { showToast } from "~/components/ui/Toast";
import { useAdmission } from "~/lib/admission-store";

export default function PortalProfileRoute() {
  const [state, actions] = useAdmission();
  const [mode, setMode] = createSignal<"view" | "edit">("view");
  const [previewOpen, setPreviewOpen] = createSignal(false);

  const save = () => {
    setMode("view");
    showToast("Profile updated successfully");
  };

  return (
    <PortalLayout title="My Profile">
      <div class="mb-1 text-[22px] font-extrabold text-blue">My Profile</div>
      <p class="mb-7 text-[14px] leading-[1.6] text-ink-soft">View and manage your personal, academic, and guardian information.</p>

      <ProfileHeader profile={state.profile} onEdit={() => setMode("edit")} />

      <Show
        when={mode() === "view"}
        fallback={
          <ProfileEditForm
            profile={state.profile}
            file={state.profileFile}
            onChange={actions.updateProfile}
            onFileAttach={actions.setProfileFile}
            onFileRemove={actions.removeProfileFile}
            onFilePreview={() => setPreviewOpen(true)}
            onCancel={() => setMode("view")}
            onSave={save}
          />
        }
      >
        <ProfileViewPanel profile={state.profile} file={state.profileFile} />
      </Show>

      <FilePreviewModal
        open={previewOpen()}
        onClose={() => setPreviewOpen(false)}
        title="Academic Records"
        file={state.profileFile}
      />
    </PortalLayout>
  );
}
