import React from "react";
import Flower from "../../image/flower.svg";
import "../scss/login/login.scss";

const Login = () => {
  return (
    <div className="auth">
      <div className="auth__container">
        <div className="auth__grid">
       {/* bên trái nhé */}
          <div className="auth__col auth__col--form">
            <div className="auth__form">
              <h1 className="auth__title">
                Welcome Back <span className="auth__wave">👋</span>
              </h1>
              <p className="auth__desc">
                Today is a new day. It’s your day. You shape it.<br />
                Sign in to start managing your projects.
              </p>

              <form>
                <label className="auth__label">Email</label>
                <div className="field">
                  <input type="email" placeholder="Example@email.com" />
                </div>

                <label className="auth__label">Password</label>
                <div className="field">
                  <input type="password" placeholder="At least 8 characters" />
                </div>

                <div className="auth__forgot">
                  <a href="#">Forgot Password?</a>
                </div>

                <button className="btn btn--primary" type="submit">
                  Sign in
                </button>

                <div className="divider">
                  <span>Or</span>
                </div>

                <button type="button" className="btn btn--oauth">
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="g" />
                  <span>Sign in with Google</span>
                </button>

                <button type="button" className="btn btn--oauth">
                  <img src="https://www.svgrepo.com/show/452196/facebook-1.svg" alt="f" />
                  <span>Sign in with Facebook</span>
                </button>

                <p className="auth__bottom">
                  Don’t you have an account? <a href="#">Sign up</a>
                </p>
              </form>

              <p className="auth__copy">© 2023 ALL RIGHTS RESERVED</p>
            </div>
          </div>

          {/* phải nhé */}
          <div className="auth__col auth__col--art">
            <div className="art">
              <img src={Flower} alt="Flower" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
