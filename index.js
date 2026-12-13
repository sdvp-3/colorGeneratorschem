

const button = document.getElementById('button')
const getColorScheme = document.getElementById('get-color-scheme')

const render =document.getElementById('renderOut')
button.addEventListener('click',async function(){

const res =await fetch(" https://www.thecolorapi.com/scheme?hex=0047AB&rgb=0,71,171&hsl=215,100%,34%&cmyk=100,58,0,33&format=json&mode=analogic&count=5")
const data =await res.json()
const result =await data.colors.map(color=>{
  console.log(color)
  const {XYZ,cmyk,contrast,hex,hs1,hsv,image,name,rgb,} = color

  return `
    <div class="color-container">
 <img src="${image.bare}"/>
 <p>${hex.value
}</p>
  </div>
  
  
  `
}).join('')

render.innerHTML=result
})

/* function render() {
const result =data.map(color=>{
  return `
  <div >
  ${color.image}
  </div>
  
  `
})  

}

 */
