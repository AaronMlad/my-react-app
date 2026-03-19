function ProductList({ products = 'Weapon', category = 'Category' }) {
    // const products = [
    //     {id: 1, name: 'Night\'s Edge', damage: 100}, 
    //     {id: 4, name: 'Meowmere', damage: 300},
    //     {id: 3, name: 'Sniper Rifle', damage: 200},
    //     {id: 2, name: 'Terra Prisma', damage: 150} 
    // ]

    // products.sort((a, b) => a.name.localeCompare(b.name)) // Sort by name
    products.sort((a, b) => a.damage - b.damage)

    const LowDmgProductList = products.filter(product => product.damage >= 150).map(product => <li key={product.id}>{product.name} - Damage: {product.damage}</li>)
    const HighDmgproductList = products.filter(product => product.damage < 150).map(product => <li key={product.id}>{product.name} - Damage: {product.damage}</li>)



    return (
    <>
    <h2>{category}</h2>
      <ol>
        {LowDmgProductList}
        {HighDmgproductList}
      </ol>
    </>
    )
  }
  
export default ProductList;