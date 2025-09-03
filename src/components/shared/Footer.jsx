export default function Footer() {
  return (
    <footer className="mt-10 py-6 text-center text-sm text-neutral-500 border-t border-neutral-200 dark:border-neutral-800">
      <p>
        © {new Date().getFullYear()} Radi Tech. All rights reserved. <br />
        Developed by <span className="font-medium">Radi Tech</span>
      </p>
    </footer>
  );
}
