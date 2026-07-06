import { useState, useEffect } from "react";
import {
  Eye,
  EyeOff,
  User,
  Lock,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

import loginBanner from "../../assets/images/login-banner.png";
import cartCrewLogo from "../../assets/logos/cartcrew-logo.png";

import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    otp: "",
  });

  useEffect(() => {
    let interval;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    setFormData({
      ...formData,
      otp: value,
    });
  };

  const handleSendOtp = () => {
    if (!formData.username) {
      toast.error("Enter Username First");
      return;
    }

    if (!formData.password) {
      toast.error("Enter Password First");
      return;
    }

    toast.success("OTP Sent Successfully");
    setTimer(30);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.username) {
      toast.error("Please Enter Username");
      return;
    }

    if (!formData.password) {
      toast.error("Please Enter Password");
      return;
    }

    if (!formData.otp) {
      toast.error("Please Enter OTP");
      return;
    }

    if (formData.otp !== "1234") {
      toast.error("Invalid OTP");
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      toast.success("Login Successful");

setTimeout(() => {
  navigate("/home");
}, 1000);
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex overflow-hidden">
      {/* LEFT IMAGE */}

      <div className="hidden lg:block lg:w-[42%]">
        <img
          src={loginBanner}
          alt="Cart Crew"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* RIGHT FORM */}

      <div className="w-full lg:w-[58%] bg-slate-50 flex items-center justify-center px-8">
        <div className="w-full max-w-lg">
          {/* LOGO */}

          <div className="flex justify-center mb-4">
            <img
              src={cartCrewLogo}
              alt="Cart Crew Logo"
              className="w-56"
            />
          </div>

          {/* HEADING */}

          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-[#1E3A6D] mb-2">
              Welcome Back!
            </h1>

            <p className="text-gray-500">
              Login to your account to continue
            </p>
          </div>

          {/* FORM */}

          <form
            onSubmit={handleLogin}
            className="space-y-4"
          >
            {/* USERNAME */}

            <div>
              <label className="block mb-2 text-[#1E3A6D] font-semibold">
                Username
              </label>

              <div className="relative">
                <User
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="username"
                  autoComplete="username"
                  placeholder="Enter Username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#1E3A6D]"
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div>
              <label className="block mb-2 text-[#1E3A6D] font-semibold">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="new-password"
                  data-lpignore="true"
                  data-form-type="other"
                  placeholder="Enter Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-12 py-3 outline-none focus:border-[#1E3A6D] appearance-none"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  className="text-[#1E3A6D] text-sm hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {/* OTP */}

            <div>
              <label className="block mb-2 text-[#1E3A6D] font-semibold">
                OTP
              </label>

              <div className="relative">
                <ShieldCheck
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="otp"
                  maxLength={4}
                  placeholder="Enter OTP"
                  value={formData.otp}
                  onChange={handleOtpChange}
                  className="w-full border border-gray-300 rounded-xl pl-12 pr-32 py-3 outline-none focus:border-[#1E3A6D]"
                />

                <button
                  type="button"
                  disabled={timer > 0}
                  onClick={handleSendOtp}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#F58220] hover:bg-[#e17014] disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm"
                >
                  {timer > 0
                    ? `${timer}s`
                    : "Send OTP"}
                </button>
              </div>
            </div>

            {/* LOGIN */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1E3A6D] hover:bg-[#16305c] disabled:bg-gray-400 text-white py-3 rounded-xl font-semibold flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Login"
              )}
            </button>
          </form>

          {/* CONTACT ADMIN */}

          <div className="text-center mt-5 text-gray-500">
            Don't have an account?
            <span className="text-[#1E3A6D] font-semibold ml-2 cursor-pointer hover:underline">
              Contact Admin
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;