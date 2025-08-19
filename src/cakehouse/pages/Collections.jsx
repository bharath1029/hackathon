import React from 'react'
import Cakeshome from './Cakes'
import Chocolateshome from './Chocolates'
import Bouquetshome from './Bouquets'
import Plantshome from './Plants'
import Comboshome from './Combos'


const Collections = () => {
  return (
    <div className='collections'>
      <Cakeshome />
      <Bouquetshome />
      <Plantshome />
      <Chocolateshome />
      <Comboshome />
    </div>
  )
}

export default Collections
