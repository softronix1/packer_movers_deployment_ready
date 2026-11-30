import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Header() {
  const [isDropDownVisible, setIsDropDownVisible] = useState(false);
  const [isSideBarVisible, setIsSideBarVisible] = useState(false);
  const [userRole, setUserRole] = useState("");

  const navigate = useNavigate();

  const toogleDropDown = () => {
    setIsDropDownVisible(!isDropDownVisible);
  };

  const toogleSideBar = () => {
    setIsSideBarVisible(!isSideBarVisible);
  };

  useEffect(() => {
    // FIXED HERE
    const role = localStorage.getItem("role") || "";
    setUserRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    setUserRole("");
    navigate("/");
  };

  return (
    <header className="bg-slate-800 border">
      <nav
        className="flex max-w-[1550px] mx-auto items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5 text-white">
            <h1>LOGO</h1>
          </Link>
        </div>

        {/* Hamburger Menu */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="hover:cursor-pointer -m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
            onClick={toogleSideBar}
          >
            <span className="sr-only">Open main menu</span>

            <svg
              className="size-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden lg:flex lg:gap-x-12">
          <Link to="/" className="text-sm font-semibold text-white">
            Home
          </Link>

          <Link to="/about" className="text-sm font-semibold text-white">
            About
          </Link>

          {/* Admin */}
          {userRole === "admin" && (
            <>
              <Link
                to="/admin-dashboard"
                className="text-sm font-semibold text-white"
              >
                Dashboard
              </Link>

              <Link
                to="/service-registration"
                className="text-sm font-semibold text-white"
              >
                Add Service
              </Link>

              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-white"
              >
                Logout
              </button>
            </>
          )}

          {/* Customer */}
          {userRole === "customer" && (
            <>
              <Link
                to="/customer-dashboard"
                className="text-sm font-semibold text-white"
              >
                Dashboard
              </Link>

              <Link
                to="/update"
                className="text-sm font-semibold text-white"
              >
                My Account
              </Link>

              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-white"
              >
                Logout
              </button>
            </>
          )}

          {/* Agent */}
          {userRole === "agent" && (
            <>
              <Link
                to="/agent-dashboard"
                className="text-sm font-semibold text-white"
              >
                Dashboard
              </Link>

              <Link
                to="/update"
                className="text-sm font-semibold text-white"
              >
                My Account
              </Link>

              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-white"
              >
                Logout
              </button>
            </>
          )}

          {/* Guest User */}
          {!userRole && (
            <>
              <div className="relative">
                <button
                  type="button"
                  className="flex items-center gap-x-1 text-sm font-semibold text-white"
                  onClick={toogleDropDown}
                >
                  Login

                  <svg
                    className="size-5 flex-none text-gray-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {/* Dropdown */}
                {isDropDownVisible && (
                  <div className="absolute top-full -left-8 z-10 mt-3 w-[250px] overflow-hidden rounded-2xl bg-white shadow-lg">
                    <div className="p-4">
                      <h1
                        onClick={() => navigate("/user-login")}
                        className="hover:bg-gray-200 cursor-pointer rounded-md px-3 py-3"
                      >
                        User
                      </h1>

                      <h1
                        onClick={() => navigate("/admin-login")}
                        className="hover:bg-gray-200 cursor-pointer rounded-md px-3 py-3"
                      >
                        Admin
                      </h1>

                      <h1
                        onClick={() => navigate("/agent-login")}
                        className="hover:bg-gray-200 cursor-pointer rounded-md px-3 py-3"
                      >
                        Agent
                      </h1>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/register"
                className="text-sm font-semibold text-white"
              >
                Register
              </Link>

              <Link
                to="/feedback"
                className="text-sm font-semibold text-white"
              >
                Feedback
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;