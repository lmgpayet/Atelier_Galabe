const WHATSAPP_NUMBER = "262600000000";
const DEFAULT_MESSAGE =
  "Bonjour Atelier Galabé, je souhaiterais en savoir plus sur une pièce personnalisée.";

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Atelier Galabé sur WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_30px_-8px_rgba(30,30,28,0.5)] transition-transform duration-300 ease-soft hover:scale-105"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-white"
        aria-hidden="true"
      >
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.607 1.905 6.472L4 29l7.72-1.865A11.93 11.93 0 0 0 16.001 27C22.629 27 28 21.627 28 15S22.629 3 16.001 3Zm0 21.75a9.7 9.7 0 0 1-4.95-1.36l-.355-.21-4.582 1.107 1.128-4.463-.232-.366A9.71 9.71 0 0 1 5.25 15c0-5.93 4.82-10.75 10.751-10.75 5.93 0 10.75 4.82 10.75 10.75s-4.82 10.75-10.75 10.75Zm5.89-8.06c-.322-.161-1.904-.94-2.2-1.047-.295-.108-.51-.161-.725.161-.215.322-.833 1.047-1.022 1.262-.188.215-.376.242-.698.081-.322-.161-1.36-.502-2.591-1.605-.958-.855-1.605-1.91-1.793-2.232-.188-.322-.02-.496.141-.657.145-.144.322-.376.483-.564.161-.188.215-.322.322-.537.108-.215.054-.403-.027-.564-.081-.161-.725-1.75-.994-2.396-.262-.63-.528-.545-.725-.555l-.617-.011c-.215 0-.564.081-.86.403-.295.322-1.128 1.102-1.128 2.687s1.155 3.117 1.316 3.332c.161.215 2.273 3.47 5.507 4.866.769.332 1.37.53 1.838.678.772.246 1.475.211 2.031.128.62-.093 1.904-.778 2.173-1.529.269-.752.269-1.396.188-1.53-.081-.132-.295-.215-.617-.376Z" />
      </svg>
      <span className="absolute -top-1 -right-1 h-3 w-3 animate-fade-in rounded-full bg-corail ring-2 ring-ecru" />
    </a>
  );
}
