// набір API 
const api = {
  dog: 'https://dog.ceo/api/breeds/image/random',
  cat: 'https://catfact.ninja/fact',
  meteo:
    'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=wind_speed_10m_max,wind_gusts_10m_max&timezone=auto&forecast_days=3',
  crypto: 'https://api.binance.com/api/v3/ticker/price?symbol=',
}
// будуємо DOM
document.addEventListener('DOMContentLoaded', async () => {
  generateDog()
  generateCatButton()
  await generateWind()
  await fetchSpecificCurrencies()
})

//стилі для body
Object.assign(document.body.style, {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  paddingTop: '40px',
})
// === 1. Собака (рандомне зображення) ===
function generateDog() {
  const dogImg = document.createElement('img')

  Object.assign(dogImg.style, {
    width: '300px',
    height: '300px',
    objectFit: 'cover',
    cursor: 'pointer',
    margin: '0 auto',
  })
  document.body.append(dogImg)

  async function updateDog() {
    const res = await fetch(api.dog)
    if (!res.ok) throw new Error('HTTP error');
    const data = await res.json()
    dogImg.src = data.message
  }

  updateDog()
  dogImg.addEventListener('click', updateDog)
}

// 2 інформація про котів

function generateCatButton() {
  const btn = document.createElement('button')
  btn.textContent = 'Click me'
  Object.assign(btn.style, {
    padding: '20px',
    cursor: 'pointer',
    display: 'block',
    margin: '10px auto',
  })
  document.body.appendChild(btn)

  const factDiv = document.createElement('div')
  factDiv.textContent = ''
  Object.assign(factDiv.style, {
    padding: '20px',
    margin: '10px auto',
    background: 'lightblue',
    width: '200px',
    height: '200px',
  })
  document.body.appendChild(factDiv)

  btn.addEventListener('click', async () => {
    try {
      const res = await fetch(api.cat)
      if (!res.ok) throw new Error('HTTP error');
      const data = await res.json()
      factDiv.textContent = data.fact
    } catch (err) {
      console.log('ERROR', err)
    }
  })
}
//3 швидкість вітру 3 дні

import { beaufortScale, getBeaufortLevel } from './beaufortScale.js'
async function generateWind() {
  try {
    const res = await fetch(api.meteo)
     if (!res.ok) throw new Error('HTTP error');
    const data = await res.json()
   
 const dates = data.daily.time; 
    const winds = data.daily.wind_speed_10m_max
    const gusts = data.daily.wind_gusts_10m_max
    const table = document.createElement('table')
    Object.assign(table.style, {
      width: '400px',
      margin: '30px auto',
      borderCollapse: 'collapse',
      textAlign: 'center',
      fontFamily: 'sans-serif',
      fontSize: '16px',
    })
    table.innerHTML = `
  <caption style="margin-bottom:10px;font-weight:bold;">ПОГОДА</caption>
<tr style='background:#aaa;border:2px solid #ddd'>
 <th style="border:1px solid #ddd;padding:8px;">Дата</th>
  <th style="border:1px solid #ddd;padding:8px;">Швидкість вітру (кмм.год)</th>
  <th style="border:1px solid #ddd;padding:8px;">Пориви (км.год)</th>
  <th style="border:1px solid #ddd;padding:8px;">Оцінка за шкалою Бофорта</th>
</tr>`

    winds.forEach((speed, index) => {
        const date = new Date(dates[index]).toLocaleDateString('uk-UA'); 
      const gust = gusts[index]
      const level = getBeaufortLevel(speed)

      const row = document.createElement('tr')
      row.innerHTML = `
      <td style='background:#f0f0f0;border:1px solid #ddd;padding:8px;'>${date}</td>
    <td style='background:#fff;border:2px solid #ddd;padding:8px;'>${speed}</td>
    <td style='background:#f0f0f0;border:2px solid #ddd;padding:8px;'>${gust}</td>
    <td style='background:${level.color};border:2px solid #ddd;'>${level.desc}</td>
    `
      table.append(row)
    })

    document.body.append(table)
  } catch (err) {
    console.error('Помилка з погодою:', err)
  }
}

// === 4. Валюта (Binance) ===
async function fetchSpecificCurrencies() {
  const symbols = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT']

  const tableBinance = document.createElement('table')
  Object.assign(tableBinance.style, {
    width: '400px',
    margin: '30px auto',
    borderCollapse: 'collapse',
    textAlign: 'center',
    fontFamily: 'sans-serif',
    fontSize: '16px',
  })

  tableBinance.innerHTML = `
    <caption style="margin-bottom:10px;font-weight:bold;">Курси криптовалют (Binance)</caption>
    <tr style="background:#ccc;">
      <th style="border:1px solid #ddd;padding:8px;">Дата</th>
      <th style="border:1px solid #ddd;padding:8px;">Валюта</th>
      <th style="border:1px solid #ddd;padding:8px;">Ціна (USD)</th>
    </tr>
  `


  document.body.append(tableBinance)


  for (const symbol of symbols) {
    try {
      const res = await fetch(`${api.crypto}${symbol}`)
      const data = await res.json()
      if (!res.ok) throw new Error('HTTP error');

      const date = new Date().toLocaleDateString('uk-UA')
      const row = document.createElement('tr')
      row.innerHTML = `
        <td style="border:1px solid #ddd;padding:8px;">${date}</td>
        <td style="border:1px solid #ddd;padding:8px;">${symbol}</td>
        <td style="border:1px solid #ddd;padding:8px;color:green;">${Number(
          data.price
        ).toFixed(2)}</td>
      `
      tableBinance.append(row)

      console.log(`${date} | ${symbol}: ${data.price}`)
    } catch (err) {
      console.error(`Помилка для ${symbol}:`, err)
    }
  }
}
