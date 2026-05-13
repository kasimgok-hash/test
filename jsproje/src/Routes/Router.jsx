import {Routes, Route} from "react-router"
import {Anasayfa} from "../Sayfalar/Anasayfa"
import {Sepetim} from "../Sayfalar/Sepetim"

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Anasayfa />} />
      <Route path="/sepetim" element={<Sepetim />} />
    </Routes>   
  )
}
