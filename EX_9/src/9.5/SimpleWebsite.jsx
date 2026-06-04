function SimpleWebsite() {

  return (
    <div className="website-wrapper">

      <div className="website-header">

        <img
          src="https://upload.wikimedia.org/wikipedia/vi/2/2d/Logo_Tr%C6%B0%E1%BB%9Dng_%C4%90%E1%BA%A1i_h%E1%BB%8Dc_FPT.svg"
          alt="FPT Logo"
          className="website-logo"
        />

      </div>

      <div className="website-menu">

        <span>Home</span>
        <span>About</span>
        <span>Contact</span>

      </div>

      <div className="website-content">

        <h2>About</h2>

        <p>
          This is the about section of the website.
        </p>

        <h2>Contact</h2>

        <p>
          For any inquiries, please contact us at
          example@example.com.
        </p>

      </div>

      <div className="website-footer">

        © 2023 Website. All rights reserved.

      </div>

    </div>
  );
}

export default SimpleWebsite;