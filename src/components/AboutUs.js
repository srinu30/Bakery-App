import React from "react";

function AboutUs(){
    return(
        <section className="about" id="about">
            <div className="about-container">
                <div className="about-image">
                    <img src="https://img.freepik.com/free-vector/bakery-pattern-background_23-2150881611.jpg" alt="Bakery" />
                </div>
                <div className="about-text">
                    <h2>About Us</h2>
                    <p> Welcome to our bakery! We craft fresh, delicious breads, pastries, and cakes every day.
                        Using only the finest ingredients, we create baked goods that bring joy to your taste buds.
                    </p>
                    <p> Our mission is simple: bake with love and deliver happiness. Whether you are celebrating a special occasion
                        or just treating yourself, our bakery has something for everyone. Come visit us and enjoy the aroma and taste of freshly baked delights!
                    </p>
                </div>
            </div>
        </section>
    )
}
export default AboutUs;