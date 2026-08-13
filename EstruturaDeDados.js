let invoice = {
    name: "Caio",
    age: 22,
    products: {
        0: "Teclado",
        1: "Mouse",
        2: "Monitor"
    },
    taxes: 0.20
}

function generateInvoice(invoice){
    console.log(`O comprador é ${invoice.name}`)
    console.log(`A idade do comprador é ${invoice.age}`)
    console.log("-------------------------------------")

   for(let index in invoice.products){
    let [productName, productPrice] = invoice.products[index]
    console.log(`- ${productName}: ${productPrice}`)
   }
}