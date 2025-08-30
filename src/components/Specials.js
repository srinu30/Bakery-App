import React from 'react';

function Specials(){
    const specials = [
        {
            name: "Chocolate Croissant",
            description: "Flaky and buttery croissant filled with rich chocolate.",
            price: "$4.99",
            image: "https://png.pngtree.com/png-clipart/20250519/original/pngtree-chocolate-croissant-pastry-baked-goods-png-image_21034037.png"
        },
        {
            name: "Seasonal Fruit Tart",
            description: "A delightful tart filled with pastry cream and topped with fresh seasonal fruits.",
            price: "$3.00",
            image: "https://static.vecteezy.com/system/resources/previews/068/542/976/non_2x/delicious-summer-fruit-tart-with-a-silky-glaze-and-assorted-berries-transparent-background-png.png"
        },
        {
            name: "Sourdough Bread",
            description: "Artisan sourdough bread with a crispy crust and chewy interior.",
            price: "$5.00",
            image: "https://atlas-content-cdn.pixelsquid.com/stock-images/slap-and-fold-sourdough-bread-lXAOV1E-600.jpg"
        },
        {
            name: "Strawberry Tart",
            description: "Fresh strawberries on a buttery crust.",
            price: "$5.49",
            image: "https://cdn.craft.cloud/224393fa-1975-4d80-9067-ada3cb5948ca/assets/detail_Strawberry_Tart_4_2022.jpg"
        },
    ];
    return(
        <section className='specials' id='specials'>
            <h2 className='specials-title'>Today's Specials</h2>
            <div className='specials-grid'>
                {specials.map((item, index) => (
                    <div className='special-card' key={index}>
                        <img src={item.image} alt={item.name} className="special-img" />
                        <h3 className='special-name'>{item.name}</h3>
                        <p className='special-description'>{item.description}</p>
                        <p className='special-price'>Price: {item.price}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Specials;
