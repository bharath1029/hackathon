import React from 'react'
import Cakeshome from './Cakeshome'
import Chocolateshome from './Chocolateshome'
import Bouquetshome from './Bouquetshome'
import Plantshome from './Plantshome'
import Comboshome from './Comboshome'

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
