import React from 'react'
import { BiSearch, BiSearchAlt, BiSearchAlt2 } from 'react-icons/bi'
import Services from './services'
import Navbar from './navbar'
import Footer from './footer'
import Section from './section'

const Home = () => {
    return (
        <>
            <Navbar/>
            <Section/>
            <Services/>
            <Footer/>
        </>
    )
}

export default Home