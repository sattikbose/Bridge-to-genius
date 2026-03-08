"use client";

import Image from "next/image";
import contact from "@/img/contact.webp";
import { useEffect, useState } from "react";
import { getAllComments, sendMessage } from "@/components/FirebaseFunctions";
import Swal from "sweetalert2";

const Contact = () => {
  useEffect(() => {
    document.title = "Contact | Bridge To Genius";
    document.description = "Get In Touch With Us";
  }, []);
  const [name, setName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [msg, setMsg] = useState("");
  const [comments, setComments] = useState("");
  const [isSent, setIsSent] = useState(false);

  const fetchComments = async () => {
    const allComments = await getAllComments();
    if (allComments.data) {
      setComments(allComments?.data);
    } else {
      console.log("Failed To Fetch All Comments");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSent(true);
    const isMessageAlreadyThere = comments.some(
      (message) =>
        message.SentBy.trim().toLowerCase() ===
          `${email.trim().toLowerCase()}` &&
        message.Subject.trim().toLowerCase() ===
          `${subject.trim().toLowerCase()}` &&
        message.Message.trim().toLowerCase() === `${msg.trim().toLowerCase()}`
    );
    if (isMessageAlreadyThere) {
      Swal.fire(
        "Message Exists!",
        "The Same Message Already Exists. Please Wait For Our Reply...",
        "error"
      );
      setIsSent(false);
      return;
    }
    const response = await sendMessage(name, mobileNo, email, subject, msg);
    if (response.data) {
      Swal.fire(
        "Message Sent Successfully!",
        "We Will Contact You Within Next 24 Hours If Required...",
        "success"
      );
      fetchComments();
      setIsSent(false);
    } else {
      Swal.fire(
        "We Were Unable To Send Your Message!",
        `${response.error}. Please Try Again...`,
        "error"
      );
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <main className="addminheight">
      <div className="row">
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <h1 className="fw-semibold">Get In Touch With Us</h1>
                <p className="lh-lg">
                  Whether you have questions, feedback, or simply want to say
                  hello, we're here to listen and assist you. Feel free to fill
                  out the form below, and our dedicated team will get back to
                  you as soon as possible.
                </p>
                <form className="p-3 shadow-lg rounded" onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="Name" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="John Brown"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="Mobile No" className="form-label">
                      Mobile Number (With Country Code)
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="+912345123236"
                      required
                      value={mobileNo}
                      onChange={(e) => setMobileNo(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="Email" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="john@gmail.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="Subject" className="form-label">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="I Want To Explore All Features"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="Message" className="form-label">
                      Message
                    </label>
                    <textarea
                      type="text"
                      className="form-control"
                      placeholder="How To Register?"
                      required
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={isSent}
                  >
                    {isSent ? "Sending..." : "Send"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={contact}
                  alt="contact"
                  className="mainimg"
                  placeholder="blur"
                  priority
                  id="animateimg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
