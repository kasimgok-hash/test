import { useEffect, useState } from 'react'

export const Button = () => {
  const [count, setCount] =
    useState(0);
  const [products, setProducts] =
    useState([]);
  const FonksiyonAdi = () => {
    setCount(count + 1)


  }
  useEffect(() => {
    async function verileriGetir() {
      const cevap = await fetch("http://localhost:3000/products")
      const veri = await cevap.json();
      setProducts(veri);
    }
    verileriGetir();
  }, [])
  console.log(products)
  return (
    <><p>Tıklanma Adedi : {count} </p>
      <button onClick={FonksiyonAdi}>Ekle</button>
      {products.map(p => (
        <p>{p.title}</p>
      ))}
      products.map


    </>
  )
}