function Contact() {
  return (
    <main>
      <div className="c-heading">
        <span>CONTACT</span>
        <div className="ch-card">
          <div className="card-l"></div>
          <div className="card-r">
            <p>Copenhagen</p>
            <span>Alexander Monk</span>
            <p>Sales Consultant</p>
            <p>Lamborghini</p>
            <p>+45 43 22 33 15</p>
          </div>
        </div>
      </div>

      <div className="c-forms">
        <div className="call">
          <span className="form-title">CALL ME</span>
          <input type="text" placeholder="First Name*" className="input" />
          <input type="text" placeholder="Last Name*" className="input" />
          <input type="email" placeholder="Email*" className="input" />
          <input type="tel" placeholder="Phone number" className="input" />
          <input type="text" placeholder="Preferred Contact time" className="input" />
          <div className="check">
            <input type="checkbox" id="call-policy" />
            <label htmlFor="call-policy">I accept Semler Premium's privacy and data policy</label>
          </div>
          <div className="button">
            <p>CALL ME</p>
            <span><ion-icon name="arrow-forward-outline"></ion-icon></span>
          </div>
        </div>

        <div className="message">
          <span className="form-title">SEND MESSAGE</span>
          <input type="text" placeholder="Full Name*" className="input" />
          <input type="email" placeholder="Email*" className="input" />
          <input type="text" placeholder="Subject" className="input" />
          <textarea placeholder="Your Message*" className="textarea"></textarea>
          <div className="check">
            <input type="checkbox" id="msg-policy" />
            <label htmlFor="msg-policy">I accept Semler Premium's privacy and data policy</label>
          </div>
          <div className="button">
            <p>SEND MESSAGE</p>
            <span><ion-icon name="send-outline"></ion-icon></span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
