import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import './App.scss'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2';
import Section3 from './components/Section3/Section3'
import Section5 from './components/Section5/Section5'
import Section6 from './components/Section6/Section6'
import Section7 from './components/Section7/Section7'
import Section8 from './components/Section8/Section8';
import CreateAcoount from './components/CreateAccountSection/CreateAccount'
import ConnectWallet from './components/ConnectWalletSection/ConnectWallet'
import ArtistProfile from './components/ArtistProfile/ArtistProfile';
import ArtistWorks from './components/ArtistWorks/ArtistWorks';
import NftInfo from './components/NftInfo/NftInfo';
import NftMore from './components/NftMore/NftMore'
import Marketplace from './components/Marketplace/Marketplace';
import RankCreators from './components/RankCreators/RankCreators';
import Section4 from './components/Section4/Section4';


function App() {

  return (
    <>
    <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/" element={
            <>
              <Section1/>
              <Section2/>
              <Section3/>
              <Section4/>
              <Section5/>
              <Section6/>
              <Section7/>
              <Section8/>
            </>
          }/>
          <Route path="/create_account" element={
            <>
              <CreateAcoount/>
            </>
          }/>
          <Route path="/connect_wallet" element={
            <>
              <ConnectWallet/>
            </>
          }/>
         <Route path="/artist/:id" element={
            <>
              <ArtistProfile/>
              <ArtistWorks/>
            </>
          }/>
          <Route path="/nft/:id" element={
            <>
              <NftInfo/>
              <NftMore/>
            </>
          }/>
          <Route path="/marketplace" element={
            <>
              <Marketplace/>
            </>
          }/>
          <Route path="/rankings" element={
            <>
              <RankCreators/>
            </>
          }/>
        </Routes>
      <Footer/>
      </BrowserRouter>
      
    </>
  )
}

export default App
