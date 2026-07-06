import { useState } from "react";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Paperclip,
  Send,
} from "lucide-react";

import MainLayout from "../../components/layout/MainLayout";

function ContactUs() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your message has been submitted successfully.");

    setSubject("");
    setMessage("");
    setAttachment(null);
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}

<div className="bg-white rounded-[32px] p-8 flex items-center justify-between border border-slate-100">

  <div>

    <h1 className="text-5xl font-bold">
      Contact Us
    </h1>

    <p className="text-slate-500 text-xl mt-2">
      Need assistance? Reach out to our support team and we'll be happy to help.
    </p>

  </div>

  <div className="hidden lg:flex items-center gap-4">

    <div className="w-20 h-20 rounded-full bg-[#FFF1F1] flex items-center justify-center text-4xl">
  📞
</div>

  </div>

</div>
{/* Contact Information */}

<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  {/* Phone */}

  <div className="bg-[#EAF3FF] rounded-[28px] p-6 border border-slate-100">

    <div className="w-14 h-14 rounded-2xl bg-[#0076D7] flex items-center justify-center mb-5">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="10" fill="#0076D7"/>
<path d="M11.0333 17.9833C13.4333 22.7 17.3 26.55 22.0167 28.9667L25.6833 25.3C26.1333 24.85 26.8 24.7 27.3833 24.9C29.25 25.5167 31.2667 25.85 33.3333 25.85C34.25 25.85 35 26.6 35 27.5167V33.3333C35 34.25 34.25 35 33.3333 35C17.6833 35 5 22.3167 5 6.66667C5 5.75 5.75 5 6.66667 5H12.5C13.4167 5 14.1667 5.75 14.1667 6.66667C14.1667 8.75 14.5 10.75 15.1167 12.6167C15.3 13.2 15.1667 13.85 14.7 14.3167L11.0333 17.9833Z" fill="white"/>
</svg>

    </div>

    <p className="text-slate-500 text-sm">
      Phone Number
    </p>

    <h3 className="font-bold text-xl mt-2">
      +91 98765 43210
    </h3>

    <p className="text-slate-500 mt-3">
      Monday - Saturday
      <br />
      9:30 AM - 6:30 PM
    </p>

  </div>

  {/* Email */}

  <div className="bg-[#F4E8FF] rounded-[28px] p-6 border border-slate-100">

   <div className="w-14 h-14 rounded-2xl bg-[#6900C4] flex items-center justify-center mb-5">
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="10" fill="#6900C4"/>
<path d="M31.2501 20C31.2499 17.5235 30.4327 15.1163 28.925 13.1516C27.4173 11.1869 25.3035 9.77466 22.9114 9.13379C20.5192 8.49291 17.9825 8.65927 15.6946 9.60705C13.4066 10.5548 11.4953 12.2311 10.2571 14.3758C9.01894 16.5205 8.52304 19.0139 8.84633 21.4692C9.16962 23.9245 10.294 26.2045 12.0452 27.9556C13.7964 29.7067 16.0764 30.8311 18.5317 31.1543C20.987 31.4776 23.4804 30.9816 25.6251 29.7433C25.912 29.5802 26.2518 29.5372 26.5704 29.6237C26.8889 29.7101 27.1604 29.9191 27.3254 30.205C27.4904 30.4908 27.5357 30.8304 27.4514 31.1495C27.367 31.4686 27.1598 31.7414 26.8751 31.9083C24.2535 33.4222 21.2056 34.0286 18.2042 33.6337C15.2028 33.2387 12.4156 31.8644 10.2749 29.7239C8.13422 27.5833 6.75966 24.7963 6.36443 21.7949C5.9692 18.7935 6.57539 15.7456 8.08898 13.1239C9.60257 10.5022 11.939 8.45318 14.7358 7.29468C17.5326 6.13618 20.6336 5.93293 23.5577 6.71648C26.4818 7.50002 29.0657 9.22655 30.9085 11.6283C32.7513 14.03 33.7502 16.9727 33.7501 20C33.7501 20.3315 33.6184 20.6495 33.3839 20.8839C33.1495 21.1183 32.8316 21.25 32.5001 21.25C32.1685 21.25 31.8506 21.1183 31.6162 20.8839C31.3818 20.6495 31.2501 20.3315 31.2501 20Z" fill="white"/>
<path d="M26.25 21.6667C26.25 22.3297 26.5134 22.9656 26.9822 23.4345C27.4511 23.9033 28.087 24.1667 28.75 24.1667C29.413 24.1667 30.0489 23.9033 30.5178 23.4345C30.9866 22.9656 31.25 22.3297 31.25 21.6667H33.75C33.75 22.9928 33.2232 24.2645 32.2855 25.2022C31.3479 26.1399 30.0761 26.6667 28.75 26.6667C27.4239 26.6667 26.1521 26.1399 25.2145 25.2022C24.2768 24.2645 23.75 22.9928 23.75 21.6667H26.25Z" fill="white"/>
<path d="M23.75 20C23.75 19.0054 23.3549 18.0516 22.6516 17.3483C21.9484 16.6451 20.9946 16.25 20 16.25C19.0054 16.25 18.0516 16.6451 17.3483 17.3483C16.6451 18.0516 16.25 19.0054 16.25 20C16.25 20.9946 16.6451 21.9484 17.3483 22.6516C18.0516 23.3549 19.0054 23.75 20 23.75C20.9946 23.75 21.9484 23.3549 22.6516 22.6516C23.3549 21.9484 23.75 20.9946 23.75 20ZM26.25 20C26.25 21.6576 25.5915 23.2473 24.4194 24.4194C23.2473 25.5915 21.6576 26.25 20 26.25C18.3424 26.25 16.7527 25.5915 15.5806 24.4194C14.4085 23.2473 13.75 21.6576 13.75 20C13.75 18.3424 14.4085 16.7527 15.5806 15.5806C16.7527 14.4085 18.3424 13.75 20 13.75C21.6576 13.75 23.2473 14.4085 24.4194 15.5806C25.5915 16.7527 26.25 18.3424 26.25 20ZM33.75 18.75V21.6667H31.25V18.75H33.75Z" fill="white"/>
<path d="M23.75 23.3333V15C23.75 14.6685 23.8817 14.3505 24.1161 14.1161C24.3505 13.8817 24.6685 13.75 25 13.75C25.3315 13.75 25.6495 13.8817 25.8839 14.1161C26.1183 14.3505 26.25 14.6685 26.25 15V23.3333C26.25 23.6649 26.1183 23.9828 25.8839 24.2172C25.6495 24.4516 25.3315 24.5833 25 24.5833C24.6685 24.5833 24.3505 24.4516 24.1161 24.2172C23.8817 23.9828 23.75 23.6649 23.75 23.3333Z" fill="white"/>
</svg>

    </div>

    <p className="text-slate-500 text-sm">
      Email Address
    </p>

    <h3 className="font-bold text-lg mt-2 break-all">
      support@cartcrew.com
    </h3>

    <p className="text-slate-500 mt-3">
      Send us your queries anytime.
    </p>

  </div>

  {/* Office */}

  <div className="bg-[#E7FFE9] rounded-[28px] p-6 border border-slate-100">

    <div className="w-14 h-14 rounded-2xl bg-[#1E9B29] flex items-center justify-center mb-5">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="10" fill="#1E9B29"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M20 2.5C27.5 2.5 32.5 7.5 32.5 15C32.5 22.5 25 30 20 37.5C15 30 7.5 22.5 7.5 15C7.5 7.5 12.5 2.5 20 2.5ZM20 8.75C18.3424 8.75 16.7527 9.40848 15.5806 10.5806C14.4085 11.7527 13.75 13.3424 13.75 15C13.75 16.6576 14.4085 18.2473 15.5806 19.4194C16.7527 20.5915 18.3424 21.25 20 21.25C21.6576 21.25 23.2473 20.5915 24.4194 19.4194C25.5915 18.2473 26.25 16.6576 26.25 15C26.25 13.3424 25.5915 11.7527 24.4194 10.5806C23.2473 9.40848 21.6576 8.75 20 8.75Z" fill="white"/>
</svg>

    </div>

    <p className="text-slate-500 text-sm">
      Office Address
    </p>

    <h3 className="font-bold text-lg mt-2">
      Cart Crew Pvt. Ltd.
    </h3>

    <p className="text-slate-500 mt-3">
      Andheri East,
      <br />
      Mumbai - 400069
    </p>

  </div>

</div>

{/* Send Message */}

<div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden">

  {/* Header */}

  <div className="bg-[#FFF4E8] px-8 py-6 border-b border-slate-100">

    <h2 className="text-2xl font-bold">
      Send us a Message
    </h2>

    <p className="text-slate-500 mt-1">
      Fill in the details below and our team will get back to you shortly.
    </p>

  </div>

  {/* Form */}

  <form
    onSubmit={handleSubmit}
    className="p-8 space-y-6"
  >

    {/* Subject */}

    <div>

      <label className="block text-sm font-semibold mb-2">
        Subject
      </label>

      <input
        type="text"
        value={subject}
        onChange={(e) =>
          setSubject(e.target.value)
        }
        placeholder="Enter subject"
        className="
          w-full
          rounded-2xl
          border
          border-slate-200
          px-5
          py-4
          outline-none
          transition
          focus:border-[#F28A24]
        "
      />

    </div>

    {/* Message */}

    <div>

      <label className="block text-sm font-semibold mb-2">
        Message
      </label>

      <textarea
        rows={7}
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        placeholder="Describe your issue or enquiry..."
        className="
          w-full
          rounded-2xl
          border
          border-slate-200
          px-5
          py-4
          resize-none
          outline-none
          transition
          focus:border-[#F28A24]
        "
      />

    </div>

    {/* Attachment */}

    <div>

      <label className="block text-sm font-semibold mb-3">
        Attachment (Optional)
      </label>

      <label
        className="
          flex
          items-center
          justify-between
          border
          border-dashed
          border-slate-300
          rounded-2xl
          px-5
          py-4
          cursor-pointer
          hover:border-[#F28A24]
          transition
        "
      >

        <div className="flex items-center gap-3">

          <Paperclip
            size={18}
            className="text-slate-500"
          />

          <span className="text-slate-600">

            {attachment
              ? attachment.name
              : "Choose attachment"}

          </span>

        </div>

        <span className="text-sm text-[#213E74] font-medium">
          Browse
        </span>

        <input
          type="file"
          className="hidden"
          onChange={(e) =>
            setAttachment(
              e.target.files[0]
            )
          }
        />

      </label>

    </div>

    {/* Button */}

    <div className="flex justify-end">

      <button
        type="submit"
        className="
          bg-[#F28A24]
          hover:opacity-90
          transition
          text-white
          px-8
          py-3
          rounded-xl
          font-semibold
          flex
          items-center
          gap-2
        "
      >
        <Send size={18} />
        Send Message
      </button>

    </div>

  </form>

</div>

{/* Support Information */}

<div className="bg-white rounded-[32px] border border-slate-100 p-8">

  <h2 className="text-2xl font-bold mb-8">
    Support Information
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

    <div className="flex gap-4">

      <div className="w-14 h-14 rounded-2xl bg-[#E5FFE7] flex items-center justify-center flex-shrink-0">
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="10" fill="#E5FFE7"/>
<path d="M19.9999 3.33331C17.8112 3.33331 15.644 3.76441 13.6219 4.60199C11.5998 5.43957 9.76245 6.66722 8.21481 8.21487C5.0892 11.3405 3.33325 15.5797 3.33325 20C3.33325 24.4203 5.0892 28.6595 8.21481 31.7851C9.76245 33.3327 11.5998 34.5604 13.6219 35.398C15.644 36.2356 17.8112 36.6666 19.9999 36.6666C24.4202 36.6666 28.6594 34.9107 31.785 31.7851C34.9106 28.6595 36.6666 24.4203 36.6666 20C36.6666 17.8113 36.2355 15.644 35.3979 13.6219C34.5603 11.5998 33.3327 9.76251 31.785 8.21487C30.2374 6.66722 28.4001 5.43957 26.378 4.60199C24.3559 3.76441 22.1886 3.33331 19.9999 3.33331ZM26.9999 27L18.3333 21.6666V11.6666H20.8333V20.3333L28.3333 24.8333L26.9999 27Z" fill="#1E9B29"/>
</svg>
      </div>

      <div>
        <p className="text-slate-500 text-sm">
          Business Hours
        </p>

        <p className="font-semibold mt-2">
          Monday – Saturday
        </p>

        <p className="text-slate-600 mt-1">
          11:00 AM – 7:00 PM
        </p>
      </div>

    </div>

    <div className="flex gap-4">

      <div className="w-14 h-14 rounded-2xl bg-[#C6E5FF] flex items-center justify-center flex-shrink-0">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="10" fill="#C6E5FF"/>
<path d="M20.0082 21.6717C21.0054 21.6716 21.9798 21.9697 22.8063 22.5277C23.6327 23.0857 24.2734 23.878 24.6461 24.8029C25.0188 25.7279 25.1064 26.7431 24.8977 27.7182C24.689 28.6933 24.1935 29.5837 23.4749 30.275L20.2916 33.3367H25.0082V36.67H15.0082L15.0066 33.7967L21.1632 27.8717C21.3619 27.6807 21.5101 27.4435 21.5946 27.1812C21.6791 26.9189 21.6972 26.6398 21.6474 26.3688C21.5976 26.0978 21.4814 25.8434 21.3092 25.6283C21.1369 25.4132 20.914 25.2442 20.6605 25.1364C20.4069 25.0285 20.1306 24.9852 19.8562 25.0104C19.5818 25.0355 19.3179 25.1283 19.0881 25.2804C18.8584 25.4325 18.6699 25.6392 18.5396 25.882C18.4094 26.1248 18.3413 26.3961 18.3416 26.6717H15.0082C15.0082 25.3456 15.535 24.0738 16.4727 23.1361C17.4104 22.1984 18.6821 21.6717 20.0082 21.6717ZM30.0082 21.6717V28.3383H33.3416V21.6717H36.6749V36.6717H33.3416V31.6717H26.6749V21.6717H30.0082ZM6.67489 20.005C6.67343 22.0042 7.12214 23.9781 7.98771 25.7802C8.85328 27.5823 10.1135 29.1664 11.6749 30.415V34.4417C9.14081 32.9786 7.03657 30.8742 5.57373 28.34C4.1109 25.8058 3.34104 22.9311 3.34155 20.005H6.67489ZM20.0082 3.33833C28.6499 3.33833 35.7566 9.91499 36.5916 18.3383H33.2382C32.9135 15.7634 31.8444 13.3392 30.1621 11.3629C28.4798 9.38667 26.2573 7.94429 23.7673 7.21264C21.2772 6.481 18.6277 6.49188 16.1437 7.24397C13.6598 7.99606 11.4492 9.45665 9.78322 11.4467L13.3416 15.005H3.34155V5.00499L7.41655 9.08166C8.97988 7.27675 10.9135 5.8296 13.0859 4.83857C15.2584 3.84753 17.6187 3.33586 20.0066 3.33833" fill="#0076D7"/>
</svg>
      </div>

      <div>
        <p className="text-slate-500 text-sm">
          Response Time
        </p>

        <p className="font-semibold mt-2">
          Within 24 Hours
        </p>

        <p className="text-slate-600 mt-1">
          During business days
        </p>
      </div>

    </div>

    <div className="flex gap-4">

      <div className="w-14 h-14 rounded-2xl bg-[#E6C9FF] flex items-center justify-center flex-shrink-0">

        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="10" fill="#E6C9FF"/>
<path d="M33.3333 3.33331H13.3333C12.4492 3.33331 11.6014 3.6845 10.9762 4.30962C10.3511 4.93474 9.99992 5.78259 9.99992 6.66665V26.6666C9.99992 27.5507 10.3511 28.3985 10.9762 29.0237C11.6014 29.6488 12.4492 30 13.3333 30H33.3333C34.2173 30 35.0652 29.6488 35.6903 29.0237C36.3154 28.3985 36.6666 27.5507 36.6666 26.6666V6.66665C36.6666 5.78259 36.3154 4.93474 35.6903 4.30962C35.0652 3.6845 34.2173 3.33331 33.3333 3.33331ZM33.3333 26.6666H13.3333V6.66665H33.3333V26.6666ZM26.6666 33.3333V36.6666H6.66659C5.78253 36.6666 4.93468 36.3155 4.30956 35.6903C3.68444 35.0652 3.33325 34.2174 3.33325 33.3333V11.6666H6.66659V33.3333H26.6666ZM30.8833 13.4333L29.1166 11.6666L20.9833 19.8L17.4499 16.2666L15.6833 18.0333L20.9833 23.3333L30.8833 13.4333Z" fill="#6900C4"/>
</svg>

      </div>

      <div>
        <p className="text-slate-500 text-sm">
          Support Coverage
        </p>

        <p className="font-semibold mt-2">
          Order & Procurement
        </p>

        <p className="text-slate-600 mt-1">
          Technical & Portal Assistance
        </p>
      </div>

    </div>

  </div>

</div>

      </div>
    </MainLayout>
  );
}

export default ContactUs;