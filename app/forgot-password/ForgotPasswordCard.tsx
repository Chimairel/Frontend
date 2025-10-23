import React from 'react';

const ForgotPasswordCard: React.FC = () => {
  return (
    <div className="bg-white p-10 rounded-2xl shadow-lg w-[400px] text-center border border-[#c8c8c8]/30">
      {/* Title */}
      <h2 className="text-2xl font-extrabold text-[#7B1113] mb-4 tracking-wide">
        FORGOT PASSWORD
      </h2>

      {/* Subtitle */}
      <p className="text-sm text-[#7B1113]/80 mb-6">
        Fill up the following requirements
      </p>

      {/* Form */}
      <form>
        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 mb-4 border-2 border-[#7B1113] rounded-md text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#7B1113]/70"
        />
        <input
          type="email"
          placeholder="Email/Contact Number"
          className="w-full p-3 mb-6 border-2 border-[#7B1113] rounded-md text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#7B1113]/70"
        />
        <button
          type="submit"
          className="w-full py-2 bg-[#7B1113] text-white font-semibold rounded-full hover:bg-[#5e0d0f] transition duration-200"
        >
          CONTINUE
        </button>
      </form>

      {/* Back to login */}
      <p className="mt-5 text-sm text-[#7B1113]/80">
        Remember your password?
        <a href="/login" className="text-[#7B1113] font-medium hover:underline ml-1">
          Login here.
        </a>
      </p>
    </div>
  );
};

export default ForgotPasswordCard;
