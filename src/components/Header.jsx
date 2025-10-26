export default function Header() {
  const navLinks = [
    "Characters",
    "Comics",
    "Movies",
    "Tv",
    "Games",
    "Collectibles",
    "Videos",
    "Fans",
    "News",
    "Shop",
  ];

  const navLinksjsx = navLinks.map((navLink, index) => {
    return (
      <li key={index}>
        <a href="" className="text-decoration-none link-dark">{navLink.toUpperCase()}</a>
      </li>
    );
  });


  return (
    <header className="d-flex justify-content-between container align-items-center">
      <img src="/src/assets/img/dc-logo.png" alt="DC Logo" />
      <nav>
        <ul className="d-flex list-unstyled justify-content-between px-3 gap-3">
          {navLinksjsx}
        </ul>
      </nav>
    </header>
  );
}
