const menu =  document.getElementById('menu'),
      switchTheme = document.getElementById('switch-theme'),
      moonIcon = document.getElementById('moon-icon'),
      sunIcon  = document.getElementById('sun-icon'),  
      body  = document.querySelector('body'),    
      logoDark  = document.getElementById('logo-dark'),    
      logoLight  = document.getElementById('logo-light')  


menu.onclick = ()=>{
  document.getElementById('menu-items').classList.toggle('max-[640px]:hidden')
}

switchTheme.onclick = ()=>{
  switchTheme.classList.toggle('bg-[var(--text-color)]')
  switchTheme.classList.toggle('bg-[var(--heading-color)]')

  document.getElementById('menu-items').classList.toggle('max-sm:bg-[var(--main-bg-color)]')
  document.getElementById('menu-items').classList.toggle('max-sm:bg-[var(--text-color)]')

  moonIcon.classList.toggle('bg-gray-400')
  sunIcon.classList.toggle('bg-gray-400')

  logoDark.classList.toggle('hidden')
  logoLight.classList.toggle('hidden')

  body.classList.toggle('text-[var(--text-color)]')
  body.classList.toggle('text-[var(--main-bg-color)]')

  body.classList.toggle('bg-[var(--main-bg-color))]')
  body.classList.toggle('bg-[var(--text-color)]')
}