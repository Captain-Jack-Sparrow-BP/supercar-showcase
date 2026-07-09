import heroVideo from '../assets/hero-video.mp4'
function Hero(){
    return(
        <>
        <div className="hero-wrapper">

            <div className="hero">

                <div className="hero-nav">
                    <p>SEMILER</p>
                    <span><ion-icon name="reorder-two-outline"></ion-icon></span>
                </div>

                <div className="hero-main">

                    <div className="hero-vid">
                        <video autoPlay loop muted playsInline>
                            <source src={heroVideo} type="video/mp4" />
                        </video>
                    </div>

                    <div className="hero-heading">
                        <p>LAMBORGHINI</p>
                        <span>AVENTADOR</span>
                    </div>

                </div>
            </div>
        </div>
        </>
    )
}

export default Hero