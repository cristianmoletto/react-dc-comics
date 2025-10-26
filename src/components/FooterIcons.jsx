export default function FooterIcons() {
  const footerIcons = [
    "Digital comics",
    "Dc merchandise",
    "Subscription",
    "Comic shop locator",
    "Dc Power Visa",
  ];

  const footerIconsJsx = footerIcons.map((footerIcon, index) => {
    return (
      <li key={index}>
        <a href="" className="link-light text-decoration-none">
          {footerIcon.toUpperCase()}
        </a>
      </li>
    );
  });

  return (
    <div className="row container-fluid bg-primary">
      <div className="row">
        <ul className="d-flex list-unstyled my-4 gap-4 justify-content-center">
          {footerIconsJsx}
        </ul>
      </div>
    </div>
  );
}
