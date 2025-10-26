export default function FooterSocials() {
  return (
    <>
      <div className="row align-items-center bg-dark">
        <div className="col-12 col-md-12 col-lg-7">
          <a className="btn" href="">
            SIGN-UP NOW
          </a>
        </div>
        <div className="col-12 col-md-12 col-lg-5 d-flex gap-2 align-items-center flex-wrap">
        <a className="btn" href="">
          FOLLOW US
        </a>
        <ul className="d-flex text-decoration-none list-unstyled gap-2 align-items-center">
            <li><a href="">Facebook</a></li>
            <li><a href="">Twitter</a></li>
            <li><a href="">YouTube</a></li>
            <li><a href="">Pinterest</a></li>
            <li><a href="">Maps</a></li>
        </ul>
        </div>
      </div>
    </>
  );
}
