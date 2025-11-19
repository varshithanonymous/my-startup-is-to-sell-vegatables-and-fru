import { content } from "../content";

export default function Footer() {
  return (
    <footer className="border-t py-12">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <p className="text-sm opacity-60">
          © {new Date().getFullYear()} {content.brand_name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
