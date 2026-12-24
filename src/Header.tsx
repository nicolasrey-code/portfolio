function Header() {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-16">
      <div className="flex items-center gap-2">
        <span aria-hidden className="size-3.5 rounded-full bg-brand" />
        <p className="font-semibold whitespace-nowrap">Nicolas Rey</p>
      </div>
      <a
        href="/CV_web_ReyNicolas.pdf"
        download
        className="btn bg-brand px-4 font-display text-label whitespace-nowrap text-white"
      >
        <span className="max-sm:hidden">Télécharger mon </span>
        <span className="sm:hidden">Mon </span>CV
      </a>
    </header>
  );
}

export default Header;
