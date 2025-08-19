import React from 'react'
import Header  from '../components/Header'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Footer from '../components/Footer'
import Card from '../components/Homecards'
import Card1 from '../components/Homecard1'
import Cakes from './Cakes'
import Bouquets from './Bouquets'
import Chocolates from './Chocolates'
import Combos from '../components/Combos'
import Contact from './Contact'
import Plants from './Plants'
import About from './About'


const Main = () => {
  return (
    <div>
      <Header />
      <Banner />
      <Collections />

       <Card 
        title="KHAMMAM CAKE HOUSE"
        h="Delicious Cakes"
        para1="Indulge in our wide range of freshly baked cakes perfect for every occasion—be it birthdays, anniversaries, or just a sweet craving. From classic chocolate to exotic fruit flavors, every slice is crafted to delight your taste buds."
        para2="Make every celebration extra special with our delicious and beautifully decorated cakes."
        img="./cakehomecard.jpg"
      />

      <Card1 
        h="Beautiful Bouquets"
        para1="Express love, gratitude, or sympathy with our handpicked flower bouquets. From elegant roses to exotic lilies, our arrangements are designed to bring joy and elegance to every moment, delivered fresh to your doorstep."
        para2="Flowers speak a thousand words—share your feelings with a bouquet that says it all."
        img="./bouquethomecard.jpg"
      />

      <Card 
        h="Green Gifting – Plants"
        para1="Gift a breath of fresh air with our range of indoor and outdoor plants. From low-maintenance succulents to air-purifying greens, plants make thoughtful, long-lasting gifts for homes and workspaces alike."
        para2="Nurture relationships with the timeless charm of green gifting."
        img="./plantshomecard.jpg"
      />

      <Card1 
        h="Gourmet Chocolates"
        para1="Delight in our premium range of handpicked chocolates—perfect for birthdays, anniversaries, festive gifting, or simply to sweeten someone’s day. Choose from rich truffles, assorted pralines, or personalized chocolate hampers."
        para2="Unwrap happiness with every bite of our decadent chocolate treats."
        img="./chocolatehomecard.jpg"
      />


      <Footer />
    </div>
  )
}

export default Main
