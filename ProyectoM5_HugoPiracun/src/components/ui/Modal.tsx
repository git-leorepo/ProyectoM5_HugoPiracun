type ModalProps ={
    isOpen: boolean;
    onClose: () => void;    
};

export function Modal({isOpen}:ModalProps){
    if (!isOpen) return null;
    return <div>Modal</div>    
}