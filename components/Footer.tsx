export default function Footer() {
  return (
    <footer className="my-12 border-t border-slate-100 pt-8 text-center">
      <p className="text-sm text-slate-500 font-medium">
        Hak Cipta © {new Date().getFullYear()} Muhammad Hafizh Portfolio. All rights reserved.
      </p>
      <p className="text-xs text-slate-400 mt-2">
        Built with Next.js & React
      </p>
    </footer>
  );
}
