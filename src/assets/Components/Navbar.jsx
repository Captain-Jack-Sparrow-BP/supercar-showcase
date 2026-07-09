function Navbar(){
    return(
        <div className="navbar">

            <nav>
                <div className="nav-1">
                    <p>DKK 127,489/month.</p>
                    <span>excluding VAT</span>
                </div>
                <div className="nav-2">
                    <p>755,250 DKK/issue.</p>
                    <span>excluding VAT</span>
                </div>
                <div className="nav-3">
                    <p>60</p>
                    <span>kilometers</span>
                </div>
                <div className="nav-4">
                    <p>Copenhagen</p>
                    <span>location</span>
                </div>                
            </nav>

            <div className="contact">
                <p>CONTACT</p>
                <span><ion-icon name="arrow-forward-outline"></ion-icon></span>
            </div>
        </div>
    )
}

export default Navbar