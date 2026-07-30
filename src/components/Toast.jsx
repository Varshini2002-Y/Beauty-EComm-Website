import { useToast } from '../context/ToastContext.jsx';

export default function Toast() {
  const { message } = useToast();
  if (!message) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-ink text-white px-6 py-3 rounded-full text-sm font-semibold shadow-2xl z-[90] animate-pop">
      {message}
    </div>
  );
}
