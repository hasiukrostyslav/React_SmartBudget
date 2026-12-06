import Modal from '@/components/ui/overlays/Modal';

interface LegalModalProps {
  ref: React.RefObject<HTMLDialogElement | null>;
}

export default function LegalModal({ ref }: LegalModalProps) {
  return (
    <Modal ref={ref}>
      {/* <ModalHeader />
      <ModalFooter /> */}
      test
    </Modal>
  );
}
